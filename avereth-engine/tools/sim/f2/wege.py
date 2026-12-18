#!/usr/bin/env python3
"""Read-only supplement to f2/chains.py. From tools/sim use python3 -B f2/wege.py.
Compare the entire V_delve rerun with its rejected archive. Do not mix rows.
Optional arguments are Guild series to audit routes, task conditions and shares.
"""
from collections import Counter
import gzip
from hashlib import file_digest
import json
from math import ceil
from pathlib import Path
import sys
from chains import load, require

ROOT = Path('results/f2')

def archive(name):
    folder = ROOT/name
    for line in (folder/'SHA256SUMS').read_text().splitlines():
        value,n=line.split()
        with (folder/n).open('rb') as f:
            require(file_digest(f,'sha256').hexdigest()==value,f'Checksum {name}/{n}')
    with gzip.open(folder/'plan.json.gz','rt') as f:
        plan=json.load(f)
    with gzip.open(folder/'results.jsonl.gz','rt') as f:
        rows={}
        for x in map(json.loads,f):
            k = (x['variant'],x['case'],x['seed'],x['rep'])
            require(k not in rows,'Duplicate job')
            rows[k]=x
    return plan,rows

def compare(name):
    old,previous=archive('incomplete/'+name)
    new,rerun=archive(name)
    require(previous.keys()==rerun.keys() and len(previous)==(2304 if name=='V_delve' else 768),'Different cases, seeds or repetitions')
    require(old['config']==new['config'] and old['product']==new['product'],'Different settings or product code')
    print('rerun',old['commit'],new['commit'])
    diff=Counter()
    for k,x in previous.items():
        y=rerun[k]
        require(y['status']=='ok' and all(x[t]==y[t] for t in ('pair','spec','content_hash')),str(k))
        if x['status']!='ok':
            print('previous error', k, y['outcome'], y.get('back'),y.get('exit_halts'),y['pay'])
        elif x!=y:
            changed=tuple(sorted(t for t in x.keys() | y.keys() if x.get(t)!=y.get(t)))
            diff[(k[0],x['outcome'],y['outcome'],changed)]+=1
        else:
            diff[('identical',)]+=1
    print('previously valid jobs',diff.total(),dict(diff))

def quantiles(xs):
    a=sorted(xs)
    return [a[ceil(len(a)*q/100)-1] for q in (10,50,90)] if a else []

def effort(label,rows):
    print(label,'jobs',len(rows),'p10/50/90 of booked minutes, inputs, wallet change, personal XP since pre-market',
          *[quantiles(r['trip'][m] for r in rows) for m in ['minutes','inputs','net','xp']])

def audit(name):
    load(ROOT/name)
    plan,rows=archive(name)
    print(name,plan['commit'],plan['config']['seed_base'])
    for arm in sorted(set(k[0] for k in rows)):
        group=[x for k,x in rows.items() if k[0]==arm]
        print(arm,'jobs',len(group),'seeds',len({x['seed'] for x in group}),'outcomes',dict(Counter(x['outcome'] for x in group)))
        print('board by rank',dict(Counter((x['board']['rank'],bool(x.get('notice'))) for x in group if 'board' in x)))
        print('departure levels',dict(sorted(Counter(x['start']['level'] for x in group if 'start' in x).items())))
        print('complete prelude',Counter(x.get('board',{}).get('rank') for x in group),
              'idle p10/50/90',quantiles(x.get('idle_minutes',0) for x in group))
        print('patrol stops',dict(Counter(field for x in group for field in ('rests','steps','exit_halts')
                                          for t in x.get(field,[]) if t.get('wander'))))
        for x in group:
            ids = sorted(id for field in ('rests','steps','exit_halts') for t in x.get(field,[]) if t.get('wander') for id in t['ids'])
            foes = sorted(f['id'] for t in x['fights'] if t['wander'] for f in t['foes'])
            require(ids==foes and len(ids)==len(set(ids)),f'Patrol mismatch in {x["case"]}')
        print('age of career before last market in minutes p10/50/90',
              quantiles(x['pre_market']['minute']-x['initial']['minute'] for x in group if 'pre_market' in x))
        entered=[x for x in group if x.get('steps')]
        effort('entered',entered)
        effort('paid',[x for x in entered if x['paid']])
        effort('unpaid',[x for x in entered if not x['paid']])
        print('ready, paid',dict(Counter((x['work']=='ready',x['paid']) for x in entered)))
        print('went back to the gate',dict(Counter(x.get('work') for x in group if x['outcome']=='back_returned')))
        print('full payout despite group entry, grouped by end status',
              dict(Counter(tuple(x['companion_status']) for x in group if x['paid'] and x['gate']['group']>1 and x['pay']==x['gross'])))
        for cls in ('mage','rogue','warrior'):
            users=Counter(k for x in group if x['cls']==cls for k in {
                    k for f in x['fights'] for k in (*f['skills'],*f['executed']) if k.startswith(cls+'.') or k.startswith('skill:')})
            print(cls,'jobs using each skill in rooms', dict(users))
        print('no notice by initial companion count and PC level',
              dict(Counter((x['companions'],x['pre_market']['level']) for x in group if x['outcome']=='no_notice')))
        print('group starts by actual gate count, companion end status and outcome',
              dict(Counter((x['gate']['group'],tuple(x['companion_status']),x['outcome']) for x in entered if x['companions'])))
        print('access',dict(Counter((x['gate']['fee'],bool(x['gate']['waived']),x['gate']['due']) for x in group if 'gate' in x)))
        print('payouts by task, party size, gross G, gross XP, PC G, PC XP',
              dict(Counter((x['notice']['block'],x['gate']['group'],x['gross'],x['notice']['xp'],x['pay'],x['quest_xp']) for x in group if x['paid'])))
        print('last slot by outcome', dict(Counter((x['fights'][-1]['slot'],x['outcome']) for x in group if x['fights'])))
        print('L30 crossings',dict(Counter(x['outcome'] for x in group if x['crossed_30'])))
        print('travel encounters',dict(Counter((side,h['fight']['outcome'],h['match']['ok']) for x in group for side in ('outbound','back')
                                                for h in x.get(side,{}).get('halts',[]) if 'fight' in h)))

if __name__=='__main__':
    for name in ('V_delve','V_single'):
        compare(name)
    for series in sys.argv[1:]:
        audit(series)
