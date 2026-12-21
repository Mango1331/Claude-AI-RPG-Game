import json,sys
from decimal import Decimal as D
from pathlib import Path
assert sys.flags.optimize==0
names={'Pike','Wren','Iris'}
parts={n:json.loads(Path(n,'config.json').read_text(),parse_float=D) for n in names}
for n,v in parts.items():
 assert not v['approved'] and v['localPlayer'] and 'player' not in v['models'] and v['maxUsd']==D('.45')
 assert all(x==dict(id='z-ai/glm-5.3-flash',tokensPerCall=180000,usdPerCall=D('0.034')) for x in v['models'].values())
bench=sum(D(f.read_text())for f in Path('labor').glob('*/*.charge'))
assert bench<=D('.62') and D('.62')+sum(v['maxUsd']for v in parts.values())==D('1.97')<2
name=sys.argv[1]
if name.rstrip('R')=='Cairn':
 for n in ('Pike','PikeR'):
  assert Path(n,'done').exists() and Path('logs',n+'.candidate.log').stat().st_size>0
 assert Path('PikeR','done').read_text().startswith('0 ') and not Path('PikeR/tape.jsonl.gz.pending').exists()
 funds=sum(json.loads(x,parse_float=D)['response']['usd'] for n in ('Pike','PikeR') for x in Path(n,'tape.jsonl.gz.raw.jsonl.receipts').open())
 held=json.loads(Path('Pike/tape.jsonl.gz.pending').read_text(),parse_float=D)['pending']['reserved']['usdPerCall']
 assert funds+held+D('.30')<=D('.45') and held==D('.034')
 cfg=json.loads(Path('Cairn/config.json').read_text(),parse_float=D)
 assert cfg['models']==parts['Pike']['models'] and cfg['localPlayer'] and not cfg['approved'] and cfg['maxUsd']==D('.30')
 names.add('Cairn')
if name not in names:
 assert name.endswith('R')
 prev=Path(name[:-1]);curr=Path(name)
 assert prev.is_dir() and (prev/'done').exists() 
 old=json.loads((prev/'config.json').read_text(),parse_float=D)
 new=json.loads((curr/'config.json').read_text(),parse_float=D)
 assert old['models']==new['models'] and new['localPlayer'] and not new['approved']
 assert name.rstrip('R') in names
 hold=D(0)
 raw=prev.resolve()/'tape.jsonl.gz.raw.jsonl'
 if prev.name=='WrenRR':
  j=json.loads(Path('logs/bridge.json').read_text())
  assert j['confirmed']==new['rawFold'] and Path(new['rawFile'])==raw and j['revision']==new['rawHash']
  r=json.loads((prev/'tape.jsonl.gz.raw.jsonl.receipts').read_text().splitlines()[-1])
  assert r['response']['generation']==j['comment'] and r['id']==json.loads((prev/'tape.jsonl.gz.pending').read_text())['pending']['id']
 elif (prev/'tape.jsonl.gz.pending').exists():
  hold=D('.034')
  assert Path(new['rawFile'])==prev.resolve()/'confirmed.jsonl'
  assert Path(new['rawFile']).read_bytes()==b''.join(raw.read_bytes().splitlines(keepends=True)[:-1])
 else:assert Path(new['rawFile'])==raw
 paid=sum(json.loads(x,parse_float=D)['response']['usd'] for x in (prev/'tape.jsonl.gz.raw.jsonl.receipts').open())
 assert new['maxUsd']+paid+hold<=old['maxUsd']<=D('.45')

assert Path(sys.argv[1]+'/runner').read_text()==sys.argv[2]==('dx/candidate' if name.startswith('Cairn') else 'dx/live')
assert not Path(sys.argv[1]+'/start').exists()
print('controlled incl. holds',bench,'campaign envelopes 3 x 0.45, total ceiling 1.97')
