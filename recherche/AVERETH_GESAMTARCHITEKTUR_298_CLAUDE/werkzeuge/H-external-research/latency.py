import json, lzma, sys, statistics as st, collections
g=collections.defaultdict(list)
for f in sys.argv[1:]:
    for c in json.load(lzma.open(f,'rt',encoding='utf-8')):
        if c.get('error') or not isinstance(c.get('prompt_tokens'),int) or c.get('repair'): continue
        unc=c['prompt_tokens']-(c.get('cached_tokens') or 0)
        hit='hit' if unc < 0.3*c['prompt_tokens'] else 'miss'
        g[(c['role'],hit)].append((c['ms'],c['completion_tokens'],unc))
for k,v in sorted(g.items()):
    ms=[x[0] for x in v]; co=[x[1] for x in v]
    # ms per output token
    print(k,'n',len(v),'ms_med',round(st.median(ms)),'compl_med',round(st.median(co)),'unc_med',round(st.median([x[2] for x in v])), 'ms/compl_tok med', round(st.median([x[0]/max(1,x[1]) for x in v]),1))
