from pathlib import Path as P
import csv,gzip,json,collections as C,re,hashlib
from decimal import Decimal as D
def read(f):return json.loads(P(f).read_text())
def gz(f):return list(map(json.loads,gzip.open(f)))
def tsv(f):return list(csv.DictReader(open(f),delimiter='\t'))
ledger=tsv('auswertung/ledger.tsv')
assert len(set(x['generation']for x in ledger))==len(ledger)
budget=read('KOSTEN.json')
assert sum(D(x['usd']) for x in ledger)==D(str(budget['knownUsd']))
assert D(str(budget['knownUsd']))+D(str(budget['reservesUsd']))<=D('1.98')
for n,(a,b) in read('segments.json').items():
 d=P('kampagnen')/n;out=P('auswertung')/n
 doc=read(out/'stats.json')
 raw=gz(d/'b.chat.jsonl.gz')[1:]
 prior=gz(d/(a+'.chat.jsonl.gz'))[1:]
 restored=gz(d/'b.opened.raw.gz')[1:]
 assert raw==gz(out/'chat.original.jsonl.gz')[1:]
 assert len(prior)==len(restored)
 def events(m):return m.get('extra',{}).get('avereth',{}).get('events',[])
 for i,m in enumerate(restored):
  assert raw[i]['mes']==prior[i]['mes']==m['mes']
  assert events(m)==events(raw[i])
  if i<len(prior)-1:assert events(m)==events(prior[i])
 assert prior[-1]['extra']['avereth']['extraction']['status']=='pending'
 assert restored[-1]['extra']['avereth']['extraction']['status']=='applied'
 exported=json.load(gzip.open(out/'events.json.gz'))
 assert {r['i']:r['events']for r in exported}=={i:events(m) for i,m in enumerate(raw) if events(m)}
 assert sum(bool(m['is_user']) for m in raw)==doc['inputs']
 assert not doc['prefixIssues']
 assert read(d/'b.audit.json')['report']['complete']
 tags=C.Counter(e['t']for m in raw for e in events(m))
 assert not any(t.startswith(('quest.','guild.')) for t in tags)
 assert not any(re.search(r'\b(quests|guild|board)\b',x['label'],re.I)for x in tsv(out/'steps.tsv'))
 print(n,len(raw),sum(tags.values()),'events',len(exported),'rows')
 print('Combat XP',sum(e['d']['amount'] for m in raw for e in events(m) if e['t']=='xp.changed'))
 print('transactions',tags['transaction.completed'],'rejections',tags['delta.rejected'])
 stats=C.Counter()
 for seg,f in [('A',a),('B',b)]:
  r=read(d/(f+'.replay.json'))
  print(seg,len(r),'inputs',sum(bool(x.get('ok')) for x in r),'strict replay matches')
  for row in gz(d/(f+'.jsonl.gz')):
   if not row.get('inputs'):continue
   for label,pat in [('incomplete','incomplete world update|world takeover incomplete'),('overreach','overreach'),('not possible','action not possible')]:
    if re.search(pat,str(row['visible']),re.I):stats[label]+=1
 print('warning screens',dict(stats))
print('Roles',C.Counter(r['role'] for r in ledger))
print('USD identified',budget['knownUsd'],'including holds',budget['upperUSD'])
