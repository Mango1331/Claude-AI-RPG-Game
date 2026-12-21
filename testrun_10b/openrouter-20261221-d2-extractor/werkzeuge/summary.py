import sys,csv,json
from collections import Counter
from pathlib import Path
from statistics import median
from decimal import Decimal as D
m=Path(sys.argv[1])
def read(k):return list(csv.DictReader((m/(k+'.tsv')).open(),delimiter='\t'))
l=read('ledger'); ext=read('extraction'); rows=read('uebernahme');sites=read('orte')
for n in json.load(open(m/'campaigns.json')).values():
 print(*(n.get(k)for k in 'run seconds inputs uiInputs level finalStatus xpEarned initialGold gold fights groupFights won escapes kills transactions equips'.split()))
print('Fold',Counter((x['state'],x['partial'],x['emergency'])for x in rows))
print('Reject',Counter((a['type'],a['rule'])for x in rows for a in json.loads(x['rejected'])).most_common(10))
for key in sorted({x['role']for x in l}):
 q=[x for x in l if x['role']==key]
 print(key,len(q),Counter(x['finish']for x in q),sum(D(x['usd']) for x in q),*[median(int(x[k]) for x in q) for k in ('input','output','ms')])
print('Extract first',len(ext),Counter(x['finish'] for x in ext),Counter(x['calls']for x in ext),*[median(int(x[k]) for x in ext)for k in ('words','inTokens','outTokens','totalMs')])
print('sites',Counter(x['origin']for x in sites),sum(int(x['returns'])for x in sites))
for r in read('fights'):print(r['run'],r['M'],r['place'],r['result'],r['hostiles'],r['levels'],r['originPulse'],r['startTurnPulse'])
q=read('szenen');print('pulse',Counter((x['pulse'],bool(x['local'])) for x in q))
for x in q:
 if x['start']!='[]': print(x['run'],x['M'],x['start'],x['input'][:48])
