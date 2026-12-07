"""python3 messwerte.py ergebnisse-*.json. Summen über identische, vorab ausgewählte Eingaben.
Die drei M24-Ausgänge sind Alternativen. Auch Folgezüge aus verschiedenen Kampagnen sind kein einzelner Lauf.
"""
import json
import sys
from pathlib import Path
from collections import Counter

def measure(path):
    data = json.loads(path.read_text())
    rows = data["rows"]
    requests, inputs, outputs = Counter(), Counter(), Counter()
    measured_contexts = []
    next_requests = Counter()
    missing = Counter()
    for row in rows:
        cost = row["costs"]
        if cost["narratorBlock"] is not None:
            measured_contexts.append(cost["narratorBlock"])
        for call in cost["calls"]:
            role = call["purpose"]
            requests[role] += 1
            inputs[role] += call["input"]
            outputs[role] += call["output"]
            missing[role] += int(call["missing"])
        next_requests.update(c["purpose"] for c in row.get("next", {}).get("calls", []))
    return dict(sha=data["commit"], rows=len(rows), calls=requests, input_bytes=inputs,
                physical_output_bytes=outputs, missing_answers={k:v for k,v in missing.items() if v},
                narrator_blocks=len(measured_contexts), narrator_context_bytes=sum(measured_contexts),
                replayed_narration_bytes=sum(row["costs"]["prose"] for row in rows),
                next_turn_requests=next_requests)

if __name__ == "__main__":
    print(json.dumps({Path(p).stem:measure(Path(p)) for p in sys.argv[1:]}, indent=2))
