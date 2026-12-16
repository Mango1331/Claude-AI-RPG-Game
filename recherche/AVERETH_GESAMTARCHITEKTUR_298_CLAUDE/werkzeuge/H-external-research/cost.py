import json, lzma, sys, collections, statistics as st
files=sys.argv[1:]
agg=collections.defaultdict(lambda: dict(n=0,cost=0.0,pt=0,ct=0,out=0))
samples=[]
for f in files:
    with lzma.open(f,'rt',encoding='utf-8') as fh:
        for line in fh:
            try:o=json.loads(line)
            except: continue
            u=(o.get('response') or {}).get('usage') if isinstance(o.get('response'),dict) else None
            if not u or 'cost' not in u: continue
            r=o['role']+('_repair' if o.get('repair') else '')
            a=agg[r]; a['n']+=1; a['cost']+=u['cost']; a['pt']+=u['prompt_tokens']; a['ct']+=(u.get('prompt_tokens_details') or {}).get('cached_tokens') or 0; a['out']+=u['completion_tokens']
            if len(samples)<3 and (u.get('prompt_tokens_details') or {}).get('cached_tokens'): samples.append(u)
tot=sum(a['cost'] for a in agg.values())
for r,a in sorted(agg.items(), key=lambda x:-x[1]['cost']):
    print(f"{r:14} n={a['n']:5} cost={a['cost']:.4f} ({100*a['cost']/tot:.1f}%) prompt={a['pt']} cached={a['ct']} ({100*a['ct']/max(1,a['pt']):.1f}%) out={a['out']}")
print('total',round(tot,4))
for s in samples[:2]: print(json.dumps(s))
