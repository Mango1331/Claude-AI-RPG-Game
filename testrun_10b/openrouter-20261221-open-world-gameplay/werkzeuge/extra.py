from pathlib import Path
import json
d=Path('Reed')
cfg=json.loads(Path('Lore/config.json').read_text())
cfg.update(seed=61107,maxUsd=.4,maxInputs=82,steps=82*11)
assert abs(sum(json.loads(p.read_text())['maxUsd'] for p in Path('.').glob('*/config.json'))-2.2)<1e-8
d.mkdir()
(d/'config.json').write_text(json.dumps(cfg,indent=2))
(d/'port').write_text('8237')
(d/'sandbox').write_text(Path('Lore/sandbox').read_text())
