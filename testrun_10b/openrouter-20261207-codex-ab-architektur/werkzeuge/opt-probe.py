from pathlib import Path
import subprocess,json
lab=Path(__file__).resolve().parent.parent; data=lab/'analysis';group=data/'blind-opt'
ids=json.loads((group/'key.revealed.json').read_text())
turns={'R01':[43,44,45,54,59,71,75], 'R02':[32,34,35,40,41,44,45,48,49,53,55,56,57,58,61,65,68,72,73,74,75,76,77,78], 'R03':[6,9,10,15,32,38,53,54,56,60], 'R04':[8,10,18,20,29,30,31,34]}
out=data/'replays-gegenprobe';out.mkdir(exist_ok=True);summary=[]
for alias,ii in turns.items():
 rid=ids[alias];arm=rid[:2];root,=(lab/'runs'/rid).glob('20*')
 for target in [arm,'A1' if arm=='B1' else 'B1']:
  file=out/(rid+'-auf-'+target+'.jsonl')
  with file.open('w') as f:subprocess.run(['node',str(lab/'harness/replay-original.mjs'),str(root),str(lab/target/'avereth-engine'),*(['--portable'] if target=='A1' and target!=arm else []),*map(str,ii)],stdout=f,check=True)
  replay={r['turn']:r for r in map(json.loads,file.open())}
  for i in ii:
   r=replay.get(i)
   summary.append([rid,alias,i,target,r['gate'] if r else 'kein gespeicherter Planner',r['exact'] if r else '',r['comparablePrefix'] if r else '',','.join(r['differences']) if r else '',len(r['gaps']) if r else '',len(r['unused']) if r else ''])
(out/'uebersicht.tsv').write_text('Lauf\tAlias\tEingabe\tZielstand\tGate\tExakt\tPraefix_gleich\tAbweichende_Felder\tFehlende_Antworten\tUnverbrauchte_Antworten\n'+''.join('\t'.join(map(str,s))+'\n' for s in summary))
