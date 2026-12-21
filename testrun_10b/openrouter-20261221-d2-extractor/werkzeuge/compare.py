"""Reconcile the direct controlled experiment. Historical generations not billed twice."""
import json,csv,statistics as stats,collections,sys
from pathlib import Path
from decimal import Decimal as D
root=Path('labor')
read=lambda p: json.loads(p.read_bytes(),parse_float=D)
def tsv(f,rows):
 with f.open('w')as fp:
    w=csv.DictWriter(fp,fieldnames=rows[0],delimiter='\t',lineterminator='\n')
    w.writeheader();w.writerows(rows)
ids=set()
charges={}
held=D(0)
rejected=[]
data=collections.defaultdict(list)
for f in sorted(root.glob('*/*.charge')):
    record=read(f.with_suffix('.json'))
    v=record['mode']
    c=record['case']
    debit=D(f.read_text())
    if record.get('http')==400:
        assert v=='OFF' and c=='Hazel44' and 'response' not in record and debit==D('.034')
        rejected.append(str(f))
        held+=debit
        continue
    r=record['response'];u=r['usage'];g=r['id'];q=record['request']
    assert g not in ids and r['provider']=='Wafer' and r['model']==q['model']=='z-ai/glm-5.3-flash'
    assert u['cost']==debit and 0<=debit<=D('.034') and u['total_tokens']==u['prompt_tokens']+u['completion_tokens']<=180000
    assert q['provider']==dict(order=['wafer/us'],only=['wafer/us'],allow_fallbacks=False,max_price=dict(prompt=D('.042'),completion=D('.184'),request=0))
    if v in ['L4','L8','MIN']:
        old=read(root/'old'/(c+'.json'))['original'][0]['request']
        if v=='L8':old['max_tokens']=8000
        if v=='MIN':old['reasoning_effort']='minimal'
        assert all(q[k]==n for k,n in old.items())
    else:
        saved=read(root/'requests'/v/(c+'.json'))
        assert {k:q[k] for k in saved}==saved
    ids.add(g);charges[g]=debit
    a=r['choices'][0];text=a['message']['content']or ''
    data[v.rstrip('R')].append(dict(mode=v,case=c,id=g,ms=record['ms'],cap=q['max_tokens'],effort=q['reasoning_effort'],input=u['prompt_tokens'],output=u['completion_tokens'],reasoning=u.get('completion_tokens_details',{}).get('reasoning_tokens'),chars=len(text),finish=a['finish_reason'],usd=debit))
billed=sum(charges.values())
assert held+billed<=D('.62')
print(len(charges),'charges',billed,'held',held)
out=[];events=[]
for v in ['L4','L8','MIN','X','Y','Z','H']:
 if v not in data:continue
 a=data[v];main=[r for r in a if r['mode']==v]
 sub=[r for r in a if r['mode']!=v]
 fold=v+'+'+v+'R' if sub else v
 if not (root/'fold'/fold/'index.tsv').exists():continue
 index=list(csv.DictReader(open(root/'fold'/fold/'index.tsv'),delimiter='\t'))
 assert len(main)==len(set(r['case']for r in main))==len(index)==16
 summary=[]
 for x in index:
    f=read(root/'fold'/fold/(x['case']+'.json'))
    rr=[r for r in a if r['case']==x['case']]
    assert {r['id']for r in rr}=={r['id']for r in f['calls']}
    assert all(call['engine']==call['sent']for call in f['calls'])
    summary.append(dict(mode=fold,case=x['case'],status=x['status'],attempts=len(rr),ms=sum(r['ms'] for r in rr),usd=sum(r['usd']for r in rr),events=x['events'],dropped=x['dropped'],rejected=x['rejected']))
 events+=summary
 med=lambda rows,k:stats.median(x[k] for x in rows)
 o=dict(mode=v,first=len(main),length=sum(x['finish']=='length'for x in main),empty=sum(x['chars']==0 for x in main),allReasoning=sum(x['reasoning']==x['output']for x in main),retry=len(sub),partial=sum(x['status']=='partial' for x in index),applied=sum(x['status']=='applied' for x in index),withRejection=sum(bool(x['rejected'])for x in index),medianInput=med(main,'input'),medianOutput=med(main,'output'),medianReasoning=med(main,'reasoning'),medianChars=med(main,'chars'),medianFirstMs=med(main,'ms'),medianTotalMs=med(summary,'ms'),maxTotalMs=max(r['ms']for r in summary),usd=sum(r['usd'] for r in a))
 out.append(o)
 print(*o.values())
tsv(root/'comparison.tsv',out)
tsv(root/'ledger.tsv',[r for rows in data.values()for r in rows])
tsv(root/'cases.tsv',events)
(root/'billing.json').write_text(json.dumps(dict(generations=len(ids),usd=str(billed),heldUSD=str(held),upperUSD=str(held+billed),http400=rejected,cap='0.62'),indent=2))
