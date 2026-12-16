import json, collections, glob, os
root='/home/user/Claude-AI-RPG-Game/testrun_10b/'
TR={'buy','sell','offer.accept','pay','offer.decline','give'}
tot=collections.Counter(); st=collections.Counter()
for d in sorted(glob.glob(root+'user-*')):
    fs=[f for f in glob.glob(d+'/**/*.jsonl',recursive=True)]
    if not fs: continue
    seen=set(); c=collections.Counter()
    for fn in fs:
        for l in open(fn,encoding='utf-8'):
            if not l.strip(): continue
            m=json.loads(l); a=(m.get('extra') or {}).get('avereth')
            if not isinstance(a,dict) or not m.get('is_user'): continue
            k=(a.get('input_hash'), str(m.get('send_date')))
            if k in seen: continue
            seen.add(k); c['turns']+=1
            hud=bool(a.get('action_input'))
            plan=a.get('plan')
            evs=a.get('events') or []
            res=[]
            for o in [e for e in evs if e.get('t')=='outcome.recorded']: res+=(o.get('d',{}).get('outcome') or {}).get('resolutions',[]) or []
            tr=[r for r in res if r.get('type') in TR]
            if tr:
                c['trade']+=1; c['trade_hud' if hud else 'trade_free']+=1
                if plan: c['trade_plan']+=1; c['trade_rep']+=1 if plan.get('repaired') else 0
                for r in tr:
                    if not hud: st[(r.get('type'),r.get('status'))]+=1
            if plan: c['plan']+=1; c['rep']+=1 if plan.get('repaired') else 0
    print(os.path.basename(d), dict(c)); tot.update(c)
print('GESAMT', dict(tot)); print('Freitext-Status', dict(st))
