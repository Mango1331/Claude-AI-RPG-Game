#!/usr/bin/env python3
"""Beispiele je Eventtyp. Aufruf: python3 -I sample_events.py <runs-Verzeichnis> <Lauf> <typ> [n]"""
import json, os, sys
d, run, typ = sys.argv[1], sys.argv[2], sys.argv[3]
n = int(sys.argv[4]) if len(sys.argv) > 4 else 3
r = json.load(open(os.path.join(d, run + '.json'), encoding='utf-8'))
k = 0
for rec in r['records']:
    for ev in rec.get('events') or []:
        if ev.get('t') == typ:
            print('i=', rec.get('i'), json.dumps(ev, ensure_ascii=False)[:1800])
            k += 1
            if k >= n:
                sys.exit(0)
