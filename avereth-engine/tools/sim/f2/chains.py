#!/usr/bin/env python3
"""Read the Frontier II chains and full Guild trips. Run from tools/sim with Python 3.11+.
python3 f2/chains.py H_chain --by route,arm --show main,rooms
python3 f2/chains.py H_chain --by route,cls,arm --base Spur --show pairs
python3 f2/chains.py V_chain --by route,cls,party,rest,kit,stock,arm --show main,stats
python3 f2/chains.py V_delve V_deep --by arm,cls,party --show main,flow,money
python3 f2/chains.py V_delve --by arm,kit,rest,party --axis shop --base 0 --show pairs,tripdiff
python3 f2/chains.py V_deep --by arm,cls --base product --show pairs,tripdiff
python3 f2/chains.py V_kits --by cls,party --axis kit --base aoe --show pairs,tripdiff
python3 f2/chains.py V_kits --by cls,kit --axis shop --base 0 --interact rest

TSV. W complete/paid, D death at any stage, F fled a room, R voluntary retreat,
P other prelude failure, N missing notice, G gate, U other. --by outcome shows exact terminal statuses.
n jobs, seeds distinct starts. Boolean filters use 1/0. Costs, times, income and XP are PC means. minutes and xp include the full prelude.
main/rooms include ALL starts, HP at the end includes deaths. room entries and losses are counts.
flow totals count jobs except breaks, loot events and equipment pieces. lossN counts failed fights.
rest=1 enables the policy, rested counts realized rests. shop=1 attempts purchases.
money and time means start at pre_market, incl. proceeds from earlier loot, denominator marketN.
gearBought counts purchases regardless of equip status. roadGold is purse change from departure (denominator departed). pay, gross and questXP per paid job.
chain XP and fights come from the lab sequence. Dungeon rooms exclude road fights and prelude.
stats uses nearest-rank percentiles. Wilson 95% only for a single independent cell.
pairs compares identical cases or a single changed factor with identical remaining settings.
H/V chains use parity stock: compare rule arms only. Marginal cells are descriptive.
Transitions reference→alternative. dW/dF/dD rate changes in points. 95% normal intervals
cluster repeated observations by seed (combat.py). No interval when variation is absent.
tripdiff compares trips paired through market, departure and same notice, or payout, as labeled.
Conditional outcomes describe survivors of each filter.
V_kits pairs V_delve and V_single under Faehrte by identical seed and inputs except kit.
evidence: PC and companion room XP and contract shares are totals, as are counts of
paths with a waived fee, gear, road encounters and deaths. goldNoSale is mean wallet
change after market expenses excluding sale proceeds, among those reaching market.
Kit and party can change the prelude. sameMarket requires identical pre_market records.
--interact: paired change of the --axis effect from 0 to 1 (kit: aoe to single),
observed on four matching starts, all starts count. W and D differences in points.
"""
import argparse
from collections import Counter, defaultdict
import csv
import gzip
from hashlib import file_digest
import json
from math import ceil
from pathlib import Path
import sys
from combat import delta, fmt, stable, wilson

SHOW = {
    'main':'n,seeds,W,D,F,R,P,N,G,U,success,death,minutes,xp',
    'stats':'success95,death95,min10,min50,min90,xp10,xp50,xp90,hp10,hp50,hp90',
    'rooms':'fights,won,atLast,loss1,loss2,loss3,loss4,loss5,rested,restMin,drinks,hp,mp,sta',
    'flow':'preDeaths,marketN,offered,departed,reached,entered,ready,cleared,returned,paid,cross30,breaks,lootEvents,pieces',
    'money':'marketN,sales,buys,potionsBought,potionsMissing,gearBought,tripGold,tripXP,tripMin,tripInputs,departed,roadGold,paid,gross,pay,questXP',
    'supply':'departed,startGold,startStock,lStart,entered,drank,drinks,rested,breaks,gearRolls,pieces,cross30',
    'evidence':'waived,gateDue,roadFights,roadDeaths,roomDeaths,partyDeaths,withGear,pcFightXP,allyFightXP,pcContractXP,allyContractXP,pcContractGold,allyContractGold,goldNoSale',
    'work':'marketN,tripMin,tripInputs,roomGold,roomXP,departed,lStart,paid,paidMin,paidInputs,paidNet,paidXP',
    'pairs':'n,seeds,Wgain,Wloss,Dgain,Dloss,dW,dW95,dD,dD95,dF,dF95,bothW,transitions',
    'change':'dMinutes,dMinutes95,dXP,dXP95,dDrinks,dHP,bothW,dMinWW,dMinWW95,dXPWW,dHPWW',
    'tripdiff':'sameMarket,bothMarket,dNet,dNet95,dTripXP,dTripXP95,dTripInputs,bothStart,sameNotice,sameLevel,dRoadGold,dRoadGold95,bothW,dPayWW,dQuestXPWW',
}
AXES = {'arm':'arm','kit':'kit','party':'companions','rest':'rest','shop':'shop'}
def require(ok, text):
    if not ok:
        raise ValueError(text)

def patrol_repair(root,tool):
    # The exit-patrol adapter changed between the two archives. Require that the
    # old AoE cohort never entered the repaired branch, and that every previous
    # valid single-target result is unchanged by the complete rerun.
    prior=root/'incomplete'/'V_single'
    sums={n:h for h,n in (s.split() for s in (prior/'SHA256SUMS').read_text().splitlines())}
    for name in ['plan.json.gz','results.jsonl.gz']:
        with (prior/name).open('rb') as f:
            require(file_digest(f,'sha256').hexdigest()==sums[name],f'Old kit archive: {name}')
    with gzip.open(prior/'plan.json.gz','rt') as f: previous=json.load(f)
    with gzip.open(root/'V_single'/'plan.json.gz','rt') as f: final=json.load(f)
    require(previous['tool']==tool and previous['config']==final['config'] and
            previous['product']==final['product'],'Unrelated kit archive')
    with gzip.open(root/'V_delve'/'results.jsonl.gz','rt') as f:
        for x in map(json.loads,f):
            require(not x.get('exit',{}).get('wander') and not x.get('exit_halts') and
                    not any(v.get('wander') for v in x['steps']),'Affected AoE job')
    repaired=0
    with gzip.open(prior/'results.jsonl.gz','rt') as a, gzip.open(root/'V_single'/'results.jsonl.gz','rt') as b:
        for x,y in zip(map(json.loads,a),map(json.loads,b),strict=True):
            if x['status']=='ok':
                require(x==y,'Earlier valid single-target case changed')
                continue
            require(x['seed']==4261262232 and 'dungeon_foe' in x['error'] and
                    all(x[k]==y[k] for k in ('case','variant','seed','rep','pair','spec','content_hash')) and
                    y.get('exit_halts') and y['exit_halts'][0]['slot']=='slimes','Unexpected kit repair')
            repaired+=1
    require(repaired==1,'Expected one interrupted departure')

def load(path):
    if path.name=='V_kits':
        jobs = []
        identity = None
        for name,kit in [('V_delve','aoe'),('V_single','single')]:
            folder = path.with_name(name)
            group = [r for r in load(folder) if r['arm']=='Faehrte']
            with gzip.open(folder/'plan.json.gz','rt') as f: plan=json.load(f)
            cfg = plan['config']
            settings = (plan['product'],cfg['seed_base'],cfg['reps'],
                        next(v for v in cfg['variants'] if v and v['id']=='Faehrte'))
            if identity is None:
                identity,tool = settings,plan['tool']
            elif tool!=plan['tool']:
                patrol_repair(path.parent,tool)
            require(group and settings==identity and all(r['kit']==kit for r in group),'Nonmatching kit archives')
            jobs.extend(group)
        pairs = pair(jobs,'kit','aoe',[])
        require(len(pairs)*2==len(jobs) and len({id(r) for _,r in pairs})==len(pairs),'Incomplete kit pairing')
        return jobs
    sums = {n:h for h,n in (s.split() for s in (path/'SHA256SUMS').read_text().splitlines())}
    for name in ['plan.json.gz','cases.json.gz','results.jsonl.gz','summary.json.gz','perf.json.gz']:
        with (path/name).open('rb') as f:
            require(file_digest(f,'sha256').hexdigest()==sums[name],f'{path}/{name}: checksum')
    def read(name):
        with gzip.open(path/(name+'.json.gz'),'rt') as f:
            return json.load(f)
    cfg = read('plan')['config']
    chain = cfg['task']=='tactics.chain'
    require(chain or cfg['task']=='f2/delve.mjs#delveTask','Wrong task')
    summary = read('summary')['runner']
    cases = read('cases')
    lookup = {x['id']:x for x in cases}
    arms = {(v or {}).get('id','product') for v in cfg['variants']}
    n = cfg['reps']*len(cases)*len(arms)
    require(len(lookup)==len(cases) and len(arms)==len(cfg['variants']) and
            summary['complete'] and n==summary['ok']==summary['rows']==read('perf')['jobs'],'Incomplete series')
    rows, seen, starts = [], set(), {}
    with gzip.open(path/'results.jsonl.gz','rt') as f:
        for line in f:
            r = json.loads(line)
            case, arm, rep = key = r['case'],r['variant'],r['rep']
            cs = lookup[case]
            require(key not in seen and r['status']=='ok' and arm in arms and 0<=rep<cfg['reps'] and
                    r['pair']==cs['pair'] and r['spec']=={k:v for k,v in cs.items() if k not in ('pair','id')}
                    and starts.setdefault((r['pair'],rep),r['seed'])==r['seed'],f'Invalid job {key}')
            seen.add(key)
            rows.append(measure(r,chain))
    require(len(rows)==n,'Missing jobs')
    return rows

def measure(r,chain):
    s, fs, outcome = r['spec'],r['fights'],r['outcome']
    tag = {'complete':'W','done':'W','death':'D','fled':'F','retreat':'R','no_notice':'N','gate':'G'}.get(outcome,'U')
    if outcome.endswith('_death'): tag = 'D'
    elif outcome.startswith('prelude_'): tag = 'P'
    party = s.get('companions',[] if chain else 0)
    x = dict(spec=s,arm=r['variant'],case=r['case'],pair=r['pair'],seed=r['seed'],rep=r['rep'],cls=s['cls'],
        kit=stable(s['kit']),party=str(len(party) if chain else party),rest=str(int(s['rest']=='profile' if chain else s['rest'])),
        shop='-' if chain else str(int(s['shop'])),stock=str(s['potions']['hp']) if chain else '-',
        route=r['case'].split('|')[0].split('-')[0] if chain else r['home'].removeprefix('loc.'),
        chain=chain,tag=tag,outcome=outcome,minutes=r['minutes'],fights=len(fs),won=sum(f['outcome']=='win' for f in fs),
        drinks=sum(f['potions'] for f in fs)+r.get('drinks_between',0),rested=bool(r['rests']),
        restMin=60*r['rest_hours'] if chain else sum(t.get('minutes',0) for t in r['rests']),
        xp=sum(r['xp'].values()) if chain else r['xp'],**{k:r['end'][k] for k in ('hp','mp','sta')})
    x['loss'] = len(fs) if fs and fs[-1]['outcome']!='win' else 0
    if chain:
        x.update(level=s['level'],atLast=len(fs)==r['chain'])
        require(x['drinks']<=s['potions']['hp'] and x['won']==r['fights_won'] and
                (tag=='W')==(x['won']==r['chain']) and x['minutes']==sum(r['minutes_by_cause'].values()),r['case'])
        return x
    notice = r.get('notice',{})
    start, market = r.get('start'), r.get('pre_market')
    paid, shares = r['paid'],r.get('shares',[])
    require((tag=='W')==paid and r['net']==sum(r['gold_by'].values()) and r['minutes']==sum(r['minutes_by'].values()),r['case'])
    if paid:
        require(r['returned'] and r['proof'] and r['gross']==notice['pay_gold']==r['pay']+sum(t.get('gold',0) for t in shares)
                and notice['xp']==r['quest_xp']+sum(t.get('xp',0) for t in shares),r['case'])
    if market:
        require(r['trip']['net']==r['end']['gold']-market['gold'] and r['trip']['xp']==r['end']['xp']-market['xp'],r['case'])
    def purchased(k):
        return sum(o['kind']==k for o in r['purchases'])
    x.update(level=start['level'] if start else '-',floor=r['floor'],block=notice.get('block','-'),notice=notice.get('id'),
        startGold=start['gold'] if start else None,startStock=start['potions'] if start else None,
        gearRolls=len(r.get('gear_rolls',[])),drank=bool(x['drinks']),
        preDeaths=outcome=='prelude_death',marketN=bool(market),offered=bool(notice),departed=bool(start),
        reached=r['reached'],entered=any(not t.get('refused') for t in r['steps']),ready=r.get('work')=='ready',
        cleared=r['cleared'],returned=r['returned'],paid=paid,cross30=r['crossed_30'],
        breaks=sum(bool(t.get('interrupted')) for t in r['rests']),lootEvents=len(r['loot']),pieces=sum(bool(o['piece']) for o in r['loot']),
        sales=sum(o['gold'] for o in r.get('sales',[])),buys=sum(o['price'] for o in r['purchases']),
        potionsBought=purchased('potion'),potionsMissing=r.get('unmet',{}).get('potions',0),gearBought=purchased('gear'),
        roadGold=r['gold']-start['gold'] if start else None,gross=r['gross'],pay=r['pay'],questXP=r['quest_xp'])
    x.update(waived=bool(r.get('gate',{}).get('waived')),gateDue=bool(r.get('gate',{}).get('due')),
        market=market,withGear=bool(purchased('gear')),roomDeaths=outcome=='death',
        roadDeaths=outcome in ('out_death','back_death'),partyDeaths='dead' in r['companion_status'],
        roadFights=any(h.get('fight') for k in ('outbound','back') for h in r.get(k,{}).get('halts',[])),
        pcFightXP=sum(f['xp'].get('pc',0) for f in fs),
        allyFightXP=sum(v for f in fs for k,v in f['xp'].items() if k!='pc'),
        pcContractXP=r['quest_xp'],allyContractXP=sum(t.get('xp',0) for t in shares),
        pcContractGold=r['pay'],allyContractGold=sum(t.get('gold',0) for t in shares),
        goldNoSale=r['trip']['net']-x['sales'] if market else None)
    for k,j in [('tripGold','net'),('tripXP','xp'),('tripMin','minutes'),('tripInputs','inputs'),('roomGold','room_gold'),('roomXP','room_xp')]:
        x[k] = r.get('trip',{}).get(j)
    return x

def pair(rows, axis, base, where):
    filters = [(k,v.split(',')) for k,v in (f.split('=',1) for f in where)]
    def wanted(x):
        return all(str(x[k]) in vv for k,vv in filters)
    if base is None:
        return [(x,None) for x in rows if wanted(x)]
    require(not rows[0]['chain'] or axis=='arm','Parity stock changes with each other factor. Compare arms only.')
    def key(x):
        if axis=='arm':
            return x['case'], x['pair'], x['rep'], x['seed']
        rest = {k:v for k,v in x['spec'].items() if k not in ('label',AXES[axis])}
        return x['arm'], x['pair'], x['rep'], x['seed'], stable(rest)
    ref = {}
    for x in rows:
        if x[axis]!=base: continue
        require(key(x) not in ref,'Ambiguous reference')
        ref[key(x)] = x
    pairs = []
    for x in rows:
        if x[axis]==base or not wanted(x): continue
        require(key(x) in ref,f"No reference {base} for {x['case']}")
        pairs.append((x,ref[key(x)]))
    return pairs

def summary(pairs):
    rows = [x for x,_ in pairs]
    n = len(rows)
    seeds = len({x['seed'] for x in rows})
    counts = Counter(x['tag'] for x in rows)
    d = dict(n=n,seeds=seeds,**{k:counts[k] for k in 'WDFRPNGU'})
    def total(k):return sum(r[k] for r in rows)
    def mean(k,rr=rows):return sum(r[k] for r in rr)/len(rr) if rr else '-'
    cell = len({(x['arm'],x['case']) for x in rows})==1 and seeds==n
    for k,tag in [('success','W'),('death','D')]:
        d[k] = 100*counts[tag]/n
        d[k+'95'] = wilson(counts[tag],n) if cell else '-'
    for k in ('minutes','xp','fights','won','drinks','restMin','hp','mp','sta'): d[k]=mean(k)
    for k,name in [('minutes','min'),('xp','xp'),('hp','hp')]:
        values = sorted(x[k] for x in rows)
        for q in (10,50,90): d[name+str(q)]=values[ceil(n*q/100)-1]
    d['rested'] = total('rested')
    d['atLast'] = total('atLast') if rows[0]['chain'] else '-'
    for i in range(1,6):d['loss'+str(i)]=sum(x['loss']==i for x in rows)
    if not rows[0]['chain']:
        for k in SHOW['flow'].split(','):d[k]=total(k)
        market = [r for r in rows if r['marketN']]
        paid = [r for r in rows if r['paid']]
        departed = [r for r in rows if r['departed']]
        for k in 'sales buys potionsBought potionsMissing gearBought tripGold tripXP tripMin tripInputs roomGold roomXP'.split():
            d[k] = mean(k,market)
        for k in ('gross','pay','questXP'):d[k]=mean(k,paid)
        for k,j in [('paidMin','tripMin'),('paidInputs','tripInputs'),('paidNet','tripGold'),('paidXP','tripXP')]:
            d[k] = mean(j,paid)
        for k in SHOW['evidence'].split(','):
            d[k] = mean(k,market) if k=='goldNoSale' else total(k)
        d.update(roadGold=mean('roadGold',departed),lStart=mean('level',departed),
                 startGold=mean('startGold',departed),startStock=mean('startStock',departed),
                 gearRolls=total('gearRolls'),drank=total('drank'))
    if pairs[0][1] is None: return d
    def diff(label,k,pp=pairs):
        d[label],d[label+'95'] = delta(pp,lambda x:x[k])
    tr = Counter(b['tag']+a['tag'] for a,b in pairs)
    d['transitions']=' '.join(f'{k}={tr[k]}' for k in sorted(tr))
    for k in 'WDF':
        d[k+'gain']=sum(v for t,v in tr.items() if t[0]!=k and t[1]==k)
        d[k+'loss']=sum(v for t,v in tr.items() if t[1]!=k and t[0]==k)
        d['d'+k],d['d'+k+'95']=delta(pairs,lambda x:100*(x['tag']==k))
    ww = [(a,b) for a,b in pairs if a['tag']==b['tag']=='W']
    d['bothW'] = len(ww)
    for k,j in [('dMinutes','minutes'),('dXP','xp'),('dDrinks','drinks'),('dHP','hp'),
                ('dMP','mp'),('dSTA','sta'),('dRest','restMin')]:diff(k,j)
    for k,j in [('dMinWW','minutes'),('dXPWW','xp'),('dHPWW','hp')]:diff(k,j,ww)
    if not rows[0]['chain']:
        market = [(a,b) for a,b in pairs if a['marketN'] and b['marketN']]
        start = [(a,b) for a,b in market if a['departed'] and b['departed']]
        same = [(a,b) for a,b in start if a['notice']==b['notice']]
        d.update(sameMarket=sum(a['market']==b['market'] for a,b in market),bothMarket=len(market),bothStart=len(start),sameNotice=len(same),
                 sameLevel=sum(a['level']==b['level'] for a,b in same))
        for k,j in [('dNet','tripGold'),('dTripXP','tripXP'),('dTripInputs','tripInputs')]:diff(k,j,market)
        diff('dRoadGold','roadGold',same)
        diff('dPayWW','pay',ww)
        diff('dQuestXPWW','questXP',ww)
    return d

def interactions(rows,by,where,base,axis,other):
    require(not rows[0]['chain'] and 'arm' not in (axis,other) and base in ('aoe','0') and axis!=other,
            'Use two binary Guild factors and base 0 (aoe for kit)')
    low = 'aoe' if other=='kit' else '0'
    changes = []
    for a,b in pair(rows,axis,base,[]):
        changes.append({**a,'W':100*(int(a['tag']=='W')-int(b['tag']=='W')),
                       'D':100*(int(a['tag']=='D')-int(b['tag']=='D'))})
    groups = defaultdict(list)
    for a,b in pair(changes,other,low,where):
        groups[tuple(str(a[k]) for k in by)].append((a,b))
    require(groups,'Empty selection')
    for key in sorted(groups):
        rr=groups[key]
        d=dict(quads=len(rr),seeds=len({a['seed'] for a,_ in rr}))
        for t in 'WD':
            d[t+'low']=sum(b[t] for a,b in rr)/len(rr)
            d[t+'high']=sum(a[t] for a,b in rr)/len(rr)
            d['dd'+t],d['dd'+t+'95']=delta(rr,lambda x:x[t])
        yield key,d

def tables(rows,by,where=(),base=None,axis='arm'):
    groups = defaultdict(list)
    for a,b in pair(rows,axis,base,where):
        groups[tuple(str(a[k]) for k in by)].append((a,b))
    require(groups,'Empty selection')
    for key in sorted(groups):yield key,summary(groups[key])

if __name__=='__main__':
    p=argparse.ArgumentParser(description=__doc__,formatter_class=argparse.RawDescriptionHelpFormatter,
        epilog='\n'.join(k+' = '+v for k,v in SHOW.items()))
    p.add_argument('series',nargs='+')
    p.add_argument('--root',default='results/f2')
    p.add_argument('--by',default='arm')
    p.add_argument('--show',default='main')
    p.add_argument('--where',nargs='*',default=[])
    p.add_argument('--axis',default='arm',choices=AXES)
    p.add_argument('--base')
    p.add_argument('--interact',choices=['kit','party','shop','rest'])
    a=p.parse_args()
    cols=list(dict.fromkeys(v for k in a.show.split(',') for v in SHOW.get(k,k).split(',')))
    if a.interact: cols='quads seeds Wlow Whigh ddW ddW95 Dlow Dhigh ddD ddD95'.split()
    by=a.by.split(',')
    w=csv.writer(sys.stdout,delimiter='\t',lineterminator='\n')
    w.writerow(['series',*by,*cols])
    for name in a.series:
        rows=load(Path(a.root)/name)
        groups = interactions(rows,by,a.where,a.base,a.axis,a.interact) if a.interact else tables(rows,by,a.where,a.base,a.axis)
        for key,d in groups:
            missing = set(cols)-d.keys()
            if missing:
                p.error(f'Unavailable fields {sorted(missing)}. Check the task and --base.')
            w.writerow([name,*key,*[fmt(d[k]) for k in cols]])
