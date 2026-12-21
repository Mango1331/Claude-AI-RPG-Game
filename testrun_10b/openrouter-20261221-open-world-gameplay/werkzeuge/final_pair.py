from pathlib import Path
import json
from decimal import Decimal as D
budget=sum(cfg['maxUsd'] for f in Path('.').glob('*/config.json') if 'rawFile' not in (cfg:=json.loads(f.read_text(),parse_float=D)))
assert budget==D('2.6') and budget+D('.36')<3
for i,(n,profile) in enumerate((('Ash','Kite'),('Briar','Ember'))):
 d=Path(n);d.mkdir()
 cfg=json.load(open(profile+'/config.json'))
 cfg.update(seed=61108+i,maxUsd=.18,maxInputs=76,steps=816)
 assert not cfg['approved'] and cfg['localPlayer']
 (d/'config.json').write_text(json.dumps(cfg,indent=2))
 (d/'port').write_text(str(8238+i))
 (d/'sandbox').write_text('/workspace/owscreen'+('2' if i else '')+'/SillyTavern')
