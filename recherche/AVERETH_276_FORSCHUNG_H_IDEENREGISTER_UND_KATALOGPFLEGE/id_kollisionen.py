#!/usr/bin/env python3
"""Forschung H – Gegenprobe: mehrfach belegte Kurzkennungen in der Projektdokumentation.

Aufruf: python3 -I id_kollisionen.py <repo-root>
Zählt Dateien je Kurzkennung (z. B. E4, D1, S1, B1) und ordnet ihnen anhand des
umgebenden Textes eine Bedeutungsfamilie zu. Nur lesend; keine Netz-/Providerzugriffe.
"""
import os, re, sys, collections

ROOT = sys.argv[1] if len(sys.argv) > 1 else '.'
SKIP = ('testrun_10b', '.git', 'node_modules', 'avereth-engine')  # Rundaten und Produktkopie ausgenommen
IDS = ['E0','E1','E2','E3','E4','E5','E6','E7','E8','E9','E10','E11','D1','D2','D3','D4','D5','D6','D9','D12',
       'F1','F2','F4','S1','S2','B1','B2','B5','C0','C1','C4','A1','A2','U1','U3','R1','R3','R4','P1','G1','G2','T1','T2','T7','K1','K2','W5','Q1','I1','M1','L2']
# Bedeutungsfamilien nach Kontextwörtern (±80 Zeichen), erste passende Familie gewinnt
FAM = [
    ('NPC-Kontinuität', r'NPC|Kontinuit|Salienz|Absprach|Persönlichkeit|voice|manner'),
    ('UI-Masterplan', r'UI|HUD|Masterplan|Etappe|Pane|Zugkarte|Layout|Hintergr|Reiter'),
    ('Party', r'Party|Begleit|Mitglied'),
    ('Ort/Bewegung', r'Ortsbuch|Bewegung|Ankunft|Ort|Dungeonraum|Abschnitt|B5'),
    ('Rang/Progression', r'Rang|Rank|Proven|Level|Progression|Balance'),
    ('PULSE/Welt', r'PULSE|Ereignis|Rast'),
    ('Handel/Finanz', r'Handel|Zahlung|Preis|Shop|finance|Finanz|#pay'),
    ('Performance', r'Streaming|Cache|Token|Performance|Latenz|Slot'),
    ('Kampf/Monster', r'Kampf|Combat|Monster|Boss|Beute|Loot|Chase|Flucht|Stealth|Schleich'),
    ('Review-Befund', r'Befund|Review|Schwere|R2|R3'),
]
pat = re.compile(r'(?<![A-Za-z0-9.\-/#])(' + '|'.join(sorted(IDS, key=len, reverse=True)) + r')(?![0-9A-Za-z])')
files = collections.defaultdict(set)
fams = collections.defaultdict(collections.Counter)
for dp, dn, fn in os.walk(ROOT):
    if any(part in dp.split(os.sep) for part in SKIP):
        continue
    for f in fn:
        if not f.endswith('.md'):
            continue
        p = os.path.join(dp, f)
        try:
            t = open(p, encoding='utf-8', errors='replace').read()
        except OSError:
            continue
        for m in pat.finditer(t):
            i = m.group(1)
            files[i].add(os.path.relpath(p, ROOT))
            ctx = t[max(0, m.start()-80):m.end()+80]
            fam = next((n for n, rx in FAM if re.search(rx, ctx)), 'sonstig')
            fams[i][fam] += 1
print('Kennung | Dateien | Bedeutungsfamilien (Treffer)')
for i in IDS:
    if not files[i]:
        continue
    top = ', '.join(f'{k} {v}' for k, v in fams[i].most_common(4))
    print(f'{i} | {len(files[i])} | {top}')
