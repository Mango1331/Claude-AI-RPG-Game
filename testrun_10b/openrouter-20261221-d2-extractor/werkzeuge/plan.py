from pathlib import Path
import json
# Separate, non-resumable campaign envelopes. Runner rejects a second live start.
for i,(n,template,slot) in enumerate([('Pike','Briar','Mara'),('Wren','Kite','Linn'),('Iris','Lore','Ivo')]):
    d=Path(n); d.mkdir()
    cfg=json.load(open('../owrun/'+template+'/config.json'))
    cfg.update(seed=62841+i,maxUsd=.45,maxInputs=82,steps=1100)
    assert not cfg['approved'] and cfg['localPlayer'] and 'player' not in cfg['models']
    (d/'config.json').write_text(json.dumps(cfg,indent=2))
    (d/'port').write_text(str(8371+i))
    (d/'sandbox').write_text('/workspace/we/'+slot+'/st/SillyTavern')
    (d/'runner').write_text('dx/live')
