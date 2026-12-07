"""Fixed original prefixes, physical model answers, independent replay on each requested engine."""
import json, csv, subprocess, sys
from pathlib import Path
lab=Path(__file__).resolve().parents[2];hist=Path('/workspace/avereth-ab-20261207-codex')
dest=lab/'evidence'/'integration'/'originals';dest.mkdir(exist_ok=True)
cases={'B1-19018':[44,53,61,65,68,73,74,75,76,77,78], 'A0-19018-r1':[12,14,16,29,48,55],
       'A0-19014':[25,26,27,45,49,59,60,61,63], 'B0-19018':[16,37,49], 'A1-19015':[38,54,60],
       'B0-19015-r1':[37,58,59,60,79], 'B2-19018-folge':[6,7,8], 'B1-19018-folge':[37,41,44,61,62,70,78]}
for target in sys.argv[1:]:
 rows=[]
 for rid,turns in cases.items():
  run,=(hist/'runs'/rid).glob('20*');f=dest/(rid+'-auf-'+target+'.jsonl')
  with f.open('w') as stream:
   subprocess.run(['node',str(lab/'live/harness/replay-original.mjs'),str(run),str(lab/'live'/target/'avereth-engine'),*map(str,turns)],stdout=stream,check=True)
  replay={r['turn']:r for r in map(json.loads,f.open())}
  for t in turns:
   r=replay.get(t)
   rows.append([rid,t,target,'kein gespeicherter Planner' if not r else r['gate'],'' if not r else r['comparablePrefix'],'' if not r else r['exact'],'' if not r else ','.join(r['differences']),'' if not r else len(r['gaps']),'' if not r else len(r['unused'])])
 with (dest/(target+'.tsv')).open('w') as out:
  w=csv.writer(out,delimiter='\t',lineterminator='\n');w.writerow(['Original','Eingabe','Stand','Gate','Eingang_vergleichbar','Exakt','Geänderte_Felder','Fehlende_Antworten','Unverbrauchte_Antworten']);w.writerows(rows)
