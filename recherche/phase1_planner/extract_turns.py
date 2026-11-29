"""Phase 1: every planner-path player turn of the personal runs User08-19 and the automated model series in
testrun_10b (chat .jsonl, .jsonl.gz, zip and tar.gz members), with its stored planner commands, engine
authorization, the reply's narration and the extraction's movement events. Deduplicated by (seed, turn, input).
Usage: python3 -I extract_turns.py <testrun_10b> > turns.json"""
import gzip, io, json, sys, tarfile, zipfile, hashlib
from pathlib import Path
root = Path(sys.argv[1])
def chats():
    for d in sorted(root.iterdir()):
        if not d.is_dir() or not (d.name.startswith('user-') or d.name.startswith('openrouter-')): continue
        for p in sorted(d.rglob('*')):
            if not p.is_file(): continue
            n = p.name
            try:
                if n.endswith('.jsonl'): yield d.name, str(p.relative_to(root)), p.read_bytes()
                elif n.endswith('.jsonl.gz'): yield d.name, str(p.relative_to(root)), gzip.decompress(p.read_bytes())
                elif n.endswith('.zip'):
                    with zipfile.ZipFile(p) as z:
                        for m in z.namelist():
                            if m.endswith('.jsonl'): yield d.name, f'{p.relative_to(root)}::{m}', z.read(m)
                elif n.endswith('.tar.gz'):
                    with tarfile.open(p) as t:
                        for m in t.getmembers():
                            if m.isfile() and m.name.endswith('.jsonl'): yield d.name, f'{p.relative_to(root)}::{m.name}', t.extractfile(m).read()
            except Exception as e: print('skip', p, e, file=sys.stderr)
MOVE_EV = {'scene.moved', 'place.created', 'link.set', 'scene.focus', 'arrive'}
out = {}
for run, src, data in chats():
    try: msgs = [json.loads(l) for l in data.decode('utf-8').splitlines() if l.strip()]
    except Exception: continue
    msgs = [m for m in msgs if isinstance(m, dict) and 'mes' in m]
    seed = None
    for m in msgs:
        for e in ((m.get('extra') or {}).get('avereth') or {}).get('events', []) or []:
            if e.get('t') == 'campaign.started': seed = e['d'].get('seed')
    at = None
    for i, m in enumerate(msgs):
        r = (m.get('extra') or {}).get('avereth') or {}
        ev = r.get('events') or []
        for e in ev:
            if e.get('t') == 'scene.moved' and e['d'].get('at'): at = e['d']['at']
        if not m.get('is_user'): continue
        interp = next((e['d'] for e in ev if e.get('t') == 'cmd.interpreted'), None)
        if interp is None: continue
        out_ = next((e['d']['outcome'] for e in ev if e.get('t') == 'outcome.recorded'), {}) or {}
        turn = next((e['d'].get('turn') for e in ev if e.get('t') == 'turn.begun'), None)
        reply = next((msgs[j] for j in range(i + 1, len(msgs)) if not msgs[j].get('is_user')), None)
        rr = ((reply or {}).get('extra') or {}).get('avereth') or {}
        rev = rr.get('events') or []
        start = at
        moved = [e['d'].get('at') for e in rev if e.get('t') == 'scene.moved']
        rej = [f"{(e['d'].get('item') or {}).get('type')}:{e['d'].get('rule')}" for e in rev if e.get('t') == 'delta.rejected']
        auth = out_.get('auth') or {}
        key = hashlib.sha1(f"{seed}|{turn}|{m['mes']}|{start}".encode()).hexdigest()
        row = {'run': run, 'src': src, 'build': r.get('build') or rr.get('build'), 'seed': seed, 'turn': turn, 'i': i,
               'input': m['mes'][:600], 'start': start, 'mode': r.get('route'),
               'commands': interp.get('commands'), 'dropped': interp.get('dropped'), 'failed': interp.get('failed'),
               'actions': [str(a)[:220] for a in (out_.get('actions') or [])],
               'gos': [{k: g.get(k) for k in ('seq', 'to', 'name', 'newName', 'mode', 'enter', 'scope')} for g in (auth.get('gos') or [])],
               'approach': auth.get('approach'), 'continuation': auth.get('continuation'), 'roam': auth.get('roam'),
               'resolutions': [{k: x.get(k) for k in ('seq', 'type', 'status', 'reason')} for x in (out_.get('resolutions') or [])],
               'narration': (reply or {}).get('mes', '')[:1400], 'moved': moved, 'end': moved[-1] if moved else start,
               'rejected': rej, 'focus': [e['d'].get('text', '')[:120] for e in rev if e.get('t') == 'scene.focus']}
        if moved: at = moved[-1]
        if key not in out or (run.startswith('user-') and not out[key]['run'].startswith('user-')): out[key] = row
rows = list(out.values())
print(json.dumps(rows))
print(len(rows), 'turns', file=sys.stderr)
