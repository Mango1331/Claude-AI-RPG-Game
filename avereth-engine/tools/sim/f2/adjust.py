#!/usr/bin/env python3
"""Read Frontier II optimization trials. Run in tools/sim as python3 f2/adjust.py.
No simulation. Direction of each contrast: variant minus Grove. Relative interval widths
use the clustered-seed delta routine in combat.py. n = jobs, starts = distinct seeds.
W/F/D win/flight/death, pct points, hp combat remaining %, chains HP as points.
"""
from pathlib import Path
import sys
sys.dont_write_bytecode=True
sys.path.insert(0,str(Path('f2').resolve()))
import combat as c
import critical as k
import chains as t
from collections import Counter, defaultdict
import gzip, json
def series(s):
    p=Path('results/f2')/s
    def read(f):
        with gzip.open(p/(f+'.json.gz'),'rt') as x:return json.load(x)
    plan=read('plan')
    print(s,plan['commit'],plan['config']['seed_base'],read('perf'))
    return p

def printtable(name,data,cols):
    print(name,cols)
    for key,d in data:print('/'.join(key),*[c.fmt(d[col]) for col in cols.split()])

def action():
    rows=c.load(series('O_action'))
    for by,conds,base,cols in [
        ('arm','',None,'n seeds W F D actions guard step drink basic stormstep decisions hp sta mp hit95 action95'),
        ('arm','','Grove','Wgain Wloss deltaW deltaW95 deltaD deltaD95 hpWW hpWW95 dSTA dMP dDrink decisionsWW transitions'),
        ('cls,arm','',None,'n W F D actions guard step drink basic stormstep decisions hp sta mp'),
        ('cls,arm','arm=Cost,Main,Step,NoBelt,NoBoth','Grove','Wgain Wloss deltaW deltaW95 deltaD deltaD95 hpWW hpWW95 dSTA dDrink decisionsWW'),
        ('cls,role,kit,arm','cls=warrior arm=Grove,Step',None,'W F D guard drink stormstep cleave heavy_slash basic decisions hp sta'),
        ('role,kit,arm','cls=warrior arm=Main,Step','Grove','W F D Wgain Wloss deltaW deltaW95 hpWW hpWW95 dSTA dDrink'),
        ('role,kit,arm','cls=rogue arm=Cost','Grove','W F D Wgain Wloss deltaW deltaW95 hpWW hpWW95 dSTA dDrink'),
        ('role,arm','arm=NoBelt','Grove','W F D Wgain Wloss deltaW deltaW95 hpWW hpWW95 dSTA dDrink'),
    ]: printtable(by,c.tables(rows,by.split(','),conds.split(),base),cols)
    # Contrasts in Warrior sets with Guard available (single only). Interactions are differences of paired differences.
    g={(x['rep'],x['seed'],x['arm']):x for x in rows if x['cls']=='warrior' and x['kit']=='single'}
    keys=[key[:2] for key in g if key[2]=='Grove']
    print('Guard single n W F D guard drink STA hp')
    for arm in ['Grove','Main','NoBelt','NoBoth']:
        d=c.summarize([(g[(*p,arm)],None) for p in keys])
        print(arm,*[c.fmt(d[x]) for x in 'n W F D guard drink sta hp'.split()])
    for name,l,r in [('guard with belt','Grove','Main'),('guard without belt','NoBelt','NoBoth'),('belt with guard','Grove','NoBelt'),('belt without guard','Main','NoBoth')]:
        d=c.summarize([(g[(*p,l)],g[(*p,r)]) for p in keys])
        print(name,*[c.fmt(d[x]) for x in 'deltaW deltaW95 deltaD deltaD95 hpWW hpWW95'.split()])
    for tag in 'WD':
        def diff(p,a,b):return 100*((g[(*p,a)]['tag']==tag)-(g[(*p,b)]['tag']==tag))
        pairs=[({'seed':p[1],'v':diff(p,'Grove','Main')},{'v':diff(p,'NoBelt','NoBoth')}) for p in keys]
        print('interaction',tag,*[c.fmt(x) for x in c.delta(pairs,lambda r:r['v'])])

def critical():
    p=series('O_critical')
    rows=k.read(p)
    for by,conds,base,cols in [
        ('arm,cls','',None,'n seeds W F D rounds hp rolls regular amb double odds mult hit95 action95 max'),
        ('arm,cls','','arm=Grove','gain loss dW dW95 dD dD95 dHP dHP95 dSTA dSTA95'),
        ('arm,cls,load','load=both',None,'W F D rolls regular amb double odds mult hit95 action95 max'),
        ('arm,cls,kit,load','load=both','arm=Grove','W F D gain loss dW dW95 dHP dHP95'),
    ]:printtable(by,k.summarize(rows,base,conds.split(),by.split(',')),cols)
    counter=Counter()
    with gzip.open(p/'results.jsonl.gz','rt') as f:
        for ln in f:
            a=json.loads(ln)
            n=0
            for hit in a['critical']['hits']:
                above=(hit['chance'] or 0)>.35
                amplified=hit['mult']>2.1
                if above or amplified:n+=1
                if above: counter[a['variant'],hit['skill'],'chance>35']+=1
                if above and hit['roll']>35 and hit['roll']<=round(100*hit['chance']):
                    counter[a['variant'],hit['skill'],'extra successes']+=1
                if amplified:counter[a['variant'],hit['skill'],'mult>2.1']+=1
            if n:counter[a['variant'],a['cls'],'jobs binding']+=1
    for key,v in sorted(counter.items()):print(*key,v)

def heal():
    p=series('O_heal')
    rows=t.load(p)
    for by,conds,base,cols in [
        ('stock,arm','',None,'n seeds W F D atLast loss1 loss2 loss3 loss4 drinks hp mp sta'),
        ('stock,arm','','Grove','Wgain Wloss dW dW95 dD dD95 dDrinks dHP dHP95 bothW dHPWW dHPWW95 transitions'),
        ('stock,cls,arm','stock=2',None,'W F D loss3 loss4 drinks hp'),
        ('stock,cls,kit,arm','stock=2','Grove','W F D Wgain Wloss dW dW95 dHPWW dHPWW95'),
    ]:printtable(by,t.tables(rows,by.split(','),conds.split(),base),cols)
    starts={}
    for x in rows:
        key=x['case'],x['rep']
        if x['stock']!='0': continue
        d={k:v for k,v in x.items() if k!='arm'}
        assert starts.setdefault(key,d)==d
    print('No stock control rows equal for all measured fields',len(starts))

if __name__=='__main__':
    if not __debug__:raise RuntimeError('Assertions required')
    todo={'action':action,'critical':critical,'heal':heal}
    for cmd in sys.argv[1:] or todo:todo[cmd]()
