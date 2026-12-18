"""Balancing II · BAL-I-05: paired marginal attribute shifts against the base build of the same class, situation, level
and seed. python3 -I attr.py <results.jsonl[.gz]> [sit=...] [level=...]
Per class and shift: death and loss share, and paired against base: deaths only here / only base, wins only here / only
base, mean change in rounds, HP share at the end, PC acting first, resources used."""
import json, sys, gzip, collections
f = sys.argv[1]; flt = dict(a.split('=') for a in sys.argv[2:])
rows = [json.loads(l) for l in (gzip.open(f, 'rt') if f.endswith('.gz') else open(f))]
def key(r):
    cls, sit, lab = r['case'].split('|')[0].split('.', 2)
    return cls, sit, lab
B = {}; G = collections.defaultdict(list)
for r in rows:
    if r['status'] != 'ok': continue
    cls, sit, lab = key(r)
    if flt.get('sit') and sit != flt['sit']: continue
    if flt.get('level') and str(r['level']) != flt['level']: continue
    r['_k'] = (cls, sit, r['level'], r['rep'])
    if lab == 'base': B[r['_k']] = r
    G[(cls, lab)].append(r)
m = lambda xs: sum(xs) / len(xs) if xs else float('nan')
print('| class | shift | n | death % | loss % | Δdeath pairs (+/−) | Δwin pairs (+/−) | Δrounds | ΔHP share end | foes before PC (round 2) | Δ STA used | Δ MP used |')
print('|' + '---|' * 12)
for (cls, lab) in sorted(G, key=lambda k: (k[0], k[1] != 'base', k[1])):
    rr = G[(cls, lab)]; n = len(rr)
    d = 100 * m([r['outcome'] == 'death' for r in rr]); l = 100 * m([r['outcome'] != 'win' for r in rr])
    pairs = [(r, B[r['_k']]) for r in rr if r['_k'] in B]
    dp = sum(a['outcome'] == 'death' and b['outcome'] != 'death' for a, b in pairs); dm = sum(b['outcome'] == 'death' and a['outcome'] != 'death' for a, b in pairs)
    wp = sum(a['outcome'] == 'win' and b['outcome'] != 'win' for a, b in pairs); wm = sum(b['outcome'] == 'win' and a['outcome'] != 'win' for a, b in pairs)
    dr = m([a['rounds'] - b['rounds'] for a, b in pairs]); dh = m([a['hp_share'] - b['hp_share'] for a, b in pairs])
    first = m([r['foes_before_pc'] for r in rr if r.get('foes_before_pc') is not None])
    ds = m([(a.get('sta_used') or 0) - (b.get('sta_used') or 0) for a, b in pairs]); dmp = m([(a.get('mp_used') or 0) - (b.get('mp_used') or 0) for a, b in pairs])
    print(f'| {cls} | {lab} | {n} | {d:.1f} | {l:.1f} | +{dp}/−{dm} | +{wp}/−{wm} | {dr:+.2f} | {dh:+.3f} | {first:.2f} | {ds:+.1f} | {dmp:+.1f} |')
