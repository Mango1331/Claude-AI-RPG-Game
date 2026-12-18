#!/usr/bin/env python3
"""Read-only audit from tools/sim. Uses f2/combat.py's clustered delta and Wilson intervals.
python3 f2/critical.py H_critical --by arm,cls,load --show src,hit
python3 f2/critical.py H_critical --by arm,load,skill --show n,attacks,rolls,odds,mult,amb,double
python3 f2/critical.py H_critical --by arm,cls,role,kit,opening,load --ref load=plain --show pair
python3 f2/critical.py H_dodge --ref move=hold --by arm,role --show main,use,pair
python3 f2/critical.py H_budget --by arm,role,cls,focus --show main,use
sequenceCounts = Twin Fang/Step/basic actions/STA spent × frequency.
One row per selected group. Count unless marked: action95/hit95/taken95 = nearest-rank
p95 of per-fight damage maxima (outgoing action / strike, incoming strike), max = single largest
action. Means for rounds, HP spent, MP, STA, potions, own attack actions and incoming hits.
pcFirst=PC's first recorded act before any foe. lead=PC before enemies in full round (fight.mjs).
DEF, chances and multipliers = observed ranges. w and p: weapon pattern and passive.
possible/use/change count actions per source. double = added successful roll in a true ambush.
W/F/D/U = win, escape, death, unfinished. 95% Wilson for single cells only. --ref compares
against the specified base level before --where filtering, all other axes and seed fixed.
Grouping by skill conditions on using it and restricts own strikes to that skill.
Difference in percentage points or natural units. 95% normal intervals cluster by seed,
blank for constants. transitions read from base to selected arm. No cross-series pooling.
"""
from argparse import ArgumentParser, RawDescriptionHelpFormatter
from collections import Counter, defaultdict
import csv
import gzip
import hashlib
import json
import math
from pathlib import Path
import sys
from combat import delta, wilson

GROUPS = {
    'main':'n,seeds,W,F,D,U,W95,D95,rounds,hp,mp,sta,potions,attacks,taken',
    'hit':'hit95,action95,taken95,max,crit,amb,enemyCrit,enemyAmb,enemyCapable,pcMiss,foeMiss',
    'use':'rejections,fallbacks,lead,leadN,step,stepFights,guard,basic,twin,pierce,heavy,storm,stone,area',
    'src':'rolls,regular,amb,double,twin,multi,twinBothRoll,pcFirst,initiative,DEF,odds,mult,wPossible,wUse,wChange,pPossible,pUse,pChange',
    'pair':'gain,loss,dW,dW95,dD,dD95,dHP,dHP95,dSTA,dSTA95,dHits,transitions',
}
AXES = ('arm','cls','role','kit','opening','load','focus','move')
TAG = {'win':'W','death':'D','fled':'F','unfinished':'U'}

def audit(r,combat):
    k,st,spec = r['critical'],r['strikes'],r['spec']
    pc, hits = st['pc'], k['hits']
    actions = defaultdict(list)
    kinds = Counter()
    for x in hits:
        actions[x['action']].append(x)
        kinds[x['kind']] += 1
        roll, p = x['roll'], x['chance']
        amb = x['kind'] in ('ambush','ambush_double')
        if spec['opening']=='ambush' and x['opening']: assert amb
        if amb:
            assert spec['opening']=='ambush' and x['opening']
        if roll is None:
            assert p is None and x['kind'] in (None,'ambush')
        else:
            assert 1 <= roll <= 100 and 0 < p <= 1
            assert (roll <= round(100*p)) == (x['kind'] in ('regular','ambush_double'))
            assert not amb or combat.get('ambushRoll',True)
            assert p <= combat.get('cap',45)/100
        assert x['mult'] <= combat.get('maxMult',2.4)+1e-8
        if not x['kind']: assert x['mult']==1
        if x['kind']=='ambush': assert x['mult']==1.5
    assert k['rolls']==sum(h['roll'] is not None for h in hits)
    for key in ('regular','ambush','ambush_double'):
        assert k[key]==kinds[key]
    assert pc['crit']==k['regular']+pc['crit_ambush']
    assert pc['crit_ambush']==k['ambush']+k['ambush_double']
    assert len(hits)==pc['n'] and sum(x['final'] for x in hits)==pc['sum']
    assert max((x['final'] for x in hits),default=0)==pc['max']
    assert max((sum(x['final'] for x in act) for act in actions.values()),default=0)==pc['max_action']
    assert Counter(act[0]['skill'] for act in actions.values())==st['skills']
    repeated = [a for a in actions.values() if len(a)>1]
    assert len(repeated)==k['multi_actions']
    for a in repeated:
        assert len(a)==2 and all(x['skill']=='rogue.twin_fang' for x in a)
        assert all(x['roll'] is not None or x['kind']=='ambush' for x in a)
    assert k['passive_status']==('accepted' if spec['passive'] else 'declined')
    assert [p['name'] for p in r['fe']['passives']]==(['Cut the Thread'] if spec['passive'] else [])
    pattern='fe_hammer' if r['cls']=='warrior' else 'fe_needle'
    assert k['weapon_pattern']==(pattern if spec['weaponFx'] else None)
    assert [g['id'] for g in r['fe']['gear']]==([pattern] if spec['weaponFx'] else [])
    out=dict(rolls=k['rolls'],regular=k['regular'],double=k['ambush_double'],multi=k['multi_actions'],
        twinBothRoll=sum(all(h['roll'] is not None for h in a) for a in repeated),
        pcFirst=int(r['first_actor']=='pc'),initiative=int(k['initiative_order'][0]=='pc'),
        DEF={x['defense'] for x in hits},odds={round(100*x['chance']) for x in hits if x['chance']},
        mult={round(x['mult'],4) for x in hits if x['kind']})
    for src,prefix in [('gear','w'),('passives','p')]:
        for key,label in [('possible','Possible'),('uses','Use'),('causal','Change')]:
            out[prefix+label]=sum(p[key] for p in r['fe'][src])
    return out

def split_skills(x, r):
    # One row per fight that used a given technique. No counterfactual pairing after selection.
    detail = defaultdict(list)
    for h in r['critical']['hits']: detail[h['skill']].append(h)
    for skill,hits in detail.items():
        d=Counter()
        for h in hits:d[h['action']]+=h['final']
        yield {**x,'skill':skill,'actionCount':len(d),'attacks':len(d),'hit':max(h['final'] for h in hits),'action':max(d.values()),
            'rolls':sum(h['roll'] is not None for h in hits),
            'regular':sum(h['kind']=='regular' for h in hits),
            'crit':sum(h['kind']=='regular' for h in hits),
            'amb':sum(h['kind'] in ('ambush','ambush_double') for h in hits),
            'double':sum(h['kind']=='ambush_double' for h in hits),
            'DEF':{h['defense'] for h in hits},'odds':{round(100*h['chance']) for h in hits if h['chance']},
            'mult':{round(h['mult'],4) for h in hits if h['kind']}}

def read(path,by_skill=False):
    files={s.split()[1]:s.split()[0] for s in (path/'SHA256SUMS').read_text().splitlines()}
    for name in ['plan.json.gz','cases.json.gz','results.jsonl.gz','summary.json.gz']:
        with (path/name).open('rb') as f:
            if hashlib.file_digest(f,'sha256').hexdigest()!=files[name]: raise ValueError('checksum failed '+name)
    def get(file):
        with gzip.open(path/(file+'.json.gz'),'rt') as f: return json.load(f)
    plan=get('plan')
    cfg=plan['config']
    is_critical=cfg['task'].lstrip('./')=='f2/critical.mjs#criticalTask'
    if not is_critical and (path.name not in ('H_budget','H_dodge') or by_skill):
        raise ValueError('Expected a critical trial, or H_budget/H_dodge without skill mode')
    summary=get('summary')['runner']
    cases={s['id']:s for s in get('cases')}
    arms={arm['id']:arm['patches'][0]['set']['combat'] for arm in cfg['variants']}
    seen,seeds,weapons,rows=set(),{},{},[]
    with gzip.open(path/'results.jsonl.gz','rt') as f:
        for line in f:
            r=json.loads(line)
            arm,rep,case=r['variant'],r['rep'],r['case']
            opts=r['spec']
            key=(arm,case,rep)
            assert key not in seen and 0<=rep<cfg['reps'] and arm in arms
            assert r['status']=='ok' and r['path']=='play' and r['pair']==cases[case]['pair']
            assert opts=={k:v for k,v in cases[case].items() if k not in ('id','pair')}
            seed=r['seed']
            assert seeds.setdefault((r['pair'],rep),seed)==seed
            seen.add(key)
            st,acts=r['strikes'],r['acts']
            pc,foe,skills=st['pc'],st['foe'],Counter(st['skills'])
            step=acts.get('skill:rogue.evasive_step',0)
            x=dict(rejections=r['rejections'],fallbacks=r['fallbacks'],arm=arm,case=case,cls=r['cls'],role=case.split('-')[0],kit=opts.get('label','duel'),
                opening=opts['opening'],load='-',focus='-',move='-',seed=seed,rep=rep,pair=r['pair'],tag=TAG[r['outcome']],
                rounds=r['rounds'],hp=r['hp_used'],mp=r['mp_used'],sta=r['sta_used'],potions=r['potions'],
                actionCount=sum(skills.values()),attacks=sum(skills.values()),taken=foe['n']-foe['miss'],pcMiss=pc['miss'],foeMiss=foe['miss'],
                hit=pc['max'],action=pc['max_action'],incoming=foe['max'],crit=pc['crit']-pc['crit_ambush'],
                amb=pc['crit_ambush'],enemyCrit=foe['crit']-foe['crit_ambush'],enemyAmb=foe['crit_ambush'],
                enemyCapable=foe['capable'],lead=int(r['foes_before_pc']==0),leadN=int(r['foes_before_pc'] is not None),
                step=step,stepFights=int(bool(step)),guard=acts.get('skill:warrior.guard',0),
                basic=sum(v for k,v in skills.items() if k.endswith('.basic_attack') or k.startswith('weapon.')),
                twin=skills['rogue.twin_fang'],pierce=skills['rogue.piercing_thrust'],heavy=skills['warrior.heavy_slash'],
                storm=skills['warrior.stormstep'],stone=skills['mage.thunderstone'],
                area=sum(skills[k] for k in ('warrior.cleave','mage.arcane_wave','rogue.fan_of_blades')))
            if is_critical:
                x.update(audit(r,arms[arm]))
                x['role']=opts['foe']
                x['load']=('plain','weapon','passive','both')[2*opts['passive']+opts['weaponFx']]
                profile=tuple(r['critical'][k] for k in ('weapon_base','weapon_family','weapon_quality','weapon_atk'))
                assert weapons.setdefault((arm,seed),profile)==profile
            elif 'stats' in opts:
                weights=opts['stats']
                assert sorted(weights.values())==[1,1,1,1,1,5]
                x['focus']=max(weights,key=weights.get)
            else:
                x['move']='step' if opts['profile_overrides']['tactics']['mobile'] else 'hold'

            if by_skill: rows.extend(split_skills(x,r))
            else: rows.append(x)
    assert summary['complete'] and len(seen)==len(cases)*len(arms)*cfg['reps']==summary['rows']
    print(path,plan['commit'],len(seen),'rows',len(set(seeds.values())),'seeds',file=sys.stderr)
    return rows

def metrics(pairs):
    rows=[x for x,y in pairs]
    n=len(rows)
    d=dict(n=n,seeds=len({x['seed'] for x in rows}))
    counts=Counter(r['tag'] for r in rows)
    d.update({k:counts[k] for k in 'WFDU'})
    for k in ('W','D'):
        d[k+'95']=wilson(d[k],n) if len({(r['arm'],r['case']) for r in rows})==1 and d['seeds']==n else '-'
    for k in ('rounds','hp','mp','sta','potions','attacks','taken'):
        d[k]=sum(r[k] for r in rows)/n
    for a,b in [('hit','hit95'),('action','action95'),('incoming','taken95')]:
        d[b]=sorted(r[a] for r in rows)[math.ceil(.95*n)-1]
    d['max']=max(r['action'] for r in rows)
    for k in (GROUPS['src']+','+GROUPS['hit']+','+GROUPS['use']).split(','):
        if k in d or k not in rows[0]: continue
        if isinstance(rows[0][k],set):
            v=sorted(set().union(*(r[k] for r in rows)))
            d[k]='-' if not v else str(v[0]) if len(v)==1 else f'{v[0]}..{v[-1]}'
        else: d[k]=sum(r[k] for r in rows)
    d['actionCount']=sum(r['actionCount'] for r in rows)
    costs=Counter((x['twin'],x['step'],x['basic'],x['sta']) for x in rows)
    d['sequenceCounts']=' '.join(f'{a}/{b}/{c}/{d0}×{n}' for (a,b,c,d0),n in sorted(costs.items()))
    if pairs[0][1] is not None:
        tr=Counter(b['tag']+a['tag'] for a,b in pairs)
        d['transitions']=' '.join(f'{k}={tr[k]}' for k in sorted(tr))
        d['gain']=sum(v for k,v in tr.items() if k[0]!='W' and k[1]=='W')
        d['loss']=sum(v for k,v in tr.items() if k[0]=='W' and k[1]!='W')
        for k in ('W','D'):d['d'+k],d['d'+k+'95']=delta(pairs,lambda x:100*(x['tag']==k))
        for k,v in [('hp','HP'),('sta','STA'),('taken','Hits')]:
            d['d'+v],d['d'+v+'95']=delta(pairs,lambda x:x[k])
    return d

def summarize(rows,ref,filters,by):
    levels=[s.split('=',1) for s in filters]
    grouped=defaultdict(list)
    if ref:
        axis,base=ref.split('=',1)
        if axis not in AXES: raise ValueError('bad axis')
        def key(x):return tuple(x[k] for k in (*AXES,'seed','rep','pair') if k!=axis)
        bases=[x for x in rows if x[axis]==base]
        lookup={key(x):x for x in bases}
        if not bases or len(lookup)!=len(bases): raise ValueError('missing or ambiguous reference')
    for x in rows:
        if ref and x[axis]==base: continue
        if not all(x[k] in v.split(',') for k,v in levels): continue
        y=lookup[key(x)] if ref else None
        grouped[tuple(x[k] for k in by)].append((x,y))
    if not grouped: raise ValueError('empty selection')
    for g,p in sorted(grouped.items()):yield g,metrics(p)

if __name__=='__main__':
    if not __debug__: raise RuntimeError('Assertions required')
    p=ArgumentParser(description=__doc__,formatter_class=RawDescriptionHelpFormatter,
        epilog='Axes: '+','.join(AXES)+'\n'+'\n'.join(k+' = '+v for k,v in GROUPS.items()))
    p.add_argument('series',help='H_budget, H_dodge or a paired f2/critical.mjs series')
    p.add_argument('--root',default='results/f2')
    p.add_argument('--by',default='arm,cls')
    p.add_argument('--show',default='main,hit,use')
    p.add_argument('--ref')
    p.add_argument('--where',nargs='*',default=[])
    a=p.parse_args()
    cols=[c for k in a.show.split(',') for c in GROUPS.get(k,k).split(',')]
    by=a.by.split(',')
    by_skill='skill' in by
    if by_skill and (a.ref or not set(cols)<=set('n,seeds,attacks,actionCount,action95,hit95,max,rolls,regular,amb,double,crit,DEF,odds,mult'.split(','))):
        p.error('skill mode: critical trials without --ref. Choose n,seeds,attacks,actionCount,action95,hit95,max,rolls,regular,amb,double,crit,DEF,odds,mult')
    w=csv.writer(sys.stdout,delimiter='\t',lineterminator='\n')
    w.writerow([*by,*cols])
    for key,m in summarize(read(Path(a.root)/a.series,by_skill),a.ref,a.where,by):
        w.writerow([*key,*(round(m[k],2) if isinstance(m[k],float) else m[k] for k in cols)])
