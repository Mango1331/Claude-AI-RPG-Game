from pathlib import Path
import gzip,json,csv,shutil,hashlib
from decimal import Decimal as D
out=Path('/workspace/explorer/testrun_10b/openrouter-20261221-final-335')
def copy(p,q):
 q.parent.mkdir(exist_ok=True,parents=True)
 shutil.copy(p,q)
def read(p):return json.loads(p.read_bytes())
def zipped(src,out):out.write_bytes(gzip.compress(src.read_bytes(),mtime=0))
def write(path,d):path.write_text(json.dumps(d,ensure_ascii=False,indent=1)+'\n')
ledger=[]
for area in ['live','again']:
 for src in sorted(Path(area).glob('*/')):
    if not (src/'run.json').exists():continue
    dest=out/area/src.name
    dest.mkdir(exist_ok=True,parents=True)
    for f in sorted(src.glob('*')):
        if f.match('?.json') and area=='live':
            row=read(f);r=row['response'];u=r['usage'];charge=D(str(u['cost']))
            assert charge==D(f.with_suffix('.charge').read_text())
            ledger.append([row['start'],src.name,f.stem,row['role'],row['request'].get('reasoning_effort','default'),r['choices'][0]['finish_reason'],row['ms'],u['prompt_tokens'],u['completion_tokens'],u['completion_tokens_details']['reasoning_tokens'],str(charge),r['id']])
            zipped(f,dest/(f.name+'.gz'))
        elif f.name in ['run.json','chat.jsonl.gz','last.json','after.png','control-narrator.json','control-extract.json'] or (src.name in ['iris','camp'] and f.name=='before.png'):
            copy(f,dest/f.name)
        elif f.name=='prompt.json':zipped(f,dest/'prompt.json.gz')
    if (src/'chat.jsonl.gz').exists():
        chat=[json.loads(l)for l in gzip.open(src/'chat.jsonl.gz','rt')]
        k=int(read(src/'run.json')['k'])
        rows=[dict(M=i,events=line.get('extra',{}).get('avereth',{}).get('events',[]))for i,line in enumerate(chat)if i>k or (src.name=='iris' and i==k)]
        (dest/'events.jsonl.gz').write_bytes(gzip.compress((''.join(json.dumps(r,ensure_ascii=False)+'\n'for r in rows)).encode(),mtime=0))
    log=Path('logs')/((src.name+'-live.log') if area=='live' else {'final':'repeat.log','pack':'pack.log','camp-low':'camp-replay.log'}[src.name])
    if log.exists():copy(log,dest/'protokoll.log')
with (out/'live/kosten.tsv').open('w',newline='')as f:
 w=csv.writer(f,delimiter='\t',lineterminator='\n');w.writerow('UTC Fall Nr Rolle Effort Ende ms Eingabe Ausgabe davonReasoning USD ID'.split());w.writerows(sorted(ledger))
usage=lambda n:D(str(read(Path('live')/(n+'.json'))['usage']))
total=sum(D(r[-2])for r in ledger)
assert total==usage('after')-usage('before') and total<D('.5') and len(ledger)==len(set(r[-1]for r in ledger))==17
for f in ['before','after-14','after']:
 copy(Path('live')/(f+'.json'),out/'live'/(f+'.json'))
roles={k:len([r for r in ledger if r[3]==k])for k in set(r[3]for r in ledger)}
print(total,roles)
for f in sorted((out/'live').glob('*/run.json')):
 r=read(f);print(f.parent.name,r['source'][:8],r.get('reload'),sum(D(l[-2])for l in ledger if l[1]==f.parent.name))
