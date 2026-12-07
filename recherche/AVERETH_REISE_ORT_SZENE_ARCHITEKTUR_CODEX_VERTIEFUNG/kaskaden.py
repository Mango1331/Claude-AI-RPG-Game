#!/usr/bin/env python3
"""Gezielter Originalbeleg für die 19 Entitätsverluste im User26-Gegenreview.

Aus einem Dokumentationscheckout mit den ABC2- und OPT-Archiven starten.
Ausgabe: JSON, eine Zeile je Trefferzug. Keine Provider, kein Replay.
"""
import json
import lzma
import sys
from pathlib import Path


def main(root):
    runs = ("openrouter-20261204-abc2-langlauf", "openrouter-20261205-opt-reise")
    paths = [path for run in runs for path in sorted((root / "testrun_10b" / run).glob("*/chat.jsonl.xz"))]
    for user in ("user-20261203-033638-284", "user-20261207-020724-286"):
        paths.append(root / "testrun_10b" / user / "originals" / "chat.jsonl")
    for path in paths:
        opener = lzma.open if path.suffix == ".xz" else open
        with opener(path, "rt", encoding="utf-8-sig") as file:
            messages = [row for line in file if line.strip() and "mes" in (row := json.loads(line))]
        turn = 0
        for index, message in enumerate(messages):
            if message["is_user"]:
                turn += 1
                continue
            record = message.get("extra", {}).get("avereth", {})
            rejected = [event["d"] for event in record.get("events", []) if event["t"] == "delta.rejected"]
            if any(row["item"].get("type") == "arrive" for row in rejected):
                continue
            lost = [row["item"] for row in rejected if row.get("rule") == "scene_context"
                    and row["item"].get("type") in {"person.new", "creature.new", "object.new"}]
            # Der eigene explizite Elternort (U26 M24) ist im Bezugsbericht separat gezählt.
            affected = [row for row in lost if row.get("scene") in (None, "here")]
            if not affected:
                continue
            raw = record.get("extraction", {}).get("raw") or {}
            moves = [event["d"]["at"] for event in record["events"] if event["t"] == "scene.moved"]
            arrivals = [d for d in raw.get("deltas", []) if d.get("type") == "arrive"]
            following = messages[index + 1:index + 3]
            next_record = following[1].get("extra", {}).get("avereth", {}) if len(following) > 1 else {}
            print(json.dumps({
                "source": str(path.relative_to(root)), "turn": turn, "message": index,
                "player": messages[index - 1]["mes"], "expected": raw.get("expected"),
                "arrive_seq": [d.get("seq") for d in arrivals], "moves": moves,
                "lost": [{k: d[k] for k in ("seq", "type", "ref", "role", "name", "at", "band", "holder")
                          if d.get(k) is not None} for d in affected], "end": record.get("end"),
                "next_player": following[0]["mes"] if following else None, "next_end": next_record.get("end")
            }, ensure_ascii=False))


if __name__ == "__main__":
    main(Path(sys.argv[1] if len(sys.argv) > 1 else ".").resolve())
