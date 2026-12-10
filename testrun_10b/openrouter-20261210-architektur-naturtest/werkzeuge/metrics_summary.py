# Naturtest: group summary of eval/metrics.json (P1 baseline N0/N0b vs X counter-probes N1 vs P2), engine roles only for cost per input
import json,statistics as st,sys
m=json.load(open(sys.argv[1] if len(sys.argv)>1 else 'eval/metrics.json'))
groups={}
for r in m:
    if r.get('missing'): continue
    g=r['id'].split('-')[0]; g = '-'.join(r['id'].split('-')[:2]) if r['id'].startswith(('P2-K13','P2-K14')) else g  # counter-probe groups apart
    groups.setdefault(g,[]).append(r)
def med(xs): xs=[x for x in xs if x is not None]; return round(st.median(xs),1) if xs else None
for g,rs in groups.items():
    inputs=sum(r['gameplay'] for r in rs); cost=sum(r['cost'] for r in rs)
    eng=['plan','narrator','extract','board','repair','extract_emergency','plan_repair']
    roles={}
    for r in rs:
        for k,v in r['roles'].items():
            x=roles.setdefault(k,{'calls':0,'cost':0,'prompt':0,'cached':0,'completion':0})
            for f in x: x[f]+=v.get(f,0)
    engcost=sum(v['cost'] for k,v in roles.items() if k not in ('player','preflight'))
    tok=lambda f: sum(r['tokens'][f] for r in rs)
    print(f"== {g}: runs {len(rs)} · gameplay inputs {inputs} · ledger cost {cost:.4f} USD · per input {cost/inputs:.5f} (engine roles {engcost/inputs:.5f})")
    print(f"   engine calls/input {sum(r['engine_calls'] for r in rs)/inputs:.2f} · all calls/input {sum(r['calls'] for r in rs)/inputs:.2f} · repairs {sum(r['repairs'] for r in rs)} · emergency {sum(r['emergency'] for r in rs)} · transport errors {sum(r['transport']['errors'] for r in rs)} retries {sum(r['transport']['retries'] for r in rs)}")
    print(f"   tokens prompt {tok('prompt')} cached {tok('cached')} ({100*tok('cached')/max(1,tok('prompt')):.0f} %) completion {tok('completion')} reasoning {tok('reasoning')}")
    print(f"   latency usable median of run medians {med([r['latency']['usable_median'] for r in rs])} ms, max p90 {max([r['latency']['usable_p90'] or 0 for r in rs])} ms; visible median {med([r['latency']['visible_median'] for r in rs])}")
    ctx=[r['context'] for r in rs if r.get('context')]
    print(f"   narrator context first median {med([c['first']['prompt'] for c in ctx])} → last median {med([c['last']['prompt'] for c in ctx])} tok; growth per turn median {med([c['per_turn_tokens'] for c in ctx])}")
    for k,v in sorted(roles.items(), key=lambda kv:-kv[1]['cost']):
        print(f"   role {k}: calls {v['calls']} cost {v['cost']:.4f} ({v['cost']/inputs:.5f}/input) prompt {v['prompt']} cached {v['cached']}")
