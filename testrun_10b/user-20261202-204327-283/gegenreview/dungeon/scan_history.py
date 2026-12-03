import json, glob, gzip, os, sys
root = sys.argv[1] if len(sys.argv) > 1 else '.'
out = []
for d in sorted(glob.glob(os.path.join(root, 'testrun_10b', 'user-*')) + glob.glob(os.path.join(root, 'testrun_10b', 'archiv', 'user-*'))):
    files = glob.glob(os.path.join(d, 'originals', '*events*.json')) + glob.glob(os.path.join(d, 'originals', '*.json'))
    files = sorted(set(f for f in files if 'events' in os.path.basename(f)))
    for f in files:
        try:
            ev = json.load(open(f, encoding='utf-8'))
        except Exception as e:
            continue
        msgs = ev if isinstance(ev, list) else ev.get('messages') or ev.get('events') or []
        rec = {'run': os.path.relpath(d, root), 'file': os.path.basename(f), 'established': [], 'taken': [], 'cleared': [], 'party': [], 'combat_xp': []}
        for m in msgs:
            if not isinstance(m, dict): continue
            for e in m.get('events', []):
                t = e.get('t'); dd = e.get('d', {})
                if t == 'dungeon.established':
                    x = dd.get('dungeon', {})
                    fl = {n: [(s.get('id'), s.get('species'), s.get('count'), s.get('levels')) for s in r.get('slots', [])] for n, r in (x.get('run', {}).get('floors', {}) or {}).items()}
                    rec['established'].append({'i': m.get('i'), 'id': x.get('id'), 'seed': x.get('seed'), 'minute': (x.get('since') or {}).get('minute'), 'floors': fl})
                elif t == 'dungeon.slot' and 'taken' in (dd.get('set') or {}):
                    rec['taken'].append({'i': m.get('i'), 'id': dd.get('id'), 'cycle': dd.get('cycle'), 'floor': dd.get('floor'), 'slot': dd.get('slot'), 'taken': dd['set']['taken']})
                elif t == 'dungeon.cleared':
                    rec['cleared'].append({'i': m.get('i'), **{k: dd.get(k) for k in ('id', 'cycle', 'floor', 'credit', 'pc', 'others', 'total', 'minute')}})
                elif t == 'dungeon.party':
                    rec['party'].append({'i': m.get('i'), **{k: dd.get(k) for k in ('id', 'party', 'kind', 'floor', 'minute')}})
        if rec['established'] or rec['taken'] or rec['cleared']:
            out.append(rec)
json.dump(out, open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'history_scan.json'), 'w'), indent=1)
for r in out:
    print(r['run'], r['file'])
    for x in r['established']: print('   EST', x['i'], x['id'], x['minute'], json.dumps(x['floors'])[:300])
    for x in r['taken']: print('   TAKEN', x)
    for x in r['cleared']: print('   CLEAR', x)
    print('   parties:', [(p['party'], p['kind'], p.get('floor'), p['minute']) for p in r['party']][:12])
