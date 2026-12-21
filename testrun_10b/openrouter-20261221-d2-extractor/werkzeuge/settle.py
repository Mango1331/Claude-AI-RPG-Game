"""Reconcile individual offline receipts, the runner ledger and two key usage readings."""
from pathlib import Path
from decimal import Decimal as D
from collections import Counter
import csv,gzip,json,sys
m,c,r,l=map(Path,sys.argv[1:])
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
assert total==D(read(m/'costs.json')['total']['usd'])
lab=read(l/'billing.json')
labrows=list(csv.DictReader((l/'ledger.tsv').open(),delimiter='\t'))
book={x['id']:D(x['usd']) for x in labrows}
assert not paid.keys() & book.keys()
assert len(book)==len(labrows)==lab['generations']==129
assert sum(book.values())==D(lab['usd']) and D(lab['upperUSD'])<=D(lab['cap'])
reused=budgets.pop('Cairn')
assert (r/'PikeR'/'done').read_text().startswith('0 ') and (r/'Cairn'/'start').read_text().strip()>(r/'PikeR'/'done').read_text().split()[1]
assert sum(parts[n]['usd']+parts[n]['reserved'] for n in ('Pike','PikeR'))+reused<=budgets['Pike']
caps=sum(budgets.values())+D(lab['cap'])
spent=total+sum(book.values())
assert spent+reserved+D(lab['heldUSD'])<=caps<=2
print(json.dumps(dict(limitUSD=2,reassignedPikeToCairn=reused,originalCeilings=budgets,combinedCeilingUSD=caps,parts=parts,lab=lab,
    originalGenerations=len(paid)+len(book),gameRoles=Counter(x['role'] for x in rows),gameUSD=total,usd=spent,usageDeltaUSD=key,
    discrepancyUSD=key-spent,reservedGameUSD=reserved,maxWithPendingUSD=spent+reserved+D(lab['heldUSD']),localPlayerUSD=0),default=str,indent=2))
