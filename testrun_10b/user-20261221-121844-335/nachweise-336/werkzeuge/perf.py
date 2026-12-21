from data import *
from statistics import median,mean
import csv
rows=[]
for run,ch in [('U40',b),('U41',a)]:
 subset=[]
 for i,m in enumerate(ch):
  rec=m.get('extra',{}).get('avereth',{})
  if not(n:=rec.get('narration')):continue
  x=rec['extraction'];k=m.get('extra',{})
  row=dict(run=run,i=i,n=n['ms'],x=x['ms'],status=x['status'],est=n['context']['tokens'],chars=len(m['mes'].encode('utf-16-le'))//2,ttft=k.get('time_to_first_token',''),x_prompt=x['llm'][0].get('prompt',0))
  rows.append(row);subset.append(row)
 for key in ['n','x','est','chars','x_prompt']:
  vs=[r[key]for r in subset if r[key]];print(run,key,len(vs),min(vs),median(vs),round(mean(vs),2),max(vs),sum(vs))
 print('n-fast',median([r['n']for r in subset if r['n']<60000]),'x-success',median([r['x']for r in subset if r['status']=='applied']))
 print(sorted([(r['n'],r['i'],r['ttft']) for r in subset],reverse=True)[:3])
print([(z['i'],z['n'],z['ttft']) for z in subset])
calls=json.load(open('requests.json'))
table=[]
for no,q in enumerate(calls,1):
 assert q['low']
 role=q['role']; msgs=q['messages']
 i=subset[sum(t['role']==role for t in calls[:no-1])]['i'] if role!='aux' else None
 if role=='N' and q['reply']: assert a[i]['mes'].strip()==q['reply'].strip()
 if role=='X' and q['reply']: assert r(i)['extraction']['llm'][0]['prompt']==q['usage'][0]
 row=dict(call=no,role=role,i=i or '-',stream=int(q['stream']),parts=len(msgs),units=sum(len(v.encode('utf-16-le'))//2 for v in msgs),input=(q['usage']or['-'])[0],output=(q['usage']or[0,'-'])[1],duplicates=len([m for m in msgs if m.strip() and len(m)>90])-len({m for m in msgs if m.strip() and len(m)>90}),hash=hashlib.sha256(json.dumps([q['roles'],msgs],ensure_ascii=False).encode()).hexdigest())
 table.append(row)
print('duplicates',sum(t['duplicates'] for t in table),len(set(t['hash']for t in table)))
for role in ['N','X']:
 for key in ['units','input','output']:
  vs=[r[key]for r in table if r['role']==role and r[key]!='-'];print(role,key,len(vs),min(vs),median(vs),max(vs))
for name,vs in [('profile',rows),('calls',table)]:
 with open(name+'.tsv','w') as f:
  w=csv.DictWriter(f,fieldnames=vs[0],delimiter='\t',lineterminator='\n');w.writeheader();w.writerows(vs)
from datetime import datetime
with open('host.tsv','w') as f:
 w=csv.writer(f,delimiter='\t',lineterminator='\n');w.writerow(['run','i','engine_ms','fold_ms','folds','st_ms','st_minus_n'])
 for run,ch in [('U40',b),('U41',a)]:
  engine=[];fold=[];diff=[]
  for i,m in enumerate(ch):
   rec=m.get('extra',{}).get('avereth',{})
   perf=rec.get('perf',{});n=rec.get('narration',{})
   if not(perf or n):continue
   if 'engine_ms' in perf:engine.append(perf['engine_ms'])
   if 'fold_ms' in perf:fold.append(perf['fold_ms'])
   gen=gap='-'
   if n:
    gen=round((datetime.fromisoformat(m['gen_finished'])-datetime.fromisoformat(m['gen_started'])).total_seconds()*1000)
    gap=gen-n['ms'];diff.append(gap)
   w.writerow([run,i,*[perf.get(k,'') for k in ('engine_ms','fold_ms','folds')],gen,gap])
  print(run,'Engine/Fold/ST minus N:',[(len(v),median(v),max(v))for v in [engine,fold,diff]])
