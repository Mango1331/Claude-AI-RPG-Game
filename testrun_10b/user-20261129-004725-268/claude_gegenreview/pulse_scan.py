"""PULSE census over all archived runs (main): every pulse.rolled with its turn context, deduplicated across copies.
For each archive stream (chat .jsonl, event export .json, or members of .tar.gz) the records are walked in order.
Per roll: run (path), seed, turn, frame/exposure/phase, base, misses_before, p, roll, open, kind, leg, the turn's GO
(target, dungeon root, mode) and, for an opened travel roll, whether the GO target was reached in that turn and how
many further player turns it took (censored at stream end). pulse.outcome.persisted is attached by turn.
Usage: python3 -I pulse_scan.py <repo-root> <file-list> > census.json"""
import gzip, io, json, sys, tarfile
from pathlib import Path
root = Path(sys.argv[1]); files = [l.strip() for l in open(sys.argv[2]) if l.strip()]

def records_from(obj):
    """Yield event lists in document order (chat messages, export rows, nested containers)."""
    if isinstance(obj, dict):
        if isinstance(obj.get('events'), list) and obj['events'] and isinstance(obj['events'][0], dict) and 't' in obj['events'][0]:
            yield obj['events']; return
        for v in obj.values(): yield from records_from(v)
    elif isinstance(obj, list):
        if obj and all(isinstance(x, dict) and 't' in x and 'd' in x for x in obj[:3]): yield obj; return
        for v in obj: yield from records_from(v)

def parse(name, data):
    try: text = data.decode('utf-8')
    except UnicodeDecodeError: return []
    out = []
    if name.endswith('.jsonl'):
        for line in text.splitlines():
            try: m = json.loads(line)
            except Exception: continue
            ev = ((m.get('extra') or {}).get('avereth') or {}).get('events') if isinstance(m, dict) else None
            if ev: out.append(ev)
        return [out]
    try: obj = json.loads(text)
    except Exception: return []
    return [list(records_from(obj))]

streams = []
for f in files:
    p = root / f
    if f.endswith('.tar.gz'):
        with tarfile.open(p) as t:
            for mem in t.getmembers():
                if not mem.isfile() or not (mem.name.endswith('.jsonl') or mem.name.endswith('.json')): continue
                data = t.extractfile(mem).read()
                if b'pulse.rolled' not in data: continue
                for s in parse(mem.name, data): streams.append((f + '::' + mem.name, s))
    else:
        data = p.read_bytes()
        if f.endswith('.gz'): data = gzip.decompress(data); name = f[:-3]
        else: name = f
        for s in parse(name, data): streams.append((f, s))

rolls = {}; seen_streams = 0
for src, recs in streams:
    seed = None
    for ev in recs:
        for e in ev:
            if e.get('t') == 'campaign.started': seed = (e.get('d') or {}).get('seed')
    flat = []
    for idx, ev in enumerate(recs):
        for e in ev: flat.append((idx, e))
    if not any(e.get('t') == 'pulse.rolled' for _, e in flat): continue
    seen_streams += 1
    outcomes = {}
    for _, e in flat:
        if e.get('t') == 'pulse.outcome': outcomes[(e['d'].get('turn'))] = e['d']
    for idx, ev in enumerate(recs):
        roll = next((e['d'] for e in ev if e.get('t') == 'pulse.rolled'), None)
        if not roll: continue
        out = next((e['d']['outcome'] for e in ev if e.get('t') == 'outcome.recorded'), {}) or {}
        go = (out.get('auth') or {}).get('go') or {}
        target = go.get('to') or ((go.get('enter') or {}).get('root')) or go.get('newName')
        root_d = (go.get('enter') or {}).get('root')
        reached = None; extra = None
        if roll.get('open') and roll.get('exposure') == 'travel' and target:
            # turns after this one until a scene.moved reaches the target (or a place below it)
            turns = 0
            for j in range(idx + 1, len(recs)):
                moved = [e['d'].get('at') for e in recs[j] if e.get('t') == 'scene.moved']
                if any(e.get('t') == 'turn.begun' for e in recs[j]): turns += 1
                if any(a and (a == target or a.startswith(str(target) + '.')) for a in moved):
                    reached = turns == 0; extra = turns; break
            else:
                reached = False; extra = None
        key = (seed, roll.get('turn'), roll.get('roll'), roll.get('p'), roll.get('at'))
        row = {'src': src, 'personal': '/user' in ('/' + src) or 'user-' in src, 'seed': seed, **{k: roll.get(k) for k in
               ('turn', 'at', 'exposure', 'frame', 'phase', 'base', 'misses_before', 'p', 'roll', 'open', 'kind', 'leg')},
               'go_target': target, 'go_dungeon': root_d, 'go_mode': go.get('mode'),
               'reached_same_turn': reached, 'extra_turns_to_target': extra,
               'persisted': (outcomes.get(roll.get('turn')) or {}).get('persisted'), 'narrated': (outcomes.get(roll.get('turn')) or {}).get('narrated')}
        if key not in rolls or (row['personal'] and not rolls[key]['personal']): rolls[key] = row
print(json.dumps({'streams': seen_streams, 'rolls': list(rolls.values())}))
