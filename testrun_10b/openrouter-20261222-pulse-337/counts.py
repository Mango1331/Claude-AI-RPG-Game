from pathlib import Path
import gzip,json,statistics,csv,hashlib
from decimal import Decimal as D
from collections import Counter
root=Path('live')
def read(p):return json.loads(p.read_bytes())
def load(k):return [json.loads(l)for l in gzip.open(root/k/'chat.jsonl.gz')]
assert not list(root.glob('*/*.pending'))
rows=[]
for k in ['a1','b1','a2','a2e','b2','a3','b3']:
 run=read(root/k/'run.json')
 a=load(k)
 assert (k=='a2' or run['reload']) and len(a)==run['messages']
 if k[0]=='b':assert read(root/('a'+k[1])/'run.json')['start']==run['start']
 ev=[m.get('extra',{}).get('avereth',{}).get('events',[])for m in a[int(run['k'])+1:]]
 assert ev==run['events']
 print(k,run['source'][:8],run['start'][:10],len(ev)//2,Counter(e['d']['rule']for m in ev for e in m if e['t']=='delta.rejected'))
 for i in range(1,1+len(list((root/k).glob('*.charge')))):
  p=root/k/str(i);r=read(p.with_suffix('.json'));o=r['response'];u=o['usage']
  assert D(str(u['cost']))==D(p.with_suffix('.charge').read_text())
  rows.append(dict(run=k,i=i,role=r['role'],provider=o['provider'],start=r['start'],end=r['end'],ms=r['ms'],prompt=u['prompt_tokens'],output=u['completion_tokens'],reason=u['completion_tokens_details']['reasoning_tokens'],cost=D(str(u['cost'])),reserved=r['reserved'],before=r['spent_before']))
rows.sort(key=lambda r:r['start'])
money=D('.034')
for i,r in enumerate(rows):
 assert not i or rows[i-1]['end']<=r['start']
 assert money==D(r['before']) and money+D(r['reserved'])<=1
 money+=r['cost']
with open('kosten.csv','w') as f:
 w=csv.DictWriter(f,fieldnames=rows[0],lineterminator='\n');w.writeheader();w.writerows(rows)
for term in ['a1','b1','a2','b2','a3','b3','a','b','']:
 for role in ([''] if len(term)!=1 else ['','plan','extract','narrator']):
  a=[r for r in rows if r['run'].startswith(term) and (not role or r['role']==role)]
  if a:print(term,role,len(a),*[sum(r[key]for r in a)for key in ['prompt','output','reason','ms','cost']],statistics.median(r['ms']for r in a),Counter(r['provider']for r in a))
print('Upper bound',money,'key diff',D(str(read(root/'settled.json')['usage']))-D(str(read(root/'before.json')['usage'])))
