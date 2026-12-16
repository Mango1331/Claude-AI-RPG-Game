import json, lzma, sys, glob, statistics as st, collections, os
# For each request: chars of system msg, of first user msg; longest common prefix with the previous request of the same role.
files = sys.argv[1:]
agg = collections.defaultdict(lambda: collections.defaultdict(list))
for f in files:
    prev = {}
    with lzma.open(f,'rt',encoding='utf-8') as fh:
        for line in fh:
            try: o=json.loads(line)
            except: continue
            role=o.get('role'); req=o.get('request') or {}
            msgs=req.get('messages') or []
            if not msgs: continue
            full=''.join(m.get('role','')+':'+(m.get('content') if isinstance(m.get('content'),str) else json.dumps(m.get('content')))+'\n' for m in msgs)
            sysc=msgs[0].get('content','') if msgs[0].get('role')=='system' else ''
            r = role + ('_repair' if o.get('repair') else '')
            a=agg[r]
            a['total'].append(len(full)); a['system'].append(len(sysc))
            p=prev.get(role)
            if p is not None:
                n=0; L=min(len(p),len(full))
                while n<L and p[n]==full[n]: n+=1
                a['lcp'].append(n); a['lcp_frac'].append(n/len(full))
            prev[role]=full
            u=o.get('response',{}) if isinstance(o.get('response'),dict) else {}
for r,a in agg.items():
    print(r, 'n',len(a['total']), 'total_chars_med',round(st.median(a['total'])), 'system_chars_med',round(st.median(a['system'])),
          'lcp_med', round(st.median(a['lcp'])) if a['lcp'] else '-', 'lcp_frac_med', round(st.median(a['lcp_frac']),3) if a['lcp_frac'] else '-')
