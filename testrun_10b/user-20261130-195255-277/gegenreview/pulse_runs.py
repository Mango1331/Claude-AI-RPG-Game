"""PULSE über User22 und frühere archivierte Runs (nur lesen): je Run alle Würfe, offene Fenster mit Art und Ort und
die erste Partyannäherung (party.* Event oder abgelehntes party-Delta) mit Zug und PULSE-Zustand dieses Zugs.
Aufruf: python3 -I pulse_runs.py <testrun_10b> > daten/pulse_runs.json"""
import json, sys, os, glob, gzip
root = sys.argv[1]; out = []
def load(p):
    op = gzip.open if p.endswith('.gz') else open
    with op(p, 'rt', encoding='utf-8') as f: return [json.loads(l) for l in f if l.strip()][1:]
for p in sorted(glob.glob(os.path.join(root, 'user-*/originals/chat.jsonl'))):
    L = load(p); rolls = []; first_party = None; turn = None; hall_pulse = {}
    for i, m in enumerate(L):
        for e in ((m.get('extra') or {}).get('avereth') or {}).get('events') or []:
            d = e.get('d') or {}
            if e['t'] == 'turn.begun': turn = d.get('turn')
            if e['t'] == 'pulse.rolled':
                rolls.append({'M': i, 'T': d.get('turn'), 'at': d.get('at'), 'exposure': d.get('exposure'), 'p': d.get('p'), 'roll': d.get('roll'), 'open': d.get('open'), 'kind': d.get('kind')})
            if e['t'] == 'pulse.outcome' and d.get('open'):
                for r in reversed(rolls):
                    if r['T'] == d.get('turn'): r['narrated'] = d.get('narrated'); r['persisted'] = {k: v for k, v in (d.get('persisted') or {}).items() if v}; break
            party = e['t'].startswith('party.') or (e['t'] == 'delta.rejected' and (d.get('item') or {}).get('type') == 'party')
            if party and first_party is None:
                it = d.get('item') or {}
                first_party = {'M': i, 'T': turn, 'event': e['t'], 'act': it.get('act') or d.get('phase') or d.get('mode'), 'who': it.get('who') or d.get('who'),
                               'proposer': d.get('proposer'), 'quote': (it.get('quote') or (d.get('source') or {}).get('quote') or '')[:120]}
    op = [r for r in rolls if r['open']]
    out.append({'run': p.split('/')[-3], 'messages': len(L), 'rolls': len(rolls), 'open': op, 'first_party': first_party,
                'open_before_first_party': [r for r in op if first_party and r['M'] <= first_party['M']]})
print(json.dumps(out, indent=1, ensure_ascii=False))
