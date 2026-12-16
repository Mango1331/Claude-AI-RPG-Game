import json, glob, lzma, collections, re
exec(open('/tmp/claude-0/s/736343001774/scratchpad/A-engine-models/plan_empty.py').read().split("for label, fl")[0])
for label, fl in [('runner', files), ('user', user)]:
    n=0; hit=0; ex=[]
    for f in fl:
        try: msgs=load(f)
        except Exception: continue
        for m in msgs:
            if not m.get('is_user'): continue
            r=(m.get('extra') or {}).get('avereth') or {}
            pl=r.get('plan'); 
            if not pl or pl.get('failed'): continue
            raw=(pl.get('raw') or [''])[-1]
            try:
                j=json.loads(re.sub(r'^```(?:json)?|```$','',raw.strip()).strip())
                empty = isinstance(j,dict) and j.get('commands')==[]
            except Exception: empty = raw.strip() in ('[]',)
            if not empty: continue
            n+=1
            cmds=(r.get('interp') or {}).get('commands') or []
            if cmds:
                hit+=1
                if len(ex)<6: ex.append((cmds[0].get('type'), cmds[0].get('to'), (cmds[0].get('quote') or '')[:60]))
    print(label,'empty planner answers',n,'turned into a command by the engine (localApproach/boardRead)',hit, ex)
for label, fl in [('runner', files), ('user', user)]:
    n=0; boards=0
    for f in fl:
        try: msgs=load(f)
        except Exception: continue
        for m in msgs:
            if not m.get('is_user'): continue
            r=(m.get('extra') or {}).get('avereth') or {}
            if not r.get('plan') or r['plan'].get('failed'): continue
            n+=1
            ic=[c.get('type') for c in (r.get('interp') or {}).get('commands') or []]
            acts=[a.get('act') for a in (r.get('ir') or {}).get('acts') or [] if not a.get('dropped')]
            if 'board.read' in acts and 'board.read' not in ic: boards+=1
    print(label, 'planned', n, 'implicitBoardRead added board.read', boards)
