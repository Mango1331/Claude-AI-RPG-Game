#!/usr/bin/env python3
"""From tools/sim: python3 f2/purse.py [H_regular H_study H_cautious H_risk O_builds ...].
Money on kept careers, before any follow-up trial. Stdlib only, JSON to stdout.
"""
from collections import Counter, defaultdict
from pathlib import Path
from statistics import median, quantiles
import gzip
import hashlib
import json
import sys

ROOT = Path('results/f2')
PHASES = ('F1', 'F2', 'E1', 'E2')
RESERVE = {'vorsichtig': 60, 'beobachtet': 20}


def require(ok, detail):
    if not ok:
        raise ValueError(detail)


def med(xs):
    xs = list(xs)
    return median(xs) if xs else None


def quartiles(xs):
    xs = list(xs)
    if len(xs) < 2:
        return xs * 3
    return quantiles(xs, n=4, method='inclusive')


def lesson_rank(p):
    return p['what'].split('-Rank')[0]


def pack(r):
    fe, by, spec = r['fe'], Counter(r['gold_by']), r['spec']
    skills = [s for s in fe['skills'] if s['source'] in ('material', 'stone')]
    purchases = fe['purchases']
    gear = [p for p in purchases if p['kind'] == 'gear']
    hp = [p for p in purchases if p['kind'] == 'potion' and p['what'] == 'Healing Potion']
    lessons = [p for p in purchases if p['kind'] in ('manual', 'study')]
    sales = Counter()
    for p in fe['sales']:
        sales[p['kind']] += p['gold']
    require(r['start_gold'] + sum(by.values()) == r['gold'], 'balance')
    require(sum(sales.values()) == by['sale'], 'sales')
    require(sum(p['price'] for p in gear) == -by['gear'], 'gear')
    require(sum(p['price'] for p in lessons) == -by['study'], 'study')
    require(sum(p['price'] for p in purchases if p['kind'] == 'potion') == -by['consumable'], 'potions')
    used = r['start']['potions'] + len(hp) - r['potions_left']
    require(used >= 0, 'unexplained HP inflow')
    phases = fe['phases']
    balance = r['start_gold']
    for phase in phases.values():
        require(phase['start_gold'] == balance, 'phase start')
        balance += sum(phase['gold_by'].values())
        require(phase['end_gold'] == balance, 'phase end')
    require(balance == r['gold'], 'phase balance')
    reserve = spec.get('strategy_overrides', {}).get('reserve', RESERVE.get(r['buy'], 30))
    return dict(cls=r['cls'], key=(r['pair'], r['rep'], r['seed'], r['cls']),
                finished=r['level'] >= (spec.get('stop_level') or 29), died=r['deaths'] > 0, ended=r['ended'],
                milestone=(r.get('at_e') or {}).get('gold'), gold=r['gold'], by=by, sales=sales,
                net_gear=-by['gear'] - sales['gear'], phases=phases, unmet=Counter(r['unmet']),
                reserve=reserve, hp=hp, used=used, hp_left=r['potions_left'], gear=gear,
                study_minutes=fe['minutes_by'].get('study', 0), lessons=lessons, skills=skills,
                effects=fe['gear'], base=fe['gear_base'], market=r['market'])


def cash(rows):
    return dict(n=len(rows), end=quartiles(r['gold'] for r in rows),
                below_reserve=sum(r['gold'] < r['reserve'] for r in rows),
                free800=sum(r['gold'] - r['reserve'] >= 800 for r in rows),
                free1480=sum(r['gold'] - r['reserve'] >= 1480 for r in rows),
                net_gear=med(r['net_gear'] for r in rows),
                sales={k: med(r['sales'][k] for r in rows) for k in ('gear', 'loot')},
                flows={k: med(r['by'][k] for r in rows) for k in sorted({k for r in rows for k in r['by']})})


def phase_summary(rows, name):
    # A level-up exactly at stop may open an empty phase.
    active = [(r, r['phases'][name]) for r in rows if name in r['phases']]
    active = [(r, b) for r, b in active if b['minutes'] or b['gold_by']]
    return dict(n=len(active), end=quartiles(b['end_gold'] for r, b in active),
                minimum=med(b['min_gold'] for r, b in active),
                dry=sum(b['min_gold'] < 10 for r, b in active),
                below_reserve=sum(b['min_gold'] < r['reserve'] for r, b in active),
                gear_buyers=sum(b['gold_by'].get('gear', 0) < 0 for r, b in active),
                free800=sum(b['end_gold'] - r['reserve'] >= 800 for r, b in active),
                gain=med(b['end_gold'] - b['start_gold'] for r, b in active),
                flows={k: med(b['gold_by'].get(k, 0) for r, b in active)
                       for k in sorted({k for r, b in active for k in b['gold_by']})})


def funnel(rows):
    skills = [s for r in rows for s in r['skills']]
    buys = [p for r in rows for p in r['lessons']]
    return dict(n=len(rows), reached=sum(r['finished'] for r in rows),
                end=med(r['gold'] for r in rows if r['finished']),
                first_gear=med(r['gear'][0]['level'] for r in rows if r['gear']),
                buyers=sum(bool(r['lessons']) for r in rows),
                bought=Counter(lesson_rank(p) for p in buys), medium=Counter(p['kind'] for p in buys),
                minutes=med(r['study_minutes'] for r in rows), learned=len(skills),
                used=sum(s['uses'] > 0 for s in skills),
                users=sum(any(s['uses'] for s in r['skills']) for r in rows),
                by_skill={i: dict(learned=len(sk), fought=sum(s['fights'] > 0 for s in sk),
                                  used=sum(s['uses'] > 0 for s in sk), actions=sum(s['uses'] for s in sk),
                                  level=med(s['level'] for s in sk)) for i, sk in grouped(skills, 'id').items()})


def grouped(xs, key):
    groups = defaultdict(list)
    for x in xs:
        groups[x[key]].append(x)
    return groups


def equipment(rows):
    # The product control records rank and quality in the purchase title.
    buys = [p for r in rows for p in r['gear']]
    master = [p for p in buys if p.get('quality') == 'exceptional' and p.get('rank') == 'E'
              and any(i.startswith('fe_') for i in p.get('effects', []))]

    def tally(items):
        return dict(n=len(items), fought=sum(x['fights'] > 0 for x in items),
                    possible=sum(x['possible'] > 0 for x in items),
                    triggered=sum(x['uses'] > 0 for x in items),
                    changed=sum(x['causal'] > 0 for x in items))

    effects = [p for r in rows for p in r['effects'] if p['id'].startswith('fe_')]
    base = [p for r in rows for p in r['base'] if p.get('rank') == 'E']
    masters = [x for x in effects if x['rank'] == 'E' and x['quality'] == 'exceptional']
    master_base = []
    for r in rows:
        ids = {x['object'] for x in r['effects'] if x['id'].startswith('fe_')
               and x['rank'] == 'E' and x['quality'] == 'exceptional'}
        master_base.extend(b for b in r['base'] if b['object'] in ids)
    return dict(bought=len(buys), buyers=sum(bool(r['gear']) for r in rows),
                first_level=med(r['gear'][0]['level'] for r in rows if r['gear']),
                first_input=med(r['gear'][0]['input'] for r in rows if r['gear']),
                before8=sum(any(p['level'] < 8 for p in r['gear']) for r in rows),
                ranks=Counter(p.get('rank') or p['what'].split('-Rank')[0][-1] for p in buys),
                repeated_title=sum(len({p['what'] for p in r['gear']}) < len(r['gear']) for r in rows),
                E_base=tally(base), masterpiece=len(master), master_base=tally(master_base),
                master_prices=Counter(p['price'] for p in master), master_policy=Counter(p['how'] for p in master),
                fe_effects={key:tally(values) for key, values in grouped(effects, 'id').items()},
                master_by_id={k: tally(v) for k, v in grouped(masters, 'id').items()},
                master_effects=tally(masters))


def summary(rows):
    hp = [p for r in rows for p in r['hp']]
    return dict(market=Counter(r['market'] for r in rows), ended=Counter(r['ended'] for r in rows),
                died=sum(r['died'] for r in rows), all=cash(rows),
                reached=cash([r for r in rows if r['finished']]),
                at_e=quartiles(r['milestone'] for r in rows if r['milestone'] is not None),
                at_e_n=sum(r['milestone'] is not None for r in rows),
                phases={k:phase_summary(rows, k) for k in PHASES},
                unmet={k:sum(r['unmet'][k] > 0 for r in rows) for k in sorted({k for r in rows for k in r['unmet']})},
                hp=dict(bought=len(hp), prices=Counter(p['price'] for p in hp), used=sum(r['used'] for r in rows),
                        consumed=sum(r['used'] > 0 for r in rows), empty=sum(r['hp_left'] == 0 for r in rows),
                        before4=sum(any(p['level'] < 4 for p in r['hp']) for r in rows),
                        first_level=med(r['hp'][0]['level'] for r in rows if r['hp'])),
                equipment=equipment(rows), study=funnel(rows),
                classes={cls:funnel(rs) for cls, rs in grouped(rows, 'cls').items()})


def compare(left, right):
    a, b = [{r['key']:r for r in rows} for rows in (left, right)]
    if len(a) != len(left) or len(b) != len(right) or a.keys() != b.keys():
        return None
    pairs = [(a[k], b[k]) for k in a if a[k]['finished'] and b[k]['finished']]
    return dict(n=len(a), common=len(pairs),
                gold=quartiles(y['gold'] - x['gold'] for x, y in pairs),
                gear=med(y['net_gear'] - x['net_gear'] for x, y in pairs),
                richer=sum(y['gold'] > x['gold'] for x, y in pairs))


def analyze(folder):
    digest = {name: h for h, name in (s.split() for s in (folder/'SHA256SUMS').read_text().splitlines())}

    def archive(name):
        path = folder / name
        require(hashlib.sha256(path.read_bytes()).hexdigest() == digest[name], path)
        return gzip.open(path, 'rt', encoding='utf8')

    with archive('plan.json.gz') as f:
        plan = json.load(f)
    cfg = plan['config']
    if cfg['task'] != 'adventure.run':
        return None
    with archive('cases.json.gz') as f:
        cases = json.load(f)
    groups = defaultdict(list)
    expected = {(c['id'], (v or {}).get('id', 'product'), i)
                for c in cases for v in (cfg.get('variants') or [None]) for i in range(cfg.get('reps', 1))}
    with archive('results.jsonl.gz') as f:
        for line in f:
            r = json.loads(line)
            key = (r['case'], r['variant'], r['rep'])
            require(key in expected and r['status'] == 'ok', key)
            expected.remove(key)
            label = r['spec'].get('label', r['case'].split('|')[0])
            group = r['variant'] if len(cfg.get('cases', [])) <= 1 else r['variant'] + '/' + label
            groups[group].append(pack(r))
    require(not expected, 'missing results')
    pairs = {}
    for i, a in enumerate(groups):
        for b in list(groups)[i+1:]:
            delta = compare(groups[a], groups[b])
            if delta is not None:
                pairs[a+' -> '+b] = delta
    return dict(commit=plan['commit'], seed=cfg.get('seed_base', 0), groups={k:summary(v) for k,v in groups.items()},
                paired=pairs)


if __name__ == '__main__':
    dirs = [ROOT / s for s in sys.argv[1:]] or sorted(
        p for p in ROOT.iterdir() if (p.name.startswith(('H_', 'V_')) or p.name == 'O_builds')
        and (p / 'SHA256SUMS').is_file())
    results = {}
    for path in dirs:
        result = analyze(path)
        if result is not None:
            results[path.name] = result
    require(results, 'no adventure.run archives found')
    print(json.dumps(results, ensure_ascii=False, indent=2))
