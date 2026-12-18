"""Balancing II: death/loss per case id parts. Case ids are dotted (e.g. cls.situation.setup).
python3 -I cases.py <results.jsonl[.gz]> <row parts, e.g. 0+1> <col part, e.g. 2> [level=..] [variant=..]
Cell: death % / loss % (n). Parts index the dot-separated case id; 'level' and 'variant' may also be row/col keys."""
import json, sys, gzip, collections
f = sys.argv[1]; rp = sys.argv[2].split('+'); cp = sys.argv[3].split('+'); flt = dict(a.split('=') for a in sys.argv[4:])
def part(r, p):
    if p == 'level': return r['level']
    if p == 'variant': return r['variant']
    return r['case'].split('|')[0].split('.')[int(p)]
rows = [json.loads(l) for l in (gzip.open(f, 'rt') if f.endswith('.gz') else open(f))]
rows = [r for r in rows if r['status'] == 'ok' and all(str(part(r, k)) == v for k, v in flt.items())]
C = collections.defaultdict(list)
for r in rows: C[(tuple(part(r, p) for p in rp), tuple(part(r, p) for p in cp))].append(r)
R = list(dict.fromkeys(k[0] for k in C)); Co = list(dict.fromkeys(k[1] for k in C))
print('| ' + ' · '.join(rp) + ' | ' + ' | '.join(' '.join(map(str, c)) for c in Co) + ' |')
print('|' + '---|' * (len(Co) + 1))
for a in R:
    out = []
    for b in Co:
        rr = C.get((a, b))
        if not rr: out.append(''); continue
        n = len(rr); out.append(f"{round(100*sum(r['outcome']=='death' for r in rr)/n)}/{round(100*sum(r['outcome']!='win' for r in rr)/n)}")
    print('| ' + ' · '.join(map(str, a)) + ' | ' + ' | '.join(out) + ' |')
