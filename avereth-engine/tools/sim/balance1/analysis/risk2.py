import json,sys,collections
rows=[json.loads(l) for l in open(sys.argv[1]) if json.loads(l)['status']=='ok']
rows=[r for r in rows if r['death_policy']=='reload']
# per contract attempt: death on it? where?
A=collections.defaultdict(lambda:[0,0,0,0])  # n, any death, death site, death road
O=collections.defaultdict(lambda:[0,0])
SP=collections.defaultdict(lambda:[0,0])
for r in rows:
    deaths=collections.defaultdict(lambda: collections.Counter())
    for e in r['encounters']:
        if e[3]=='death': deaths[e[0]][e[1]]+=1
    for c in r['contract_log']:
        w=c.get('window'); lvl=c.get('pc_level')
        off = None if not w else w[0]-lvl
        ob = 'lab' if off is None else ('<=0' if off<=0 else ('+1..+3' if off<=3 else ('+4..+6' if off<=6 else '>=+7')))
        k=(r['label'],ob); d=deaths.get(c['n'],{})
        A[k][0]+=1; A[k][1]+= 1 if d else 0; A[k][2]+= 1 if d.get('site') else 0; A[k][3]+= 1 if (d.get('road') or d.get('road out') or d.get('road back')) else 0
    for e in r['encounters']:
        if e[2].startswith('spirit') and r['cls']=='warrior':
            g=e[6]; gb='<=0' if g<=0 else ('+1..+2' if g<=2 else ('+3..+5' if g<=5 else '>=+6'))
            SP[gb][0]+=1; SP[gb][1]+= e[3]=='death'
print('ADVENTURE (reload): strategy, window lower bound minus his level | contracts, with a death %, death at site %, death on the road %')
for k in sorted(A): n=A[k][0]; print(' ',*k,'|',n, round(100*A[k][1]/n), round(100*A[k][2]/n), round(100*A[k][3]/n))
print('WARRIOR vs spirit by gap', {k:f"{v[1]}/{v[0]}" for k,v in sorted(SP.items())})
# where tags in encounters
print('where values', collections.Counter(e[1] for r in rows for e in r['encounters']))
