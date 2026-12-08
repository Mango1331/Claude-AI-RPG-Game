from pathlib import Path
import json,sys
b,a,lo,hi=sys.argv[1:5]
D=[json.loads(x) for x in (Path(b)/'state'/(a+'.jsonl')).read_text().splitlines()]
prev={}
def trim(n):return str(n).split('.')[-1]
for r in D[:int(hi)]:
 h=r['hud']['after'];q={}
 for qi,title,st in h['quests']:q[trim(qi)]=st
 fields={'Ort':trim(h['scene']),'NPC':[(trim(p['id']),p['label'],int(p['talk']),int(p['trade']),int(bool(p.get('attack')))) for p in h['people']],
  'Ziel':list(map(trim,h['attackTargets'])),'Geld':h['coin'],'Brett':h['board'],'Boden':[(o['name'],o['take']) for o in h['ground']],
  'Quest':q,'Besitz':[(o[1],o[2]) for o in h['held']],'Gruppe':h['party'],'Stufe':h['level'],'Kampf':h['combat']}
 dif=[]
 for k,v in fields.items():
  if k=='Quest' and k in prev: changed={qi:st for qi,st in v.items() if prev[k].get(qi)!=st}; gone=set(prev[k])-set(v);disp=str(changed)+(' weg '+str(list(gone)) if gone else '')
  else:disp=str(v)
  if prev.get(k)!=v:dif.append(k+' '+disp)
 if r['turn']>=int(lo):print(r['turn'],', '.join(dif) or '=', '| Min',r['hud']['playedMinutes'])
 prev=fields
