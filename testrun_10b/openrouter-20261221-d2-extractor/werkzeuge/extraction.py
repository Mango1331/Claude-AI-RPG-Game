#!/usr/bin/env python3
"""Offline, nur Standardbibliothek. Zeile je Segment und lokalem Schritt mit Extract-Beleg.
python3 extraction.py --root KAMPAGNEN --out extraction.tsv [Name[=letztesS] ...]
Auch vorläufige Belege. Ein fehlender Tape-Schritt bleibt als unlinked sichtbar.
Fortsetzung ab dem ersten lokalen Schritt ohne das schon gespeicherte Opening.
"""
import argparse
import csv
import gzip
import json
from collections import Counter, defaultdict
from pathlib import Path
from statistics import median


def file(folder, *names):
    return next((p for name in names for p in (folder / name, folder / (name + ".gz")) if p.is_file()), None)


def lines(path):
    if path:
        with (gzip.open if path.suffix == ".gz" else open)(path, "rt", encoding="utf-8-sig") as src:
            for no, line in enumerate(src, 1):
                if line.strip():
                    yield no, json.loads(line)


def receipts(folder):
    return file(folder, "tape.jsonl.gz.raw.jsonl.receipts", "tape.raw.jsonl.receipts", "tape.receipts")


def segment(folder, limit):
    grouped = defaultdict(list)
    for line, call in lines(receipts(folder)):
        if call["role"] != "extract":
            continue
        step = int(call["id"].rsplit("/", 2)[1])
        if limit is None or step <= limit:
            grouped[step].append((line, call))
    links = {}
    local = 0
    for _, step in lines(file(folder, "tape.jsonl")):
        if step["type"] != "step":
            continue
        local += 1
        if limit is not None and local > limit:
            break
        if local not in grouped:
            continue
        if [c["id"] for _, c in grouped[local]] != [c["id"] for c in step["calls"] if c["role"] == "extract"]:
            raise ValueError(f"{folder.name} S{local}: Tape und Belege weichen ab")
        patch = step["patch"]
        replies = []
        for m, msg in enumerate(patch["tail"], patch["from"]):
            events = msg.get("extra", {}).get("avereth", {}).get("events", [])
            result = [e for e in events if e["t"] in ("extract.applied", "extract.failed")]
            if result:
                replies.append((m, msg["mes"], events, result[-1]))
        if len(replies) == 1:
            links[local] = (step["inputs"], *replies[0])
        if local == limit:
            break
    if limit is not None and local < limit:
        raise ValueError(f"{folder.name}: nur {local} statt {limit} Schritte im Tape")
    for s, group in sorted(grouped.items()):
        numbers, calls = zip(*group)
        responses = [c["response"] for c in calls]
        first, req = responses[0], calls[0]["request"]
        inputs, m, story, events, result = links.get(s, ([], None, None, [], {}))
        d = result.get("d", {})
        row = dict(segment=folder.name, S=s, inputM=inputs, M=m, receiptLines=numbers,
                   result=result.get("t", "unlinked"), words=len(story.split()) if story is not None else None,
                   chars=len(story) if story is not None else None, calls=len(calls),
                   model=first.get("model"), provider=first.get("servedBy"), effort=req.get("reasoning_effort"),
                   finish=first.get("finish"), maxTokens=req.get("max_tokens"), inTokens=first.get("input"),
                   outTokens=first.get("output"), visibleChars=len(first.get("text") or ""),
                   systemChars=len(req["messages"][0]["content"]), firstMs=first.get("ms"),
                   totalMs=sum(x["ms"] for x in responses), nextMs=sum(x["ms"] for x in responses[1:]),
                   deltas=d.get("deltas"), rejected=d.get("rejected"),
                   more=[dict(finish=x.get("finish"), maxTokens=c["request"].get("max_tokens"),
                              systemChars=len(c["request"]["messages"][0]["content"]),
                              inTokens=x.get("input"), outTokens=x.get("output"), visibleChars=len(x.get("text") or ""))
                         for c, x in zip(calls[1:], responses[1:])],
                   events=Counter(e["t"] for e in events),
                   newIds=[e["d"]["entity"]["id"] for e in events if e["t"] == "entity.created"],
                   entered=[e["d"]["id"] for e in events if e["t"] == "scene.entered"],
                   rejectedReasons=[e["d"].get("reason") for e in events if e["t"] == "delta.rejected"])
        yield row


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--root", type=Path, required=True)
    parser.add_argument("--out", type=Path, required=True)
    parser.add_argument("segments", nargs="*")
    args = parser.parse_args()
    base = args.root / "kampagnen" if (args.root / "kampagnen").is_dir() else args.root
    choices = args.segments or sorted(p.name for p in base.iterdir() if p.is_dir() and receipts(p))
    rows = []
    for arg in choices:
        name, _, limit = arg.partition("=")
        if not receipts(base / name):
            parser.error(f"{name}: Belege fehlen")
        rows.extend(segment(base / name, int(limit) if limit else None))
    if not rows:
        parser.error("Keine Extract-Belege gefunden")
    args.out.parent.mkdir(parents=True, exist_ok=True)
    with args.out.open("w", newline="", encoding="utf-8") as dst:
        table = csv.writer(dst, delimiter="\t", lineterminator="\n")
        table.writerow(rows[0])
        for r in rows:
            table.writerow(json.dumps(v, ensure_ascii=False, separators=(",", ":"))
                           if isinstance(v, (list, tuple, dict)) else v for v in r.values())
    print("Schritte", len(rows), "Aufrufe", sum(r["calls"] for r in rows),
          "weitere ms", sum(r["nextMs"] for r in rows), dict(Counter(r["result"] for r in rows)))
    linked = [x for x in rows if x["M"] is not None]
    for name, select in (("Alle", lambda x: True), ("stop", lambda x: x["finish"] == "stop"),
                         ("length", lambda x: x["finish"] == "length"),
                         ("<300 Wörter", lambda x: x["words"] < 300), ("≥300 Wörter", lambda x: x["words"] >= 300)):
        group = [x for x in linked if select(x)]
        if group:
            print(name, "n", len(group), "length", sum(x["finish"] == "length" for x in group),
                  "leer", sum(x["visibleChars"] == 0 for x in group),
                  "Median", {key: median(r[key] for r in group) for key in ("words", "inTokens", "totalMs")})


if __name__ == "__main__":
    main()
