#!/usr/bin/env python3
"""Offline. Die ersten beiden Erzählungen der acht Piloten, M6 und M8.
python3 ankunft.py --root KAMPAGNEN --out ankunft.tsv
Jede Zeile enthält einen tatsächlich versandten und anschließend angezeigten Zug.
Ausgewertet werden nur die namentlich aufgelisteten, abgeschlossenen Segmente.
"""
import argparse
import csv
import gzip
import json
from pathlib import Path

PILOTS = "Rain Regen Shower Moss Brook Bach Ford River Heath Grove".split()


def read(folder, name):
    path = folder / name
    if not path.exists():
        path = folder / (name + ".gz")
    with (gzip.open if path.suffix == ".gz" else open)(path, "rt", encoding="utf-8-sig") as src:
        for i, line in enumerate(src, 1):
            if line.strip():
                yield i, json.loads(line)


def evidence(folder):
    base = "tape.jsonl.gz"
    tape = [item for _, item in read(folder, base)]
    raw = [item for _, item in read(folder, base + ".raw.jsonl")]
    assert "chat_metadata" in raw.pop(0)
    calls = {item["id"]: (i, item) for i, item in read(folder, base + ".raw.jsonl.receipts")}
    steps = [s for s in tape if s["type"] == "step"]
    for input_m in (5, 7):
        m = input_m + 1
        (s,) = [i for i, step in enumerate(steps, 1) if input_m in step["inputs"]]
        step, after = steps[s-1], steps[s]
        replies = step["patch"]
        assert raw[m]["mes"] == replies["tail"][m - replies["from"]]["mes"]
        def get(role, row=step):
            (item,) = [c for c in row["calls"] if c["role"] == role]
            return calls[item["id"]]
        n, narrator = get("narrator")
        ex, extractor = get("extract")
        p, player = get("player", after)
        screen = json.loads(player["request"]["messages"][-1]["content"])["screen"]
        assert screen["panel"] == step["visible"]["panel"]
        assert " ".join(raw[m]["mes"].split()) in " ".join(screen["chat"][-1].split())
        # Only the immediate scene cards of these pilots. A Present-list can be longer.
        labels = [x["label"] for x in screen["controls"]]
        start = next(i+1 for i, text in enumerate(labels) if text.startswith("Alaric\n"))
        cards = labels[start:labels.index("Stealth", start)]
        present = next((int(l.split("·")[1]) for l in labels if l.startswith("Present · ")), 0)
        next_actions = []
        if m == 6:
            for other in steps[s:]:
                row = other["action"]
                next_actions.append(row.get("label") or row.get("text"))
                if 7 in other["inputs"]:
                    break
        system = [x["content"] for x in narrator["request"]["messages"] if x["role"] == "system"]
        (engine,) = [t for t in system if t.lstrip().startswith("[AVERETH ENGINE")]
        revision = next(l for block in system for l in block.splitlines() if l.startswith("Contract revision:"))
        cues = [l for l in engine.splitlines() if l.startswith(("THE ROAD", "WILD COUNTRY", "Cast —",
                "PULSE", "STILL HERE (PULSE)", "Alderwatch countryside:", "Mossback Rise:", "HERE NOW"))
                or " background fauna " in l]
        inp, reply = [x["extra"]["avereth"] for x in raw[input_m:m+1]]
        pulse = next(e["d"]["outcome"]["auth"]["pulse"] for e in inp["events"] if e["t"] == "outcome.recorded")
        def data(kind):
            return [e["d"] for e in reply["events"] if e["t"] == kind]
        extracted = reply["extraction"]
        deltas = extracted["raw"]["deltas"]
        animals = [{k: d.get(k) for k in ("ref", "species", "count", "present", "threat")} for d in deltas if d["type"] == "creature.new"]
        persons = [{k: d.get(k) for k in ("ref", "role", "name", "here", "count", "threat")} for d in deltas if d["type"] == "person"]
        templates = {row["entity"]["id"]: row["entity"].get("template") for row in data("entity.created")
                     if row["entity"]["kind"] == "npc"}
        facts = [f["fact"] for f in data("fact.asserted")]
        yield dict(run=folder.name, revision=revision.split(": ",1)[1], seed=tape[0]["campaign"]["seed"],
            S=s, inputM=input_m, M=m, input=raw[input_m]["mes"], narratorLine=n, extractLine=ex, nextPlayerLine=p,
            exposure=pulse["exposure"], rolled=pulse["rolled"], roll=pulse.get("roll"), p=pulse.get("p"),
            open=pulse.get("open"), reason=pulse.get("reason"), kind=pulse.get("kind"), halt=pulse.get("halt"),
            family=(pulse.get("encounter") or {}).get("family"), wild=any(l.startswith("WILD COUNTRY") for l in cues),
            animals=animals, background=[f["o"] for f in facts if f["p"] == "background_fauna"],
            entered=[d["id"] for d in data("scene.entered")], cards=cards, nCards=len(cards), present=present,
            created=[d["entity"]["id"] for d in data("entity.created")], positions=data("scene.position"),
            persons=persons, npcTemplatesAtCreation=templates, throughM7=next_actions,
            fight=[d["encounter"]["id"] for d in data("encounter.started")],
            places=[d["place"]["name"] for d in data("place.created")], moved=data("scene.moved"),
            time=sum(d["minutes"] for d in data("time.advanced")), objects=[d["object"] for d in data("object.created")],
            threads=[d["thread"]["text"] for d in data("thread.set")],
            finish=extractor["response"]["finish"], partial=bool(extracted.get("partial")),
            rejected=[dict(rule=d["rule"], reason=d["reason"]) for d in data("delta.rejected")],
            cues=cues, screenText=screen["chat"][-1], facts=facts,
            extractText=extractor["response"]["text"], pulse=pulse, controls=labels)


def cell(value):
    if isinstance(value, (list, dict, bool)):
        return json.dumps(value, ensure_ascii=False, separators=(",", ":"))
    return value.replace("\t", " ").replace("\r", "").replace("\n", " ↵ ") if isinstance(value, str) else value


if __name__ == "__main__":
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("--root", type=Path, required=True)
    cli.add_argument("--out", type=Path, required=True)
    args = cli.parse_args()
    base = args.root / "kampagnen" if (args.root / "kampagnen").is_dir() else args.root
    rows = []
    for name in PILOTS:
        if (base / name / "done").is_file():
            rows.extend(evidence(base / name))
        else:
            print("Nicht enthalten (kein done):", name)
    if not rows:
        cli.error("Keine abgeschlossenen Piloten gefunden")
    with args.out.open("w", newline="", encoding="utf-8") as dst:
        table = csv.writer(dst, delimiter="\t", lineterminator="\n")
        table.writerow(rows[0])
        for row in rows:
            table.writerow([cell(value) for value in row.values()])
            print(row["run"], "S", row["S"], "M", row["M"], "Karten", row["nCards"],
                  "Present", row["present"], "PULSE", row["kind"] or row["reason"] or "closed")
