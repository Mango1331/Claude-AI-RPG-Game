#!/usr/bin/env python3
"""Setzt den Phase-2-Bericht aus den Teilen zusammen und füllt die Platzhalter."""
import os, re, sys
P2 = '<arbeitsordner>/p2/'
OUT = '<repo>/recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE.md'


def rd(name):
    return open(P2 + name).read().rstrip() + '\n'


fill = {}
for key, fn in (('KURZFASSUNG', 'bericht_teil0.md'), ('JURY', 'jury_text.md'), ('FAKTEN', 'fakten_text.md'),
                ('FEHLENDE_IDEEN', 'teil2_ideen.md'), ('EINSCHRAENKUNGEN', 'teil2_einschr.md'),
                ('KRITIKER', 'teil2_kritiker.md'), ('PRUEFUNG_BERICHT', 'pruefung_bericht.md'),
                ('ENTSCHEIDUNGEN_REST', 'teil2_entsch_rest.md')):
    if os.path.exists(P2 + fn):
        fill[key] = open(P2 + fn).read().strip()

parts = [rd(f'bericht_teil{i}.md') for i in (1, 2, 3, 4, 5, 6, 7, 8, 9)]
doc = '\n---\n\n'.join(p.strip() + '\n' for p in parts)
for _ in range(3):  # Platzhalter können in eingesetzten Texten erneut vorkommen
    for k, v in fill.items():
        doc = doc.replace(f'@@{k}@@', v)
left = sorted(set(re.findall(r'@@[A-Z_]+@@', doc)))
open(OUT, 'w').write(doc)
print('geschrieben', OUT, len(doc), 'Zeichen', 'offene Platzhalter:', left)
if left and '--strict' in sys.argv:
    sys.exit(1)
