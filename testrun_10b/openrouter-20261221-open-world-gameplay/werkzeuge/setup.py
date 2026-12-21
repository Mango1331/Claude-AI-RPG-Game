import os,json,pathlib
plan=dict(Basalt=['Mara',.15,31,61101],Lore=['Ivo',.18,36,61102],Scout=['Linn',.22,47,61103],Ember=['Mara',.55,98,61104],Flint=['Ivo',.55,98,61105],Kite=['Linn',.55,98,61106])
assert sum(x[1] for x in plan.values())<=2.2
for i,(n,(profile,usd,m,seed)) in enumerate(plan.items()):
 d=pathlib.Path(n);d.mkdir(exist_ok=True)
 cfg=json.load(open('../we/'+profile+'/config.json'))
 cfg.update(seed=seed,maxUsd=usd,maxInputs=m,steps=m*11)
 (d/'config.json').write_text(json.dumps(cfg,indent=2))
 (d/'port').write_text(str(8231+i))
 (d/'sandbox').write_text('/workspace/we/'+(['Mara','Ivo','Linn'][i%3])+'/st/SillyTavern')
