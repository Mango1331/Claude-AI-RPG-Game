#!/usr/bin/env python3
"""Mechanik-Naturtest: model calls, latency and cost per group from eval/METRIKEN.json (metrics.mjs over every run).
Usage: python3 -I harness/metrics_groups.py <lab>"""
import json, os, statistics as st, sys

lab = sys.argv[1]
d = [x for x in json.load(open(os.path.join(lab, 'eval', 'METRIKEN.json'), encoding='utf-8')) if not x.get('missing')]
FINAL = ('3eb7dc23', 'be606453')


def grp(x):
    p = x['id'][:2]
    if p == 'M4': return 'Phase 4 K17/K18' if x['commit'].startswith(FINAL) else 'Phase 4 K8–K15'
    return {'M1': 'Phase 1', 'M2': 'Phase 2 K17', 'M3': 'Phase 3'}[p]


G = {}
for x in d: G.setdefault(grp(x), []).append(x)
de = lambda v, n=1: f'{v:.{n}f}'.replace('.', ',')
print('Median der Laufmediane; „brauchbar“ = bis der Zug spielbar ist, „sichtbar“ = bis die Antwort erscheint. Engine-Aufrufe = Planer, Erzähler, Extraktor, Brett und ihre Reparaturen (ohne Testspieler). Kosten nach Ledger, nur Läufe mit `run.json` (ohne M3-W-32047 und M3-R-32049).')
print()
print('| Gruppe | Läufe | Eingaben | Engine-Aufrufe je Eingabe | Reparaturen je Eingabe | brauchbar Median | brauchbar p90 | sichtbar Median | USD je Eingabe |')
print('|---|---|---|---|---|---|---|---|---|')
for g in ('Phase 1', 'Phase 2 K17', 'Phase 3', 'Phase 4 K8–K15', 'Phase 4 K17/K18'):
    rs = G.get(g, [])
    if not rs: continue
    inp = sum(r['gameplay'] for r in rs); eng = sum(r['engine_calls'] for r in rs)
    med = lambda k: st.median([r['latency'][k] for r in rs if r['latency'].get(k)]) / 1000
    print(f"| {g} | {len(rs)} | {inp} | {de(eng / inp, 2)} | {de(sum(r['repairs'] for r in rs) / inp, 2)} | {de(med('usable_median'))} s | "
          f"{de(med('usable_p90'))} s | {de(med('visible_median'))} s | {de(sum(r['cost'] for r in rs) / inp, 5)} |")
