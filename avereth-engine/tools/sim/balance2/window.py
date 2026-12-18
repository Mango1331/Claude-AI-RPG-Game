"""Balancing II (BAL-I-03): contract risk by the window's lower bound minus the PC level, measured (a) at acceptance /
attempt start (round II rows: pc_level_start; round I rows: his level at the attempt's first fight, as the encounter rows
recorded it at the fight's start, ASL-R03) and (b) after the attempt (round I's method). Guild hunts, reload runs.
python3 -I window.py <results.jsonl[.gz]> [k=v filters]"""
import json, sys, gzip, collections
f = sys.argv[1]; flt = [a.split('=', 1) for a in sys.argv[2:]]
def get(r, k):
    if k == 'pol': return ((r['spec'].get('profile_overrides') or {}).get('tactics') or {}).get('policy', 'heuristic')
    if k == 'variant': return r['variant']
    return str(r['spec'].get(k, r.get(k)))
rows = [json.loads(l) for l in (gzip.open(f, 'rt') if f.endswith('.gz') else open(f))]
rows = [r for r in rows if r['status'] == 'ok' and r.get('death_policy') == 'reload' and all(get(r, k) == v for k, v in flt)]
b = lambda x: '≤0' if x <= 0 else '+1..3' if x <= 3 else '+4..6' if x <= 6 else '≥+7'
S, E = collections.defaultdict(lambda: [0, 0]), collections.defaultdict(lambda: [0, 0])
for r in rows:
    first = {}
    for e in r['encounters']: first.setdefault(e[0], e[4])
    for c in r['contract_log']:
        if c['source'] != 'guild' or c['kind'] != 'hunt' or not c.get('window'): continue
        d = c['outcome'] == 'death'
        start = c.get('pc_level_start') if c.get('pc_level_start') is not None else first.get(c['n'])
        if start is not None: S[b(c['window'][0] - start)][0] += 1; S[b(c['window'][0] - start)][1] += d
        E[b(c['window'][0] - c['pc_level'])][0] += 1; E[b(c['window'][0] - c['pc_level'])][1] += d
print('| window low − level | at the start: attempts | deaths | after the attempt (round I): attempts | deaths |')
print('|---|---|---|---|---|')
for k in ['≤0', '+1..3', '+4..6', '≥+7']:
    s, e = S[k], E[k]
    print(f'| {k} | {s[0]} | {s[1]} ({100*s[1]/max(1,s[0]):.0f} %) | {e[0]} | {e[1]} ({100*e[1]/max(1,e[0]):.0f} %) |')
