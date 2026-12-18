"""Balancing II: career cells (careers reached E, permanent death, deaths per contract by source and start-level gap).
python3 -I career.py <results.jsonl[.gz]> [groupkeys, default cls+pol+choice+case] [k=v filters]"""
import json, sys, gzip, collections
f = sys.argv[1]
gk = (sys.argv[2] if len(sys.argv) > 2 else 'cls+pol+choice+case').split('+')
flt = [a.split('=') for a in sys.argv[3:]]
def get(r, k):
    if k == 'pol': return ((r['spec'].get('profile_overrides') or {}).get('tactics') or {}).get('policy', 'heuristic')
    if k == 'choice': return r['spec'].get('danger_choice', 'fight')
    if k == 'case': return r['case'].split('|')[0]
    if k == 'variant': return r['variant']
    return r['spec'].get(k, r.get(k))
rows = [json.loads(l) for l in (gzip.open(f, 'rt') if f.endswith('.gz') else open(f))]
rows = [r for r in rows if r['status'] == 'ok' and all(str(get(r, k)) == v for k, v in flt)]
C = collections.defaultdict(list)
for r in rows: C[tuple(get(r, k) for k in gk)].append(r)
print('| ' + ' · '.join(gk) + ' | dp | n | E reached | ended by death | deaths/run | deaths per 100 guild attempts | per 100 lab attempts | road dangers avoided/run | mean start gap guild (window hi − lvl) |')
print('|' + '---|' * 10)
for k in sorted(C, key=str):
    for dp in ['end', 'reload']:
        rr = [r for r in C[k] if r['death_policy'] == dp]
        if not rr: continue
        n = len(rr)
        e = sum(r['rank'] not in (None, 'F') for r in rr)
        dead = sum(r['ended'] == 'death' for r in rr)
        deaths = sum(r['deaths'] for r in rr)
        att = collections.Counter(); dth = collections.Counter(); gaps = []
        avoided = 0
        for r in rr:
            for c in r['contract_log']:
                att[c['source']] += 1
                if c['outcome'] == 'death': dth[c['source']] += 1
                avoided += c.get('avoided', 0)
                if c['source'] == 'guild' and c.get('window') and c.get('pc_level_start') is not None: gaps.append(c['window'][1] - c['pc_level_start'])
        pr = lambda s: f"{100*dth[s]/att[s]:.1f} ({dth[s]}/{att[s]})" if att[s] else '–'
        print(f"| {' · '.join(map(str, k))} | {dp} | {n} | {100*e/n:.0f} % | {100*dead/n:.0f} % | {deaths/n:.2f} | {pr('guild')} | {pr('lab')} | {avoided/n:.2f} | {sum(gaps)/len(gaps) if gaps else float('nan'):+.2f} |")
