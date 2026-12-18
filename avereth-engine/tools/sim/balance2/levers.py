"""Balancing II: every variant against the product on the same seeds (pairs: same case, grid cell and rep).
python3 -I levers.py <results.jsonl[.gz]> [groupkeys, default cls] [k=v filters]
Group keys: spec keys (cls, level, kit, type, gap ...), 'case' (case id before '|'), 'sit' (case id part 1 when dotted).
Per group and variant: win, fled and death % (product -> variant), discordant pairs for death (+ only the variant / - only
the product) and win, mean change of rounds, HP share at the end, potions, STA and MP used. Careers (adventure.run):
E reached, ended by death, deaths per run."""
import json, sys, gzip, collections
f = sys.argv[1]
gk = (sys.argv[2] if len(sys.argv) > 2 else 'cls').split('+')
flt = [a.split('=', 1) for a in sys.argv[3:]]
def get(r, k):
    if k == 'case': return r['case'].split('|')[0]
    if k == 'sit': return r['case'].split('|')[0].split('.')[1] if '.' in r['case'].split('|')[0] else r['case'].split('|')[0]
    if k == 'kitn':
        v = r['spec'].get('kit'); return v if isinstance(v, str) else '+'.join(x.split('.')[1] for x in v)
    if k == 'variant': return r['variant']
    v = r['spec'].get(k, r.get(k))
    return json.dumps(v, sort_keys=True) if isinstance(v, (dict, list)) else v
rows = [json.loads(l) for l in (gzip.open(f, 'rt') if f.endswith('.gz') else open(f))]
rows = [r for r in rows if r['status'] == 'ok' and all(str(get(r, k)) == v for k, v in flt)]
career = 'contract_log' in rows[0]
pk = lambda r: (r['case'], r['rep'])
base = {pk(r): r for r in rows if r['variant'] == 'product'}
G = collections.defaultdict(list)
for r in rows: G[(tuple(get(r, k) for k in gk), r['variant'])].append(r)
m = lambda xs: sum(xs) / len(xs) if xs else float('nan')
order = list(dict.fromkeys(r['variant'] for r in rows))
groups = sorted({g for g, _ in G}, key=lambda t: [(0, x, '') if isinstance(x, (int, float)) else (1, 0, str(x)) for x in t])
if career:
    print('| ' + ' · '.join(gk) + ' | variant | n | E reached | ended by death | deaths/run | Δ ended by death (pairs +/−) |')
    print('|' + '---|' * 6)
    for g in groups:
        for v in order:
            rr = G.get((g, v))
            if not rr: continue
            pairs = [(r, base[pk(r)]) for r in rr if pk(r) in base]
            dp = sum(a['ended'] == 'death' and b['ended'] != 'death' for a, b in pairs); dm = sum(b['ended'] == 'death' and a['ended'] != 'death' for a, b in pairs)
            print(f"| {' · '.join(map(str, g))} | {v} | {len(rr)} | {100*m([r['rank'] not in (None, 'F') for r in rr]):.0f} % | {100*m([r['ended'] == 'death' for r in rr]):.0f} % | {m([r['deaths'] for r in rr]):.2f} | +{dp}/−{dm} |")
    sys.exit()
chain = 'fights_won' in rows[0]
# BAL-II review: win, flight and death apart (loss = flight + death hides which); fled->death: fights the product left
# alive that end in death under the variant (and back)
print('| ' + ' · '.join(gk) + ' | variant | n | win % | fled % | death % | Δdeath pairs +/− | Δwin pairs +/− | fled→death / death→fled | Δrounds | ΔHP end | potions | ΔSTA | ΔMP |' if not chain else
      '| ' + ' · '.join(gk) + ' | variant | n | death % | chains complete % | fights won (mean) | Δdeath pairs +/− |')
print('|' + '---|' * (15 if not chain else 6))
for g in groups:
    for v in order:
        rr = G.get((g, v))
        if not rr: continue
        pairs = [(r, base[pk(r)]) for r in rr if pk(r) in base]
        dp = sum(a['outcome'] == 'death' and b['outcome'] != 'death' for a, b in pairs); dm = sum(b['outcome'] == 'death' and a['outcome'] != 'death' for a, b in pairs)
        if chain:
            print(f"| {' · '.join(map(str, g))} | {v} | {len(rr)} | {100*m([r['outcome'] == 'death' for r in rr]):.1f} | {100*m([r['outcome'] == 'complete' for r in rr]):.1f} | {m([r['fights_won'] for r in rr]):.2f} | +{dp}/−{dm} |")
            continue
        wp = sum(a['outcome'] == 'win' and b['outcome'] != 'win' for a, b in pairs); wm = sum(b['outcome'] == 'win' and a['outcome'] != 'win' for a, b in pairs)
        d = lambda k: m([(a.get(k) or 0) - (b.get(k) or 0) for a, b in pairs])
        fd = sum(b['outcome'] == 'fled' and a['outcome'] == 'death' for a, b in pairs); df = sum(b['outcome'] == 'death' and a['outcome'] == 'fled' for a, b in pairs)
        pct = lambda o: 100 * m([r['outcome'] == o for r in rr])
        print(f"| {' · '.join(map(str, g))} | {v} | {len(rr)} | {pct('win'):.1f} | {pct('fled'):.1f} | {pct('death'):.1f} | +{dp}/−{dm} | +{wp}/−{wm} | {fd}/{df} | {d('rounds'):+.2f} | {d('hp_share'):+.3f} | {m([r.get('potions') or 0 for r in rr]):.2f} | {d('sta_used'):+.1f} | {d('mp_used'):+.1f} |")
