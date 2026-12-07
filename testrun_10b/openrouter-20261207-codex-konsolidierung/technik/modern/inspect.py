import collections, difflib, gzip, hashlib, json, statistics, sys
from pathlib import Path
C=collections.Counter
root=Path(sys.argv[1])
corpus=Path(sys.argv[2])/'tests/replay/modern'
tag=sys.argv[3]
original=Path(sys.argv[4])
def load(p):
 with open(p) as f:return json.load(f)
def cases(p):
 with open(p) as f:return {r['id']:r for r in map(json.loads,f)}
def prompts(p):
 groups=collections.defaultdict(list)
 with gzip.open(p,'rt') as f:
  for r in map(json.loads,f):groups[r['id']].append(r)
 return groups
def j(v):return json.dumps(v,ensure_ascii=False,separators=(',',':'),allow_nan=False)
def sh(v):return hashlib.sha256(v.encode('utf-8')).hexdigest()
def jslen(v):return len(v.encode('utf-16-le'))//2
def report(a,b):
 cut=0
 while cut<min(len(a),len(b)) and a[cut]==b[cut]:cut+=1
 tail=0
 while tail<min(len(a)-cut,len(b)-cut) and a[-tail-1]==b[-tail-1]:tail+=1
 return {'old':a[cut:len(a)-tail],'new':b[cut:len(b)-tail]}
def chunks(a,b):
 if a==b:return []
 if len(a)!=len(b) or any(set(x)!=set(y) or x['role']!=y['role'] for x,y in zip(a,b)):return [{'structure':True,'old_hash':sh(j(a)),'new_hash':sh(j(b))}]
 out=[]
 for ix,(x,y) in enumerate(zip(a,b)):
  if x==y:continue
  assert {k:v for k,v in x.items() if k!='content'}=={k:v for k,v in y.items() if k!='content'}
  old=x['content'].splitlines(keepends=True);new=y['content'].splitlines(keepends=True)
  for tag,i,k,m,n in difflib.SequenceMatcher(None,old,new,autojunk=False).get_opcodes():
   if tag=='equal':continue
   out.append({'role':x['role'],'slot':ix,**report(''.join(old[i:k]),''.join(new[m:n]))})
 return out
a=cases(original);b=cases(root/(tag+'.jsonl'))
pa=prompts(root/(tag+'-A-prompts.jsonl.gz'));pb=prompts(root/(tag+'-K-prompts.jsonl.gz'))
assert a.keys()==b.keys() and len(a)==298
ref=load(corpus.parent/'reference/modern.json')
assert all(v['entry']==ref['cases'][k] for k,v in a.items())
review=load(root/(tag+'-review.json'))['cases']
outputs,pattern,which,bycase,mask={}, {},collections.defaultdict(list),{},C()
nchars=collections.defaultdict(lambda:[[],[]])
labels=collections.defaultdict(list)
for k in a:
 for x,raw in [(a,pa),(b,pb)]:
  if not raw.get(k) and (k not in review or 'prompts' not in review[k]['fields']): continue
  assert all(sh(j(r['messages'])) == r['sha'] for r in raw[k]), k
  assert [(p['purpose'],p['sha']) for p in raw[k]]==list(map(tuple,x[k]['entry']['prompts'])),k
 for side,p in enumerate([pa[k],pb[k]]):
  for row in p:nchars[row['purpose']][side].append(row['js_chars'])
 fields=[f for f in a[k]['entry'] if a[k]['entry'][f]!=b[k]['entry'][f]]
 if not fields:continue
 assert review[k]['entry']==sh(j(b[k]['entry'])) and review[k]['fields']=={f:b[k]['entry'][f] for f in fields}
 mask[tuple(fields)]+=1
 if any(f!='prompts' for f in fields):outputs[k]={f:[a[k]['entry'][f],b[k]['entry'][f]] for f in fields if f!='prompts'}
 aa=pa[k];bb=pb[k]
 if [p['purpose'] for p in aa]!=[p['purpose'] for p in bb]:
  bycase[k]={'changed_calls':[[p['purpose'] for p in aa],[p['purpose'] for p in bb]]}
 else:
  bycase[k]=[]
  for x,y in zip(aa,bb):
   if x['sha']==y['sha']:continue
   p=x['purpose'];d=chunks(x['messages'],y['messages']); assert d
   ph=sh(j(d))[:18];pattern[ph]=d
   which[ph].append([k,p])
   bycase[k].append([p,ph,y['js_chars']-x['js_chars']])
assert set(review)==set(bycase)
def sha_size(x):
 return {'calls':len(x),'chars':sum(x),'min':min(x,default=0),'median':statistics.median(x) if x else 0,'max':max(x,default=0)}
sizes={p:{'control':sha_size(x),'candidate':sha_size(y),'difference':sum(y)-sum(x)} for p,(x,y) in nchars.items()}
source=load(corpus/'sources.json')
responses={};returned=collections.defaultdict(lambda:[[],[]])
for arm in source:
 with gzip.open(corpus/(arm+'.json.gz'),'rt') as f:r=json.load(f)
 for idx,ans in r['cases'].items():
  k=arm.split('20261127-')[1]+'#'+idx
  for side,rq in enumerate([pa[k],pb[k]]):
   for i,req in enumerate(p for p in rq if p['purpose']!='narrator'):
    if i < len(ans) and req['purpose']==ans[i]['purpose']:
     returned[req['purpose']][side].append(jslen(ans[i]['content']))
rsizes={p:{'control':sha_size(x),'candidate':sha_size(y),'difference':sum(y)-sum(x)} for p,(x,y) in returned.items()}
o={'reference':ref['sha'],'cases':len(a),'unchanged':len(a)-len(bycase),'fields':{','.join(k):v for k,v in mask.items()},'non_prompt':outputs,
 'changes':bycase,'patterns':{h:{'cases':which[h],'operations':p} for h,p in pattern.items()},'captured_requests':sizes,'captured_physical_responses':rsizes}
(root/(tag+'-inspected.json')).write_text(json.dumps(o,ensure_ascii=False,indent=1)+'\n')
print(json.dumps({k:o[k] for k in ['unchanged','fields','non_prompt','captured_requests']},ensure_ascii=False))
print('prompt patterns',[(h,len(which[h]),[(op.get('role'),len(op.get('old','')),len(op.get('new',''))) for op in p]) for h,p in pattern.items()])

