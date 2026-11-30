#!/usr/bin/env python3
"""Zeigt eine Kategorie aus kultur_saetze.json. Aufruf: python3 -I show_cat.py <json> <kategorie> [laeufe,...] [maxlen]"""
import json, sys
d = json.load(open(sys.argv[1], encoding='utf-8'))
cat = sys.argv[2]
runs = sys.argv[3].split(',') if len(sys.argv) > 3 and sys.argv[3] != 'all' else list(d)
ml = int(sys.argv[4]) if len(sys.argv) > 4 else 260
for r in runs:
    lst = d[r][cat]
    if not lst: continue
    print('=====', r)
    seen = set()
    for x in lst:
        k = x['s'][:120]
        if k in seen: continue
        seen.add(k)
        print(f"  M{x['i']}: {x['s'][:ml]}")
