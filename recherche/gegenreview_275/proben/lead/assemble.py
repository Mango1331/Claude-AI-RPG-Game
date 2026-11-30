#!/usr/bin/env python3
"""Assembles the review report from its parts."""
import re, os, sys, subprocess
P = '/tmp/claude-0/-home-user-Claude-AI-RPG-Game/03cc9e30-4747-5268-b433-1a213f9614d1/scratchpad/r275/agents/lead/report_parts'
OUT = sys.argv[1]
MATRIX_OUT = sys.argv[2]
rd = lambda f: open(os.path.join(P, f)).read().strip() + '\n'

# matrix appendix and counts
res = subprocess.run(['python3', os.path.join(os.path.dirname(P), 'build_matrix.py'), MATRIX_OUT], capture_output=True, text=True)
print(res.stdout.strip(), res.stderr.strip())
counts = {}
m = re.search(r"\{.*\}", res.stdout.strip().split('\n')[-1])
if m:
    counts = eval(m.group(0))
DE = [('vollstaendig', 'vollständig'), ('sinnvolle_abweichung', 'sinnvolle Abweichung'), ('teilweise', 'teilweise'), ('fehlerhaft', 'fehlerhaft'), ('nicht_umgesetzt', 'nicht umgesetzt'), ('zurueckgestellt', 'zurückgestellt')]
total = sum(counts.values())
zaehl = f"{total} Anforderungen, davon " + ', '.join(f"{counts.get(k, 0)} {v}" for k, v in DE)

def demote(text):  # "### B1 –" -> "#### B1 –"
    return re.sub(r'^### (B\d+ –)', r'#### \1', text, flags=re.M)

parts = [rd('00_kopf.md'), rd('01_basis.md'), rd('02_vorgehen.md'), rd('03_sollist.md').replace('ZAEHLUNG_GESAMT', zaehl)]
parts.append('## 4. Befunde\n\nEinstufung nach Auftrag:\n- **R1** Freigabeblocker;\n- **R2** allgemeine relevante Regression oder Verletzung einer verbindlichen Regel mit allgemeiner Wirkung, möglichst vor dem persönlichen Spieltest beheben (ob eine Regression gegenüber .270 vorliegt, steht jeweils dabei);\n- **R3** im Spieltest beobachten;\n- **R4** späterer Komfort-, Architektur- oder Testpunkt.\n\nJeder Befund nennt Stelle, verletzte Entscheidung, Nachweis, Wirkung, Korrekturrichtung und Gegenprobe. Zeilenangaben beziehen sich auf `avereth-engine/` im Produktcommit `d853050e`.\n\n### 4.1 R1 – Freigabeblocker\n\nKeiner. Kein Befund beschädigt den Zustand dauerhaft oder bricht eine Regel im gewöhnlichen Spiel so, dass eine Kampagne unbrauchbar würde. Die Projektion kann nichts Falsches buchen, und alte Kampagnen laufen unverändert weiter.\n')
parts.append('### 4.2 R2 – vor dem persönlichen Spieltest beheben\n')
for f in ['L1_d9_buchung.md', 'B2.md', 'B3.md', 'B4.md', 'B5_B7.md', 'B8.md']:
    parts.append(demote(rd(f)))
parts += [rd('R3_tabelle.md'), rd('R4_tabelle.md'), rd('W_tabelle.md'), rd('05_abnahme_entwurf.md'), rd('06_spielbarkeit.md'), rd('07_konzept.md'), rd('08_empfehlung.md')]
arch = rd('90_architektur_entwurf.md').replace('## Architekturfragen und Forschungsvorrat (Zukunft, kein Auftrag)', '## 9. Zukünftige Untersuchungen aus Sicht der Architekturplanung (kein Auftrag)')
parts.append(arch)
parts.append(rd('99_anhang.md'))
doc = '\n'.join(p.rstrip() + '\n' for p in parts)
# evidence paths
doc = doc.replace('`proben/L1_', '`proben/lead/evidence/L1_').replace('`proben/B_', '`proben/lead/evidence/B_').replace('`proben/L2_', '`proben/lead/evidence/L2_')
leftover = [w for w in ['PLATZHALTER', 'ZAEHLUNG_GESAMT', 'VERIFY_', 'ABSCHNITT_'] if w in doc]
open(OUT, 'w').write(doc)
print('written', OUT, len(doc), 'chars', doc.count('\n'), 'lines; leftovers:', leftover)
print('B refs:', sorted(set(re.findall(r'\bB\d+\b', doc)), key=lambda x: int(x[1:])), 'C refs:', sorted(set(re.findall(r'\bC\d+\b', doc)), key=lambda x: int(x[1:])))
