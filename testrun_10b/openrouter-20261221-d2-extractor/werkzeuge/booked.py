from pathlib import Path
import json,shutil
from decimal import Decimal as D
p=Path('WrenRR');n=Path('WrenRRR')
j=json.loads(Path('logs/bridge.json').read_text());a=json.loads((p/'tape.audit.json').read_text());assert a['rawState']==j['confirmed']
assert (p/'done').read_text().startswith('1 ') and a['prefixMatches'] and a['rawLength']==59 and a['prefixMessages']==57
cfg=json.loads((p/'config.json').read_text());assert cfg['maxUsd']==.434 and cfg['maxInputs']==60
paid=sum(json.loads(x,parse_float=D)['response']['usd']for x in (p/'tape.jsonl.gz.raw.jsonl.receipts').open())
assert paid==D('.003954068')
cfg.update(rawFile=str((p/'tape.jsonl.gz.raw.jsonl').resolve()),rawHash=j['revision'],rawFold=j['confirmed'],maxInputs=53,maxUsd=.430,steps=cfg['steps']-34)
n.mkdir()
for f in ('sandbox','port','runner'):shutil.copyfile(p/f,n/f)
(n/'config.json').write_text(json.dumps(cfg,indent=2))
