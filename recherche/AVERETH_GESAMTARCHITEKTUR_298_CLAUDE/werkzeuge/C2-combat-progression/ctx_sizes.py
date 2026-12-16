import json,glob,statistics,collections
# narration.context: per section sizes? compare combat vs non-combat replies
res=collections.defaultdict(list)
sect=collections.defaultdict(list)
for f in sorted(glob.glob('*/originals/chat*.jsonl')):
    for l in open(f,encoding='utf-8'):
        try:m=json.loads(l)
        except: continue
        if m.get('is_user'): continue
        av=(m.get('extra') or {}).get('avereth')
        if not isinstance(av,dict): continue
        nar=av.get('narration')
        if not isinstance(nar,dict) or 'context' not in nar: continue
        ctx=nar['context']
        evs=json.dumps(av.get('events'))
        combat=('combat' in json.dumps(av.get('hud') or '')) or ('avereth-combat-hud' in json.dumps(av.get('hud') or ''))
        if isinstance(ctx,dict):
            tot=sum(len(json.dumps(v)) for v in ctx.values())
            for k,v in ctx.items(): sect[(combat,k)].append(len(json.dumps(v)))
        else: tot=len(json.dumps(ctx))
        res[combat].append(tot)
for k,v in res.items(): print('combat' if k else 'story', len(v), 'median ctx chars', statistics.median(v))
ks=sorted(set(k for (_,k) in sect))
for k in ks:
    a=sect.get((True,k),[]); b=sect.get((False,k),[])
    print(f"{k:30s} combat n={len(a)} med={statistics.median(a) if a else 0:8.0f} | story n={len(b)} med={statistics.median(b) if b else 0:8.0f}")
