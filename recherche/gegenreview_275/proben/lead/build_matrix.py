#!/usr/bin/env python3
"""Builds the Soll-Ist matrix appendix (Markdown) from the matrix JSON files and the skeptic corrections."""
import json, os, re, sys, collections

R = '/tmp/claude-0/-home-user-Claude-AI-RPG-Game/03cc9e30-4747-5268-b433-1a213f9614d1/scratchpad/r275/results'
OUT = sys.argv[1] if len(sys.argv) > 1 else '/tmp/claude-0/-home-user-Claude-AI-RPG-Game/03cc9e30-4747-5268-b433-1a213f9614d1/scratchpad/r275/agents/lead/SOLL_IST_MATRIX.md'
PARTS = [('soll-e0-e5', 'E0, E2–E5 und übergreifende Architektur'), ('soll-e1', 'E1 (Reise-UI, D9, R1, R3)'), ('soll-e6-e10', 'E6–E10 mit Aktionskatalog')]
DE = {'vollstaendig': 'vollständig', 'sinnvolle_abweichung': 'sinnvolle Abweichung', 'teilweise': 'teilweise', 'nicht_umgesetzt': 'nicht umgesetzt', 'fehlerhaft': 'fehlerhaft', 'zurueckgestellt': 'zurückgestellt'}
ORDER = ['fehlerhaft', 'teilweise', 'nicht_umgesetzt', 'sinnvolle_abweichung', 'zurueckgestellt', 'vollstaendig']

def cell(s, n=None):
    s = re.sub(r'\s+', ' ', str(s or '')).strip().replace('|', '\\|')
    if n and len(s) > n:
        s = s[:n - 1].rstrip() + '…'
    return s

def load(p):
    try:
        return json.load(open(p))
    except Exception:
        return None

skeptics = [load(f'{R}/{f}') for f in sorted(os.listdir(R)) if f.startswith('r2_skeptic_')]
skeptics = [s for s in skeptics if s]

out = ['# Soll-Ist-Matrix des UI-Masterplans gegen Build .275 (Anhang zum Gegenreview)', '',
       'Erzeugt aus den Matrixdateien der Review-Agenten (`sollist_*.json`), den Korrekturen der Skeptiker (`r2_skeptic_*.json`) und drei Angleichungen des Leitprüfers an die Entscheidungstabelle des Berichts (D1, D3 und F6 im Teil E0/E2–E5, jeweils mit Begründung). '
       'Anforderung, Beleg und Abweichung stehen in der Arbeitssprache der Agenten (Englisch); Status und Bindung sind übersetzt. '
       'Belegangaben beziehen sich auf den Produktstand d853050e (`avereth-engine/`) und die Tests am Branch-Kopf 588de253. '
       '„verbindlich“ = Entscheidung D/F/GPR, Kanonregel oder ausdrückliches Abnahmekriterium; „Vorschlag“ = frei gestaltbarer Planvorschlag.', '']
total = collections.Counter()
unmatched = []
LEAD = {
    ('soll-e0-e5', 'D1'): ('teilweise', 'teilweise nach Befund C11 des Berichts: Bei 1180 px Fensterbreite (Chatspalte 590 px) bricht die Tab-Reihe in jedem Szenario auf zwei Zeilen um; nur das Panel ist auf 46 % begrenzt, nicht der ganze Aktionsbereich (siehe die Zeile §6.4 „Platz für die Erzählung“).'),
    ('soll-e0-e5', 'D3'): ('teilweise', 'teilweise nach Befund B6 des Berichts: Ein Doppelklick bestätigt die zweite Stufe („Aufgeben…“ im Browser 12 von 12, „Fallen lassen“ eines Auftragsstücks 6 von 6); „Später“ der Klassenwahl fragt nach, obwohl nichts endgültig ist (N5). Gleichlautend mit der D3-Zeile im Teil E6–E10.'),
    ('soll-e0-e5', 'F6'): ('teilweise', 'teilweise nach Befund B3 des Berichts: Die Zahlen stimmen, aber abgelehnte Ankunft, Abgabe und Zahlung fehlen im Klartext (siehe die Zeilen §6.5).'),
}
used = set()
for key, title in PARTS:
    m = load(f'{R}/sollist_{key}.json')
    if not m:
        out += [f'## {title}', '', '*Nicht verfügbar.*', '']
        continue
    rows = [dict(r, _src='Matrix') for r in m['rows']]
    # skeptic corrections for this part
    for s in skeptics:
        for c in s.get('changed', []):
            item = c['item']
            low = item.lower()
            mine = low.startswith(key) or (key in s.get('part', '').lower() and not any(low.startswith(p) for p, _ in PARTS if p != key))
            if not mine:
                continue
            name = re.sub(rf'^{re.escape(key)}\s*/\s*', '', item, flags=re.I).strip()
            hit = None
            mi = re.search(r'rows\[(\d+)\]', name)
            if mi and int(mi.group(1)) < len(rows):
                hit = rows[int(mi.group(1))]
            if hit is None:
                hit = next((r for r in rows if r['item'].strip() == name), None)
            if hit is None:
                base = re.sub(r'\s*\(.*$', '', name).strip()
                cands = [r for r in rows if r['item'].strip() == base or r['item'].strip().startswith(name[:25])]
                if len(cands) == 1:
                    hit = cands[0]
            if hit is None:
                unmatched.append((key, item))
                continue
            hit['_old'] = hit.get('_old') or hit['status']
            hit['status'] = c['new_status']
            hit['binding'] = c.get('binding', hit['binding'])
            hit['_src'] = 'Skeptiker'
            hit['deviation'] = (hit.get('deviation') or '') + ' · Skeptiker: ' + c['reason']
        for a in s.get('added', []):
            item = a['item']
            if item.lower().startswith(key) or (key in s.get('part', '') and not any(item.lower().startswith(p) for p, _ in PARTS if p != key)):
                rows.append(dict(a, item=re.sub(rf'^{re.escape(key)}\s*/\s*', '', item, flags=re.I), _src='Skeptiker (neu)'))
    # alignments by the lead reviewer with the decision table of the report (section 3.1)
    for r in rows:
        ov = LEAD.get((key, r['item'].strip()))
        if ov:
            r['_old'] = r.get('_old') or r['status']
            r['status'] = ov[0]
            r['_src'] = 'Leitprüfer'
            r['deviation'] = (r.get('deviation') or '') + ' · Leitprüfer: ' + ov[1]
            used.add((key, r['item'].strip()))
    cnt = collections.Counter(r['status'] for r in rows)
    total.update(cnt)
    out += [f'## {title}', '', f"{len(rows)} Anforderungen: " + ', '.join(f"{DE[k]} {cnt[k]}" for k in ORDER if cnt[k]) + '.', '']
    out += ['| Punkt | Anforderung | Bindung | Status | Beleg | Abweichung / Hinweis |', '|---|---|---|---|---|---|']
    for r in sorted(rows, key=lambda r: ORDER.index(r['status'])):
        st = DE[r['status']] + (f" (vorher {DE.get(r.get('_old'), r.get('_old'))})" if r.get('_old') and r.get('_old') != r['status'] else '') + (' ⟵ Leitprüfer' if r['_src'] == 'Leitprüfer' else ' ⟵ Skeptiker' if r['_src'] != 'Matrix' else '')
        dev = r.get('deviation') or r.get('note') or ''
        out.append(f"| {cell(r['item'], 40)} | {cell(r['requirement'], 260)} | {'verbindlich' if r['binding'] == 'verbindlich' else 'Vorschlag'} | {st} | {cell(r['evidence'], 220)} | {cell(dev, 420)} |")
    out += ['', f"**Einschätzung des Matrixprüfers (Konzept):** {cell(m.get('concept_assessment'), 3000)}", '']
out.insert(4, 'Gesamt: ' + ', '.join(f"{DE[k]} {total[k]}" for k in ORDER if total[k]) + '.\n')
open(OUT, 'w').write('\n'.join(out) + '\n')
print('unmatched skeptic rows:', unmatched, '| lead overrides applied:', sorted(used), 'missing:', sorted(set(LEAD) - used))
print(OUT, sum(total.values()), dict(total))
