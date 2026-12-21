"""Reconcile individual offline receipts, the runner ledger and two key usage readings."""
from pathlib import Path
from decimal import Decimal as D
from collections import Counter
import csv,gzip,json,sys
m,c,r=map(Path,sys.argv[1:])
read=lambda p:json.loads(p.read_bytes(),parse_float=D)
b,a=(read(c/f'{x}.json') for x in ('before','after'))
key=a['usage']-b['usage']
rows=list(csv.DictReader((m/'ledger.tsv').open(),delimiter='\t'))
ledger={x['generation']:D(x['usd']) for x in rows}
assert len(rows)==len(ledger)
paid={}
parts={}
budgets={}
reserved=0
for p in sorted(r.glob('*/tape.jsonl.gz')):
    d=p.parent
    assert (d/'done').exists()
    cfg=read(d/'config.json')
    assert cfg['localPlayer'] and not cfg['approved'] and 'player' not in cfg['models']
    name=d.name
    budget=cfg['maxUsd']
    if 'rawFile' in cfg:
        prev=Path(cfg['rawFile']).parent.name
        assert budget+parts[prev]['usd']+parts[prev]['reserved']<=parts[prev]['ceiling']
    else:budgets[name]=budget
    f=Path(str(p)+'.raw.jsonl.receipts')
    local=0
    usd=0
    n=0
    paid_ids=set()
    with f.open() if f.exists() else gzip.open(str(f)+'.gz','rt') as fp:
        for line in fp:
            x=json.loads(line,parse_float=D)
            ans=x['response']
            if x['role']=='player':
                assert ans['usd']==0 and ans['tokens']==0
                local+=1
                continue
            assert ans['servedBy']=='Wafer' and ans['model']=='z-ai/glm-5.3-flash'
            gen=ans['generation']
            assert gen not in paid and ans['usd']<=D('.034')
            paid_ids.add(x['id'])
            paid[gen]=ans['usd']
            n+=1
            usd+=ans['usd']
    pending=Path(str(p)+'.pending')
    hold=0
    if pending.exists():
        j=read(pending)
        q=j.get('pending')
        if q and q['id'] not in paid_ids:hold=q['reserved']['usdPerCall']
        for x in j.get('charged',[]):
            if x['role']!='player' and x['generation'] not in paid:
                paid[x['generation']]=x['usd']
                n+=1
                usd+=x['usd']
    assert usd+hold<=budget
    parts[name]=dict(ceiling=budget,calls=n,usd=usd,reserved=hold,local=local)
    reserved+=hold
assert paid==ledger
total=sum(paid.values())
sub={n:budgets.pop(n) for n in ('Heath','Grove') if n in budgets}
if sub:
 assert parts['Sedge']['usd']==D('0.036738632') and parts['Sedge']['reserved']==0
 assert parts['Sedge']['usd']+sum(sub.values())<=budgets['Sedge']
 for n in sub: assert (r/n/'start').read_text().strip()>(r/'Sedge'/'done').read_text().split()[1]
assert total+reserved<=sum(budgets.values())<=2
assert total==D(read(m/'costs.json')['total']['usd'])
print(json.dumps(dict(limitUSD=2,originalCeilings=budgets,fromClosedSedge=sub,combinedCeilingUSD=sum(budgets.values()),parts=parts,
    originalGenerations=len(paid),roles=Counter(x['role'] for x in rows),usd=total,usageDeltaUSD=key,
    discrepancyUSD=key-total,reservedUSD=reserved,maxWithPendingUSD=total+reserved,localPlayerUSD=0),default=str,indent=2))
