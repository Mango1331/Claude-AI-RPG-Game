"""Balancing III: careers (adventure.run) by group: progress, time, risk and the potion economy, real Guild work and the
lab's stand-in apart. python3 -I careers.py <results.jsonl[.gz]> [group keys, default variant] [ref=<variant>] [k=v ...] [cols=risk|econ|time|all]

group keys: variant, cls, death_policy, fallback, strategy, case, stock (strategy_overrides.potion_stock),
            reached (1 if the run reached its stop_level, else 0) or any spec key.

risk  : n, rank E %, deaths per run (reload: deaths booked and reverted), permanent death % (policy end), paired against
        the reference: new / avoided permanent deaths; deaths at the site / on the road; guild / lab contracts done
time  : medians of world, waiting and active days (minutes minus idle_minutes within each run),
        days lost on reload separately, count of runs losing time, mean minutes lost per run, inputs (the lab's count of player actions)
econ  : quest gold, sale gold, potion spend (all gold given for healing potions), potions bought / drunk per run (drunk:
        fights kept in the valid state), potion spend per completed contract, gold after consumables (quest + sale +
        combat − potions), gear spend, level of the first gear purchase (median), gold at the end (median), lowest gold
        (median), runs with an unmet potion wish (wanted, could not pay: the dead end of the stock)
"""
import json, sys, gzip, collections, statistics

args = sys.argv[1:]
src = args.pop(0)
gk = (args.pop(0) if args and '=' not in args[0] else 'variant').split('+')
opt = dict(a.split('=', 1) for a in args if a.split('=', 1)[0] in ('ref', 'cols'))
flt = [a.split('=', 1) for a in args if a.split('=', 1)[0] not in ('ref', 'cols')]
ref, cols = opt.get('ref', 'product'), opt.get('cols', 'all')


def rows(f):
    for l in (gzip.open(f, 'rt') if f.endswith('.gz') else open(f)):
        r = json.loads(l)
        if r.get('status') == 'ok':
            yield r


def get(r, k):
    if k == 'variant':
        return r['variant']
    if k == 'case':
        return r['case'].split('|')[0]
    if k == 'reached':
        return int(r['level'] >= r['spec'].get('stop_level', 29))
    if k == 'stock':
        return ((r['spec'].get('strategy_overrides') or {}).get('potion_stock'))
    v = r['spec'].get(k, r.get(k))
    return json.dumps(v) if isinstance(v, (dict, list)) else v


ALL = [r for r in rows(src)]
R = [r for r in ALL if all(str(get(r, k)) == v for k, v in flt)]
pair_key = lambda r: (r['case'], r['rep'])
base = {pair_key(r): r for r in ALL if r['variant'] == ref and all(str(get(r, k)) == v for k, v in flt if k != 'variant')}
G = collections.defaultdict(list)
for r in R:
    G[tuple(get(r, k) for k in gk)].append(r)
med = lambda xs: statistics.median(xs) if xs else 0
mean = lambda xs: sum(xs) / len(xs) if xs else 0
dead = lambda r: r['spec'].get('death_policy', r.get('death_policy')) == 'end' and r.get('ended') == 'death'

head = ['n']
if cols in ('risk', 'all'):
    head += ['rank E %', 'deaths/run (reload)', 'permanent death % (end)', f'vs {ref}: new/avoided', 'deaths site/road', 'done guild/lab per run']
if cols in ('time', 'all'):
    head += ['world days', 'idle days', 'active days', 'days lost on reload', 'n losing time', 'minutes lost/run (mean)', 'inputs']
if cols in ('econ', 'all'):
    head += ['quest gold', 'potion gold', 'potions bought/drunk', 'potion gold per done contract', 'gold after potions', 'gear gold', 'first gear at L', 'gold end · lowest', 'unmet potion wish %']
print('| ' + ' · '.join(gk) + ' | ' + ' | '.join(head) + ' |')
print('|' + '---|' * (len(head) + 1))
for g in sorted(G, key=lambda x: [str(y) for y in x]):
    rr = G[g]
    n = len(rr)
    c = [str(n)]
    if cols in ('risk', 'all'):
        rl = [r for r in rr if r['spec'].get('death_policy', r.get('death_policy')) != 'end']
        en = [r for r in rr if r['spec'].get('death_policy', r.get('death_policy')) == 'end']
        pairs = [(base.get(pair_key(r)), r) for r in en]
        pairs = [(a, b) for a, b in pairs if a]
        nd = sum(1 for a, b in pairs if dead(b) and not dead(a))
        av = sum(1 for a, b in pairs if dead(a) and not dead(b))
        site = sum(1 for r in rr for e in r['encounters'] if e[3] == 'death' and e[1] == 'site')
        road = sum(1 for r in rr for e in r['encounters'] if e[3] == 'death' and e[1] != 'site')
        bs = lambda r, s: (r.get('by_source') or {}).get(s, {}).get('done', 0)
        c += [f"{100 * sum(r.get('rank') == 'E' or (r.get('level') or 0) >= 15 for r in rr) / n:.0f}", f"{mean([r['deaths'] for r in rl]):.2f}" if rl else '–',
              f"{100 * sum(dead(r) for r in en) / len(en):.1f}" if en else '–', f'{nd} / {av}' if pairs else '–', f'{site} / {road}',
              f"{mean([bs(r, 'guild') for r in rr]):.1f} / {mean([bs(r, 'lab') for r in rr]):.1f}"]
    if cols in ('time', 'all'):
        # BAL-III-01: idle_days counts waits until morning and days is already rounded.
        # All durations here are based on minutes. Reloaded time is outside the saved timeline.
        times = [(r['minutes'], r['idle_minutes'], r['minutes'] - r['idle_minutes'],
                  r['effort']['lost_minutes']) for r in rr]
        c += [f'{med(values) / 1440:.2f}' for values in zip(*times)]
        lost = [t[3] for t in times]
        c += [str(sum(t > 0 for t in lost)), f'{mean(lost):.1f}', f"{med([r['inputs'] for r in rr]):.0f}"]
    if cols in ('econ', 'all'):
        gb = lambda r, k: (r.get('gold_by') or {}).get(k, 0) or 0
        pot_gold = [sum(x[1] for x in r.get('buys', []) if x[0] == 'potion') for r in rr]
        bought = [sum(1 for x in r.get('buys', []) if x[0] == 'potion') for r in rr]
        drunk = [sum((e[8] if len(e) > 8 else 0) for e in r['encounters'] if not e[5]) for r in rr]
        done = [sum(v.get('done', 0) for v in (r.get('by_source') or {}).values()) for r in rr]
        gear = [sum(x[1] for x in r.get('buys', []) if x[0] == 'gear') for r in rr]
        firstg = [min((x[2] for x in r.get('buys', []) if x[0] == 'gear'), default=None) for r in rr]
        firstg = [x for x in firstg if x is not None]
        net = [gb(r, 'quest') + gb(r, 'sale') + gb(r, 'combat') - p for r, p in zip(rr, pot_gold)]
        c += [f"{mean([gb(r, 'quest') for r in rr]):.0f}", f'{mean(pot_gold):.0f}', f'{mean(bought):.2f} / {mean(drunk):.2f}',
              f'{sum(pot_gold) / max(1, sum(done)):.1f}', f'{mean(net):.0f}', f'{mean(gear):.0f}', f'{med(firstg):.0f}' if firstg else '–',
              f"{med([r['gold'] for r in rr]):.0f} · {med([r.get('min_gold') or 0 for r in rr]):.0f}", f"{100 * sum(1 for r in rr if (r.get('unmet') or {}).get('potions')) / n:.0f}"]
    print('| ' + ' · '.join(map(str, g)) + ' | ' + ' | '.join(c) + ' |')
