"""Balancing III: fight rows of one series (tactics.fight) by group, with the strike statistics of the round and a
paired comparison against a reference variant (same case and rep: the same seed).

python3 -I fights.py <results.jsonl[.gz]> [group keys, default variant] [ref=<variant>] [k=v filters ...] [cols=out|strike|all]

group keys: variant, case (situation id before '|'), sit (the part after the last '.'), kitcase (before '.'), any spec
key (cls, level, kit, opening, type, gap ...); join with '+'. Filters compare the same getter as text (k=v, k!=v).

Columns (out): n, win/fled/death %, against the reference paired: wins gained/lost, new deaths/saved deaths, rounds,
potions per fight. (strike): his crit rate on his hits, damage per hit (mean, p90, max), largest action (p95), his
strikes per kill, one-shot kills (one strike from full HP) of all kills, fights won by the end of round 2, the foes'
crit rate on him and their largest hit (mean of the per-fight maxima, p95).
"""
import json, sys, gzip, collections, statistics

args = sys.argv[1:]
src = args.pop(0)
gk = (args.pop(0) if args and '=' not in args[0] else 'variant').split('+')
opt = dict(a.split('=', 1) for a in args if '=' in a and '!=' not in a and a.split('=', 1)[0] in ('ref', 'cols'))
flt = [a for a in args if a.split('=', 1)[0].rstrip('!') not in ('ref', 'cols')]
ref = opt.get('ref', 'product')
cols = opt.get('cols', 'all')


def rows(f):
    op = gzip.open(f, 'rt') if f.endswith('.gz') else open(f)
    for l in op:
        r = json.loads(l)
        if r.get('status') == 'ok':
            yield r


def get(r, k):
    if k == 'variant':
        return r['variant']
    c = r['case'].split('|')[0]
    if k == 'case':
        return c
    if k == 'sit':
        return c.split('.')[-1]
    if k == 'kitcase':
        return c.split('.')[0]
    v = r['spec'].get(k, r.get(k))
    return json.dumps(v, ensure_ascii=False) if isinstance(v, (dict, list)) else v


def ok(r):
    for f in flt:
        if '!=' in f:
            k, v = f.split('!=', 1)
            if str(get(r, k)) == v:
                return False
        else:
            k, v = f.split('=', 1)
            if str(get(r, k)) != v:
                return False
    return True


ALL = list(rows(src))
R = [r for r in ALL if ok(r)]
# the reference rows pass the same filters except those on the variant
vflt = [f for f in flt if f.split('=', 1)[0].rstrip('!') == 'variant']
flt_ref = [f for f in flt if f not in vflt]
_keep = flt
flt = flt_ref
base = {(r['case'], r['rep']): r for r in ALL if r['variant'] == ref and ok(r)}
flt = _keep
G = collections.defaultdict(list)
for r in R:
    G[tuple(get(r, k) for k in gk)].append(r)

pct = lambda a, b: f'{100 * a / b:.1f}' if b else '–'
q = lambda xs, p: (sorted(xs)[min(len(xs) - 1, int(p * len(xs)))] if xs else 0)
mean = lambda xs: (sum(xs) / len(xs)) if xs else 0

head = ['n', 'win/fled/death %']
if cols in ('out', 'all'):
    head += [f'vs {ref}: wins +/−', 'deaths new/saved', 'rounds', 'potions']
if cols in ('strike', 'all'):
    head += ['crit % (his hits)', 'dmg/hit mean · p90 · max', 'largest action p95', 'strikes/kill', 'one-shot % of kills', 'won by round 2 %', 'foe crit %', 'foe largest hit mean · p95']
print('| ' + ' · '.join(gk) + ' | ' + ' | '.join(head) + ' |')
print('|' + '---|' * (len(head) + 1))
for g in sorted(G, key=lambda x: [str(y) for y in x]):
    rr = G[g]
    n = len(rr)
    o = collections.Counter(r['outcome'] for r in rr)
    cells = [str(n), '/'.join(pct(o[k], n) for k in ('win', 'fled', 'death'))]
    if cols in ('out', 'all'):
        pairs = [(base.get((r['case'], r['rep'])), r) for r in rr]
        pairs = [(a, b) for a, b in pairs if a]
        gain = sum(1 for a, b in pairs if b['outcome'] == 'win' and a['outcome'] != 'win')
        lost = sum(1 for a, b in pairs if a['outcome'] == 'win' and b['outcome'] != 'win')
        newd = sum(1 for a, b in pairs if b['outcome'] == 'death' and a['outcome'] != 'death')
        saved = sum(1 for a, b in pairs if a['outcome'] == 'death' and b['outcome'] != 'death')
        cells += [f'{gain} / {lost}' if pairs else '–', f'{newd} / {saved}' if pairs else '–', f"{mean([r['rounds'] for r in rr]):.2f}", f"{mean([r.get('potions') or 0 for r in rr]):.2f}"]
    if cols in ('strike', 'all'):
        P = [r['strikes']['pc'] for r in rr if r.get('strikes')]
        F = [r['strikes']['foe'] for r in rr if r.get('strikes')]
        K = [k for r in rr if r.get('strikes') for k in r['strikes']['kills']]
        hits = [h for p in P for h in p['hits']]
        hitn = sum(p['n'] - p['miss'] for p in P)
        crits = sum(p['crit'] for p in P)
        fast = sum(1 for r in rr if r['outcome'] == 'win' and r.get('strikes') and r['strikes']['kills'] and max(k[0] for k in r['strikes']['kills']) <= 2)
        fhit = sum(f['n'] - f['miss'] for f in F)
        fmax = [f['max'] for f in F if f['n']]
        cells += [pct(crits, hitn), f'{mean(hits):.1f} · {q(hits, 0.9)} · {max(hits) if hits else 0}', str(q([p['max_action'] for p in P], 0.95)),
                  f"{mean([k[1] for k in K]):.2f}", pct(sum(k[2] for k in K), len(K)), pct(fast, n), pct(sum(f['crit'] for f in F), fhit),
                  f'{mean(fmax):.1f} · {q(fmax, 0.95)}']
    print('| ' + ' · '.join(map(str, g)) + ' | ' + ' | '.join(cells) + ' |')
