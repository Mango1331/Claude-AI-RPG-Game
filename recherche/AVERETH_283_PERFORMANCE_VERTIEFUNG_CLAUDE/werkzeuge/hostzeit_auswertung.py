#!/usr/bin/env python3
"""Fasst Ausgaben von st_hostzeit.mjs zusammen: je Chat Größe, Speicherdauer, Zugzeit, Segmente,
Zahl der Speicherungen/Lesungen und welche Speicherungen eines Zugs inhaltsgleich waren.
usage: python3 -I hostzeit_auswertung.py serie1.json [serie2.json ...] > zusammenfassung.json
"""
import json, sys, statistics as st

def seg(t):
    c = {x['purpose']: x['after_click_ms'] for x in t.get('calls', [])}
    out = {}
    if 'plan' in c: out['klick_bis_P'] = c['plan']
    if 'plan' in c and 'narrator' in c: out['P_bis_N'] = c['narrator'] - c['plan']
    if 'narrator' in c and 'extract' in c: out['N_bis_X'] = c['extract'] - c['narrator']
    if 'extract' in c: out['X_bis_frei'] = t['wall_ms'] - c['extract']
    return out

res = []
for f in sys.argv[1:]:
    d = json.load(open(f))
    for r in d['rows']:
        saves = [s['ms'] for s in r.get('saves', [])]
        turns = []
        for t in r.get('turns', []):
            sv = [x for x in t.get('chat_requests', []) if x['api'] == 'save']
            same = [[i + 1, j + 1] for i in range(len(sv)) for j in range(i + 1, len(sv)) if sv[i].get('content') == sv[j].get('content')]
            turns.append({'wall_ms': t['wall_ms'], 'segmente': seg(t), 'saves': t.get('saves'), 'gets': t.get('gets'),
                          'distinct': t.get('distinct_save_contents'), 'inhaltsgleich': same,
                          'save_zeitpunkte_ms': [x['after_click_ms'] for x in sv],
                          'calls': [(x['purpose'], x['after_click_ms']) for x in t.get('calls', [])],
                          'world': t.get('world')})
        res.append({'serie': f.split('/')[-1], 'label': r['label'], 'mb': round(r['bytes'] / 1e6, 1), 'open_ms': r.get('open_ms'),
                    'speicherung_ms': saves, 'speicherung_median_ms': st.median(saves) if saves else None,
                    'komponenten': r.get('components'), 'zuege': turns})
json.dump(res, sys.stdout, ensure_ascii=False, indent=1)
