"""G2/G3: the replies of .261-.269 whose new people were refused as scene_context (the Phase-1 target set), with their
archive source, message index, the planner movement, the stored raw extraction (scene, expected, the refused deltas).
Dedup by reply text. Usage: python3 -I find_targets.py <testrun_10b> > targets.json"""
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
        b = str(a.get('build') or '')
        if m.get('is_user') or not b or int(b.rsplit('.', 1)[-1]) < 261: continue
        rej = [e['d'] for e in a.get('events') or [] if e.get('t') == 'delta.rejected' and e['d'].get('rule') == 'scene_context' and (e['d'].get('item') or {}).get('type') == 'person.new']
        if not rej: continue
        k = hashlib.sha1(m['mes'].encode()).hexdigest()
        if k in seen: continue
        seen.add(k)
        u = next((msgs[j] for j in range(i - 1, -1, -1) if msgs[j].get('is_user')), None)
        uev = ((u or {}).get('extra') or {}).get('avereth', {}).get('events') or []
        cmd = next((e['d'].get('commands') for e in uev if e.get('t') == 'cmd.interpreted'), None)
        raw = (a.get('extraction') or {}).get('raw') or {}
        out.append({'run': run, 'src': src, 'index': i, 'build': b, 'input': (u or {}).get('mes', '')[:200], 'commands': cmd,
                    'pulse': [{x: e['d'].get(x) for x in ('open', 'exposure', 'kind')} for e in uev if e.get('t') == 'pulse.rolled'],
                    'scene': raw.get('scene'), 'expected': raw.get('expected'),
                    'refused': [{x: r['item'].get(x) for x in ('seq', 'ref', 'role', 'at', 'scene', 'present')} for r in rej],
                    'arrive': [d for d in raw.get('deltas') or [] if d.get('type') == 'arrive'],
                    'moved': [e['d'].get('at') or e['d'].get('place') for e in a.get('events') or [] if e.get('t') == 'scene.moved']})
print(json.dumps(out, indent=1, ensure_ascii=False))
print(len(out), 'replies,', sum(len(x['refused']) for x in out), 'persons', file=sys.stderr)
