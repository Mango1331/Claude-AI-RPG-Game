import json,sys,collections
rows=[json.loads(l) for l in open(sys.argv[1]) if json.loads(l)['status']=='ok']
print('CAREER: cls strategy policy | n reachedE% deadPerm% deathsMean firstDeathMedianLevel days(median) contracts')
C=collections.defaultdict(list)
for r in rows: C[(r['cls'],r['label'],r['death_policy'])].append(r)
med=lambda x: sorted(x)[len(x)//2] if x else None
for k in sorted(C):
    rr=C[k]; n=len(rr)
    fd=[r['first_death']['pc_level'] if isinstance(r['first_death'],dict) else r['first_death'] for r in rr if r['first_death']]
    print(*k,'|',n, round(100*sum(r['level']>=15 for r in rr)/n), round(100*sum(r['ended']=='death' for r in rr)/n), round(sum(r['deaths'] for r in rr)/n,1), med([x for x in fd if isinstance(x,int)]), med([r['days'] for r in rr]), round(sum(r['attempts'] for r in rr)/n,1))
print('\nENCOUNTER (reload runs, all fights incl. reverted): where count | fights death% (by class w/m/r)')
E=collections.defaultdict(lambda: collections.defaultdict(lambda:[0,0]))
G=collections.defaultdict(lambda: collections.defaultdict(lambda:[0,0]))
F=collections.defaultdict(lambda: collections.defaultdict(lambda:[0,0]))
for r in rows:
    if r['death_policy']!='reload': continue
    for e in r['encounters']:
        n_,where,foes,out,lvl,rev,gap,elite=e
        cnt=len(foes.split('+')); d=out=='death'
        k=(where, min(cnt,4)); E[k][r['cls']][0]+=1; E[k][r['cls']][1]+=d
        gb='<=-3' if gap is None or gap<=-3 else ('-2..0' if gap<=0 else ('+1..+2' if gap<=2 else ('+3..+5' if gap<=5 else '>=+6')))
        G[(gb,)][r['cls']][0]+=1; G[(gb,)][r['cls']][1]+=d
        fam=foes.split('+')[0].split('@')[0]
        F[(fam,)][r['cls']][0]+=1; F[(fam,)][r['cls']][1]+=d
def show(T,title,minn=0):
    print(title)
    for k in sorted(T, key=lambda x: [str(i) for i in x]):
        tot=sum(v[0] for v in T[k].values())
        if tot<minn: continue
        print(' ',*k,'| n',tot, ' '.join(f"{c[0]}:{T[k][c][1]}/{T[k][c][0]}={100*T[k][c][1]/T[k][c][0]:.0f}%" for c in ['warrior','mage','rogue'] if T[k][c][0]))
show(E,'by where, count')
show(G,'by level gap (foe-pc)')
show(F,'by first foe kind (n>=30)',30)
print('\nFIRST DEATH (all runs): where / foe kind / gap')
W=collections.Counter(); K=collections.Counter(); GG=collections.Counter()
for r in rows:
    f=r['first_death']
    if not f: continue
    W[(r['cls'],f['where'])]+=1; K[f['foes'][0].split('@')[0]]+=1; GG[f['gap']]+=1
print(' where', sorted(W.items())); print(' foe', K.most_common()); print(' gap', sorted(GG.items(), key=lambda x: (x[0] is None, x[0] or 0)))
