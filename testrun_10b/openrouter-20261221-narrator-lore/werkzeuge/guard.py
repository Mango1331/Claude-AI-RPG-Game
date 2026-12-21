from pathlib import Path
from decimal import Decimal as D
import json,sys
parts={p.parent.name:json.loads(p.read_bytes(),parse_float=D) for p in Path('.').glob('*/config.json')}
# Rain through Sedge are the original allocation. Only the closed Sedge envelope can be split.
extra={'Heath','Grove'}
initial=sum(v['maxUsd'] for n,v in parts.items() if n not in extra)
assert initial<=D('1.95')<2
if extra.intersection(parts):
 d=Path('Sedge')
 assert (d/'done').read_text().startswith('0 ') and not (d/'tape.jsonl.gz.pending').exists()
 assert (d/'verify.json').exists() and json.loads((d/'log').read_text().splitlines()[-1])['complete']
 with open(d/'tape.jsonl.gz.raw.jsonl.receipts')as f:
    paid=sum(json.loads(line,parse_float=D)['response']['usd'] for line in f)
 assert paid==D('0.036738632')
 assert paid+sum(parts[n]['maxUsd'] for n in extra.intersection(parts))<=parts['Sedge']['maxUsd']==D('.33')
 assert sys.argv[1] in extra
for v in parts.values():
 assert not v['approved'] and v['localPlayer'] and 'player' not in v['models']
 assert all(x==dict(id='z-ai/glm-5.3-flash',tokensPerCall=180000,usdPerCall=D('0.034')) for x in v['models'].values())
assert sys.argv[1] in parts and Path(sys.argv[1]+'/runner').read_text()==sys.argv[2]
