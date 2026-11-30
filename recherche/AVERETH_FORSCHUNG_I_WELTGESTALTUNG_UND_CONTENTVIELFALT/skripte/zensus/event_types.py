#!/usr/bin/env python3
"""Inventar der Eventtypen je Lauf. Aufruf: python3 -I event_types.py <runs-Verzeichnis>"""
import json, os, sys, collections
d = sys.argv[1]
tot = collections.Counter()
per = {}
for fn in sorted(os.listdir(d)):
    r = json.load(open(os.path.join(d, fn), encoding='utf-8'))
    c = collections.Counter()
    for rec in r['records']:
        for ev in rec.get('events') or []:
            c[ev.get('t')] += 1
    per[r['run']] = c
    tot.update(c)
for t, n in tot.most_common():
    runs = [k for k, c in per.items() if c.get(t)]
    print(f"{n:5d} {t:40s} {len(runs)} runs")
