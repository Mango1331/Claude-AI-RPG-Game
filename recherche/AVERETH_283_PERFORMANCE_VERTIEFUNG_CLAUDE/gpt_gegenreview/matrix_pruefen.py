"""Liest die Rohzeilen von Matrix 2 und der Backup-Gegenprobe; keine Host- oder Modellaufrufe."""
from pathlib import Path
from statistics import mean
import json

root = Path(__file__).resolve().parents[1] / "rohdaten" / "prototyp"
reference = {(r["chat"], r["route"]): r for r in json.loads((root / "m2_tabelle.json").read_text())}
summary = {"matrix_turns": 0, "backup_turns": 0, "network_deviations": [], "backup_comparison_ms": {}}
backup = {}
for path in sorted([*root.glob("m2_*_*.json"), *root.glob("bk_*_*.json")]):
    series, variant, route = path.stem.split("_")
    delay = 7100 if route == "schnell" else 18000
    for row in json.loads(path.read_text())["rows"]:
        turns = row["turns"]
        summary["matrix_turns" if series == "m2" else "backup_turns"] += len(turns)
        assert all([c["purpose"] for c in t["calls"]] == ["plan", "narrator", "extract"] for t in turns)
        assert all(t["extraction"] == "applied" and len(t["world"]) == 1 for t in turns)
        wall = mean(t["wall_ms"] for t in turns)
        if series == "m2":
            cell = reference[row["label"], route]
            col = "heute" if variant == "orig" else "k1k2"
            assert (cell[col + "_ms"], cell["host_" + col + "_ms"], cell["zuege"][variant]) == (round(wall), round(wall) - delay, len(turns))
        else:
            backup.setdefault(row["label"], {})[variant] = wall
        for n,t in enumerate(turns, 1):
            saves = [x for x in t["chat_requests"] if x["api"] == "save"]
            gets = [x for x in t["chat_requests"] if x["api"] == "get"]
            assert (len(saves), len(gets)) == (t["saves"], t["gets"])
            if (len(saves),len(gets)) != (5,10):
                completion = t["world"][0]["after_click_ms"]
                summary["network_deviations"].append({"series":path.stem, "chat":row["label"], "turn":n, "save_requests":len(saves), "get_requests":len(gets), "ui_after_completion_ms":t["wall_ms"]-completion, "last_save_request_after_completion_ms":saves[-1]["after_click_ms"]-completion})
for label, pair in backup.items():
    summary["backup_comparison_ms"][label] = {**pair,"difference":pair["orig"]-pair["paket12"],"gain_percent":round(100*(1-pair["paket12"]/pair["orig"]),1)}
print(json.dumps(summary,ensure_ascii=False,indent=2))
