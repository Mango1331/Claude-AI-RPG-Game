#!/usr/bin/env python3
"""Kontextsuche in Narrator-/User-Texten. Aufruf: python3 -I ctx.py <runs-Verzeichnis> <Lauf> <regex> [breite] [rolle]"""
import json, os, re, sys
r = json.load(open(os.path.join(sys.argv[1], sys.argv[2] + '.json'), encoding='utf-8'))
pat = re.compile(sys.argv[3])
w = int(sys.argv[4]) if len(sys.argv) > 4 else 200
role = sys.argv[5] if len(sys.argv) > 5 else 'narrator'
for m in r['messages']:
    if role != 'all' and m['role'] != role: continue
    t = re.sub(r'\s+', ' ', m['text'])
    for mm in pat.finditer(t):
        print(f"M{m['i']} [{m['role']}]: ...{t[max(0,mm.start()-w):mm.end()+w]}...")
