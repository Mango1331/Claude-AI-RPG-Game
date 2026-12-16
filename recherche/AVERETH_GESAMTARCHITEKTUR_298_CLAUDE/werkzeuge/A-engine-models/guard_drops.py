import json, glob, lzma, collections
exec(open('/tmp/claude-0/s/736343001774/scratchpad/A-engine-models/plan_empty.py').read().split("for label, fl")[0])
for label, fl in [('runner', files), ('user', user)]:
    drops=collections.Counter(); planned=0; turns_with_drop=0; repaired=collections.Counter(); recov=collections.Counter(); errs=collections.Counter()
    examples=[]
    for f in fl:
        try: msgs=load(f)
        except Exception: continue
        for m in msgs:
            if not m.get('is_user'): continue
            r=(m.get('extra') or {}).get('avereth') or {}
            pl=r.get('plan')
            if not pl: continue
            planned+=1
            if pl.get('repaired'): repaired['repaired']+=1
            if pl.get('recovery'): recov[pl['recovery']]+=1
            ds=pl.get('dropped') or []
            if ds: turns_with_drop+=1
            for d in ds:
                drops[(d.get('rule'),d.get('type'))]+=1
                if len(examples)<12: examples.append((d.get('rule'),d.get('type'),(d.get('quote') or '')[:60], m['mes'][:90].replace('\n',' ')))
            if pl.get('hud_conflict'): errs['hud_conflict']+=1
            if r.get('action_error'): errs['action_error']+=1
    print(label,'planned',planned,'turns with guard drop',turns_with_drop, 'repaired',dict(repaired),'recovery',dict(recov), dict(errs))
    print('  drops',drops.most_common(20))
    for e in examples: print('   ',e)
