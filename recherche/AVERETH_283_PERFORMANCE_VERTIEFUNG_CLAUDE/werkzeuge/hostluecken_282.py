#!/usr/bin/env python3
"""Forschung .283 (Claude) - Hostluecken zwischen Modellaufrufen in der natuerlichen OpenRouter-Serie .282.

Liest testrun_10b/openrouter-20261202-282-naturserie/journal_kompakt.jsonl (Start-/Endzeit jedes physischen Aufrufs)
und bildet je Abschnitt den Median der Luecke zwischen dem Ende eines Aufrufs und dem Start des naechsten Aufrufs fuer
die Paare plan>narrator, narrator>extract und extract>player. Keine Providerrequests.
Aufruf: python3 -I hostluecken_282.py <journal_kompakt.jsonl> [out.json]
"""
import json, sys, statistics as st, collections
S = {}
for line in open(sys.argv[1], encoding='utf-8'):
    j = json.loads(line)
    if j['kind'] in ('start', 'end'):
        S.setdefault(j['id'], {})[j['kind']] = j
calls = sorted([dict(arm=v['start']['arm'], role=v['start']['role'], s=v['start']['at'], e=v['end']['at'])
                for v in S.values() if 'start' in v and 'end' in v], key=lambda c: c['s'])
gaps = collections.defaultdict(lambda: collections.defaultdict(list))
for a, b in zip(calls, calls[1:]):
    pair = a['role'] + '>' + b['role']
    if a['arm'] == b['arm'] and pair in ('plan>narrator', 'narrator>extract', 'extract>player'):
        gaps[pair][a['arm']].append(b['s'] - a['e'])
order = ['A', 'A2', 'A3', 'B', 'B2', 'B3', 'C', 'C2', 'C3']
out = {}
for pair, d in gaps.items():
    out[pair] = {arm: {'n': len(d[arm]), 'median_ms': round(st.median(d[arm])), 'first10_median_ms': round(st.median(d[arm][:10])),
                       'last10_median_ms': round(st.median(d[arm][-10:]))} for arm in order if d.get(arm)}
print(json.dumps(out, indent=1))
if len(sys.argv) > 2:
    json.dump(out, open(sys.argv[2], 'w'), indent=1)
