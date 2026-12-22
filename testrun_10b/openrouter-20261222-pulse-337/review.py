import gzip,json
from collections import Counter
for k in 'a1 b1 a2 a2e b2 a3 b3'.split():
 a=[json.loads(l)for l in gzip.open('live/'+k+'/chat.jsonl.gz')]
 for i in range(9 if k in ['a2e','a3','b3']else 5,len(a)-1,2):
  es=[e for m in a[i:i+2]for e in m.get('extra',{}).get('avereth',{}).get('events',[])]
  h=next((e['d'].get('outcome',e['d']).get('auth',{}).get('pulse',{})for e in es if e['t']=='outcome.recorded'),{})
  print(k,i,h.get('kind')or h.get('reason')or h.get('exposure'),[e['d']['rule']for e in es if e['t']=='delta.rejected'])
  print('  ',' '.join(str(d.get('id',d.get('name',d.get('text','?')))) for e in es if e['t'] in ['place.created','scene.entered','thread.set','object.created','feature.set'] for d in [e['d'].get(e['t'].split('.')[0],e['d'])]))
