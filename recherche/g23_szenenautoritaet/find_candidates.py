"""G2/G3: every archived reply the two changes can act on, with its stored raw extraction (dedup by reply text):
G2 – the player turn had an open travel PULSE window, a GO, and the raw answer reports no arrive;
G3 – the raw answer has a located person.new before an arrive at that place.
Usage: python3 -I find_candidates.py <testrun_10b> > candidates.json"""
import json, sys, os, hashlib
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'phase1_planner'))
from extract_turns_lib import chats
out, seen = [], set()
for run, src, data in chats(sys.argv[1]):
    try: msgs = [json.loads(l) for l in data.decode('utf-8').splitlines() if l.strip()]
    except Exception: continue
    msgs = [m for m in msgs if isinstance(m, dict) and 'mes' in m]
    for i, m in enumerate(msgs):
        a = (m.get('extra') or {}).get('avereth') or {}
        raw = (a.get('extraction') or {}).get('raw')
        if m.get('is_user') or not isinstance(raw, dict) or not isinstance(raw.get('deltas'), list): continue
        k = hashlib.sha1(m['mes'].encode()).hexdigest()
        if k in seen: continue
        u = next((msgs[j] for j in range(i - 1, -1, -1) if msgs[j].get('is_user')), None)
        uev = ((u or {}).get('extra') or {}).get('avereth', {}).get('events') or []
        cmd = next((e['d'].get('commands') or [] for e in uev if e.get('t') == 'cmd.interpreted'), [])
        ds = [d for d in raw['deltas'] if isinstance(d, dict)]
        g2 = any(e.get('t') == 'pulse.rolled' and e['d'].get('open') and e['d'].get('exposure') == 'travel' for e in uev) \
            and any(c.get('type') in ('go', 'journey.continue') for c in cmd if isinstance(c, dict)) and not any(d.get('type') == 'arrive' for d in ds)
        g3 = any(d.get('type') == 'person.new' and d.get('at') not in (None, 'here') and any(x.get('type') == 'arrive' and (x.get('seq') or 0) > (d.get('seq') or 0) for x in ds) for d in ds)
        if not (g2 or g3): continue
        seen.add(k)
        out.append({'id': f'{src}#{i}', 'src': src, 'index': i, 'build': a.get('build'), 'g2': g2, 'g3': g3})
print(json.dumps(out, indent=0))
print(len(out), 'candidates; G2', sum(x['g2'] for x in out), 'G3', sum(x['g3'] for x in out), file=sys.stderr)
