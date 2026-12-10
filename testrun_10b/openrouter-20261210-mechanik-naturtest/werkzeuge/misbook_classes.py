#!/usr/bin/env python3
"""Mechanik-Naturtest: misbookings of the evaluations split into protected consequences (money, possession, combat,
quest; the brief's protected list) and time/place, per candidate group.

Usage: python3 -I harness/misbook_classes.py <lab> [--list]
Class from the evaluator's misbooking text: it starts with time/travel/place/journey/activity/trip → Zeit/Ort; otherwise
protected, subclass by key word. Groups by candidate (logs/runs.txt): M0, K1–K6, K8–K15, K17/K18 (same product)."""
import glob, json, os, re, sys
from collections import Counter, defaultdict

lab = sys.argv[1]
cand = {}
for line in open(os.path.join(lab, 'logs', 'runs.txt'), encoding='utf-8'):
    m = re.search(r'id=(\S+)', line)
    if m and line.split()[1:2]:
        cand[m.group(1)] = line.split()[1]


def group(rid):
    k = cand.get(rid, '?')
    n = int(k[1:]) if k[1:].isdigit() else -1
    return 'M0 (a989a370)' if k == 'M0' else 'K1–K6' if 1 <= n <= 6 else 'K8–K15' if 8 <= n <= 15 else 'K17/K18' if n in (17, 18) else f'{k}'


def klass(text):
    t = text.strip().lower()
    if re.match(r'(t\d+:\s*)?(time|travel|place|journey|activity|trip)\b', t):
        return 'Zeit/Ort'
    head = re.sub(r'^t\d+:\s*', '', t)[:40]  # the evaluator's lead words name the booked thing
    if re.match(r'(creature|combat|range band)', head): return 'Kampf'
    if re.match(r'(quest|hunt)', head): return 'Quest'
    if re.match(r'(item|object|hide|goods)', head): return 'Besitz'
    if re.search(r'used up|consumed', t): return 'Besitz'  # an item booked as used up is possession, even with its price
    if re.search(r'gold|price|charge|coin|generous|payment|purse', t): return 'Geld'
    return 'Besitz'


rows = defaultdict(Counter); legit = Counter(); items = []
for f in sorted(glob.glob(os.path.join(lab, 'eval', 'M[1-4]-*.eval.json'))):
    d = json.load(open(f, encoding='utf-8'))
    rid = d['run']['id'] if isinstance(d['run'], dict) else d['run']
    g = group(rid)
    for i in d['inputs']:
        if i.get('legit') is True: legit[g] += 1
        m = i.get('misbooking')
        if m in (None, 'none', ''): continue
        k = klass(str(m)); rows[g][k] += 1
        items.append((g, rid, cand.get(rid, '?'), i.get('turn'), k, str(m)[:150]))
order = [g for g in ('M0 (a989a370)', 'K1–K6', 'K8–K15', 'K17/K18') if g in legit] + [g for g in legit if g not in ('M0 (a989a370)', 'K1–K6', 'K8–K15', 'K17/K18')]
print('| Kandidaten | legitime Eingaben | Geld | Besitz | Kampf | Quest | **geschützt gesamt** | je 100 legitime | Zeit/Ort |')
print('|---|---|---|---|---|---|---|---|---|')
for g in order:
    r = rows[g]; p = r['Geld'] + r['Besitz'] + r['Kampf'] + r['Quest']
    print(f"| {g} | {legit[g]} | {r['Geld']} | {r['Besitz']} | {r['Kampf']} | {r['Quest']} | **{p}** | {100 * p / legit[g]:.1f} | {r['Zeit/Ort']} |".replace('.', ',', 1) if legit[g] else '')
if '--list' in sys.argv:
    print()
    for it in items:
        print('| ' + ' | '.join(str(x) for x in it) + ' |')
