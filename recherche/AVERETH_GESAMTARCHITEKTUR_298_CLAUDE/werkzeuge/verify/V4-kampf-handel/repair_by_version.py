import json, glob, lzma, collections
root='/home/user/Claude-AI-RPG-Game/testrun_10b'
files=sorted(glob.glob(root+'/openrouter-2026121*/**/chat.jsonl.xz', recursive=True))
TR={'buy','sell','offer.accept','pay'}
stats=collections.defaultdict(collections.Counter)
bydir=collections.defaultdict(collections.Counter)
hudtrade=collections.Counter()
for fn in files:
    try: rows=[json.loads(l) for l in lzma.open(fn,'rt',encoding='utf-8') if l.strip()]
    except Exception: continue
    seen=set(); d=fn.split('testrun_10b/')[1].split('/')[0]
    for m in rows:
        a=(m.get('extra') or {}).get('avereth')
        if not isinstance(a,dict) or not m.get('is_user'): continue
        if a.get('input_hash') in seen: continue
        seen.add(a.get('input_hash'))
        hud=bool(a.get('action_input')) or bool((m.get('extra') or {}).get('avereth_action_input'))
        plan=a.get('plan') or {}
        res=[]
        for o in [e for e in a.get('events') or [] if e.get('t')=='outcome.recorded']: res+=(o.get('d',{}).get('outcome') or {}).get('resolutions',[]) or []
        istrade=any(r.get('type') in TR for r in res)
        if istrade: hudtrade['hud' if hud else 'free']+=1
        calls=len(plan.get('llm') or [])
        if not calls: continue
        cmds=[c.get('type') for c in ((a.get('interp') or {}).get('commands') or [])]
        cls='handel' if any(c in TR for c in cmds) else 'other'
        v=plan.get('version')
        stats[(v,cls)]['turns']+=1; stats[(v,cls)]['rep']+=1 if plan.get('repaired') else 0
        bydir[(d,cls)]['turns']+=1; bydir[(d,cls)]['rep']+=1 if plan.get('repaired') else 0
for k in sorted(stats, key=str): v=stats[k]; print(k, v['turns'], v['rep'], round(v['rep']/v['turns'],3))
print()
for k in sorted(bydir): v=bydir[k]; print(k, v['turns'], v['rep'], round(v['rep']/v['turns'],3))
print('Handelszüge (Resolutions) nach Eingang', dict(hudtrade))
