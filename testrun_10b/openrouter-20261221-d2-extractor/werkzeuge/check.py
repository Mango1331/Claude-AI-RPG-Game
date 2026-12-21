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
    if d.name in ('WrenRR','WrenRRR','Cairn'):
        j=read(root/'diagnostik'/{'WrenRR':'bridge.json','WrenRRR':'trip.json','Cairn':'stone.json'}[d.name])
        assert result['state']==j['previous'] and j['confirmed']==audit['rawState']
        assert j['previous']==summary['state']==audit['report']['state'] and j['tailLength'] in (1,2)
        rc=lines(d/'tape.jsonl.gz.raw.jsonl.receipts.gz')[-1]
        if j['tailLength']==2:assert rc['id']==j['id']+'/1' and rc['response']['generation']==j['comment']
        else:
            assert rc['role']=='player' and rc['id']==j['id']+'/0'
            assert read(d/'tape.jsonl.gz.pending')['pending']['id']==j['pending']
        assert len(raw)==len(chat)+j['tailLength'] and raw[len(chat)]['is_user']
        ok=True
    else:assert ok and result['state']==audit['rawState'],d.name
    if d.name=='Pike':
        assert len(raw)==len(chat)+1 and not end and raw[-1]['is_user'] and 'avereth' not in raw[-1]['extra']
        assert read(d/'tape.jsonl.gz.pending')['pending']['role']=='plan'
    elif d.name not in ('WrenRR','WrenRRR','Cairn'):assert len(chat)==len(raw)
    if end:assert read(d/'verify.json')['state']==audit['rawState']
    cross=read(root/'diagnostik'/(d.name+'.candidate.log'))
    assert cross['replay']['state']==cross['expected']==result['state']
    print(d.name,len(steps),'steps',len(raw),'messages',n,'events','end' if end else 'partial',
          'replay OK' if ok else 'replay exception',len(raw)-len(chat),'extra')
    return len(raw),n
runs={p.parent.name:check(p.parent) for p in sorted((root/'kampagnen').glob('*/tape.jsonl.gz'))}
overall=read(root/'auswertung/overall.json')
assert sorted(overall['incomplete'])==['Cairn','Wren'] and sorted(overall['included'])==['Cairn','Iris','Pike','Wren']
tail=set(runs)
for seg in runs:
    prev=read(root/'kampagnen'/seg/'config.json').get('rawFile')
    if not prev:continue
    name=Path(prev).parent.name
    t=lines(root/'kampagnen'/seg/'tape.jsonl.gz')[0]
    prior=lines(root/'kampagnen'/name/'tape.jsonl.gz')
    x=read(root/'diagnostik/bridge.json') if name=='WrenRR' else prior[-1]
    assert t['campaign']['continuation']==x['revision']
    assert t['state']==x.get('confirmed',x.get('state'))
    assert t['recovery']==lines(root/'kampagnen'/name/'tape.jsonl.gz.raw.jsonl.gz')[1:len(t['opening'])+1]
    tail.remove(name)
assert len(tail)==4
assert sum(runs[k][0]for k in tail)==overall['messages']
assert sum(runs[k][1]for k in tail)==overall['events']
subprocess.run([sys.executable,str(root/'werkzeuge/check_lab.py'),str(root/'labor')],check=True)
# Independent crossing of existing L8 receipts and H contexts.
pair=read(root/'cross/index.json')
assert len(pair)==16 and {x['case']for x in pair if not x['same']}=={'Cliff86','Ford8'}
for x in pair:
    key=x['case']+'.json'
    d=read(root/'cross'/key)
    a=read(root/'labor/fold/L8+L8R'/key)
    h=read(root/'labor/fold/H+HR'/key)
    assert a['before']['sha256']==h['before']['sha256']==x['before']==d['before']['sha256']
    assert a['reply']==h['reply']==d['reply']
    assert a['after']['sha256']==x['D'] and d['after']['sha256']==x['D2']
    assert x['same']==(x['D']==x['D2']) and d['checks']['duplicateBlocked'] and d['checks']['reload']
    assert x['generations']==[v['id'] for v in a['calls']]==[v['id'] for v in d['calls']]
    assert d['calls'][0]['engine']==h['calls'][0]['sent']
    assert [v['sent']for v in d['calls']]==[v['sent']for v in a['calls']]
print('L8 on D2:',len(pair),'cases')
import statistics
def table(k):
    with (root/'auswertung'/(k+'.tsv')).open()as f:return list(csv.DictReader(f,delimiter='\t'))
controls=table('actions')
assert len(controls)==overall['steps'] and sum(x['fromRawOnly']=='True' for x in controls)==3
assert len(table('szenen'))==overall['inputs']==102
assert sum(x['kind']=='click'for x in table('inputs'))==overall['uiInputs']==83
assert len(table('initiative'))==overall['fights']==13
assert {x['trigger']for x in table('initiative')}=={'player'}
assert sum(x['side']=='hostile'for x in table('initiative'))==6
assert len(table('regie'))==51 and not any(x['local']=='True'for x in table('regie'))
assert sum(x['blocked']=='True' and x['exposure']=='travel'for x in table('regie'))==14
assert sum(x['systemChars']=='19127' and x['finish']=='stop' and x['calls']=='1'for x in table('extraction'))==50
for kind,fn in [('narration',lambda x:'narrator' in x['roles']), ('local',lambda x:x['roles']=='[]' and x['M']!='[]')]:
    times=[int(x['wait_ms'])for x in controls if x['wait_ms'] and fn(x)]
    print(kind,len(times),'median wait',statistics.median(times),'ms')
for f in (root/'diagnostik').glob('*.screen.log'):
    assert f.read_text().strip().endswith('{ calls: 0 }'),f.name
images=list((root/'buehne').glob('*/*.png'))
assert len(images)==28 and all(f.read_bytes().startswith(b'\x89PNG')for f in images)
print(len(runs),'replays',overall['messages'],'messages',overall['events'],'events',len(images),'stage images')
if (root/'kosten/settlement.json').exists():
    tool=root/'werkzeuge/settle.py'
    command=[sys.executable,str(tool),str(root/'auswertung'),str(root/'kosten'),str(root/'kampagnen'),str(root/'labor')]
    settlement=json.loads(subprocess.check_output(command))
    assert settlement==read(root/'kosten/settlement.json')
    print(settlement['originalGenerations'],'generations',settlement['usd'],'USD',settlement['discrepancyUSD'],'difference')
if (root/'SHA256SUMS').exists():
    hashes=dict((name,h) for h,name in (r.split('  ',1) for r in (root/'SHA256SUMS').read_text().splitlines()))
    files={f.relative_to(root).as_posix() for f in root.rglob('*') if f.is_file() and f.name!='SHA256SUMS'}
    assert files==set(hashes),(files^set(hashes))
    for f,h in hashes.items():assert hashlib.sha256((root/f).read_bytes()).hexdigest()==h,f
    print(len(hashes),'checksums OK')
