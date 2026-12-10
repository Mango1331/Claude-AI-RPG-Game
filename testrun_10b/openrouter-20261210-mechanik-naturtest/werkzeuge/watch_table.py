#!/usr/bin/env python3
"""Mechanik-Naturtest: natural evidence per change from the evaluators' `watch` field (WATCH.md): per point the turns
where it was checked and held (`:ok`) and where it failed, per candidate group (logs/runs.txt).
Usage: python3 -I harness/watch_table.py <lab>"""
import glob, json, os, re, sys
from collections import Counter, defaultdict

lab = sys.argv[1]
cand = {}
for line in open(os.path.join(lab, 'logs', 'runs.txt'), encoding='utf-8'):
    m = re.search(r'id=(\S+)', line)
    if m and line.split()[1:2]:
        cand[m.group(1)] = line.split()[1]


def group(rid):
    if rid.startswith('M1-'): return 'M0'
    k = cand.get(rid, '?'); n = int(k[1:]) if k[1:].isdigit() else -1
    return 'K1–K6' if 1 <= n <= 6 else 'K8–K15' if 8 <= n <= 15 else 'K17/K18' if n in (17, 18) else k


POINTS = [  # watch point, change it checks
    ('hunt_terms_conflict', 'MECH-01 Jagdbedingungen (X-03)'),
    ('area_attack_approach', 'MECH-02 Flächenangriff nach Annäherung (X-01)'),
    ('charge_words', 'MECH-03 charge/rush/lunge (X-08)'),
    ('new_place_area', 'MECH-04 Gebiet neuer Orte (X-04)'),
    ('go_frame_contradiction', 'MECH-04 Rahmen eines Weges'),
    ('money_without_amount', 'MECH-05 Geld ohne Betrag (X-02)'),
    ('novice_enemy_level', 'B-02 Rang für gewöhnliche Tiere (X-13)'),
    ('price_as_gift', 'Preisfrage als Geschenk (BUY-01, X-39)'),
    ('sleep_price_from_reply', 'Schlafpreis aus der Antwort (HAN-04/05, GELD-03)'),
    ('payment_card_lost', 'Zahlungskarte bei Ortswechsel'),
    ('similar_service', 'ähnliche Leistungen'),
    ('extractor_failure_continuation', 'Folgezug nach Extraktorfehler (EXT-01–04)'),
    ('extractor_emergency', 'Extraktor-Notpfad (Häufigkeit)'),
    ('hud_block', 'HUD-Wahl blockiert (HUD-01/05/06/10, BOARD-01)'),
    ('hud_text_mismatch', 'HUD und Text verschieden gebucht'),
    ('conditional_travel_false_refusal', 'Reise mit Bedingung'),
    ('halt_time_vs_route', 'Halt und Reisezeit'),
    ('reserved_quest_object', 'reservierter Questgegenstand'),
    ('npc_duplicate', 'Person doppelt angelegt'),
    ('memory_gap', 'Person vergisst Gesagtes'),
    ('other_currency', 'andere Münzwörter in der Erzählung'),
]
T = defaultdict(Counter)
for f in sorted(glob.glob(os.path.join(lab, 'eval', 'M[1-4]-*.eval.json'))):
    d = json.load(open(f, encoding='utf-8'))
    rid = d['run']['id'] if isinstance(d['run'], dict) else d['run']
    g = group(rid)
    for i in d['inputs']:
        for w in i.get('watch') or []:
            w = str(w).split(' ')[0]
            T[w.split(':')[0]][(g, w.endswith(':ok'))] += 1
groups = ('M0', 'K1–K6', 'K8–K15', 'K17/K18')
print('Gezählt sind Eingaben mit dem Beobachtungspunkt: gehalten (`:ok`) / Befund. Gruppen nach Kandidat; M0 = Phase 1 auf `a989a370`.')
print()
print('| Punkt | prüft | ' + ' | '.join(groups) + ' |')
print('|---|---|' + '---|' * len(groups))
for p, label in POINTS:
    r = T[p]
    print(f'| `{p}` | {label} | ' + ' | '.join(f'{r[(g, True)]} / {r[(g, False)]}' for g in groups) + ' |')
