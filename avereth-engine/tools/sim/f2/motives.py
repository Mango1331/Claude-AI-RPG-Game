#!/usr/bin/env python3
"""Archive-only audit of adventure.run passives. From tools/sim, with Python 3.11+:
python3 f2/motives.py H_regular H_risk H_study H_cautious
python3 f2/motives.py H_regular --by arm,cls --view first
python3 f2/motives.py H_regular --view cards --by arm,name --where arm=Wacht
python3 f2/motives.py H_regular --view pairs --base frontier
python3 f2/motives.py H_regular --view trials --by arm,trial,rest
All series reported separately. Use --where key=value1,value2 ... for exact unions.
Run axes: arm,cls,label,case,kit,build,end,rank,profile,strategy,gap,early,cadence,style,market,stop.
reached counts runs that reached their case-specific stop level.
Card axes: name,quality,motive,phase,status,condition,first,signature,seed,id,level.
Additional axes for trials: trial,rest,encounterLevel,encounterRank. Effects: effect.
phase is the offer's rank. Activity is cumulative after acceptance, including any D spill.
rareFE only counts acceptance up to level 29. rareFELocal counts its later direct effect.
duplicate counts careers with at least two accepted identical scope, condition and effects.
L10/L50/L90: 10th, median and 90th
acquisition levels among successful acquisitions (runs: first only).
Card groups count offers, including declines. first=1 only on initial offer in journal order.
Trigger/changed counts describe events for one source, not a causal change in victories.
Pairs: same case x seed, baseline -> arm. Cluster-robust approximate normal 95% delta
in percentage points by seed. Wilson intervals only if seeds not repeated within group.
"""
from argparse import ArgumentParser, RawDescriptionHelpFormatter
from collections import Counter, defaultdict
from pathlib import Path
from statistics import median
import csv
import gzip
import hashlib
import json
import math
import sys
from combat import delta, wilson

def quant(a,p):
    return sorted(a)[math.ceil(len(a)*p)-1] if a else '-'

def phases(k):
    return 'F' if k<15 else 'E' if k<30 else 'D+'

def rows(path):
    catalog={s.split()[1]:s.split()[0] for s in (path/'SHA256SUMS').read_text().splitlines()}
    for name in ['plan.json.gz','cases.json.gz','results.jsonl.gz','summary.json.gz']:
        with (path/name).open('rb') as f:
            if hashlib.file_digest(f,'sha256').hexdigest()!=catalog[name]:
                raise ValueError(f'Checksum failed {path}/{name}')
    def load(file):
        with gzip.open(path/(file+'.json.gz'),'rt') as f: return json.load(f)
    plan=load('plan')
    cfg=plan['config']
    summary=load('summary')['runner']
    cases={c['id']:c for c in load('cases')}
    assert cfg['task']=='adventure.run' and summary['complete']
    arms={}
    for variant in cfg['variants']:
        data=variant or {}
        fe=next((x.get('set',{}) for x in data.get('patches',[]) if x['target']=='rules.json:fe'),{})
        p=fe.get('passives')
        arms[data.get('id','product')]=dict(gap=p.get('rareGap',6),early=p.get('earlyPct',50),
            cadence=p.get('cadenceLevel',15),style=p.get('styles',0)) if p is not None else dict.fromkeys(('gap','early','cadence','style'),'-')
    seen,seeds,out=set(),{},[]
    with gzip.open(path/'results.jsonl.gz','rt') as f:
        for line in f:
            r=json.loads(line)
            arm,rep,case=r['variant'],r['rep'],r['case']
            key=(arm,case,rep)
            assert key not in seen and 0<=rep<cfg['reps'] and arm in arms
            assert r['status']=='ok' and r['pair']==cases[case]['pair']
            assert r['spec']=={k:v for k,v in cases[case].items() if k not in ('id','pair')}
            seed=r['seed']
            assert seeds.setdefault((r['pair'],rep),seed)==seed
            seen.add(key)
            fe=r['fe']
            ps=fe['passives']
            assert len({x['evidence'] for x in ps})==len(ps)
            held={x['id'] for x in ps if x['status']=='accepted' and 'lost_level' not in x}
            assert len(held)<=4
            for i,p in enumerate(ps):
                assert p['status'] in ('accepted','declined','open')
                assert p['fights']>=0 and 0<=p['causal']<=p['uses']<=p['possible']
                assert p['status']=='accepted' or (p['fights']==0 and 'gained_level' not in p)
                if p['status']=='accepted': assert p['level']<=p['gained_level']
                if 'lost_level' in p: assert p['replaced_by'] in {q['id'] for q in ps if q['status']=='accepted'}
                p['first']=int(i==0)
                p['phase']=phases(p['level'])
                p['motive']=p['evidence'].split(':',1)[1] if p['origin']=='insight' else p['origin']
                p['signature']=json.dumps([p['scope'],p.get('condition'),sorted(p['effects'],key=lambda x:json.dumps(x,sort_keys=True))],sort_keys=True,separators=(',',':'))
                p['condition']=(p.get('condition') or {}).get('kind','none')
            statuses=Counter(p['status'] for p in ps)
            for k in ('accepted','declined'): assert statuses[k]==fe['evidence_by'].get(k,0)
            assert len(fe['pending'])==fe['evidence_by'].get('pending',0)
            # A fork before the end of the run cannot know later offers or swaps.
            expected=set(r['trial_start']['passives']) if r.get('trial_start') else held
            assert len(expected)<=4
            trials=[]
            for t in r.get('trials',[]):
                for rest in ('loaded','rested'):
                    result=t.get(rest)
                    effects=result['effects']['passives'] if result else []
                    if result: assert {e['id'] for e in effects}==expected
                    trials.append(dict(trial=t['id'],rest=rest,skipped=t.get('skipped'),effects=effects,
                        encounterRank=phases(result['pc_level']) if result else '-',
                        encounterLevel=result['pc_level'] if result else '-'))
            meta={k:r.get(k) for k in ('seed','case','rep','cls','kit','profile','rank','label','strategy','build','market')}
            for k,v in meta.items():
                if isinstance(v,(dict,list)): meta[k]=json.dumps(v,sort_keys=True,separators=(',',':'))
            out.append(dict(**meta,**arms[arm],arm=arm,end=r['ended'],finish=r['level'],cards=ps,pending=fe['pending'],
                stop=r['spec'].get('stop_level',29),
                refused=fe['refused'],held=len(held),trials=trials))
    assert len(out)==len(cases)*len(arms)*cfg['reps']==summary['rows']
    print(path,plan['commit'],len(out),'runs',len(set(seeds.values())),'seeds',file=sys.stderr)
    return out

def flags(r):
    ps=r['cards']
    a=[p for p in ps if p['status']=='accepted']
    first=min((p['gained_level'] for p in a),default=None)
    rare=[p for p in a if p['quality']=='rare']
    return dict(offer=bool(ps),offerF=any(p['level']<15 for p in ps),learn=bool(a),learnF=first is not None and first<15,
        early10=first is not None and first<=10,active=any(p['uses'] for p in a),local=any(p['causal'] for p in a),
        rareOffer=any(p['quality']=='rare' for p in ps),rareFirst=bool(ps and ps[0]['quality']=='rare'),
        learnFE=any(p['gained_level']<30 for p in a),rareFE=any(p['gained_level']<30 for p in rare),
        onlyResist=bool(a) and set(k for p in a for k in p['trigger'])=={'resist'},
        rare=bool(rare),rareF=any(p['gained_level']<15 for p in rare),rareLocal=any(p['causal'] for p in rare),
        rareFELocal=any(p['gained_level']<30 and p['causal'] for p in rare),
        duplicate=len(set(p['signature'] for p in a))<len(a),full=r['held']==4,swap=any('lost_level' in p for p in a),firstLevel=first)

def run_summary(group):
    flags0=[flags(r) for r in group]
    n=len(group)
    seeds=len({r['seed'] for r in group})
    out=dict(n=n,seeds=seeds,reached=sum(r['finish']>=r['stop'] for r in group),died=sum(r['end']=='death' for r in group),
        crossed=sum(r['finish']>=30 for r in group))
    for k in flags0[0]:
        if k!='firstLevel':out[k]=sum(x[k] for x in flags0)
    lv=[x['firstLevel'] for x in flags0 if x['firstLevel'] is not None]
    out.update(L10=quant(lv,.1),L50=median(lv) if lv else '-',L90=quant(lv,.9),
        pending=sum(len(r['pending']) for r in group),refused=sum(len(r['refused']) for r in group))
    for k in ('learnF','active','local','rare','rareFE'):
        out[k+'95']=wilson(out[k],n) if n==seeds else '-'
    return out

def first_summary(group):
    initial=[r['cards'][0] for r in group if r['cards']]
    freq=Counter(x['name'] for x in initial)
    return dict(n=len(group),initial=len(initial),ordinary=sum(x['quality']=='ordinary' for x in initial),
        rare=sum(x['quality']=='rare' for x in initial),different=len(freq),signatures=len(set(x['signature'] for x in initial)),
        topEffect=max(Counter(x['signature'] for x in initial).values(),default=0),
        top=max(freq.values(),default=0),names=' | '.join(k+'='+str(n) for k,n in sorted(freq.items(),key=lambda z:(-z[1],z[0]))))

def card_summary(group):
    a=[p for p in group if p['status']=='accepted']
    levels=[p['gained_level'] for p in a]
    return dict(offered=len(group),initial=sum(p['first'] for p in group),names=len({p['name'] for p in group}),
        signatures=len({p['signature'] for p in group}),ordinary=sum(p['quality']=='ordinary' for p in group),
        rare=sum(p['quality']=='rare' for p in group),legend=sum(p['quality']=='legendary' for p in group),
        F=sum(p['level']<15 for p in group),E=sum(15<=p['level']<=29 for p in group),D=sum(p['level']>=30 for p in group),
        accept=len(a),decline=sum(p['status']=='declined' for p in group),open=sum(p['status']=='open' for p in group),
        lost=sum('lost_level' in p for p in a),L10=quant(levels,.1),L50=median(levels) if a else '-',L90=quant(levels,.9),
        followed=sum(p['fights']>0 for p in a),possible=sum(p['possible']>0 for p in a),active=sum(p['uses']>0 for p in a),
        local=sum(p['causal']>0 for p in a),resistOnly=sum(not p['causal'] and set(p['trigger'])=={'resist'} for p in a),
        trials=sum(p['possible'] for p in a),triggers=sum(p['uses'] for p in a),changes=sum(p['causal'] for p in a),
        hp=sum(p.get('returned_hp',0) for p in a),mp=sum(p.get('returned_mp',0) for p in a),sta=sum(p.get('returned_sta',0) for p in a))

def trial_summary(group):
    played=[x for x in group if not x['skipped']]
    return dict(n=len(group),played=len(played),dplus=sum(x['encounterLevel']>=30 for x in played),
        held=sum(bool(x['effects']) for x in played),
        possible=sum(any(e['possible'] for e in x['effects']) for x in played),
        active=sum(any(e['uses'] for e in x['effects']) for x in played),
        local=sum(any(e['causal'] for e in x['effects']) for x in played))

def pair_summary(group):
    out=dict(n=len(group),seeds=len({x['seed'] for x in group}))
    pairs=[(dict(seed=x['seed'],**flags(x)),flags(x['base'])) for x in group]
    for k in ['learnF','early10','rare','rareFE','rareF','rareFirst','active','local','rareLocal']:
        out[k+'Gain']=sum(x[k] and not y[k] for x,y in pairs)
        out[k+'Loss']=sum(y[k] and not x[k] for x,y in pairs)
        out[k+'Delta'],out[k+'95']=delta(pairs,lambda x:100*x[k])
    return out

def facets(records,view,base):
    if view=='pairs':
        ref={(r['case'],r['rep'],r['seed']):r for r in records if r['arm']==base}
        if not ref: raise ValueError('Missing --base variant')
    for r in records:
        if view=='pairs':
            if r['arm']!=base:yield dict(r,base=ref[(r['case'],r['rep'],r['seed'])])
        elif view=='cards':
            for p in r['cards']:yield {**r,**p}
        elif view=='trials':
            for t in r['trials']:yield {**r,**t}
        elif view=='pending':
            for p in r['pending']:yield {**r,**p}
        elif view=='effects':
            for p in r['cards']:
                for k,v in p['trigger'].items():
                    yield {**r,**p,'effect':k,'t':v,'c':p['changed'].get(k,0)}
        else:yield r

def effect_summary(group):
    return dict(sources=len(group),local=sum(bool(x['c']) for x in group),trigger=sum(x['t'] for x in group),changed=sum(x['c'] for x in group))

VIEWS={'runs':run_summary,'first':first_summary,'cards':card_summary,'trials':trial_summary,
       'pairs':pair_summary,'pending':lambda g:dict(count=len(g)),'effects':effect_summary}
def report(data,view,by,where=(),base=None):
    groups=defaultdict(list)
    filters=[x.split('=',1) for x in where]
    for x in facets(data,view,base):
        if all(str(x[k]) in v.split(',') for k,v in filters):
            groups[tuple(x[k] for k in by)].append(x)
    for k,g in sorted(groups.items()):yield k,VIEWS[view](g)

if __name__=='__main__':
    if not __debug__:raise RuntimeError('Assertions required')
    p=ArgumentParser(description=__doc__,formatter_class=RawDescriptionHelpFormatter)
    p.add_argument('series',nargs='+')
    p.add_argument('--root',default='results/f2')
    p.add_argument('--view',default='runs',choices=VIEWS)
    p.add_argument('--by',default='arm')
    p.add_argument('--where',nargs='*',default=[])
    p.add_argument('--base')
    p.add_argument('--show',help='Comma-separated columns, default all')
    args=p.parse_args()
    w=csv.writer(sys.stdout,delimiter='\t',lineterminator='\n')
    by=args.by.split(',')
    cols=None
    for series in args.series:
        data=rows(Path(args.root)/series)
        for key,d in report(data,args.view,by,args.where,args.base):
            if cols is None:
                cols=args.show.split(',') if args.show else list(d)
                w.writerow(['series',*by,*cols])
            w.writerow([series,*key,*(round(d[k],2) if isinstance(d[k],float) else d[k] for k in cols)])
    if not cols:print('No records match.',file=sys.stderr)
