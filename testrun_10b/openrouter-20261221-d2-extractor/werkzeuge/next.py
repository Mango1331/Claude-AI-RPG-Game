from pathlib import Path
import json,shutil
r=Path('Cairn')
cfg=json.loads(Path('Pike/config.json').read_bytes())
cfg.update(seed=62844,city='Glassmere',maxUsd=.30,maxInputs=62)
r.mkdir()
(r/'config.json').write_text(json.dumps(cfg,indent=2))
shutil.copyfile('Pike/sandbox',r/'sandbox')
(r/'runner').write_text('dx/candidate')
(r/'port').write_text('8374')
