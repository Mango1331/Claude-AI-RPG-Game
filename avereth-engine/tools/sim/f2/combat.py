#!/usr/bin/env python3
"""Read-only Frontier II tactics.fight tables. Run from tools/sim.
python3 f2/combat.py S_fight S_kit --by arm --base frontier
python3 f2/combat.py S_kit --where screen=1 cls=warrior --by role,kit --axis kit --base duel
python3 f2/combat.py S_fight --where screen=1 cls=warrior --by role,slots --show main,use
No pooling across series. SHA-256, full case x arm x rep and identical pair inputs checked.
Arm effects compare the exact case. Kit effects require matching remaining fields and seeds.
n=jobs, seeds=distinct starts. W/F/D/U=win/flight/death/unfinished. hp in % of max.
Means except n, seeds, W/F/D/U, action/skill counts, critical counts, maxima and quantiles.
95 ending on damage is p95 of fight maximum (pre-barrier). hit vs action separate.
95 ending on proportions or differences is a 95% interval. Wilson only for a single cell.
Differences are comparison minus reference (rates in percentage points), WW=both won.
transitions starts with the reference result. Missing interval when paired differences constant.
--where uses exact union per comma-separated field and intersection between fields.
"""
import argparse
import collections as co
import csv
import gzip
import hashlib
import json
import math
from pathlib import Path
import re
import sys

FAMILIES = {
    'main':'n,seeds,W,F,D,U,win_pct,death_pct,rounds,decisions,hp,potions',
    'stats':'win95,death95,fled95,round50,round90,hp10,hp50,hp90',
    'use':'actions,attacks,guard,step,ward,drink,basic,move,refusals,fallbacks',
    'skill':'stormstep,heavy_slash,cleave,flame_lance,arcane_wave,thunderstone,piercing_thrust,twin_fang,fan_of_blades',
    'dmg':'sta,mp,hp_used,hits,taken,damage,received,crit,ambcrit,enemycrit,enemyamb,critmax,foecritmax,hit95,action95,in95,in_action95,hitmax,actionmax',
    'pairs':'Wgain,Wloss,Dgain,Dloss,Fgain,Floss,deltaW,deltaW95,deltaD,deltaD95,deltaF,deltaF95,bothW,hpWW,hpWW95,decisionsWW,decisionsWW95',
    'change':'dHP,dHP95,dRounds,dDecision,dMP,dSTA,dDrink,transitions',
}
FLAG_FIELDS = ['guardMinor','guardCost','guardScale','basicBase','basicCost','stepPct','approach','cap','maxMult','critScale','twinScale','precision','ambushRoll','elite','boss','gap','resolve']
def fmt(x):
    return str(x) if not isinstance(x,float) else str(round(x,2))

def stable(x):
    return json.dumps(x,sort_keys=True,separators=(',',':')) if isinstance(x,(dict,list)) else str(x)

def load(path):
    planfile='plan.json.gz'
    datafile='results.jsonl.gz'
    catalog={line.split()[1]:line.split()[0] for line in (path/'SHA256SUMS').read_text().splitlines()}
    for name in [planfile,datafile,'cases.json.gz','summary.json.gz']:
        with (path/name).open('rb') as f:
            if hashlib.file_digest(f,'sha256').hexdigest()!=catalog[name]:
                raise ValueError(f'Checksum failed {path}/{name}')
    def read(name):
        with gzip.open(path/name,'rt') as f:
            return json.load(f)
    plan=read(planfile)
    config=plan['config']
    summary=read('summary.json.gz')['runner']
    cases={c['id']:c for c in read('cases.json.gz')}
    if config['task']!='tactics.fight' or not summary['complete']:
        raise ValueError('Need a complete tactics.fight series')
    arms={arm['id'] if arm else 'product':arm for arm in config['variants']}
    settings={}
    for name,arm in arms.items():
        fe=next((x['set'] for x in (arm or {}).get('patches',[]) if x['target']=='rules.json:fe'),{})
        combat=fe.get('combat',{})
        settings[name]={k:stable(combat.get(k,'-')) for k in FLAG_FIELDS}
        belt='B' if fe.get('belt') else '-'
        guard='G' if combat.get('guardMinor') else '-'
        settings[name].update(screen=str(int(bool(re.fullmatch(r'P\d+',name)))),slots=guard+belt if fe else 'na')
    keys=set()
    seeds={}
    rows=[]
    with gzip.open(path/datafile,'rt') as f:
        for line in f:
            r=json.loads(line)
            name,case=r['variant'],r['case']
            key=(case,name,r['rep'])
            if key in keys or r['status']!='ok' or not 0<=r['rep']<config['reps'] or r['pair']!=cases[case]['pair']:
                raise ValueError(f'Invalid job {key}')
            keys.add(key)
            if seeds.setdefault((r['pair'],r['rep']),r['seed'])!=r['seed']:
                raise ValueError(f'Inconsistent paired seeds for {key}')
            spec=r['spec']
            if spec!={k:v for k,v in cases[case].items() if k not in ('id','pair')}:
                raise ValueError(f'Case inputs differ for {key}')
            role=case.split('|')[0]
            weights=spec.get('stats',{})
            focus=max(weights,key=weights.get) if isinstance(weights,dict) and weights else '-'
            mobile=spec.get('profile_overrides',{}).get('tactics',{}).get('mobile')
            if mobile is not None:role=role.removesuffix('-step' if mobile else '-hold')
            if focus!='-':role=role.removesuffix('-'+focus)
            suffix='-'+r['cls']+'-'+str(spec.get('label'))
            if role.endswith(suffix): role=role[:-len(suffix)]
            a=r['acts']
            st=r['strikes']
            pc,foe=st['pc'],st['foe']
            tag={'death':'D','fled':'F','win':'W','unfinished':'U'}[r['outcome']]
            x={**settings[name],**{k:stable(spec.get(k,'-')) for k in ('label','stats','build','gear','opening','passives')},
                'rank':r['rank'],'level':str(r['level']),'foe':r['foe'],'band':r['band'],'seed':r['seed'],'pair':r['pair'],
                'case':case,'arm':name,'role':role,'kit':str(spec.get('label') or stable(spec.get('kit'))),
                'cls':r['cls'],'rep':r['rep'],'tag':tag,'spec':spec,'focus':focus,'mobile':stable(mobile),
                'rounds':r['rounds'],'decisions':r['decisions'],'hp':round(r['hp_share']*100,3),
                'potions':r['potions'],'mp':r['mp_used'],'sta':r['sta_used'],'hp_used':r['hp_used'],
                'actions':sum(a.values()),'attacks':sum(st['skills'].values()),'guard':a.get('skill:warrior.guard',0),
                'step':a.get('skill:rogue.evasive_step',0),'ward':a.get('skill:mage.arcane_ward',0),
                'drink':a.get('item',0),'move':a.get('move',0),'refusals':r['rejections'],'fallbacks':r['fallbacks'],
                'basic':sum(v for k,v in st['skills'].items() if k.endswith('.basic_attack') or k.startswith('weapon.')),
                'hits':pc['n']-pc['miss'],'taken':foe['n']-foe['miss'],'damage':pc['sum'],'received':foe['sum'],
                'crit':pc['crit']-pc['crit_ambush'],'ambcrit':pc['crit_ambush'],'enemycrit':foe['crit']-foe['crit_ambush'],
                'enemyamb':foe['crit_ambush'],'hit':pc['max'],'action':pc['max_action'],'in':foe['max'],'in_action':foe['max_action'],
                'critmax':max(st['multipliers']['pc'],default=0),'foecritmax':max(st['multipliers']['foe'],default=0)}
            for k,v in st['skills'].items():
                n=k.split('.')[-1]
                if n in FAMILIES['skill'].split(','): x[n]=v
            rows.append(x)
    if len(rows)!=len(cases)*config['reps']*len(arms) or len(rows)!=summary['rows']:
        raise ValueError('Incomplete series')
    return rows

def paired(rows,base,axis,wanted):
    if not base:
        return [(r,None) for r in rows if wanted(r)]
    def match(r):
        if axis=='arm': return r['case'],r['pair'],r['seed'],r['rep']
        other={k:v for k,v in r['spec'].items() if k not in ('label',axis,'stats' if axis=='focus' else None)}
        if axis=='mobile':
            profile=dict(other['profile_overrides'])
            profile['tactics']={k:v for k,v in profile['tactics'].items() if k!='mobile'}
            other['profile_overrides']=profile
        return r['arm'],r['pair'],r['seed'],r['rep'],stable(other)
    ref={}
    for r in rows:
        if r[axis]!=base: continue
        key=match(r)
        if key in ref: raise ValueError('Ambiguous pair, narrow --where first')
        ref[key]=r
    if not ref: raise ValueError('Base not found')
    out=[]
    for r in rows:
        if r[axis]==base or not wanted(r): continue
        key=match(r)
        if key not in ref: raise ValueError(f'Missing pair {r["case"]} vs {base}')
        out.append((r,ref[key]))
    return out

Z=1.959963984540054
def ci(mid,spread):
    return f'[{mid-spread:.2f},{mid+spread:.2f}]'
def wilson(good,n):
    p=good/n
    adj=1+Z**2/n
    return ci(100*(p+Z**2/2/n)/adj,100*Z*math.sqrt(p*(1-p)/n+Z**2/(4*n*n))/adj)

def delta(pairs,f):
    """95% normal approximation, cluster-robust correction for repeated starts, no artificial precision for constants."""
    if not pairs:return '-', '-'
    values=[f(a)-f(b) for a,b in pairs]
    mean=sum(values)/len(values)
    clusters=co.defaultdict(float)
    for (a,b),d in zip(pairs,values): clusters[a['seed']]+=d-mean
    m=len(clusters)
    if m<2 or max(values)==min(values): return mean,'-'
    se=math.sqrt(m/(m-1)*sum(d*d for d in clusters.values()))/len(values)
    return mean,ci(mean,Z*se) if se>1e-10 else '-'

def summarize(pairs):
    n=len(pairs)
    rows=[a for a,_ in pairs]
    seeds=len({r['seed'] for r in rows})
    count=co.Counter(r['tag'] for r in rows)
    d=dict(n=n,seeds=seeds,**{k:count[k] for k in 'WFDU'})
    cell=len({(r['arm'],r['case']) for r in rows})==1
    for k,key in zip('WDF',['win','death','fled']):
        d[key+'_pct']=100*count[k]/n
        d[key+'95']=wilson(count[k],n) if cell and seeds==n else '-'
    for k in ['rounds','decisions','hp','potions','mp','sta','hp_used','hits','taken','damage','received']:
        d[k]=sum(r[k] for r in rows)/n
    for k in (FAMILIES['use']+','+FAMILIES['skill']+',crit,ambcrit,enemycrit,enemyamb').split(','):
        d[k]=sum(r.get(k,0) for r in rows)
    for k in ('critmax','foecritmax','hit','action'):
        d[k if k.endswith('max') else k+'max']=max(r[k] for r in rows)
    for k,qs in [('rounds',[50,90]),('hp',[10,50,90]),('hit',[95]),('action',[95]),('in',[95]),('in_action',[95])]:
        v=sorted(r[k] for r in rows)
        for q in qs:d[('round' if k=='rounds' else k)+str(q)]=v[math.ceil(q*n/100)-1]
    if pairs[0][1] is not None:
        tr=co.Counter(b['tag']+a['tag'] for a,b in pairs)
        d['transitions']=' '.join(f'{k}={tr[k]}' for k in sorted(tr))
        for k in 'WDF':
            d[k+'gain']=sum(v for t,v in tr.items() if t[0]!=k and t[1]==k)
            d[k+'loss']=sum(v for t,v in tr.items() if t[1]!=k and t[0]==k)
            d['delta'+k],d['delta'+k+'95']=delta(pairs,lambda x:100*(x['tag']==k))
        both=[(a,b) for a,b in pairs if a['tag']==b['tag']=='W']
        d['bothW']=len(both)
        for k in ('hp','decisions'):
            d[k+'WW'],d[k+'WW95']=delta(both,lambda x:x[k])
        for k,label in zip(('hp','rounds','decisions','mp','sta','potions'),('HP','Rounds','Decision','MP','STA','Drink')):
            d['d'+label],d['d'+label+'95']=delta(pairs,lambda x:x[k])
    return d

def tables(rows,by,where=(),base=None,axis='arm'):
    filters=[x.split('=',1) for x in where]
    groups=co.defaultdict(list)
    def wanted(a):return all(str(a[k]) in v.split(',') for k,v in filters)
    for a,b in paired(rows,base,axis,wanted):
        groups[tuple(a[k] for k in by)].append((a,b))
    if not groups:raise ValueError('Empty selection')
    for key in sorted(groups):yield key,summarize(groups[key])

if __name__=='__main__':
    p=argparse.ArgumentParser(description=__doc__,formatter_class=argparse.RawDescriptionHelpFormatter,
        epilog='\n'.join(k+' = '+v for k,v in FAMILIES.items()))
    p.add_argument('series',nargs='+')
    p.add_argument('--root',default='results/f2')
    p.add_argument('--by',default='arm')
    p.add_argument('--show',default='main')
    p.add_argument('--where',nargs='*',default=[])
    p.add_argument('--axis',default='arm',choices=['arm','focus','mobile','kit','band','label','opening','gear','stats','passives'])
    p.add_argument('--base',help='Reference level. Excluded from output, independent of filters on compared rows.')
    a=p.parse_args()
    cols=[v for k in a.show.split(',') for v in FAMILIES.get(k,k).split(',')]
    by=a.by.split(',')
    w=csv.writer(sys.stdout,delimiter='\t',lineterminator='\n')
    w.writerow(['series',*by,*cols])
    for name in a.series:
        rows=load(Path(a.root)/name)
        for key,d in tables(rows,by,a.where,a.base,a.axis):
            w.writerow([name,*key,*[fmt(d[k]) for k in cols]])
        del rows
