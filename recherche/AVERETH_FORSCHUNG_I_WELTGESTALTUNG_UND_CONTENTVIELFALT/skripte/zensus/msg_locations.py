#!/usr/bin/env python3
"""Ordnet jeder Nachricht den Ort nach ihrem Eventrecord zu und markiert Dungeon-Nachrichten.
Aufruf: python3 -I msg_locations.py <runs-Verzeichnis> <ausgabe.json>"""
import json, os, sys, re
DUNG = re.compile(r"^loc\.(mossback_warrens|glimmerdeep_grotto|old_crown_catacombs)(\.|$)")
out = {}
for fn in sorted(os.listdir(sys.argv[1])):
    r = json.load(open(os.path.join(sys.argv[1], fn), encoding='utf-8'))
    recs = {rec['i']: rec for rec in r['records']}
    loc = None; place = None
    res = []
    for m in r['messages']:
        rec = recs.get(m['i'])
        start_loc = loc
        if rec:
            for ev in rec.get('events') or []:
                if ev['t'] == 'campaign.started':
                    loc = ev['d'].get('location'); place = ev['d'].get('place')
                elif ev['t'] == 'scene.moved':
                    loc = ev['d'].get('at') or loc; place = ev['d'].get('place') or place
        dung = bool(loc and DUNG.match(loc)) and bool(start_loc and DUNG.match(start_loc))
        res.append({'i': m['i'], 'role': m['role'], 'loc': loc, 'start_loc': start_loc, 'place': place, 'dungeon': dung, 'chars': len(m['text'])})
    out[r['run']] = res
json.dump(out, open(sys.argv[2], 'w', encoding='utf-8'), ensure_ascii=False)
tot_n = tot_d = 0
for run, res in out.items():
    n = sum(x['chars'] for x in res if x['role'] == 'narrator' and not x['dungeon'])
    dch = sum(x['chars'] for x in res if x['role'] == 'narrator' and x['dungeon'])
    tot_n += n; tot_d += dch
    print(run, 'non-dungeon', n, 'dungeon', dch)
print('TOTAL non-dungeon', tot_n, 'dungeon', tot_d)
