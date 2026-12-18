"""From tools/sim: python3 fe/evaluate.py [R2_path ...] [--by case cls ...].
Check stored files, then summarize per arm. --reference needs the same case, seed and repetition.
Optional --axis kit compares two case arms within a variant (paired via pair_ignore)."""
import argparse, collections, gzip, hashlib, json, math, statistics as stats
from pathlib import Path

def read(name):
    d=Path('results/fe')/name
    for line in (d/'SHA256SUMS').read_text().splitlines():
        h,f=line.split('  ')
        if hashlib.sha256((d/f).read_bytes()).hexdigest()!=h: raise ValueError(f)
    meta=json.load(gzip.open(d/'plan.json.gz'))
    rows=[json.loads(line) for line in gzip.open(d/'results.jsonl.gz')]
    cases=json.load(gzip.open(d/'cases.json.gz'))
    cfg=meta['config']
    assert len(rows)==len(cases)*cfg['reps']*len(cfg['variants'])
    keys=set()
    for r in rows:
        key=r['case'],r['variant'],r['rep']
        assert key not in keys and r['status']=='ok' and not r.get('violation_count')
        keys.add(key)
    print(name,meta['commit'],len(rows))
    return rows

def value(r,k):
    if k=='case': return r['case'].split('|')[0]
    v=r.get(k,r['spec'].get(k))
    return str(v) if not isinstance(v,(list,dict)) else json.dumps(v,separators=(',',':'),sort_keys=True)

def show(rows):
    n=len(rows)
    def total(k):return sum(r[k] for r in rows)
    def med(k):return stats.median(r[k] for r in rows)
    def freq(fn):return sum(bool(fn(r)) for r in rows)
    if 'fe' in rows[0]:
        p=[p for r in rows for p in r['fe']['passives']]
        quality=collections.Counter(o['quality'] for o in p)
        return dict(n=n,end=dict(collections.Counter(r['ended'] for r in rows)),level=med('level'),dead_runs=freq(lambda r:r['deaths']),deaths=total('deaths'),attempts=total('attempts'),paid=total('guild_done'),lab=total('lab_contracts'),inputs=med('inputs'),gold=med('gold'),offers=freq(lambda r:r['fe']['passives']),quality=dict(quality),users=freq(lambda r:any(o['uses'] for o in r['fe']['passives'])))
    out=dict(n=n,**collections.Counter(r['outcome'] for r in rows))
    if 'strikes' not in rows[0]:
        return dict(out,minutes=med('minutes'),rest=total('rest_hours'),rooms=total('fights_won'))
    out.update(rounds=med('rounds'),hp=med('hp_used'),sta=med('sta_used'),mp=med('mp_used'),pots=total('potions'),fallbacks=total('fallbacks'))
    for side in ['pc','foe']:
        ss=[r['strikes'][side] for r in rows]
        peaks=sorted(s['max_action'] for s in ss)
        out[side]=dict(crit=sum(s['crit'] for s in ss),hits=sum(s['n'] for s in ss),peak95=peaks[math.ceil(.95*n)-1],max=peaks[-1],area_crit=sum(s['area_crit'] for s in ss))
    skills=collections.Counter()
    for r in rows: skills.update(r['strikes']['skills'])
    return dict(out,skills=dict(skills))

def pairs(rows,ref,axis):
    def success(r):
        if 'fe' in r:return not r['deaths'] and r['level']>=r['spec']['stop_level']
        return r['outcome'] in ('win','complete')
    pairs={}
    for r in rows:
        key=(r['pair'],r['variant'],r['rep']) if axis!='variant' else (r['case'],r['rep'])
        arm=value(r,axis)
        cell=pairs.setdefault(key,{})
        if arm in cell:raise ValueError('Ambiguous pair, use non-overlapping axes')
        cell[arm]=r
    for alt in sorted({value(r,axis) for r in rows}-{ref}):
        matched=[(d[ref],d[alt]) for d in pairs.values() if ref in d and alt in d]
        assert all(x['seed']==y['seed'] for x,y in matched)
        a=sum(success(x) and not success(y) for x,y in matched)
        b=sum(success(y) and not success(x) for x,y in matched)
        # Exact two-sided sign test on discordant pairs, descriptive only (multiple scenarios).
        p=min(1,2*sum(math.comb(a+b,i) for i in range(min(a,b)+1))/2**(a+b))
        print(ref,alt,'matched',len(matched),'only_ref',a,'only_alt',b,'p',round(p,5))

if __name__=='__main__':
    q=argparse.ArgumentParser(description=__doc__)
    q.add_argument('names',nargs='*')
    q.add_argument('--by',nargs='*',default=['variant','cls'])
    q.add_argument('--reference')
    q.add_argument('--axis',default='variant')
    opts=q.parse_args()
    for name in opts.names or sorted(p.parent.name for p in Path('results/fe').glob('*/plan.json.gz')):
        rows=read(name)
        groups=collections.defaultdict(list)
        for r in rows:groups[tuple(value(r,k) for k in opts.by)].append(r)
        for key,g in groups.items():
            print(*key,json.dumps(show(g),ensure_ascii=False))
            if opts.reference:pairs(g,opts.reference,opts.axis)
