"""Controlled extract requests. Only use with a separate authorized budget. No player role."""
import csv, gzip, json, os, sys, re, fcntl, time, urllib.request, urllib.error, datetime, concurrent.futures
from decimal import Decimal as D
from pathlib import Path
src=Path(os.environ.get('OLD','/workspace/explorer/testrun_10b/openrouter-20261221-narrator-lore'))
root=Path('labor')
cases='Cliff56 Hazel44 Grove30 Cliff54 Sedge16 Hazel32 Ford26 Bach20 Cliff24 Ford8 Heath6 Heath32 Cliff86 Hazel62 Sedge50 Grove8'.split()
provider=dict(order=['wafer/us'],only=['wafer/us'],allow_fallbacks=False,max_price=dict(prompt=0.042,completion=0.184,request=0))
model='z-ai/glm-5.3-flash'
def stamp():return datetime.datetime.now(datetime.timezone.utc).isoformat()
def save(f,v):f.with_suffix('.tmp').write_text(json.dumps(v,ensure_ascii=False,indent=1)); f.with_suffix('.tmp').replace(f)
def read(f):return json.loads(f.read_text())
def original(c):
 run,m=re.fullmatch(r'([A-Za-z]+)(\d+)',c).groups()
 a=next(x for x in csv.DictReader(open(src/'auswertung/extraction.tsv'),delimiter='\t') if x['segment']==run and x['M']==m)
 p=src/'kampagnen'/run/'tape.jsonl.gz.raw.jsonl.receipts.gz'
 rs=[json.loads(x)for x in gzip.open(p,'rt')]
 ids=json.loads(a['receiptLines'])
 q=rs[ids[0]-1]
 assert q['role']=='extract' and q['model']==model and q['request']['max_tokens']==4000
 return dict(run=run,M=int(m),S=int(a['S']),lines=ids,original=[rs[i-1]for i in ids])
def budget():
 charges=list(root.glob('*/*.charge'))
 return sum((D(x.read_text())for x in charges),D(0))
def write_charge(f,x):
 t=f.with_suffix('.locktmp');t.write_text(str(x));t.replace(f)
def call(pair):
 mode,c=pair
 main=root/mode;main.mkdir(exist_ok=True)
 dest=main/(c+'.json')
 debit=dest.with_suffix('.charge')
 rec=read(root/'old'/(c+'.json'))
 q=rec['original'][0]['request']
 if mode=='L8':q['max_tokens']=8000
 elif mode=='L4':pass
 elif mode=='OFF':q.update(reasoning_effort='none')
 else:q=read(root/'requests'/mode/(c+'.json'))
 assert set(q)<=set('max_tokens messages temperature reasoning_effort reasoning response_format'.split())
 assert q['messages'][0]['role']=='system' and q['max_tokens']<=8000 and len(json.dumps(q,ensure_ascii=False).encode())<120000
 req={**q,'model':model,'provider':provider,'usage':{'include':True}}
 with open(root/'lock','w')as lock:
    fcntl.flock(lock,fcntl.LOCK_EX)
    if debit.exists():return
    assert D('.62')+3*D('.45')<=2
    assert budget()+D('.034')<=D('.62')
    write_charge(debit,D('.034'))
 entry=dict(mode=mode,case=c,start=stamp(),request=req)
 save(dest,entry)
 start=time.monotonic()
 try:
    with urllib.request.urlopen(urllib.request.Request('https://openrouter.ai/api/v1/chat/completions',data=json.dumps(req).encode(),headers={'Authorization':'Bearer '+os.environ['OPENROUTER_API_KEY'],'Content-Type':'application/json'}),timeout=195)as r:
        obj=json.load(r)
    entry.update(end=stamp(),ms=round(1000*(time.monotonic()-start)))
    # Retain exact answer and billing, omit optional internal reasoning bodies.
    for ch in obj.get('choices',[]):
        msg=ch.get('message',{})
        entry['reasoningChars']=len(msg.pop('reasoning',None)or '')
        msg.pop('reasoning_details',None)
    entry['response']=obj
    save(dest,entry)
    m=obj['choices'][0];u=obj['usage'];charge=D(str(u['cost']))
    assert obj['model']==model and obj['provider']=='Wafer' and obj['id'] and 0<=charge<=D('.034') and u['total_tokens']<=180000
    with open(root/'lock','w')as lock:
        fcntl.flock(lock,fcntl.LOCK_EX)
        write_charge(debit,charge)
    print(mode,c,m['finish_reason'],u['completion_tokens'],u.get('completion_tokens_details',{}).get('reasoning_tokens'),len(m['message']['content']or ''),charge,flush=True)
 except urllib.error.HTTPError as e:
    entry['http']=e.code;entry['error']=e.read().decode()[:480];save(dest,entry)
    print('HTTP',e.code,mode,c,flush=True)
    raise
if __name__=='__main__':
 assert sys.flags.optimize==0
 if sys.argv[1]=='prepare':
    (root/'old').mkdir(exist_ok=True)
    for c in cases:save(root/'old'/(c+'.json'),original(c))
    sys.exit(0)
 assert os.environ.get('BENCH_LIVE')=='AUTHORIZED'
 with concurrent.futures.ThreadPoolExecutor(max_workers=4)as pool:
    jobs=[(m,c)for c in (sys.argv[2:]or cases)for m in sys.argv[1].split(',')]
    for i in range(0,len(jobs),4):list(pool.map(call,jobs[i:i+4]))
 print('spent or reserved',budget())
