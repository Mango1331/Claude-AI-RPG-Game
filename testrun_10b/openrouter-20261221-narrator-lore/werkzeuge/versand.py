#!/usr/bin/env python3
"""Offline inventory of Avereth JSONL receipts, using only the Python standard library.

Example: python versand.py kampagnen --out auswertung/versand --engine /path/to/avereth-engine
Each journal is its own run, including resumptions. The optional engine directory
supplies *references* for exact content matching. No code from it is executed.
"""
import argparse
import csv
import gzip
import hashlib
import json
import math
import re
import statistics
import sys
from collections import Counter, defaultdict
from pathlib import Path


# Count requests containing a marker, never occurrences in a story, answer, or echoed user message.
ENGINE_CUES = {
    "no_new": r"Nobody new in this reply attacks Alaric or takes his coin or things",
    "exception": r"Exception he sought himself:",
    "one_group": r"Someone new in this reply attacks Alaric only as the ONE hostile group",
    "attacks_possible": r"Real NPC attacks and ambushes remain possible",
    "envelope": r"^WORLD ENVELOPE\b",
    "wild": r"^WILD COUNTRY\b",
    "population": r"^ESTABLISHED WORLD POPULATIONS\b",
    "outdoor": r"^OUTDOOR DANGER\b",
    "local": r"^LOCAL SETTING\b",
    "settlement": r"^SETTLEMENT LIFE\b",
    "dungeon": r"^DUNGEON —",
    "goes": r"^TRAVEL THIS TURN — GOES\b",
    "no_route": r"^TRAVEL THIS TURN — no booked route",
    "road": r"^THE ROAD\b",
    "road_quiet": r"^THE ROAD [^\n]*(?:is uneventful:|Quiet journey\.)",
    "no_visits": r"No visits or discoveries en route",
    "no_stop": r"a sound, a shadow or a track without consequence",
    "arrival": r"^ON ARRIVAL ONLY\b",
    "pulse_line": r"^PULSE\b",
    "road_pulse": r"^THE ROAD [^\n]*\bPULSE\b",
    "hint": r"^IF IT FITS\b",
    "search": r"^SEARCH RESOLUTION\b",
    "fixed_find": r"Show this exact find[^\n]*No extra arrivals, movement, rewards or attacks",
    "free_help": r"^FREE HELP\b",
    "actions": r"^PLAYER ACTIONS\b",
    "hud": r"INPUT MODE: HUD",
    "open_decision": r"^OPEN DECISION\b",
    "combat_gap": r"^COMBAT SINCE THE LAST REPLY\b",
    "combat_beat": r"^COMBAT BEAT\b",
    "corrections": r"^CORRECTIONS\b",
}
MARKERS = {
    "engine": r"^\[AVERETH ENGINE\b|^TRAVEL THIS TURN —",
    "style": r"^AVERETH NARRATOR\b.*STYLE",
    "card": r"^AVERETH RPG\b.*NARRATOR CONTRACT|^Contract revision:",
    "lore": r"^AVERETH — (?:WORLD IDENTITY|CANON AND GENERATIVE SPACE)",
    "chat_start": r"^\[Start a new Chat\]",
    "final": r"^OUTPUT FORMAT \(final instruction\)",
}
SETTINGS = ("temperature", "max_tokens", "top_p", "frequency_penalty", "presence_penalty",
            "reasoning_effort", "response_format", "stream", "seed", "n")


def encode(value):
    return json.dumps(value, ensure_ascii=False, sort_keys=True, separators=(",", ":"))


def sha(text):
    return hashlib.sha256(text.encode("utf-8")).hexdigest()


def patterns(items):
    result = {}
    for item in items:
        name, sep, regex = item.partition("=")
        if not sep or not re.fullmatch(r"[a-zA-Z0-9_-]+", name) or not regex:
            raise ValueError(f"expected label=regex, got {item!r}")
        result[name] = regex
    return result


def compile_all(items):
    return {name: re.compile(regex, re.M) for name, regex in items.items()}


def load_refs(engine, lore_file, user):
    exact, entries, files = {}, [], {}

    def read(path):
        data = path.read_bytes()
        files[path.name] = hashlib.sha256(data).hexdigest()
        return data.decode("utf-8-sig")

    def render(text):
        return text.replace("{{user}}", user).strip()

    if engine:
        preset = json.loads(read(engine / "presets/Avereth Narrator V4.json"))
        for prompt in preset.get("prompts", []):
            value = render(prompt.get("content") or "")
            key = prompt["identifier"]
            if value:
                exact[value] = {"main": "style", "jailbreak": "final"}.get(key, "preset_" + key)
        if preset.get("new_chat_prompt"):
            exact[render(preset["new_chat_prompt"])] = "chat_start"
        exact[render(read(engine / "content/narrator/Avereth_Narrator_Contract_v4.txt"))] = "card"
        lore_file = lore_file or engine / "lorebook/Avereth_World_Lore_v0.15.json"
    if lore_file:
        data = json.loads(read(lore_file))["entries"]
        for key, entry in (data.items() if isinstance(data, dict) else enumerate(data)):
            value = render(entry.get("content") or "")
            if value:
                entries.append((str(entry.get("uid", key)), value, entry))
    return exact, entries, files


def describe(role, system, index, exact, entries, override, markers):
    """Match text, not a hard-coded message position. Preserve unmatched blocks."""
    text = system.strip()
    hits = []
    if role == "narrator" and text and text not in exact:
        hits = sorted(((text.index(body), uid, body) for uid, body, _ in entries if body in text))
    lore_ids = [uid for _, uid, _ in hits]
    for name, pattern in override.items():
        if pattern.search(system):
            return name, "override", lore_ids
    if text in exact:
        return exact[text], "reference", []
    if hits and "\n".join(body for _, _, body in hits) == text:
        return "lore", "reference", lore_ids
    if role == "narrator":
        for name, pattern in markers.items():
            if pattern.search(text):
                return name, "marker", lore_ids
        return ("lore" if hits else "unknown"), ("partial" if hits else "unmatched"), lore_ids
    return (role if index == 1 else f"{role}_extra"), "role", []


def journals(paths, runs):
    found = set()
    for path in paths:
        if path.is_dir():
            for child in path.rglob("*"):
                if child.is_file() and re.search(r"(?:^|\.)receipts(?:\.jsonl)?(?:\.gz)?$", child.name):
                    found.add(child.resolve())
        elif path.is_file():
            found.add(path.resolve())
        else:
            raise ValueError(f"no file or directory: {path}")
    if runs:
        absent = runs - {f.parent.name for f in found}
        if absent:
            raise ValueError(f"no receipts for {sorted(absent)}")
        found = {f for f in found if f.parent.name in runs}
    if not found:
        raise ValueError("no receipt journals")
    return sorted(found)


def records(path):
    with path.open("rb") as binary:
        compressed = binary.read(2) == b"\x1f\x8b"
    with (gzip.open if compressed else open)(path, "rt", encoding="utf-8-sig") as file:
        for line, raw in enumerate(file, 1):
            if not raw.strip():
                continue
            try:
                entry = json.loads(raw)
                if not all(k in entry for k in ("id", "role", "request", "response")):
                    raise ValueError("not a receipt")
                if not isinstance(entry["request"].get("messages"), list):
                    raise ValueError("missing request.messages")
                yield line, entry
            except (TypeError, ValueError, AttributeError) as err:
                raise ValueError(f"{path}:{line}: {err}") from err


def body(message):
    text = message.get("content", "")
    return text if isinstance(text, str) else encode(text)


def stats(values):
    values = sorted(x for x in values if isinstance(x, (int, float)))
    if not values:
        return {}
    return {"n": len(values), "sum": sum(values), "min": values[0],
            "p50": statistics.median(values), "p90": values[math.ceil(0.9*len(values))-1],
            "max": values[-1]}


def summary(group):
    def counts(field):
        return dict(sorted(Counter(x[field] for x in group).items()))

    return {"count": len(group), "models": counts("model"), "provider": counts("provider"),
            "finish": counts("finish"), "empty": sum(r["empty"] for r in group),
            "layouts": counts("layout"), "chains": counts("chain"), "settings": counts("settings"),
            "cues": dict(sorted(Counter(c for r in group for c in r["cues"]).items())),
            **{key: stats(r[key] for r in group) for key in
               ("ms", "input", "output", "chars", "system_chars", "engine_chars", "history_chars", "usd")}}


def write_tsv(path, data):
    if not data:
        path.write_text("", encoding="utf-8")
        return
    with path.open("w", encoding="utf-8", newline="") as file:
        writer = csv.DictWriter(file, fieldnames=data[0].keys(), delimiter="\t", lineterminator="\n")
        writer.writeheader()
        for row in data:
            writer.writerow({k: encode(v) if isinstance(v, (list, dict)) else v for k, v in row.items()})


def analyze(args):
    exact, entries, references = load_refs(args.engine, args.lorebook, args.user)
    overrides = patterns(args.block)
    custom = patterns(args.cue)
    if set(custom) & set(ENGINE_CUES):
        raise ValueError("use a new name for each custom cue")
    custom_rx, override_rx = compile_all(custom), compile_all(overrides)
    markers, cues = compile_all(MARKERS), compile_all(ENGINE_CUES)
    calls, blocks, chains, seen = [], [], defaultdict(list), set()
    previous = {}
    provenance = []
    for path in journals(args.paths, set(args.runs.split(",")) if args.runs else None):
        run = path.parent.name
        provenance.append({"run": run, "name": path.name, "sha256": hashlib.sha256(path.read_bytes()).hexdigest()})
        for line, entry in records(path):
            identity, role, req, res = (entry[k] for k in ("id", "role", "request", "response"))
            if identity in seen:
                raise ValueError(f"duplicate receipt id {identity} in {path}:{line}")
            seen.add(identity)
            parts = identity.rsplit("/", 2)
            step, seq = parts[-2:] if len(parts) == 3 else ("", "")
            base = dict(run=run, file=path.name, line=line, id=identity, step=step, seq=seq, role=role)
            messages = req["messages"]
            systems, engine, found, lore = [], [], set(), []
            for pos, msg in enumerate(messages, 1):
                if msg.get("role") != "system":
                    continue
                text = body(msg)
                label, method, uids = describe(role, text, len(systems)+1, exact, entries, override_rx, markers)
                systems.append(text)
                lore.extend(uids)
                matches = {k for k, rx in custom_rx.items() if rx.search(text)}
                if label == "engine" and role == "narrator":
                    engine.append(text)
                    matches.update(k for k, rx in cues.items() if rx.search(text))
                found.update(matches)
                blocks.append({**base, "position": pos, "system_no": len(systems), "block": label,
                               "match": method, "chars": len(text), "bytes": len(text.encode()),
                               "sha256": sha(text), "lore": uids, "cues": sorted(matches),
                               "head": text.partition("\n")[0][:100]})
            state = "\n".join(engine)
            turn = re.search(r"\bturn (\d+)\b", state[:300])
            current = max((i for i, m in enumerate(messages) if m.get("role") == "user"), default=-1)
            history = [body(m) for m in messages[:max(current, 0)] if m.get("role") in ("assistant", "user")]
            last = body(messages[current]) if current >= 0 else ""
            model = res.get("model") or entry.get("model") or ""
            settings = {k: req[k] for k in SETTINGS if k in req}
            chain = identity.rpartition("/")[0] if step else identity
            earlier = previous.get((chain, role))
            previous[chain, role] = res.get("finish") or "unknown"
            chains[chain].append(role)
            calls.append({**base, "chain": chain, "model": model,
                          "provider": res.get("servedBy") or ("local" if model.startswith("local/") else "unknown"),
                          "finish": res.get("finish", ""), "empty": not (res.get("text") or "").strip(),
                          **{k: res.get(k) for k in ("ms", "input", "output", "tokens", "usd")},
                          "settings": encode(settings), "request_sha256": sha(encode(req)),
                          "layout": ",".join(m["role"] for m in messages),
                          "message_chars": [len(body(m)) for m in messages],
                          "message_sha256": [sha(body(m)) for m in messages],
                          "response_sha256": sha(res.get("text") or ""),
                          "chars": sum(len(body(m)) for m in messages), "system_count": len(systems),
                          "system_chars": sum(map(len, systems)), "system_sha256": sha(encode(systems)),
                          "engine_count": len(engine), "engine_chars": sum(map(len, engine)) if engine else None,
                          "turn": turn.group(1) if turn else "", "lore": lore,
                          "history_count": len(history) if role == "narrator" else None,
                          "history_chars": sum(map(len, history)) if role == "narrator" else None,
                          "latest_user_chars": len(last), "latest_user_sha256": sha(last),
                          "same_role_prior_finish": earlier,
                          "retry_message": bool(re.search(r"^Your (previous answer was empty|answer was not valid)", last)),
                          "cues": sorted(found)})
    if not calls:
        raise ValueError("journals contain no requests")
    by_role, by_run, by_block = defaultdict(list), defaultdict(lambda: defaultdict(list)), defaultdict(list)
    for call in calls:
        call["chain"] = ">".join(chains[call["chain"]])
        by_role[call["role"]].append(call)
        by_run[call["run"]][call["role"]].append(call)
    for block in blocks:
        by_block[block["role"], block["block"]].append(block)
    roles = {r: summary(g) for r, g in sorted(by_role.items())}
    result = {"journals": provenance, "references": references, "user": args.user,
              "markers": MARKERS, "overrides": overrides, "engine_cues": ENGINE_CUES,
              "custom_system_cues": custom, "roles": roles,
              "runs": {run: {role: summary(group) for role, group in sorted(groups.items())}
                       for run, groups in sorted(by_run.items())},
              "blocks": [{"role": r, "block": label, "count": len(g), "chars": stats(b["chars"] for b in g),
                          "variants": len({b["sha256"] for b in g}), "match": dict(Counter(b["match"] for b in g))}
                         for (r, label), g in sorted(by_block.items())]}
    coverage = [r for r in by_role.get("narrator", []) if r["engine_count"] != 1]
    result["narrator_without_unique_engine"] = [r["id"] for r in coverage]
    if coverage:
        print(f"warning: {len(coverage)} narrator calls lack a unique engine block; check --block", file=sys.stderr)
    unmatched = sum(b["match"] in ("partial", "unmatched") for b in blocks)
    if unmatched:
        print(f"warning: {unmatched} new or partial system blocks; review bloecke.tsv", file=sys.stderr)
    print("role\trequests\tinput tokens\toutput tokens\tmedian ms\tp90 ms\tlength\tempty")
    for role, s in roles.items():
        print(role, s["count"], s["input"].get("sum"), s["output"].get("sum"),
              s["ms"].get("p50"), s["ms"].get("p90"), s["finish"].get("length", 0), s["empty"], sep="\t")
    print("run\tnarrator\tno_new\texception\tone_group\twild\tgoes\tgoes+no_new")
    for run, groups in [*sorted(by_run.items()), ("TOTAL", by_role)]:
        group = groups.get("narrator", [])
        print(run, len(group), *(sum(k in r["cues"] for r in group)
                for k in ("no_new", "exception", "one_group", "wild", "goes")),
              sum({"no_new", "goes"}.issubset(r["cues"]) for r in group), sep="\t")
    if args.out:
        args.out.mkdir(exist_ok=True, parents=True)
        write_tsv(args.out / "anfragen.tsv", calls)
        write_tsv(args.out / "bloecke.tsv", blocks)
        usage = Counter(uid for r in calls for uid in set(r["lore"]))
        write_tsv(args.out / "lore.tsv", [
            {"uid": uid, "name": item.get("comment"), "constant": item.get("constant"),
             "keys": item.get("key"), "chars": len(text), "sha256": sha(text), "requests": usage[uid]}
            for uid, text, item in entries])
        (args.out / "versand.json").write_text(json.dumps(result, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("paths", type=Path, nargs="+", help="JSONL[.gz] file or root containing *.receipts[.gz]")
    parser.add_argument("--out", type=Path, help="directory for TSV and JSON evidence")
    parser.add_argument("--runs", help="comma-separated names of journal parent directories")
    parser.add_argument("--engine", type=Path, help="optional Avereth directory for preset, card and lore reference matching")
    parser.add_argument("--lorebook", type=Path, help="optional ST lorebook JSON, overrides --engine default")
    parser.add_argument("--user", default="Alaric", help="name substituted for {{user}} in references")
    parser.add_argument("--block", action="append", default=[], help="override system classification with label=regex, e.g. engine=^STATE")
    parser.add_argument("--cue", action="append", default=[], help="additional label=regex on system messages of any role")
    args = parser.parse_args()
    try:
        analyze(args)
    except (ValueError, KeyError, TypeError, OSError, EOFError, re.error) as error:
        parser.error(str(error))


if __name__ == "__main__":
    main()
