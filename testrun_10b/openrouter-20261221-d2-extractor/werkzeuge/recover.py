"""Preserve an unbooked terminal user message. Use only a verified exact prefix in a new ST instance."""
import sys,json,gzip,shutil
from pathlib import Path
from decimal import Decimal as D
n=Path(sys.argv[1]);nextdir=Path(n.name+'R')
read=lambda p:json.loads(p.read_bytes(),parse_float=D)
raw=n/'tape.jsonl.gz.raw.jsonl';p=n/'tape.jsonl.gz.pending'
rows=raw.read_bytes().splitlines(keepends=True)
a=read(n/'tape.audit.json');b=read(n/'config.json')
assert (n/'done').read_text().startswith('1 ') and a['prefixMatches'] and a['rawLength']==a['prefixMessages']+1==len(rows)-1
assert a['rawState']==a['engine']['state']==a['report']['state']
last=json.loads(rows[-1])
assert last['is_user'] and 'avereth' not in last['extra']
j=read(p);q=j['pending'];assert q['role']=='plan' and q['reserved']['usdPerCall']==D('.034')
r=[json.loads(line,parse_float=D) for line in Path(str(raw)+'.receipts').read_bytes().splitlines()]
assert all(x['id']!=q['id']for x in r) and all(any(x['id']==c['id'] and x['response']['usd']==c['usd']for x in r)for c in j['charged'])
paid=sum(x['response']['usd']for x in r)
assert paid==j['totals']['usd']
bal=b['maxUsd']-paid-D('.034')
assert bal>D('.034')
prev=json.loads((n/'config.json').read_bytes());f=n/'confirmed.jsonl'
prev.update(approved=False,maxUsd=int(bal*1000)/1000,maxInputs=prev['maxInputs']-a['report']['inputs']-1,steps=prev['steps']-a['report']['steps']-1,rawFile=str(f.resolve()),rawHash=a['report']['revision'],rawFold=a['rawState'])
nextdir.mkdir();f.open('xb').write(b''.join(rows[:-1]))
for s in ('sandbox','port','runner'):shutil.copyfile(n/s,nextdir/s)
(nextdir/'config.json').write_text(json.dumps(prev,indent=2))
print(json.dumps(dict(prefix=a['prefixMessages'],lastUnbooked=len(rows)-2,paid=str(paid),held='0.034',ceiling=prev['maxUsd'],rawFold=a['rawState'])))
