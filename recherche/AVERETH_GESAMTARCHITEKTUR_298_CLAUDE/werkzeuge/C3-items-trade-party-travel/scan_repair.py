import json, glob, lzma, collections
root='/home/user/Claude-AI-RPG-Game/testrun_10b'
files=sorted(glob.glob(root+'/openrouter-2026121*/**/chat.jsonl.xz', recursive=True))
TR={'buy','sell','offer.accept','pay'}; GO={'go','journey.continue'}; PARTY={'party'}
stats=collections.defaultdict(lambda: collections.Counter())
for fn in files:
    try: rows=[json.loads(l) for l in lzma.open(fn,'rt',encoding='utf-8') if l.strip()]
    except Exception: continue
    seen=set()
    for m in rows:
        a=(m.get('extra') or {}).get('avereth')
        if not isinstance(a,dict) or not m.get('is_user'): continue
        if a.get('input_hash') in seen: continue
        seen.add(a.get('input_hash'))
        plan=a.get('plan') or {}
        calls=len(plan.get('llm') or [])
        if not calls: continue
        cmds=[c.get('type') for c in ((a.get('interp') or {}).get('commands') or [])]
        cls='handel' if any(c in TR for c in cmds) else 'reise' if any(c in GO for c in cmds) else 'sonst'
        stats[cls]['turns']+=1; stats[cls]['calls']+=calls; stats[cls]['repaired']+= 1 if plan.get('repaired') else 0
for k,v in stats.items(): print(k, dict(v), 'Aufrufe/Zug', round(v['calls']/v['turns'],2), 'Reparaturquote', round(v['repaired']/v['turns'],3))
