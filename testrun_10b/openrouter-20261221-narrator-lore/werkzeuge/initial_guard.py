from pathlib import Path
from decimal import Decimal as D
import json,sys
parts={p.parent.name:json.loads(p.read_bytes(),parse_float=D) for p in Path('.').glob('*/config.json')}
assert sum(v['maxUsd'] for v in parts.values())<=2
for v in parts.values():
 assert not v['approved'] and v['localPlayer'] and 'player' not in v['models']
 assert all(x==dict(id='z-ai/glm-5.3-flash',tokensPerCall=180000,usdPerCall=D('0.034')) for x in v['models'].values())
assert sys.argv[1] in parts and Path(sys.argv[1]+'/runner').read_text()==sys.argv[2]
