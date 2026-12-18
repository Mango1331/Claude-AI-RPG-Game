"""Guild board and assignment ledger. Run from avereth-engine/tools/sim, stdlib only.

python3 -I /tmp/ledger.py H_regular H_study H_cautious H_risk
python3 -I /tmp/ledger.py O_board O_world --reference Grove --json
Optional --by cls, home, label or case. Archives are not modified.
"""
import argparse
import collections
import gzip
import hashlib
import json
import math
from pathlib import Path
import statistics as stats

C = collections.Counter
TYPES = ('hunt', 'catch', 'drive')
avg = lambda xs: round(stats.fmean(xs), 2) if xs else None
def ratio(a,b): return round(a / b,2) if b else None
def table(rows):
    if not rows: return
    print('|', ' | '.join(rows[0]), '|')
    print('|' + '---|' * len(rows[0]))
    for r in rows:
        print('|', ' | '.join('–' if v is None else str(v).replace('|','&#124;') for v in r.values()), '|')

def archive(name, split):
    folder = Path(name)
    if not folder.is_dir(): folder = Path('results/f2') / name
    file = folder / 'results.jsonl.gz'
    sums = dict((line.split()[1],line.split()[0]) for line in (folder/'SHA256SUMS').read_text().splitlines())
    if hashlib.sha256(file.read_bytes()).hexdigest() != sums[file.name]:
        raise ValueError(f'Checksum failed: {file}')
    groups = {}
    seen = set()
    with gzip.open(file, 'rt', encoding='utf8') as f:
        for line in f:
            r = json.loads(line)
            if r['status'] != 'ok' or r.get('violation_count') or 'contract_log' not in r:
                raise ValueError(f'Not a valid adventure row in {file}: {r.get("case")}')
            key = (r['case'],r['seed'],r['rep'],r['variant'])
            if key in seen: raise ValueError(f'Duplicate {key} in {file}')
            seen.add(key)
            # Validate the time and reward accounting before any aggregation.
            phases = r['fe']['phases']
            for field in ('minutes','idle_minutes'):
                if sum(p[field] for p in phases.values()) != r[field]:
                    raise ValueError(f'{key}: {field} phase mismatch')
            for source, totals in r['fe']['sources'].items():
                kept = [q for q in r['contract_log'] if not q.get('reverted') and q['source']==source]
                for field in ('xp','pay'):
                    if sum(q[field] for q in kept) != totals[field]:
                        raise ValueError(f'{key}: {source} {field} mismatch')
            if not r['lab_contracts'] and not r['party']:
                for field, column in [('xp','xp_by'),('pay','gold_by')]:
                    if r['fe']['sources']['guild'][field] != r[column].get('quest',0):
                        raise ValueError(f'{key}: {field} journal mismatch')
            tag = str(r[split]) if split else ''
            rows = groups.setdefault(tag,{}).setdefault(r['variant'],[])
            # Retain only the fields needed for one series at a time.
            row = {k:r[k] for k in ('case','seed','rep','level','contract_log','board','idle_minutes','minutes','deaths','spec')}
            row['cp'] = next((p for p in r['fe']['checkpoints'] if p['level']==15),None)
            row['lost'] = r['fe']['lost_minutes']
            # F/E runs book only catch / drive attempts (10 minutes per check, src/v4/field.js)
            # and standing watch to field work. No assumption about route minutes is needed.
            fields = [q['field'] for q in r['contract_log'] if not q.get('reverted') and 'field' in q]
            row['watch'] = r['fe']['minutes_by'].get('field',0) - 10*sum(x.get('tries',0) for x in fields)
            row['stands'] = sum(x.get('stands',0) for x in fields)
            if row['watch']<0 or (row['watch'] and not row['stands']):
                raise ValueError(f'{key}: field-work schedule no longer matches field.js')

            row['start'] = r['spec'].get('level',1)
            rows.append(row)
    if not seen: raise ValueError(f'No rows: {file}')
    return groups

def rank(level): return 'F' if level<15 else 'E' if level<30 else 'D'

def rewards(key, attempts):
    kept = [q for q in attempts if not q.get('reverted')]
    paid = [q for q in kept if (q.get('pay_gross') or q['pay'])>0]
    timed = [q['minutes'] for q in kept if q['minutes'] is not None]
    gold, xp = sum(q['pay'] for q in kept), sum(q['xp'] for q in kept)
    return dict(**key,attempts=len(attempts),deaths=sum(q['outcome']=='death' for q in attempts),
        retreats=sum(q['outcome']=='retreat' for q in attempts),reverted=len(attempts)-len(kept),
        accepted=sum(not q['retry'] for q in kept),kept=len(kept),paid=len(paid),gold=gold,
        gross=sum(q.get('pay_gross',0) or 0 for q in kept),xp=xp,
        gold_per_paid=ratio(gold,len(paid)),xp_per_paid=ratio(xp,len(paid)),
        timed=len(timed),cycle_min=avg(timed),cycle_total=sum(timed),
        checks=sum(q.get('field',{}).get('tries',0) for q in kept),
        stands=sum(q.get('field',{}).get('stands',0) for q in kept))

def route(key, attempts):
    # All attempts, including failed and discarded ones. Missing travel legs are not zeroes.
    routes = [q['route'] for q in attempts if q.get('route')]
    if not routes: return None
    d = {**key, 'n':len(routes),'destinations':len({r['dest'] for r in routes if r.get('dest')}),
         'pack_notices':sum(bool(r.get('group')) for r in routes)}
    for k in ('planned','outward','back','stops'):
        values = [r[k] for r in routes if r.get(k) is not None]
        d[k+'_n'], d[k] = len(values),avg(values)
    both = [r for r in routes if r.get('planned') is not None and r.get('outward') is not None]
    d['both_n'] = len(both)
    d['extra_out'] = avg([r['outward']-r['planned'] for r in both])
    d['stop_events'] = sum(r['stops'] for r in routes if r.get('stops') is not None)
    d['outward_minutes'] = sum(r['outward'] for r in routes if r.get('outward') is not None)
    d['back_minutes'] = sum(r['back'] for r in routes if r.get('back') is not None)
    return d

def summarize(arms, reference):
    out = {k:[] for k in ('F15','Field','Board','Contracts','Late hunts','Routes','Late routes','Paired')}
    for arm, runs in arms.items():
        cp = [r['cp'] for r in runs if r['cp']]
        first = C(next((q['kind'] for q in r['contract_log'] if not q.get('reverted')), '-') for r in runs)
        out['F15'].append(dict(arm=arm,n=len(runs),L15=len(cp),L29=sum(r['level']>=29 for r in runs),
            D=sum(r['level']>=30 for r in runs),deaths=sum(r['deaths'] for r in runs),
            lost_min=avg([r['lost'] for r in runs]),inputs=avg([p['inputs'] for p in cp]),
            active=avg([p['active_minutes'] for p in cp]),idle=avg([p['idle_minutes'] for p in cp]),
            no_wait=sum(p['idle_minutes']==0 for p in cp),first_hunt=first['hunt'],
            first_catch=first['catch'],first_drive=first['drive']))
        out['Field'].append(dict(arm=arm,n=len(runs),stands=sum(r['stands'] for r in runs),
            minutes=sum(r['watch'] for r in runs),watch_per_run=avg([r['watch'] for r in runs]),
            world=avg([r['minutes'] for r in runs]),idle=avg([r['idle_minutes'] for r in runs]),
            active=avg([r['minutes']-r['idle_minutes'] for r in runs]),
            besides_watch=avg([r['minutes']-r['idle_minutes']-r['watch'] for r in runs])))
        for period in ('F','E','D'):
            # Exact F through the level-up. Subsequent minutes include any return after overshooting 29.
            selected = [r for r in runs if r['start']<15] if period=='F' else [r for r in runs if r['level']>=15]
            quests = [q for r in runs for q in r['contract_log']
                      if rank(q['pc_level_accepted'] or q['pc_level_start'])==period]
            seen = [o for r in runs for o in r['board']['offers'] if rank(o[3])==period]
            if not (quests or seen): continue
            key = dict(arm=arm,phase=period)
            first_seen = C(o[0] for o in seen)
            picks = C(q['kind'] for q in quests if not q['retry'] and not q.get('reverted'))
            idle, active = [], []
            if period != 'D':
                for r in selected:
                    t = r['cp'] or {}
                    wait, busy = r['idle_minutes'], r['minutes']-r['idle_minutes']
                    if period=='F':
                        idle.append(t.get('idle_minutes',wait))
                        active.append(t.get('active_minutes',busy))
                    else:
                        idle.append(wait-t.get('idle_minutes',0))
                        active.append(busy-t.get('active_minutes',0))
            out['Board'].append(dict(**key,n=len(selected) if period!='D' else None,
                notices=len(seen),sightings=sum(o[4] for o in seen),
                options=sum(first_seen[k] for k in TYPES),hunts=first_seen['hunt'],
                catches=first_seen['catch'],drives=first_seen['drive'],
                picked_hunts=picks['hunt'],picked_catches=picks['catch'],picked_drives=picks['drive'],
                active=avg(active),idle=avg(idle),zero_wait=idle.count(0)))
            for kind in sorted(set(q['kind'] for q in quests)):
                attempts = [q for q in quests if q['kind']==kind]
                group = dict(**key,kind=kind)
                out['Contracts'].append(rewards(group,attempts))
                if (line:=route(group,attempts)): out['Routes'].append(line)
            late = collections.defaultdict(list)
            for q in quests:
                if q['kind']=='hunt' and q.get('window') and q['window'][0]>=22:
                    late[q['species']].append(q)
            for species, attempts in sorted(late.items()):
                if (line:=route(dict(**key,species=species),attempts)): out['Late routes'].append(line)
                track = C(q['death']['where'] for q in attempts if q.get('death'))
                out['Late hunts'].append(dict(**rewards(dict(**key,species=species),attempts),site_deaths=track['site'],
                    way_deaths=track['road out']+track['road back']))
    ref = reference or next(iter(arms))
    if ref in arms:
        def keyed(rows):
            return {(r['case'],r['seed'],r['rep']):r for r in rows}
        base = keyed(arms[ref])
        for arm,runs in arms.items():
            if arm==ref: continue
            candidate = keyed(runs)
            pairs = [(base[k],candidate[k]) for k in sorted(base.keys() & candidate.keys())]
            when = [(x['cp'],y['cp']) for x,y in pairs if x['cp'] and y['cp']]
            for field in ('active_minutes','idle_minutes','inputs'):
                diff = [y[field]-x[field] for x,y in when]
                mean = avg(diff)
                error = 1.96*stats.stdev(diff)/math.sqrt(len(diff)) if len(diff)>1 else None
                out['Paired'].append(dict(ref=ref,arm=arm,field=field,n=len(pairs),both=len(diff),
                    gain15=sum(bool(y['cp']) and not x['cp'] for x,y in pairs),
                    loss15=sum(bool(x['cp']) and not y['cp'] for x,y in pairs),
                    less=sum(d<0 for d in diff),more=sum(d>0 for d in diff),change=mean,
                    low=round(mean-error,1) if error is not None else None,
                    high=round(mean+error,1) if error is not None else None))
    return out

if __name__=='__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('series',nargs='+',help='directory under results/f2 or path')
    parser.add_argument('--reference',help='paired reference, default first arm of each series')
    parser.add_argument('--by',choices=['cls','home','label','case'])
    parser.add_argument('--json',action='store_true')
    args=parser.parse_args()
    output={}
    for name in args.series:
        for subgroup,arms in archive(name,args.by).items():
            title = name+(' / '+subgroup if subgroup else '')
            data = summarize(arms,args.reference)
            if args.json: output[title]=data
            else:
                print('##',title)
                for k,records in data.items():
                    if records:
                        print('\n###',k,'\n')
                        table(records)
    if args.json: print(json.dumps(output,ensure_ascii=False))
