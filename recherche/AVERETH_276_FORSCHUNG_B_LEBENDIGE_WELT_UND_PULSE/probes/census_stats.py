"""Forschung B (.276): descriptive statistics of the historical PULSE census (User19 review, 494 deduplicated eligible
rolls of builds up to .268): kinds by frame, what open windows persisted, kind repetition, gaps, and the outdoor town
places the engine read as 'inside'. Read-only. Usage: python3 -I census_stats.py <pulse_census.json.gz>"""
import collections, gzip, json, re, sys
d = json.load(gzip.open(sys.argv[1]))
out = {'rolls': len(d)}
op = [r for r in d if r['open']]
out['open'] = len(op)
out['kinds_by_frame'] = {f: dict(collections.Counter(r['kind'] for r in op if r['frame'] == f)) for f in ['travel', 'wild', 'street', 'inside', 'dungeon']}
out['open_by_exposure'] = dict(collections.Counter(r['exposure'] for r in op))
per = collections.defaultdict(collections.Counter); n = collections.Counter()
for r in op:
    p = r.get('persisted') or {}
    if not p: continue
    n[r['kind']] += 1
    for k, v in p.items():
        if v: per[r['kind']][k] += 1
out['persisted_by_kind'] = {k: {'opens_with_outcome': n[k], **dict(per[k])} for k in n}
out['opens_with_known_npc_reentry'] = sum(1 for r in op if (r.get('persisted') or {}).get('npc_reentries'))
out['rolls_with_known_npc_reentry'] = sum(1 for r in d if (r.get('persisted') or {}).get('npc_reentries'))
seqs = collections.defaultdict(list)
for r in d: seqs[(r['src'].split('::')[0], r['seed'])].append(r)
pairs = same = trip = rep3 = 0; gaps = []
for v in seqs.values():
    v.sort(key=lambda r: r['turn'])
    ks = [r['kind'] for r in v if r['open']]
    for i in range(1, len(ks)): pairs += 1; same += ks[i] == ks[i - 1]
    for i in range(2, len(ks)): trip += 1; rep3 += len(set(ks[i - 2:i + 1])) < 3
    last = None
    for i, r in enumerate(v):
        if r['open']:
            if last is not None: gaps.append(i - last)
            last = i
gaps.sort()
out['sequences'] = len(seqs)
out['consecutive_open_pairs'] = pairs; out['consecutive_same_kind'] = same
out['open_triples'] = trip; out['triples_with_repeat'] = rep3
out['gap_rolls_median'] = gaps[len(gaps) // 2]; out['gap_1_share'] = round(sum(g == 1 for g in gaps) / len(gaps), 3)
ins = [r for r in d if r['frame'] == 'inside']
outdoor = re.compile(r'(^verge$|^(?:alderwatch_)?market_square$|^ashbridge_gate$|^west_gate$|old_bridge|embankment|ferry|corner|^chandlers_row$)')
o = [r for r in ins if outdoor.search(r['at'].split('.')[-1])]
out['inside_rolls'] = len(ins); out['inside_rolls_at_outdoor_town_places'] = len(o)
out['outdoor_town_places_read_inside'] = dict(collections.Counter(r['at'].split('.')[-1] for r in o))
lens = sorted(len(v) for v in seqs.values()); out['rolls_per_sequence_median'] = lens[len(lens) // 2]; out['rolls_per_sequence_max'] = lens[-1]
print(json.dumps(out, indent=1))
