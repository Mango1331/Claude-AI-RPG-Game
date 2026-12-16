import json, glob, lzma, collections, statistics, sys
files = sorted(glob.glob('/home/user/Claude-AI-RPG-Game/testrun_10b/openrouter-20261211-nutzertest/kampagnen/**/calls.json.xz', recursive=True))
files += sorted(glob.glob('/home/user/Claude-AI-RPG-Game/testrun_10b/openrouter-20261210-*/kampagnen/**/calls.json.xz', recursive=True))
roles=collections.defaultdict(lambda: collections.defaultdict(list))
turns=collections.defaultdict(list)
nfiles=0
for f in files:
    try: d=json.load(lzma.open(f))
    except Exception as e: continue
    nfiles+=1
    for c in d:
        k=c['role']+('+repair' if c.get('repair') else '')
        for fld in ['prompt_tokens','prompt_chars','completion_tokens','ms','cached_tokens','reasoning_tokens']:
            v=c.get(fld)
            if isinstance(v,(int,float)): roles[k][fld].append(v)
        roles[k]['n'].append(1)
        turns[(f,c.get('turn'))].append(k)
print('files',nfiles,'calls',sum(len(v['n']) for v in roles.values()),'turns',len(turns))
med=lambda a: statistics.median(a) if a else None
p90=lambda a: sorted(a)[int(len(a)*0.9)] if a else None
for k,v in sorted(roles.items(), key=lambda x:-len(x[1]['n'])):
    print(f"{k:22s} n={len(v['n']):5d} prompt_tok med={med(v['prompt_tokens'])} p90={p90(v['prompt_tokens'])} chars med={med(v['prompt_chars'])} compl med={med(v['completion_tokens'])} p90={p90(v['completion_tokens'])} ms med={med(v['ms'])} p90={p90(v['ms'])} cached med={med(v['cached_tokens'])}")
h=collections.Counter(len(v) for v in turns.values())
print('calls per turn hist', sorted(h.items()))
combo=collections.Counter(tuple(sorted(collections.Counter(v).items())) for v in turns.values())
for c,n in combo.most_common(15): print(n,c)
