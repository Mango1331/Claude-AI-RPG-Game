# How often does one reply book more than one arrival (scene.moved with "at"), and how often is an intermediate one the
# parent settlement / the realm road before the final place? Natural chats under testrun_10b (read only).
import sys, json, gzip, glob, os, collections
root = '/home/user/Claude-AI-RPG-Game/testrun_10b'
files = [f for f in glob.glob(root + '/**/*', recursive=True) if f.endswith('.jsonl') or f.endswith('.jsonl.gz')]
seen = set(); replies = 0; with_move = 0; multi = 0; parent_then_child = 0; realm_then = 0; examples = []
for f in sorted(files):
    try:
        raw = gzip.open(f, 'rt', encoding='utf-8').read() if f.endswith('.gz') else open(f, encoding='utf-8').read()
    except Exception as e:
        continue
    key = hash(raw[:20000] + str(len(raw)))
    if key in seen: continue
    seen.add(key)
    for line in raw.split('\n')[1:]:
        if not line.strip(): continue
        try: m = json.loads(line)
        except Exception: continue
        if m.get('is_user') or m.get('is_system'): continue
        ev = ((m.get('extra') or {}).get('avereth') or {}).get('events') or []
        ats = [e['d']['at'] for e in ev if e.get('t') == 'scene.moved' and isinstance(e.get('d'), dict) and e['d'].get('at')]
        replies += 1
        if not ats: continue
        with_move += 1
        if len(ats) < 2: continue
        multi += 1
        hit = False
        for a, b in zip(ats, ats[1:]):
            if b.startswith(a + '.') and not a.startswith('realm.'):
                parent_then_child += 1; hit = True
                if len(examples) < 8: examples.append((os.path.relpath(f, root)[:70], ats))
                break
        if not hit and any(a.startswith('realm.') and a.count('.') == 1 for a in ats[:-1]): realm_then += 1
print('distinct chat files', len(seen), '| replies', replies, '| replies with a booked arrival', with_move, '| with 2+ arrivals', multi)
print('  parent place then its child in the same reply (e.g. town, then its hall):', parent_then_child, '| realm road first, then another place:', realm_then)
for e in examples: print('   ', e)
