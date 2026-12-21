from pathlib import Path
import json,sys
from decimal import Decimal
pairs={'W':('oww3',['Rain','Brook']),'A':('nara',['Regen','Bach']),'B':('narb',['Shower','Ford']),'C':('narc',['Moss','River'])}
sessions=['we/Mara/st','we/Ivo/st','we/Linn/st','we/pilot/st','owscreen','owscreen2']
plans={}
for k,(engine,names) in pairs.items():
 for i,n in enumerate(names):
    plans[n]=[engine,['Briar','Lore'][i],62170+i,.12,27,(list(pairs).index(k)*2+i)%6]
for i,n in enumerate(['Hazel','Cliff','Sedge']):
 plans[n]=['narb' if i==0 else 'narfinal',['Kite','Briar','Lore'][i],62181+i,.33,82,[5,4,1][i]]
assert sum(Decimal(str(a[3])) for a in plans.values())==Decimal('1.95')<2
# Only available after the final save, successful verification and billing of Sedge.
if {'Heath','Grove'}.intersection(sys.argv[1:]):
 assert Path('Sedge/verify.json').exists() and Path('Sedge/done').read_text().startswith('0 ')
 for i,name in enumerate(('Heath','Grove')):
    plans[name]=['narfinal',['Briar','Lore'][i],62170+i,.12,27,[0,3][i]]
for n in sys.argv[1:]:
 engine,p,seed,cost,m,slot=plans[n]
 d=Path(n);d.mkdir()
 cfg=json.load(open('../owrun/'+p+'/config.json'))
 cfg.update(seed=seed,maxUsd=cost,maxInputs=m,steps=m*12)
 assert not cfg['approved'] and cfg['localPlayer'] and 'player' not in cfg['models']
 (d/'config.json').write_text(json.dumps(cfg,indent=2))
 (d/'port').write_text(str(8261+list(plans).index(n)))
 (d/'sandbox').write_text('/workspace/'+sessions[slot]+'/SillyTavern')
 (d/'runner').write_text(engine)
