"""Phase 1: every authorized real GO step of the classified corpus with its stored step mode (outcome.auth.gos) and the
turn's PULSE result (pulse.rolled on the player message): how often the reply ended at the target, by mode and PULSE.
Usage: python3 -I go_modes.py <testrun_10b> <classified.json>"""
import json, sys, os, collections
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from extract_turns_lib import chats
rows = json.load(open(sys.argv[2]))
idx = {(x['src'], x['i']): x for x in rows}
pulse = {}
for run, src, data in chats(sys.argv[1]):
    if not any(k[0] == src for k in idx): continue
    msgs = [json.loads(l) for l in data.decode('utf-8').splitlines() if l.strip()]
    msgs = [m for m in msgs if isinstance(m, dict) and 'mes' in m]
    for i, m in enumerate(msgs):
        if (src, i) in idx:
            ev = ((m.get('extra') or {}).get('avereth') or {}).get('events') or []
            p = [e['d'] for e in ev if e.get('t') == 'pulse.rolled']
            pulse[(src, i)] = 'open' if any(x.get('open') for x in p) else 'closed' if p else 'none'
tab = collections.defaultdict(collections.Counter)
for k, x in idx.items():
    for g in x['gos']:
        if g.get('to') is None and not g.get('newName') and g.get('mode') != 'continue': continue
        arrived = bool(x['moved']) and (g.get('to') in x['moved'] or g.get('to') is None)
        key = (x['band'] if x['band'] == '.261-.269' else 'vor .261', g.get('mode') or '?', pulse.get(k, 'none'))
        tab[key]['GO'] += 1; tab[key]['Ziel' if arrived else ('Zwischenhalt' if x['moved'] else 'kein Wechsel')] += 1
print('| Band | Schrittart | PULSE | GO-Schritte | Ziel erreicht | Zwischenhalt | kein Wechsel |')
print('|---|---|---|---:|---:|---:|---:|')
for key in sorted(tab):
    c = tab[key]; print(f"| {key[0]} | {key[1]} | {key[2]} | {c['GO']} | {c['Ziel']} | {c['Zwischenhalt']} | {c['kein Wechsel']} |")
if len(sys.argv) > 3:
    for k, x in idx.items():
        if x['band'] != '.261-.269' or pulse.get(k) == 'open': continue
        for g in x['gos']:
            if g.get('to') is None and not g.get('newName') and g.get('mode') != 'continue': continue
            if not (bool(x['moved']) and (g.get('to') in x['moved'] or g.get('to') is None)):
                print('-', x['run'], 't', x['turn'], g.get('mode'), pulse.get(k), x['cls'], '| to', g.get('to') or g.get('newName'), '| moved', x['moved'], '|', x['input'][:90].replace('\n', ' '))
