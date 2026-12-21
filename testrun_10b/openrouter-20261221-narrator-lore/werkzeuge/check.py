"""Read-only integrity check of released evidence. Python 3, no Node, ST or network."""
from pathlib import Path
import gzip,json,hashlib,sys,csv,subprocess
root=Path(__file__).resolve().parent.parent
read=lambda f:json.loads(f.read_bytes())
def lines(p):
    with gzip.open(p,'rt')as f:return [json.loads(x) for x in f]
def check(d):
    tape=lines(d/'tape.jsonl.gz')
    audit=read(d/'tape.audit.json')
    summary=read(d/'auswertung/summary.json')
    raw=lines(d/'tape.jsonl.gz.raw.jsonl.gz')[1:]
    events=json.load(gzip.open(d/'auswertung/events.json.gz'))
    orig={i:m['extra']['avereth']['events'] for i,m in enumerate(raw) if m.get('extra',{}).get('avereth',{}).get('events')}
    assert len(events)==len(orig) and all(orig[e['i']]==e['events'] for e in events)
    n=sum(map(len,orig.values()))
    assert not summary['issuesByPrefix'] and n==summary['eventTotal']
    assert read(d/'config.json')['approved'] is False
    assert tape[0]['versions']==read(d/'preflight.json')['versions']
    assert tape[0]['budget']['localPlayer']
    steps=[r for r in tape if r['type']=='step']
    assert len(steps)==summary['steps']
    chat=tape[0]['opening'][:]
    for s in steps:
        p=s['patch']
        chat[p['from']:]=p['tail']
        assert s['calls'][0]['role']=='player'
        assert s['calls'][0]['response']['usd']==0
    assert audit['prefixMatches'] and len(chat)==audit['prefixMessages']<=len(raw)==audit['rawLength']
    for i,m in enumerate(chat):
        assert raw[i]['mes']==m['mes'] and bool(raw[i].get('is_user'))==bool(m.get('is_user'))
    end=tape[-1]['type']=='end'
    assert end==summary['complete']==(int((d/'done').read_text().split()[0])==0)
    if end:
        assert len(raw)==len(chat) and tape[-1]['state']==audit['rawState']==summary['state']
    result=read(d/'recheck.json') if (d/'recheck.json').exists() else audit.get('engine')
    ok=result is not None and result['state']==summary['state']
    assert end and ok and read(d/'verify.json')['state']==audit['rawState'],d.name
    print(d.name,len(steps),'steps',len(raw),'messages',n,'events','end' if end else 'partial',
          'replay OK' if ok else 'replay exception',len(raw)-len(chat),'extra')
    return len(raw),n
runs={p.parent.name:check(p.parent) for p in sorted((root/'kampagnen').glob('*/tape.jsonl.gz'))}
overall=read(root/'auswertung/overall.json')
assert not overall['incomplete'] and sorted(overall['included'])==sorted(runs)
assert sum(n for n,_ in runs.values())==overall['messages']
assert sum(n for _,n in runs.values())==overall['events']
with (root/'auswertung/gruppen.tsv').open() as f:
    totals=next(x for x in csv.DictReader(f,delimiter='\t') if x['group']=='Alle')
for key in ('inputs','steps','uiInputs','textInputs','events','fights','groupFights','guildEvents'):
    assert int(totals[key])==overall[key],key
assert int(totals['clicks'])+int(totals['choices'])+int(totals['texts'])+len(runs)==overall['steps']
for f in (root/'diagnostik').glob('*.screen.log'):
    assert f.read_text().strip().endswith('{ calls: 0 }'),f.name
images=list((root/'buehne').glob('*/*.png'))
assert len(images)==29 and all(f.read_bytes().startswith(b'\x89PNG')for f in images)
print(len(runs),'replays',overall['messages'],'messages',overall['events'],'events',len(images),'stage images')
if (root/'kosten/settlement.json').exists():
    tool=root/'werkzeuge/settle.py'
    command=[sys.executable,str(tool),str(root/'auswertung'),str(root/'kosten'),str(root/'kampagnen')]
    settlement=json.loads(subprocess.check_output(command))
    assert settlement==read(root/'kosten/settlement.json')
    print(settlement['originalGenerations'],'generations',settlement['usd'],'USD',settlement['discrepancyUSD'],'difference')
if (root/'SHA256SUMS').exists():
    hashes=dict((name,h) for h,name in (r.split('  ',1) for r in (root/'SHA256SUMS').read_text().splitlines()))
    files={f.relative_to(root).as_posix() for f in root.rglob('*') if f.is_file() and f.name!='SHA256SUMS'}
    assert files==set(hashes),(files^set(hashes))
    for f,h in hashes.items():assert hashlib.sha256((root/f).read_bytes()).hexdigest()==h,f
    print(len(hashes),'checksums OK')
