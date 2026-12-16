#!/usr/bin/env python3
"""Gegenreview .298: Belege aus den II-B-Originalaufnahmen (testrun_10b/openrouter-20261216-ui-naturtest), nur lesend.
Aufruf aus dem Repository-Wurzelordner: python3 -I recherche/AVERETH_GESAMTARCHITEKTUR_298_CLAUDE/werkzeuge/gegenreview/ii_b_belege.py"""
import gzip, json, re, collections
B = 'testrun_10b/openrouter-20261216-ui-naturtest/'
chat = lambda n: json.load(gzip.open(B + f'kampagnen/{n}.chat.json.gz'))
evs = lambda m: (m.get('extra') or {}).get('avereth', {}).get('events', [])
ivo, linn = chat('ivo'), chat('linn')
print('# B07 Angebot I334 (Nachricht 214): Zeilenname = beschreibende Prosaformel')
for e in evs(ivo[214]):
    if e['t'] == 'offer.created': print('  ', [(l['what'], l['qty'], l['price_gold']) for l in e['d']['offer']['lines']])
print('# B07 I348 (219/220): give vor quest.turn_in, Ablehnung, erfundener Südkai als quest.detailed gespeichert')
for i in (219, 220):
    for e in evs(ivo[i]):
        if e['t'] in ('object.moved', 'proof.checked', 'cmd.resolved', 'quest.detailed'): print('  ', i, json.dumps(e['d'])[:300])
print('# B03 L68: Erzähleranfrage enthält den HUD-Verkauf L61 nicht')
recs = [json.loads(l) for l in gzip.open(B + 'kampagnen/linn.gz').read().decode().splitlines()]
steps = [r for r in recs if r.get('type') == 'step']
def narrator_text(pred):
    for x in steps:
        for c in x.get('calls', []):
            if c['role'] != 'narrator': continue
            t = '\n'.join(m['content'] if isinstance(m['content'], str) else json.dumps(m['content']) for m in c['request']['messages'])
            if pred(t, c): return t
t68 = narrator_text(lambda t, c: 'team up for the kobold' in t)
print('   Treffer Verkauft/I sell/SOLD:', sum(t68.count(k) for k in ('Verkauft', 'I sell', 'SOLD')), '| Angebot "Seven gold the lot" im Verlauf:', 'Seven gold the lot' in t68)
print('# L14: Erzähleranfrage beim Schmied ohne Preisliste')
t14 = narrator_text(lambda t, c: 'hunting knife' in json.dumps(c.get('response')).lower())
print('   TRADE HERE NOW:', 'TRADE HERE NOW' in t14, '| "80 gold":', '80 gold' in t14)
for e in evs(linn[8]):
    if e['t'] == 'offer.created': print('   Angebot:', [(l['what'], l['price_gold'], (l.get('evidence') or {}).get('reason')) for l in e['d']['offer']['lines']][:3])
print('# Stille Ortsverwerfungen (extract.applied.snaps) in allen drei Kampagnen (Chat-Index; linn 8 = L14, ivo 180 = I288)')
c = collections.Counter()
for n in ('ivo', 'mara', 'linn'):
    for i, m in enumerate(chat(n)):
        for e in evs(m):
            if e['t'] == 'extract.applied':
                for s in e['d'].get('snaps') or []: c[(n, i, s['type'], s['why'][:90])] += 1
for k in c: print('  ', k)
print('# I365/I369: Spielerpanel mit interner ID und Regieanweisung')
print('  ', ivo[228]['mes'][:330].replace('\n', ' '))
