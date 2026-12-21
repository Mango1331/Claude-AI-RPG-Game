"""Count first actions separately from who started the fight. Read the actual sent context."""
from pathlib import Path
import csv, json, statistics, gzip, sys
from collections import Counter
m,base=map(Path,sys.argv[1:])
def entries(n):return list(csv.DictReader((m/(n+'.tsv')).open(),delimiter='\t'))
def read(p):
 with open(p) if p.exists() else gzip.open(str(p)+'.gz','rt') as f:return [json.loads(l)for l in f]
def emit(name,data):
 with (m/(name+'.tsv')).open('w') as f:
  w=csv.DictWriter(f,fieldnames=data[0].keys(),delimiter='\t',lineterminator='\n');w.writeheader()
  for row in data:w.writerow(row)
a=[];b=[];ledger={x['generation']:x for x in entries('ledger')}; scenes={(x['run'],x['S']):x for x in entries('szenen')}
for name,run in json.load(open(m/'campaigns.json')).items():
 seg=list(run['segments'])[-1]
 raw=read(base/seg/'tape.jsonl.gz.raw.jsonl')[1:]
 for i,msg in enumerate(raw):
  es=msg.get('extra',{}).get('avereth',{}).get('events',[])
  for e in es:
   if e['t']!='encounter.started':continue
   enc=e['d']['encounter']
   q=next(v['d']['outcome'] for v in es if v['t']=='outcome.recorded' and v['d']['outcome'].get('started'))
   r=q['records'][0]
   a.append(dict(run=name,M=i,fight=enc['id'],trigger='player' if msg.get('is_user') else 'reply',ambush=q['started']['ambush'],order=q['started']['order'],first=r['actor'],side=enc['combatants'][r['actor']]['side'],kind=r['kind'],target=r.get('target','')))
 for seg in run['segments']:
  for x in read(base/seg/'tape.jsonl.gz.raw.jsonl.receipts'):
   if x['role']!='narrator':continue
   l=ledger[x['response']['generation']]
   turn=scenes[name,l['S']]
   messages=x['request']['messages']
   frames=[t['content'] for t in messages if t['role']=='system' and t['content'].startswith('[AVERETH ENGINE')]
   assert len(frames)==1
   frame=frames[0]
   envelope=next((' | '.join(part.splitlines()[1:]) for part in frame.split('\n\n') if part.startswith('WORLD ENVELOPE')),'')
   b.append(dict(run=name,S=l['S'],segment=seg,localS=l['segmentS'],M=turn['M'],pulse=turn['pulse'],exposure=turn['exposure'],chars=len(frame),populations='ESTABLISHED WORLD POPULATIONS' in frame,country='WILD COUNTRY' in frame,blocked='Nobody new in this reply attacks' in frame,local='LOCAL INITIATIVE' in frame,envelope=envelope))
emit('initiative',a);emit('regie',b)
print(len(a),Counter((r['trigger'],r['side'],r['ambush'])for r in a))
print(len(b),{k:sum(r[k]for r in b)for k in ('populations','country','blocked','local')})
e=[r for r in entries('extraction') if int(r['systemChars'])==19127]
print('H',len(e),*[statistics.median(int(r[k])for r in e)for k in ('inTokens','outTokens','totalMs')],max(int(r['totalMs']) for r in e))
