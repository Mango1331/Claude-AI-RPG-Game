#!/bin/bash
cd /home/user/run305
python3 - <<'PY'
import json,glob,os,re
rows=[json.loads(l) for l in open('account.jsonl')]
res={r['id']:r for r in rows if 'reserve' in r}; st=[r for r in rows if 'usd' in r]
by={}
for r in st:
    c=res[r['id']]['campaign']; role=res[r['id']]['role']
    d=by.setdefault(c,{}); d[role]=d.get(role,0)+r['usd']
tot=sum(r['usd'] for r in st); held=sum(r['usd'] for r in st if r.get('held'))
openr=[i for i in res if i not in {r['id'] for r in st}]
print('ledger total %.5f held %.5f open %d calls %d'%(tot,held,len(openr),len(st)))
for c,d in by.items(): print(' ',c,'%.5f'%sum(d.values()),{k:round(v,5) for k,v in d.items()})
for f in sorted(glob.glob('logs/*.log')):
    t=open(f).read().strip().split('\n'); steps=[l for l in t if l.startswith('step ')]
    print(os.path.basename(f), steps[-1] if steps else '-', '|', t[-1][:200])
PY
