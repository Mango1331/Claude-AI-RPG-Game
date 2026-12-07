"""Compare B2 and B3 with the very same stored campaigns, including incomplete calls."""
from pathlib import Path
import csv
import json
import subprocess

lab = Path(__file__).resolve().parent.parent
analysis = lab / 'analysis'
out = analysis / 'replays-B3'
out.mkdir(exist_ok=True)
originals = json.loads((analysis / 'blind-main/key.revealed.json').read_text())
cases = json.loads((analysis / 'replay-cases.json').read_text())
runs = {originals[alias]: turns for alias, turns in cases.items()}
for cohort in ['blind-opt', 'blind-visit']:
    for run in json.loads((analysis / cohort / 'key.revealed.json').read_text()).values():
        runs[run] = []

with (out / 'uebersicht.tsv').open('w') as stream:
    writer = csv.writer(stream, delimiter='\t', lineterminator='\n')
    writer.writerow(['Lauf','Eingabe','B2_Praefixgleich','B3_Praefixgleich','B2_exakt_zum_Original',
                     'B3_exakt_zum_Original','Identische_Projektion_B2_B3','Andere_Projektionsfelder',
                     'Identischer_Antwortverbrauch','Lücken_B2','Lücken_B3','Unverbraucht_B2','Unverbraucht_B3'])
    for run, selected in runs.items():
        folder, = (lab / 'runs' / run).glob('20*')
        records = []
        for arm in ['B2','B3']:
            file = out / (run + '-auf-' + arm + '.jsonl')
            with file.open('w') as log:
                subprocess.run(['node', str(lab / 'harness/replay-original.mjs'), str(folder),
                                str(lab / arm / 'avereth-engine'), *map(str,selected)], stdout=log,check=True)
            records.append({r['turn']:r for r in map(json.loads,file.open())})
        a, b = records
        assert a.keys() == b.keys(), run
        for turn, left in a.items():
            right = b[turn]
            assert left['originalHash'] == right['originalHash'], (run,turn)
            delta = [key for key,v in (left['replay'] or {}).items() if v != (right['replay'] or {}).get(key)]
            equal = left['replayHash'] == right['replayHash']
            assert equal == (not delta), (run, turn, delta)
            writer.writerow([run,turn,left['comparablePrefix'],right['comparablePrefix'],left['exact'],right['exact'],
                             equal,','.join(delta),all(left[k]==right[k] for k in ['used','gaps','unused']),
                             len(left['gaps']),len(right['gaps']),len(left['unused']),len(right['unused'])])
