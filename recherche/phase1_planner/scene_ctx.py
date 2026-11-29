"""Phase 1: the replies of .261-.268 whose new people/things were refused for scene reasons, with the player's input,
the planner movement and the arrival result of the same reply (dedup by reply text)."""
import json, sys, os, hashlib
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from extract_turns_lib import chats
seen = set()
for run, src, data in chats(sys.argv[1]):
    try: msgs = [json.loads(l) for l in data.decode('utf-8').splitlines() if l.strip()]
    except Exception: continue
    msgs = [m for m in msgs if isinstance(m, dict) and 'mes' in m]
    for i, m in enumerate(msgs):
        if m.get('is_user'): continue
        r = (m.get('extra') or {}).get('avereth') or {}
        try: v = int(str(r.get('build')).rsplit('.', 1)[-1])
        except Exception: continue
        if v < 261: continue
        k = hashlib.sha1(m['mes'].encode()).hexdigest()
        if k in seen: continue
        seen.add(k)
        ev = r.get('events') or []
        rej = [e['d'] for e in ev if e.get('t') == 'delta.rejected']
        sc = [d for d in rej if (d.get('item') or {}).get('type') in ('person.new', 'object.new', 'creature.new') and d.get('rule') in ('scene_context', 'schema')]
        if not sc: continue
        user = next((msgs[j] for j in range(i - 1, -1, -1) if msgs[j].get('is_user')), {})
        ur = (user.get('extra') or {}).get('avereth') or {}
        cmds = next((e['d'].get('commands') for e in ur.get('events') or [] if e.get('t') == 'cmd.interpreted'), None)
        arr = [f"{(d.get('item') or {}).get('type')}:{d.get('rule')}" for d in rej if (d.get('item') or {}).get('type') in ('arrive', 'passage', 'expected')]
        moved = [e['d'].get('at') for e in ev if e.get('t') == 'scene.moved']
        print(f"{run[:44]} {v} | IN {user.get('mes','')[:110]!r}\n   go {[(c.get('type'), c.get('to')) for c in cmds or [] if c.get('type') in ('go','journey.continue')]} | moved {moved} | arrival-rej {arr}\n   scene-rej {[(d['item'].get('type'), d['rule'], str(d.get('reason'))[:70]) for d in sc]}")
