import json, collections, statistics as st
rows=json.load(open('/tmp/claude-0/s/736343001774/scratchpad/H-external-research/calls.json'))
by=collections.defaultdict(list)
for r in rows:
    if r['error'] or not isinstance(r['prompt'],int): continue
    by[r['run']].append(r)
print(f"{'run':55}{'n':>5}{'cache%':>8}{'ext_prompt':>11}{'plan_prompt':>12}{'ext_ms':>8}{'plan_ms':>8}")
for run,rs in sorted(by.items()):
    tp=sum(r['prompt'] for r in rs); tc=sum((r['cached'] or 0) for r in rs)
    e=[r for r in rs if r['purpose']=='extract']; p=[r for r in rs if r['purpose']=='plan']
    m=lambda xs,k: round(st.median([x[k] for x in xs])) if xs else '-'
    print(f"{run[:55]:55}{len(rs):5}{100*tc/tp:8.1f}{str(m(e,'prompt')):>11}{str(m(p,'prompt')):>12}{str(m(e,'ms')):>8}{str(m(p,'ms')):>8}")
# cached runs only
c=[r for rs in by.values() for r in rs if any((x['cached'] or 0)>0 for x in by[r['run']])]
for purpose in ['plan','extract','extract_repair','plan_repair']:
    xs=[r for r in c if r['purpose']==purpose]
    if xs:
        tp=sum(r['prompt'] for r in xs); tc=sum((r['cached'] or 0) for r in xs)
        print('cached-route',purpose,len(xs),'cache%',round(100*tc/tp,1),'hit-calls%',round(100*sum(1 for r in xs if (r['cached'] or 0)>0)/len(xs),1))
