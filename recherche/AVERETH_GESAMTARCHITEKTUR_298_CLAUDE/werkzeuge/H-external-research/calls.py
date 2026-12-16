import json, sys, os, glob, statistics as st, collections, re
root = '/home/user/Claude-AI-RPG-Game/testrun_10b'
files = [f for f in glob.glob(root+'/**/chat*.jsonl', recursive=True)]
seen=set(); rows=[]
def walk(o, out):
    if isinstance(o, dict):
        if 'purpose' in o and 'ms' in o and isinstance(o.get('purpose'), str): out.append(o)
        for v in o.values(): walk(v, out)
    elif isinstance(o, list):
        for v in o: walk(v, out)
for f in files:
    run = os.path.relpath(f, root).split('/')[0]
    if run.startswith('archiv'): run = '/'.join(os.path.relpath(f, root).split('/')[:2])
    with open(f, encoding='utf-8', errors='replace') as fh:
        for i,line in enumerate(fh):
            try: o=json.loads(line)
            except Exception: continue
            # only active message record, not swipe copies: take extra.avereth only
            ex = o.get('extra',{}).get('avereth') if isinstance(o,dict) else None
            if not ex: continue
            out=[]; walk(ex,out)
            for c in out:
                key=(run, c.get('purpose'), c.get('ms'), c.get('prompt'), c.get('completion'))
                if key in seen: continue
                seen.add(key); rows.append(dict(run=run, **{k:c.get(k) for k in ('purpose','ms','prompt','cached','completion','reasoning','finish','error')}))
json.dump(rows, open('/tmp/claude-0/s/736343001774/scratchpad/H-external-research/calls.json','w'))
print('files',len(files),'calls',len(rows))
by=collections.defaultdict(list)
for r in rows:
    if r['error']: continue
    base=re.sub(r'_(repair|recovery|emergency)$','',r['purpose'])
    by[r['purpose']].append(r)
def med(xs): xs=[x for x in xs if isinstance(x,(int,float))]; return round(st.median(xs)) if xs else None
print(f"{'purpose':22}{'n':>6}{'prompt_med':>11}{'cached_med':>11}{'cache%':>8}{'compl_med':>10}{'reas_med':>9}{'ms_med':>8}{'len%':>6}")
for p,rs in sorted(by.items(), key=lambda x:-len(x[1])):
    pr=[r['prompt'] for r in rs if isinstance(r['prompt'],int)]
    ca=[r['cached'] or 0 for r in rs if isinstance(r['prompt'],int) and r['cached'] is not None]
    tot_p=sum(r['prompt'] for r in rs if isinstance(r['prompt'],int) and r['cached'] is not None)
    tot_c=sum(ca)
    ln=sum(1 for r in rs if r['finish']=='length')
    print(f"{p:22}{len(rs):6}{str(med(pr)):>11}{str(med(ca)):>11}{(100*tot_c/tot_p if tot_p else 0):8.1f}{str(med([r['completion'] for r in rs])):>10}{str(med([r['reasoning'] for r in rs])):>9}{str(med([r['ms'] for r in rs])):>8}{(100*ln/len(rs)):6.1f}")
