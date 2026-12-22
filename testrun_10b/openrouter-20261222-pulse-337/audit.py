from pathlib import Path
import gzip,sys,json
for k in sys.argv[1:]:
 a=[json.loads(l)for l in gzip.open('live/'+k+'/chat.jsonl.gz')]
 for i in range(5,len(a),2):
  es=[e for m in a[i:i+2] for e in m.get('extra',{}).get('avereth',{}).get('events',[])]
  h=next((e['d'].get('outcome',e['d']).get('auth',{}).get('pulse',{})for e in es if e['t']=='outcome.recorded'),{})
  print(k,i,' '.join(str(h.get(key,'-'))for key in ['exposure','reason','open','kind','halt','interrupt']),a[i]['mes'][:92])
  for e in es:
   t=e['t'];d=e['d']
   if t in ['place.created','scene.moved','thread.set','check.recorded','object.created','scene.entered','time.advanced','delta.rejected','cmd.resolved','entity.created','encounter.started','pulse.rolled','place.updated','thread.updated','object.updated','quest.offered','intent.set']:
    print(' ',t, d.get('rule') if t=='delta.rejected' else (d.get(t.split('.')[0],{}).get('id') if t in ['object.created','place.created','entity.created'] else str(d)[:94]))
  if i+1<len(a): print(a[i+1]['mes'][-260:])
