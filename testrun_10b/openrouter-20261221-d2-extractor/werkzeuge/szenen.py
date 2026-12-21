"""One row for every real player input. Record the PULSE permission and combat trigger separately."""
import csv,sys,gzip,json
from pathlib import Path
from collections import Counter
m,base=map(Path,sys.argv[1:])
def entries(n):return list(csv.DictReader((m/(n+'.tsv')).open(),delimiter='\t'))
def read(p):
 with open(p) if p.exists() else gzip.open(str(p)+'.gz','rt') as f:return [json.loads(l)for l in f]
def emit(name,data):
 with (m/(name+'.tsv')).open('w') as f:
  w=csv.DictWriter(f,fieldnames=data[0].keys(),delimiter='\t',lineterminator='\n');w.writeheader()
  for row in data:w.writerow({k:json.dumps(v,ensure_ascii=False,separators=(',',':')) if isinstance(v,(list,dict)) else v for k,v in row.items()})
acts={(a['run'],a['S']):a for a in entries('actions')}
allrows=[]; reports=[]
for name,run in json.load(open(m/'campaigns.json')).items():
 seg=list(run['segments'])[-1]
 raw=read(base/seg/'tape.jsonl.gz.raw.jsonl')[1:]
 assert len(raw)==run['messages']
 rows=[i for i in entries('inputs') if i['run']==name]
 for j,x in enumerate(rows):
  a=acts[name,x['S']];start=int(x['M']);stop=int(rows[j+1]['M']) if j+1<len(rows) else len(raw)
  assert raw[start]['is_user']
  es=[]; ex=[]; rej=[]; initiator=[];pulse={}
  ref=dict(run=name,S=x['S'],segment=a['segment'],localS=a['segmentS'],M=start)
  for i in range(start,stop):
   t=raw[i].get('extra',{}).get('avereth',{})
   for e in t.get('events',[]):
    if e['t']=='outcome.recorded':
     q=e['d']['outcome'].get('auth',{}).get('pulse')
     if q:pulse=q
    if e['t']=='encounter.started':initiator.append([i,'player input' if raw[i].get('is_user') else 'reply'])
    es.append(e)
   rej+=t.get('rejected',[])
   if t.get('extraction'):
    e=t['extraction'];ex.append(i)
    reports.append(dict(**ref,replyM=i,state=e['status'],partial=e.get('partial',False),emergency=e.get('emergency',False),cut=e.get('cut'),dropped=e.get('dropped'),missing=e.get('missing'),rejected=t.get('rejected',[]),corrections=t.get('corrections',[])))
  allrows.append(dict(**ref,to=x['to'],kind=x['kind'],input=x['input'],pulse=x['pulse'],open=pulse.get('open'),exposure=pulse.get('exposure'),local=pulse.get('localInitiative'),sought=pulse.get('sought'),hunts=pulse.get('hunts'),born=[e['d']['entity']['id']for e in es if e['t']=='entity.created'],entered=[e['d'].get('id') for e in es if e['t']=='scene.entered'],reasons=[r.get('rule')for r in rej],extractM=ex,start=initiator,starts=x['starts'],ends=x['ends']))
emit('szenen',allrows);emit('uebernahme',reports)
print(len(allrows),'turns',len(reports),'reports',Counter((r['state'],r['partial'])for r in reports))
