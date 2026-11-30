#!/usr/bin/env python3
"""Forschung E (.276) – übernahmefertiger Pflegevorschlag für ideenregister/register.json.

NICHT automatisch anwenden: Das zentrale Register wird erst nach GPT-Gegenreview und Nutzerentscheidung gepflegt
(01 Arbeitsweise, Ideen- und Entscheidungsregister). Aufruf aus dem Repository-Wurzelverzeichnis:

    python3 -I recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE/register_patch.py --pruefen
    python3 -I recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE/register_patch.py --anwenden

--pruefen schreibt nichts und zeigt die Änderungen; --anwenden ändert ideenregister/register.json (danach
`python3 -I ideenregister/register.py --schreiben`). Neue Kennungen werden zur Laufzeit als nächste freie Nummer der
Domäne vergeben (parallele Forschungen C/G können Nummern belegt haben); bereits vorhandene Titel werden nicht doppelt
angelegt. Bestehende Felder werden nur ergänzt, nie gekürzt.
"""
import json, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
REG = os.path.join(ROOT, 'ideenregister', 'register.json')
R = 'recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE.md'
B = 'recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE/'
BY = 'Reviewer (Claude, Forschung E 30.11.2026)'

def bel(text, target):
    return [text, target]

# ----------------------------------------------------------------- Ergänzungen bestehender Einträge
UPDATE = {
    'PROG-01': {'beobachtung': 'Forschung E (.276): XP-Tempo rangunabhängig (1,67 gleichstufige Kills/Level); natürlich L1→L5 durch eine Solo-F1-Etage, L3→L7 durch einen Jagdauftrag; Tränke natürlich nie gekauft/benutzt; Einkommensdelle F L12–14 > E L15–17 (Proven-Richtwert). Keine Balanceänderung beschlossen.',
                'belege': [bel('Forschung E §0–§3', R + '#0-kurzfassung'), bel('Forschung E Beleg 06', B + '06_NATUERLICHE_BELEGE.md')]},
    'PROG-02': {'rest': 'Forschung E: D-Waffen-/Preistabelle vor D Pflicht (Generik ergäbe D < E); einheitlicher Wirtschaftsfaktor für Lohn, Material und Preis; Leitlinie qualitative Rangschwellen (R2) zur Entscheidung.',
                'belege': [bel('Forschung E §6', R + '#6-langfristige-progressionsmodelle-fs'), bel('Forschung E Beleg 03', B + '03_RANGPROGRESSION_F_BIS_S.md')]},
    'PROG-04': {'beobachtung': 'Forschung E: Meisterschaft langsamer als Level (P5 nach 11–22 Kämpfen je Skill, L15 nach 8–12 Kämpfen); natürlich keine Evolution bis L10.',
                'belege': [bel('Forschung E Beleg 04 §2', B + '04_KLASSEN_SKILLS_TATEN_BEGLEITER.md#2-befund-levelaufstieg-überholt-die-skill-meisterschaft-rech--nat')]},
    'PROG-07': {'beobachtung': 'Forschung E: Synergie besteht organisch als Kombinationsdurchbruch (zwei Skills nacheinander in drei Kämpfen, src/v4/skill_growth.js); kein eigenes Synergiesystem empfohlen.',
                'belege': [bel('Forschung E Beleg 04 §5', B + '04_KLASSEN_SKILLS_TATEN_BEGLEITER.md#5-skills-synergien-und-spezialisierung-hyp')]},
    'PROG-08': {'beobachtung': 'Forschung E: geeignete Kandidaten für spätere Klassenwirkung – Erstbezwingung eines benannten Wächters/Bosses, abgestufte Solo-Etage, bestehende giant/survival/odds/development; ungeeignet Kill-/Auftrags-/Tageszähler. N9 bleibt: zunächst nur aufzeichnen.',
                'belege': [bel('Forschung E Beleg 04 §4', B + '04_KLASSEN_SKILLS_TATEN_BEGLEITER.md#4-welche-leistungen-für-besondere-klassenentwicklung-taugen-hyp-forschung-d-n9-beachtet')]},
    'PROG-10': {'beobachtung': 'Forschung E: Begleiter im F-Band 0,8–1,0 Rohschaden des PC (Mage 0,7), ab E strukturell zurück (keine Klasse/Evolution/Passive); neu materialisierte E-NPCs tragen F-Startausrüstung (6).',
                'belege': [bel('Forschung E Beleg 04 §6', B + '04_KLASSEN_SKILLS_TATEN_BEGLEITER.md#6-begleiterprogression-ist--rech')]},
    'PARTY-05': {'beobachtung': 'Forschung E: Begleiter erhalten gleiche XP-Anteile und Geld, geben nichts aus; Ausrüstung nur über Übergabe/Anlegen mit Zustimmung; keine automatische Angleichung empfohlen.',
                 'belege': [bel('Forschung E Beleg 04 §6', B + '04_KLASSEN_SKILLS_TATEN_BEGLEITER.md#6-begleiterprogression-ist--rech')]},
    'QUEST-04': {'beobachtung': 'Forschung E (SIM): Gruppen ≥ 3 räumen jede F1-Etage in allen Modellen zu 100 %; starker Solist (L7) ohne Rast/Trank; L1-Mage solo mit 1–2 Rasten (natürlich 5/5). Empfehlung für neue Etagen: verteilte Begegnungen (M1) plus ein Bossgefolgsmann; stärkere Einzelgegner (M2) wirkungslos; bestehende Etagen unverändert.',
                 'belege': [bel('Forschung E §5', R + '#5-solo-party--und-dungeonbalance'), bel('Forschung E Beleg 02', B + '02_KAMPF_DUNGEON_SOLO_PARTY.md')]},
    'QUEST-01': {'beobachtung': 'Forschung E: Belohnungsmodell R-A (Familienfaktor 0,5–1,4 auf Jagdrichtwert, Quest-XP-Typ nach belegter Gefahr) empfohlen; Nichtkampf bringt 34–68 % der XP einer Jagd. Entscheidung E-B1.',
                 'belege': [bel('Forschung E §9', R + '#9-belohnungsvorschläge-für-forschung-d')]},
    'QUEST-13': {'beobachtung': 'Forschung E: Teilstufe T1 (50 % Lohn, 50 % Quest-XP, kein Beförderungscredit) empfohlen; Alternativen T2/T3. Entscheidung E-B2.',
                 'belege': [bel('Forschung E §9', R + '#9-belohnungsvorschläge-für-forschung-d')]},
    'MON-04': {'einwaende': ['Claude (Forschung E, SIM 30.11.2026): stärkere Einzelbosse fordern Gruppen nicht (ein Bosszug gegen vier bis fünf); Gefolge und verteilte Begegnungen wirksamer'],
               'belege': [bel('Forschung E Beleg 02 §5', B + '02_KAMPF_DUNGEON_SOLO_PARTY.md#5-sechs-balancemodelle-im-vergleich-experiment-b')]},
    'KAMPF-04': {'beobachtung': 'Forschung E: Bossgefolge (Minions im Bosskampf) macht Tränke solo relevant, Gruppen bleiben bei 100 %; auf E-Etagen solo unschaffbar – nur abgeschwächt (ein Gefolgsmann).',
                 'belege': [bel('Forschung E Beleg 02 §5', B + '02_KAMPF_DUNGEON_SOLO_PARTY.md#5-sechs-balancemodelle-im-vergleich-experiment-b')]},
    'KAMPF-09': {'beobachtung': 'Forschung E: Simulationen eröffnen ohne First Strike; Ergebnisse gelten auch nach einer möglichen Abschaffung (User21 R2-05, Nutzerentscheidung offen).',
                 'belege': [bel('Forschung E §10', R + '#10-risiken-abhängigkeiten-und-evidenzlücken')]},
    'KAMPF-11': {'beobachtung': 'Forschung E: Solo-Aktionsverhältnis – zweiter Kämpfer größter Hebel (0–20 % → 65–100 %), Fokusfeuer ohne Wirkung, Rastdisziplin wichtigste Entscheidung (zu spät: 13–42 % Tod).',
                 'belege': [bel('Forschung E Beleg 02 §6', B + '02_KAMPF_DUNGEON_SOLO_PARTY.md#6-sensitivität-gegenüber-spielerentscheidungen-experiment-h')]},
    'HANDEL-04': {'beobachtung': 'Forschung E: Verkaufserlöse natürlich ×1,6 bis ×32 des Richtwerts; Richtwert im Angebotskontext sichtbarer machen statt sperren.',
                  'belege': [bel('Forschung E Beleg 05 §4', B + '05_WIRTSCHAFT_UND_BELOHNUNGEN.md#4-preisabweichungen-fehler-erzählung-oder-balance-einordnung')]},
    'HANDEL-08': {'beobachtung': 'Forschung E: Material mit späterer Verwendung (Anfertigung) als freiwillige Geldsenke ab D (Modell W6).',
                  'belege': [bel('Forschung E Beleg 05 §6', B + '05_WIRTSCHAFT_UND_BELOHNUNGEN.md#6-alternative-wirtschaftsmodelle-für-d-hyp')]},
}
DEC_BELEGE = {
    'ENT-33': [bel('Forschung E Beleg 02 §5 (SIM)', B + '02_KAMPF_DUNGEON_SOLO_PARTY.md#5-sechs-balancemodelle-im-vergleich-experiment-b')],
    'ENT-59': [bel('Forschung E Beleg 02 §7', B + '02_KAMPF_DUNGEON_SOLO_PARTY.md#7-rast-pulse-und-die-grenze-ressourcenorientierter-modelle')],
}

# ----------------------------------------------------------------- neue Einträge (Kennung zur Laufzeit)
def entry(dom, titel, stand, rest='', bedingung='', leitplanke='', beobachtung='', siehe=(), belege=(), codebelege=()):
    return {'domaene': dom, 'titel': titel, 'status': 'nicht umgesetzt', 'entscheidung': {'stand': stand, 'durch': BY, 'hinweis': ''},
            'besitzstand': '', 'rest': rest, 'bedingung': bedingung, 'leitplanke': leitplanke, 'einwaende': [], 'spielerwunsch': '',
            'forschung': 'E', 'codebelege': list(codebelege), 'siehe': list(siehe), 'klassifikation': '', 'kennungen': [], 'aliase': [],
            'belege': [list(b) for b in belege], 'quellen_d': '', 'beobachtung': beobachtung}

NEW = [
    entry('PROG', 'Dungeonetagen für die obere Bandhälfte (F L10–14, E L25–29)', 'zur Entscheidung',
          rest='Neue Etagen/Dungeons mit Rollenfenstern der oberen Bandhälfte, nach verteilten Begegnungen (M1) und einem Bossgefolgsmann; bestehende Etagen unverändert (E-D1/E-D2).',
          leitplanke='Keine PC-/Gruppenskalierung, kein globales Anheben von role_spans, keine PULSE-Änderung.',
          beobachtung='Heute liegen alle Rollenfenster auf 0–60 % des Bands; ein starker F-Rank ist für alle F1-Etagen überlevelt.',
          siehe=('QUEST-04', 'PROG-01'), belege=[bel('Forschung E §5', R + '#5-solo-party--und-dungeonbalance'), bel('Forschung E Beleg 02 §3', B + '02_KAMPF_DUNGEON_SOLO_PARTY.md#3-solo-auf-dem-heutigen-content-experiment-a')],
          codebelege=('content/rules.json living.role_spans', 'src/v4/living.js:72 spansFor')),
    entry('PROG', 'Einkommensdelle am F→E-Übergang (Proven L15–17 unter Novice L12–14)', 'zur Entscheidung',
          rest='Proven-Einstieg anheben (z. B. 300–450 cp) oder bewusst belassen; Entscheidung nach natürlichem E-Spiel (E-W2).',
          bedingung='natürliche E-Daten', siehe=('PROG-01',),
          belege=[bel('Forschung E Beleg 05 §3', B + '05_WIRTSCHAFT_UND_BELOHNUNGEN.md#3-einkommen-je-auftrag-und-kaufkraft-rech')],
          codebelege=('content/rules.json guild.outdoor_boards',)),
    entry('PROG', 'D-Waffen- und Preistabelle vor jeder D-Freigabe', 'vorgeschlagen',
          rest='Eigene D-Werte und -Preise je Qualität (Richtung ×1,4 bzw. Wirtschaftsfaktor); die Generik ergäbe D exceptional ATK 29 < E 31 und 580 < 1.200 cp.',
          bedingung='vor D', siehe=('PROG-02', 'PROG-03'),
          belege=[bel('Forschung E Beleg 03 §2', B + '03_RANGPROGRESSION_F_BIS_S.md#2-was-die-heutigen-formeln-bis-s-bedeuten-würden-rech'), bel('Forschung E Preistabelle', B + 'daten/econ_table.json')],
          codebelege=('src/v4/items.js:241–322 itemProfile/valueOf/gearRetailPrice',)),
    entry('PROG', 'Qualitative Rangschwellen D–S statt linearer Fortschreibung (Modell R2)', 'zur Entscheidung',
          rest='Zahlen moderat linear; an Rangübergängen neue Handlungsarten (zweite Klassenentwicklung D, Signaturen, Domänen ab B); geometrische Rangmacht (R1) ausgeschlossen (E-R1).',
          bedingung='E-Erfahrung und D-Freigabe', siehe=('PROG-02', 'KAMPF-04'),
          belege=[bel('Forschung E §6', R + '#6-langfristige-progressionsmodelle-fs'), bel('Forschung E Beleg 03 §5', B + '03_RANGPROGRESSION_F_BIS_S.md#5-langfristige-modelle-fs-hyp')]),
    entry('QUEST', 'Questlevel einer Etagenräumung aus der Etage ableiten', 'vorgeschlagen',
          rest='Questlevel aus Wächter-/Bosslevel der Etage, Lohn weiter frei im Band (E-W3); natürlich streute dieselbe F1-Räumung 50–180 cp und 150–900 Quest-XP.',
          siehe=('QUEST-08', 'QUEST-04'),
          belege=[bel('Forschung E Beleg 05 §4', B + '05_WIRTSCHAFT_UND_BELOHNUNGEN.md#4-preisabweichungen-fehler-erzählung-oder-balance-einordnung'), bel('Forschung E Beleg 06', B + '06_NATUERLICHE_BELEGE.md')],
          codebelege=('src/v4/guild.js:573 questXp',)),
    entry('HANDEL', 'Wirtschaftsrahmen D+: einheitlicher Rangfaktor, Sortiment nach Ort, seltene Spitzenstücke, freiwillige Senken', 'zur Entscheidung',
          rest='W1 + W2 + W4 + W5 + W6; Materialfaktor vor D angleichen (E-W1/E-W4).',
          leitplanke='Kein Pflicht-Engine-Shop, keine globale Marktverwaltung, keine Preisdeckelung (ENT-36, Kanon §2).',
          bedingung='vor D', siehe=('HANDEL-01', 'HANDEL-08', 'PROG-02'),
          belege=[bel('Forschung E §8', R + '#8-wirtschaftliche-szenarien-und-kaufkraft'), bel('Forschung E Beleg 05 §5–6', B + '05_WIRTSCHAFT_UND_BELOHNUNGEN.md#5-übertragbarkeit-der-preisrichtung-auf-ds-rech')]),
    entry('PARTY', 'Rangpassende Ausrüstung neu materialisierter E-NPCs', 'vorgeschlagen',
          rest='E-NPCs bei der Materialisierung mit E-Ausrüstung statt F-Startausrüstung (6); bekannte NPCs unverändert (E-N1).',
          leitplanke='Keine Angleichung an den PC; Begleiterentscheidungen bleiben bei Forschung C.', siehe=('PROG-10', 'PARTY-05'),
          belege=[bel('Forschung E Beleg 04 §6', B + '04_KLASSEN_SKILLS_TATEN_BEGLEITER.md#6-begleiterprogression-ist--rech'), bel('Forschung E Begleiterdaten', B + 'daten/companion_results.json')],
          codebelege=('src/npcgen.js:130 NPC-Ausrüstung',)),
]

def apply(reg):
    log = []
    by_id = {e['id']: e for e in reg['eintraege']}
    for i, upd in UPDATE.items():
        e = by_id.get(i)
        if not e: log.append(f'FEHLT {i} – übersprungen'); continue
        for k, v in upd.items():
            if k == 'belege':
                for b in v:
                    if b not in e['belege']: e['belege'].append(b)
            elif k == 'einwaende':
                for x in v:
                    if x not in e['einwaende']: e['einwaende'].append(x)
            else:
                if v not in e.get(k, ''):
                    e[k] = (e.get(k, '') + (' ' if e.get(k) else '') + v).strip()
        log.append(f'ergänzt {i}: {", ".join(upd)}')
    decs = {d['id']: d for d in reg['entscheidungen']}
    for i, bb in DEC_BELEGE.items():
        for b in bb:
            if b not in decs[i]['belege']: decs[i]['belege'].append(b)
        log.append(f'Beleg ergänzt {i}')
    titles = {e['titel'] for e in reg['eintraege']}
    # Kennungen, die andere übernahmefertige Vorschläge im Repository bereits reservieren (z. B. Forschung C
    # register_vorschlag.json), werden nicht vergeben – unabhängig von der Reihenfolge der Übernahme
    import glob
    reserved = set()
    for f in glob.glob(os.path.join(ROOT, 'recherche', '*', 'register_vorschlag.json')):
        try:
            v = json.load(open(f, encoding='utf-8'))
            reserved |= {x['id'] for x in v.get('neue_eintraege', []) + v.get('neue_entscheidungen', [])}
        except (ValueError, KeyError, TypeError):
            pass
    for n in NEW:
        if n['titel'] in titles: log.append(f'vorhanden: {n["titel"]}'); continue
        used = [int(x['id'].split('-')[1]) for x in reg['eintraege'] if x['id'].startswith(n['domaene'] + '-') and x['id'].split('-')[1].isdigit()]
        used += [int(s.split('-')[1]) for s in reg['stillgelegte_ids'] if s.startswith(n['domaene'] + '-')]
        used += [int(r.split('-')[1]) for r in reserved if r.startswith(n['domaene'] + '-') and r.split('-')[1].isdigit()]
        nid = f"{n['domaene']}-{max(used) + 1:02d}"
        reg['eintraege'].append({'id': nid, **n}); log.append(f'neu {nid}: {n["titel"]}')
    return log

if __name__ == '__main__':
    mode = sys.argv[1] if len(sys.argv) > 1 else '--pruefen'
    path = sys.argv[2] if len(sys.argv) > 2 else REG
    reg = json.load(open(path, encoding='utf-8'))
    for line in apply(reg): print(line)
    if mode == '--anwenden':
        raw = open(path, encoding='utf-8').read()
        indent = 1 if '\n "' in raw[:200] else 2
        json.dump(reg, open(path, 'w', encoding='utf-8'), ensure_ascii=False, indent=indent)
        open(path, 'a', encoding='utf-8').write('\n' if raw.endswith('\n') else '')
        print('geschrieben:', path)
