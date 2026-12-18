"""Balancing II review (BAL-II-01/06): careers split by where the work came from, the real guild board ('guild') or the
lab board's stand-in contracts ('lab', the fallback when the board had nothing playable). Per group:
attempts, done, fled/failed, deaths at the site and on the road, quest XP and gold, and for runs with permanent death the
source of the run-ending death. Each fight belongs to the contract it was fought for (encounters[i][0] = contract n);
a road fight on the way to or back from a stand-in contract counts for the lab board.
python3 -I sources.py <results.jsonl[.gz]> [groupkeys, default variant+death_policy] [k=v filters]
Group keys: spec keys (cls, death_policy, fallback, kinds ...), 'variant', 'case'."""
import json, sys, gzip, collections
f = sys.argv[1]
gk = (sys.argv[2] if len(sys.argv) > 2 else 'variant+death_policy').split('+')
flt = [a.split('=', 1) for a in sys.argv[3:]]
def get(r, k):
    if k == 'case': return r['case'].split('|')[0]
    if k == 'variant': return r['variant']
    v = r['spec'].get(k, r.get(k))
    return '+'.join(v) if isinstance(v, list) else v
rows = [json.loads(l) for l in (gzip.open(f, 'rt') if f.endswith('.gz') else open(f))]
rows = [r for r in rows if r['status'] == 'ok' and all(str(get(r, k)) == v for k, v in flt)]
G = collections.defaultdict(list)
for r in rows: G[tuple(get(r, k) for k in gk)].append(r)
print('| ' + ' · '.join(gk) + ' | runs | runs with stand-ins | source | attempts | done | fights won / fled / died | deaths site / road | quest XP | quest gold | run-ending deaths |')
print('|' + '---|' * 11)
for key in sorted(G, key=str):
    rr = G[key]
    used = sum(any(c['source'] == 'lab' for c in r['contract_log']) for r in rr)
    S = {s: collections.Counter() for s in ('guild', 'lab')}
    for r in rr:
        src = {c['n']: c['source'] for c in r['contract_log']}
        for c in r['contract_log']:
            s = S[c['source']]; s['attempts'] += 1; s['done'] += c['outcome'] == 'done'
            s['xp'] += c.get('xp') or 0; s['gold'] += c.get('pay') or 0
        for e in r['encounters']:
            n, where, foes, out = e[0], e[1], e[2], e[3]
            s = S[src.get(n, 'guild')]
            s[out] += 1
            if out == 'death': s['d_' + where] += 1
        if r['ended'] == 'death':
            last = [e for e in r['encounters'] if e[3] == 'death']
            if last: S[src.get(last[-1][0], 'guild')]['ended'] += 1
    for s in ('guild', 'lab'):
        x = S[s]
        print(f"| {' · '.join(map(str, key))} | {len(rr)} | {used} | {s} | {x['attempts']} | {x['done']} | {x['win']} / {x['fled']} / {x['death']} | "
              f"{x['d_site']} / {x['d_road']} | {x['xp']:,} | {x['gold']:,} | {x['ended']} |")
