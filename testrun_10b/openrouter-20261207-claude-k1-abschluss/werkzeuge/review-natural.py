"""Re-run a fixed list of primary player-visible losses on both builds with original model answers."""
from pathlib import Path
import json,csv,subprocess
live=Path(__file__).resolve().parents[1]
src=live/'analysis/results-blind-main/opportunities.jsonl'
dest=live/'analysis'/'gegenproben';dest.mkdir(exist_ok=True)
rs=list(map(json.loads,src.open()));by={}
for v in rs:
 if 'C'==v['grade']:continue
 primary='dep:' not in v['markers'] and (v['grade']=='L' or any(m in v['markers'] for m in ['false:','protection:']))
 if primary:by.setdefault(v['id'],[]).append(v['turn'])
with (dest/'befunde.tsv').open('w') as stream:
 w=csv.writer(stream,delimiter='\t',lineterminator='\n');w.writerow(['Original','Eingabe','Zielstand','Praefix_vergleichbar','Gate','Weltfelder_geaendert','Nachgeforderte_Antworten','Unverbrauchte_Antworten','Fehler'])
 for rid,idx in by.items():
  run,=(live/'runs'/rid).glob('20*')
  for arm in ['A0','K0']:
   f=dest/(rid+'-auf-'+arm+'.jsonl')
   with f.open('w') as out:subprocess.run(['node',str(live/'harness/replay-original.mjs'),str(run),str(live/arm/'avereth-engine'),*map(str,idx)],check=True,stdout=out)
   data={r['turn']:r for r in map(json.loads,f.open())}
   for n in idx:
    r=data.get(n,{})
    w.writerow([rid,n,arm,r.get('comparablePrefix'),r.get('gate','kein gespeicherter Planner'),','.join(r.get('differences',[])),len(r.get('gaps',[])),len(r.get('unused',[])),r.get('error')])
