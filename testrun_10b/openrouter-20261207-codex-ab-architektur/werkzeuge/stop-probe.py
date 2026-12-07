"""Exactly replay each turn with a local stop or several arrivals, then drop only stop in X, leaving choices and chronology intact."""
import json,subprocess
from pathlib import Path
lab=Path(__file__).resolve().parent.parent;dest=lab/'analysis'/'bindung-gegenprobe';dest.mkdir(exist_ok=True)
summary=[]
for group in ['blind-opt','blind-visit']:
 f=lab/'analysis'/group/'key.revealed.json'
 if not f.exists():continue
 for alias,rid in json.loads(f.read_text()).items():
  if not rid.startswith('B'):continue
  root,=(lab/'runs'/rid).glob('20*');v=json.loads((root/'visits.json').read_text())
  selected={r['turn'] for r in v['localRows'] if r['stop'] is not None or r['arrives']>=2}
  selected.update(x['turn'] for x in v['rawProvidedAcrossAllAttempts'])
  if not selected:continue
  for tag,flags in [('mit',[]),('ohne',['--without-stop'])]:
   target=dest/(rid+'-'+tag+'.jsonl')
   with target.open('w') as stream:subprocess.run(['node',str(lab/'harness/replay-original.mjs'),str(root),str(lab/rid[:2]/'avereth-engine'),*flags,*map(str,sorted(selected))],check=True,stdout=stream)
  read=lambda tag:{r['turn']:r for r in map(json.loads,(dest/(rid+'-'+tag+'.jsonl')).open())}
  mit,ohne=read('mit'),read('ohne')
  for i in sorted(selected):
   if i not in mit:summary.append({'gruppe':group,'id':rid,'alias':alias,'turn':i,'notReplayed':'original has no recorded planner completion'});continue
   a,b=mit[i],ohne[i]
   summary.append({'gruppe':group,'id':rid,'alias':alias,'turn':i,'mitExakt':a['exact'],'gleicheProjektion':a['replayHash']==b['replayHash'],'unterschied':b['differences'],'ohneLuecke':not b['gaps'] and not b['unused'],'wirkungMit':a['record']['effects'],'wirkungOhne':b['replay']['effects'] if b['replay'] else None})
(dest/'uebersicht.json').write_text(json.dumps(summary,ensure_ascii=False,indent=1)+'\n')
