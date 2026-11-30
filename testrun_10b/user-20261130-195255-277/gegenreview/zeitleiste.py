"""Zeitleiste User22 aus den archivierten Originalen (nur lesen).
Aufruf: python3 -I zeitleiste.py ../originals > daten/zeitleiste.txt
M = Chatindex ohne Metadatenzeile (wie im GPT-Review), T = Engine-Turn."""
import json, sys, os
o = sys.argv[1]
L = [json.loads(l) for l in open(os.path.join(o, 'chat.jsonl'), encoding='utf-8')][1:]
SKIP = {'turn.begun', 'outcome.recorded', 'perf.recorded'}
def short(x, n=400):
    s = json.dumps(x, ensure_ascii=False) if not isinstance(x, str) else x
    return s if len(s) <= n else s[:n] + '…'
for i, m in enumerate(L):
    ex = m.get('extra') or {}
    av = ex.get('avereth') or {}
    who = 'USER' if m.get('is_user') else ('SYS' if ex.get('type') or ex.get('avereth_panel') else 'NARR')
    ev = av.get('events') or []
    turn = next((e['d'].get('turn') for e in ev if e['t'] == 'turn.begun'), None)
    print(f"\n=== M{i} {who} {m.get('name')} {m.get('send_date')} T={turn} route={av.get('route')}")
    ai = ex.get('avereth_action_input')
    if ai: print('  ACTION_INPUT', short(ai, 600))
    if av.get('ir'): print('  IR', short(av['ir'], 600))
    if who == 'SYS': print('  PANEL', short(m.get('mes', ''), 900))
    else: print('  TEXT', m.get('mes', '') if who == 'USER' else short(m.get('mes', ''), 100000))
    for e in ev:
        if e['t'] in SKIP: continue
        print('  EV', e['t'], short(e.get('d'), 500))
    if av.get('perf'): print('  PERF', short(av['perf'], 300))
