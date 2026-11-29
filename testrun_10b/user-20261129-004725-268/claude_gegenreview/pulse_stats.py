"""Summarise census.json (pulse_scan.py): originals only (replays/derived re-runs excluded), seed-less copies merged."""
import json, sys, collections, statistics as st
d = json.load(open(sys.argv[1])); EXCL = ('replay-', 'historisch-', 'vierte_option', 'kontinuitaet_211/')
rows = [r for r in d['rolls'] if not any(x in r['src'] for x in EXCL)]
seen = {}; 
for r in rows:
    k = (r['turn'], r['roll'], r['p'], r['at'])
    if k in seen and (seen[k]['seed'] is not None or r['seed'] is None): continue
    seen[k] = r
rows = list(seen.values())
def line(name, rs):
    if not rs: return f'| {name} | 0 | – | – | – |'
    o = sum(r['open'] for r in rs); return f"| {name} | {len(rs)} | {o} | {100*o/len(rs):.1f}% | {st.mean(r['p'] for r in rs):.1f}% |"
out = []
out.append(f"runs (seeds): {len(set(r['seed'] for r in rows))}, rolls {len(rows)}, personal {sum(r['personal'] for r in rows)}")
out.append('| Gruppe | Würfe | offen | beobachtet | mittlere p |'); out.append('|---|---:|---:|---:|---:|')
out.append(line('alle', rows)); out.append(line('persönlich', [r for r in rows if r['personal']])); out.append(line('automatisiert', [r for r in rows if not r['personal']]))
for f in ('travel', 'wild', 'street', 'inside', 'dungeon'):
    out.append(line('Frame ' + f, [r for r in rows if r['frame'] == f]))
for f, ph in (('travel', 'day'), ('travel', 'evening'), ('travel', 'night'), ('wild', 'day'), ('wild', 'night'), ('inside', 'day'), ('inside', 'evening')):
    out.append(line(f'{f}/{ph}', [r for r in rows if r['frame'] == f and r['phase'] == ph]))
# streak
out.append(''); out.append('| misses_before (Reise) | Würfe | offen | beobachtet | mittlere p |'); out.append('|---|---:|---:|---:|---:|')
tr = [r for r in rows if r['frame'] == 'travel']
for m in range(0, 6): out.append(line(str(m) if m < 5 else '5+', [r for r in tr if (r['misses_before'] == m if m < 5 else r['misses_before'] >= 5)]))
# first travel roll per seed, and first travel roll towards a dungeon per seed
by = collections.defaultdict(list)
for r in sorted(tr, key=lambda r: (str(r['seed']), r['turn'])): by[r['seed']].append(r)
first = [v[0] for v in by.values()]
firstd = [next((x for x in v if x['go_dungeon']), None) for v in by.values()]; firstd = [x for x in firstd if x]
out.append(''); out.append('| Erste Reise je Kampagne | Würfe | offen | beobachtet | mittlere p |'); out.append('|---|---:|---:|---:|---:|')
out.append(line('erste Reise überhaupt', first)); out.append(line('erste Reise zu einem Dungeon', firstd))
out.append(line('davon persönlich', [r for r in firstd if r['personal']]))
out.append('misses_before der ersten Dungeonreisen: ' + str(collections.Counter(r['misses_before'] for r in firstd)))
op = [r for r in rows if r['open']]
out.append(''); out.append('Art der geöffneten PULSE: ' + str(collections.Counter(r['kind'] for r in op).most_common()))
out.append('Art bei Reise: ' + str(collections.Counter(r['kind'] for r in op if r['frame'] == 'travel').most_common()))
tro = [r for r in op if r['frame'] == 'travel' and r['go_target']]
out.append(f"geöffnete Reise-PULSE mit Ziel: {len(tro)}; Ziel im selben Zug erreicht: {sum(1 for r in tro if r['reached_same_turn'])}; "
           f"später erreicht: {sum(1 for r in tro if r['reached_same_turn'] is False and r['extra_turns_to_target'])}; nie erreicht/Ende: {sum(1 for r in tro if r['extra_turns_to_target'] is None)}")
ex = [r['extra_turns_to_target'] for r in tro if r['extra_turns_to_target']]
if ex: out.append(f"zusätzliche Spielzüge bis Ziel (wenn erreicht, >0): n={len(ex)}, Median {st.median(ex)}, Mittel {st.mean(ex):.1f}, max {max(ex)}")
def persisted(r):
    p = r.get('persisted') or {}
    return any((p.get(k) or 0) > 0 for k in ('threads', 'npc_reentries', 'persons', 'creatures', 'features', 'objects')) or p.get('fight')
known = [r for r in op if r.get('persisted') is not None]
out.append(f"Persistenz (geöffnet, mit pulse.outcome v2): {len(known)}; mit gespeicherter Folge (Person/Kreatur/Thread/Feature/Objekt/Kampf): {sum(persisted(r) for r in known)}; "
           f"ohne: {sum(not persisted(r) for r in known)}; mit abgelehnten PULSE-Deltas: {sum(((r['persisted'] or {}).get('rejected_pulse') or 0) > 0 for r in known)}")
out.append('ohne Persistenz nach Art: ' + str(collections.Counter(r['kind'] for r in known if not persisted(r)).most_common()))
out.append('narrated: ' + str(collections.Counter(r.get('narrated') for r in op).most_common()))
print('\n'.join(out))
json.dump(rows, open(sys.argv[2], 'w'))
