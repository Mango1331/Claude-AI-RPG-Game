"""Balancing II review: one series before and after a correction of the simulator, paired row by row (same case, variant
and rep): win / fled / death before and after, the transitions between them, potions drunk and fallback acts.
python3 -I compare.py <before results.jsonl[.gz]> <after results.jsonl[.gz]> [groupkeys, default variant] [k=v filters]"""
import json, sys, gzip, collections
def load(f): return {(r['case'], r['variant'], r['rep']): r for r in (json.loads(l) for l in (gzip.open(f, 'rt') if f.endswith('.gz') else open(f))) if r['status'] == 'ok'}
A, B = load(sys.argv[1]), load(sys.argv[2])
gk = (sys.argv[3] if len(sys.argv) > 3 else 'variant').split('+')
flt = [a.split('=', 1) for a in sys.argv[4:]]
def get(r, k):
    if k == 'variant': return r['variant']
    if k == 'case': return r['case'].split('|')[0]
    if k == 'pol': return ((r['spec'].get('profile_overrides') or {}).get('tactics') or {}).get('policy', 'heuristic')
    v = r['spec'].get(k, r.get(k)); return json.dumps(v) if isinstance(v, (dict, list)) else v
out = lambda r: {'complete': 'win'}.get(r.get('outcome'), r.get('outcome')) or ('death' if r.get('ended') == 'death' else r.get('ended'))
G = collections.defaultdict(list)
for k, b in B.items():
    a = A.get(k)
    if a and all(str(get(b, x)) == v for x, v in flt): G[tuple(get(b, x) for x in gk)].append((a, b))
O = ['win', 'fled', 'death']
print('| ' + ' · '.join(gk) + ' | n | before win/fled/death % | after win/fled/death % | changed | fled→death | death→fled | win lost / gained | potions before → after | fallback acts before → after |')
print('|' + '---|' * 10)
for g in sorted(G, key=str):
    p = G[g]; n = len(p)
    pc = lambda i: '/'.join(f"{100 * sum(out(x[i]) == o for x in p) / n:.1f}" for o in O)
    t = collections.Counter((out(a), out(b)) for a, b in p)
    print(f"| {' · '.join(map(str, g))} | {n} | {pc(0)} | {pc(1)} | {sum(v for (x, y), v in t.items() if x != y)} | {t[('fled', 'death')]} | {t[('death', 'fled')]} | "
          f"{sum(v for (x, y), v in t.items() if x == 'win' and y != 'win')} / {sum(v for (x, y), v in t.items() if y == 'win' and x != 'win')} | "
          f"{sum(a.get('potions') or 0 for a, _ in p)} → {sum(b.get('potions') or 0 for _, b in p)} | {sum(a.get('fallbacks') or 0 for a, _ in p)} → {sum(b.get('fallbacks') or 0 for _, b in p)} |")
