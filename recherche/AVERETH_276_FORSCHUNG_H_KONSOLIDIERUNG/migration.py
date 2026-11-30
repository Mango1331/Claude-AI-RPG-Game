#!/usr/bin/env python3
"""Forschung H – einmalige Zusammenführung der drei H-Register zu ideenregister/register.json.

Eingaben (unverändert gelesen):
  INV  recherche/AVERETH_276_FORSCHUNG_H_IDEEN_UND_ENTSCHEIDUNGSINVENTUR/inventar.json   (Auftrag B)
  REG  recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md              (Auftrag D)
  HIS  recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md         (historische Ideen)
  04   04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md vor der Umstellung (nur UI-I1–I8 wortgleich)

Ausgabe: ideenregister/register.json. Danach ist register.json die einzige gepflegte Quelle; dieses Skript dient nur
der Nachvollziehbarkeit der Erstzusammenführung und wird nicht erneut ausgeführt. Nach dem Lauf wurde direkt im Register
bereinigt (u. a. KAMPF-08, PROG-08, HANDEL-07, UI-I1/UI-I6, Beobachtungsfeld, Reviewer-Einwände, doppelte Belege); maßgeblich ist register.json.
Aufruf aus dem Repository-Wurzelverzeichnis: python3 -I recherche/AVERETH_276_FORSCHUNG_H_KONSOLIDIERUNG/migration.py
"""
import json, os, posixpath, re, subprocess, sys

ROOT = os.getcwd()
P_INV = 'recherche/AVERETH_276_FORSCHUNG_H_IDEEN_UND_ENTSCHEIDUNGSINVENTUR/inventar.json'
P_INVDIR = 'recherche/AVERETH_276_FORSCHUNG_H_IDEEN_UND_ENTSCHEIDUNGSINVENTUR'
P_REG = 'recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md'
P_REGDIR = 'recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE'
P_HIS = 'recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md'
P_HISDIR = 'recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN'
P_INVREP = 'recherche/AVERETH_276_FORSCHUNG_H_IDEEN_UND_ENTSCHEIDUNGSINVENTUR.md'
OUT = 'ideenregister/register.json'

inv = json.load(open(P_INV, encoding='utf-8'))
reg_md = open(P_REG, encoding='utf-8').read()
his_md = open(P_HIS, encoding='utf-8').read()
cat04 = subprocess.run(['git', 'show', 'b60b07c:04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md'], capture_output=True, text=True, check=True).stdout

# ---------------------------------------------------------------- Quellanker
REG_SEC = {'WELT': '31-welt-pulse-orte', 'NPC': '32-npc-und-party', 'PARTY': '32-npc-und-party', 'KAMPF': '33-kampf-monster-progression',
           'MON': '33-kampf-monster-progression', 'PROG': '33-kampf-monster-progression', 'QUEST': '34-quests-handel-planung',
           'HANDEL': '34-quests-handel-planung', 'PLAN': '34-quests-handel-planung', 'UI': '35-bedienung', 'TECH': '36-technik-und-prozess',
           'PROZ': '36-technik-und-prozess'}
HIS_SEC = '4-kompakte-aktuelle-übersicht-offene-und-zurückgestellte-ideen'

def link_fix(target, base_dir):
    """Markdown-Linkziel aus einer Datei in base_dir -> wurzelrelatives Ziel (oder URL unverändert)."""
    if re.match(r'^(https?:|mailto:)', target):
        return target
    path, _, anchor = target.partition('#')
    full = posixpath.normpath(posixpath.join(base_dir, path)) if path else base_dir
    return full + ('#' + anchor if anchor else '')

def parse_links(items, base_dir):
    out = []
    for s in items:
        m = re.match(r'^\[(.*?)\]\((.*)\)$', s.strip())
        if m:
            out.append([m.group(1), link_fix(m.group(2), base_dir)])
        else:
            out.append([s, ''])
    return out

# ---------------------------------------------------------------- D-Register (Auftrag D) lesen
D_ROWS = {}
sec = reg_md[reg_md.index('## 3. Kompakte'):reg_md.index('## 4. Entscheidungsged')]
for line in sec.splitlines():
    m = re.match(r'^\| \*{0,2}([A-Z]+-\d+)\*{0,2} \| (.*) \|\s*$', line)
    if m:
        cells = [c.strip() for c in m.group(2).split(' | ')]
        D_ROWS[m.group(1)] = cells
D_DEC = {}
sec = reg_md[reg_md.index('## 4. Entscheidungsged'):reg_md.index('## 5. Offene Probleme')]
for line in sec.splitlines():
    m = re.match(r'^\| ((?:VERW|FEST)-\d+) \| (.*) \|\s*$', line)
    if m:
        D_DEC[m.group(1)] = [c.strip() for c in m.group(2).split(' | ')]
# ---------------------------------------------------------------- HIS-Register lesen
H_ROWS = {k: v for k, v in re.findall(r'^\| (IK-[A-G]\d+) \| ([^|]+) \|', his_md, re.M)}
H_DEC = {k: v for k, v in re.findall(r'^\| (EV-\d+) \| ([^|]+) \|', his_md, re.M)}
INV_E = {e['id']: e for e in inv['eintraege']}
INV_D = {d['id']: d for d in inv['entscheidungen']}
assert len(D_ROWS) == 103 and len(D_DEC) == 31 and len(H_ROWS) == 56 and len(H_DEC) == 36, (len(D_ROWS), len(D_DEC), len(H_ROWS), len(H_DEC))

# ---------------------------------------------------------------- Zuordnung INV/HIS -> kanonisch
BMAP = dict(x.split('>') for x in '''H-A01>UI-03 H-A02>UI-01 H-A03>UI-07 H-A04>UI-I2 H-A05>UI-04 H-A06>UI-06 H-A07>UI-I1 H-A08>UI-I3 H-A09>UI-I4
H-A10>UI-I5 H-A11>UI-I6 H-A12>UI-I7 H-A13>UI-I8 H-A14>UI-03 H-A15>UI-18 H-A16>UI-22 H-A17>UI-02 H-A18>UI-09 H-A19>UI-25 H-A20>UI-24
H-A21>UI-23 H-A22>PLAN-04 H-A23>UI-08 H-A24>UI-26 H-B01>WELT-01 H-B02>WELT-15 H-B03>WELT-04 H-B04>WELT-05 H-B05>WELT-06 H-B06>NPC-07
H-B07>WELT-16 H-B08>WELT-12 H-B09>WELT-13 H-C01>NPC-02 H-C02>NPC-03 H-C03>NPC-04 H-C04>NPC-06 H-C05>NPC-10 H-C06>PROZ-01 H-C07>NPC-08
H-C08>PARTY-05 H-C09>NPC-11 H-D01>QUEST-08 H-D02>QUEST-09 H-D03>QUEST-01 H-D04>QUEST-02 H-D05>QUEST-03 H-D06>QUEST-10 H-D07>QUEST-06
H-D08>QUEST-04 H-D09>QUEST-11 H-D10>WELT-07 H-D11>WELT-09 H-K01>KAMPF-01 H-K02>MON-01 H-K03>MON-02 H-K04>WELT-08 H-K05>KAMPF-04
H-K06>KAMPF-02 H-K07>KAMPF-07 H-K08>KAMPF-12 H-K09>KAMPF-06 H-K10>KAMPF-05 H-K11>PROG-05 H-K12>KAMPF-08 H-K13>KAMPF-11 H-K14>MON-05
H-K15>TECH-08 H-K16>KAMPF-09 H-K17>KAMPF-10 H-E01>PROG-04 H-E02>PROG-07 H-E03>MON-03 H-E04>PROG-01 H-E05>PROG-02 H-E06>PROG-10
H-E07>PROG-08 H-E08>HANDEL-01 H-E09>HANDEL-03 H-E10>HANDEL-07 H-E11>TECH-08 H-E12>HANDEL-08 H-F01>TECH-14 H-F02>TECH-02 H-F03>TECH-01
H-F04>TECH-15 H-F05>TECH-05 H-F06>TECH-06 H-F07>TECH-05 H-F08>TECH-03 H-F09>TECH-04 H-F10>PLAN-03 H-F11>PROZ-03 H-F12>PLAN-05
H-F13>PLAN-06 H-F14>TECH-17 H-Q01>PROZ-02 H-Q02>PROZ-04'''.split())
HMAP = dict(x.split('>') for x in '''IK-A01>UI-09 IK-A02>UI-21 IK-A03>UI-24 IK-A04>UI-27 IK-A05>PLAN-06 IK-B01>WELT-15 IK-B02>WELT-12 IK-B03>WELT-04
IK-B04>WELT-05 IK-B05>WELT-06 IK-B06>NPC-07 IK-B07>WELT-17 IK-B08>WELT-16 IK-B09>WELT-18 IK-B10>WELT-13 IK-C01>NPC-04 IK-C02>NPC-06
IK-C03>NPC-10 IK-C04>NPC-12 IK-C05>PROG-10 IK-C06>NPC-11 IK-C07>NPC-08 IK-D01>QUEST-02 IK-D02>QUEST-01 IK-D03>QUEST-03 IK-D04>QUEST-04
IK-D05>QUEST-10 IK-E01>PROG-02 IK-E02>KAMPF-12 IK-E03>KAMPF-15 IK-E04>KAMPF-11 IK-E05>KAMPF-05 IK-E06>KAMPF-06 IK-E07>PROG-05
IK-E08>KAMPF-02 IK-E09>KAMPF-07 IK-E10>HANDEL-01 IK-E11>HANDEL-07 IK-E12>MON-06 IK-F01>TECH-02 IK-F02>TECH-03 IK-F03>TECH-06
IK-F04>TECH-05 IK-F05>HANDEL-02 IK-F06>PROZ-01 IK-F07>TECH-08 IK-F08>TECH-16 IK-F09>PLAN-05 IK-F10>TECH-11 IK-F11>TECH-17
IK-G01>WELT-08 IK-G02>KAMPF-04 IK-G03>WELT-07 IK-G04>KAMPF-08 IK-G05>MON-01 IK-G06>WELT-10'''.split())
# Historische Kennungen, deren Inhalt zu einem anderen kanonischen Eintrag gehört als ihr INV-Sammeleintrag
HKOV = dict(x.split('>') for x in '''33.W6>WELT-02 K20.K12>WELT-02 S141.4.2.hash>WELT-02 33.W7>WELT-03 S141.6a.rast>WELT-03
S141.3b.npcbefehl>NPC-05 S0511.npcpin>NPC-05 SU01.npcbefehl>NPC-05 S2111.ruestkalib>PROG-03 R195.schild>PROG-03 R261CL.wirtschaft>PROG-02
R261CL.startstadt>PROG-09 S2111.bossstaerke>MON-04 SU0611.boss>MON-04 141.PRF.13>TECH-11 R251.V2>TECH-11 FP208.natur>WELT-10
FPBOSS.U8>MON-06 FPBOSS.unikate>MON-06 FPBOSS.hort>MON-06 RMON.ME>MON-05 141.UI.02>UI-23 RUIEV.F3b>UI-24 FP207.mengen>HANDEL-05
FP207.verhandeln>HANDEL-05 SU18A.mehrfach>PARTY-03 141.QST.03>UI-01 33.Q5>UI-01 SU07.latenz>TECH-09 R261G.D1>TECH-11 R203.xmodell>TECH-11
R261B.xlaenge>TECH-11 141.PRF.07>TECH-07 K20.K03>QUEST-07 141.QST.09>QUEST-09 141.QST.14>QUEST-05 K20.K08>QUEST-05 K20.K01>HANDEL-02
141.PRF.03>HANDEL-02 FPBOARD.A>HANDEL-02 SU0611.board>HANDEL-02 R200.xskip>TECH-06 33.Q2>HANDEL-02 S141.6.shopfast>HANDEL-02'''.split())

# ---------------------------------------------------------------- Spezifikation der kanonischen Einträge
# Felder: t Titel · s Umsetzung · e (Entscheidung, durch, Hinweis) · bz Besitzstand · r Rest · b Bedingung · l Leitplanke
#         ew Einwände · w Spielerwunsch · fo Forschung (A–H, veränderlich) · c Codebelege · si siehe · k Klassifikationswiderspruch
#         x zusätzliche Belege [(Text, wurzelrelatives Ziel)]
S = {}
def E(i, **kw): S[i] = kw

KAN = '02_DESIGN_KANON.md'
# WELT
E('WELT-01', t='PULSE: ein deterministisches Ereignisfenster je geeignetem Zug', s='umgesetzt', e=('beschlossen', 'Nutzer', 'Pakete A/C/B .162–.168; Zählweise .269 (ENT-47)'),
  bz='Pakete A (.162), C (.164), B (.167); seit .269 additive Chance außerhalb von Dungeons', fo='B', c=['src/v4/pulse.js:340–344', 'content/rules.json pulse.additive'],
  si=['WELT-15', 'ENT-47'], x=[('Kanon §8', KAN + '#8-welt-lore-und-organische-klassen')])
E('WELT-02', t='ROAD AHEAD als Reiserahmen des PULSE-Fensters, Reisehalt', s='umgesetzt', e=('beschlossen', 'Nutzer', '04.11.: kein eigener Reisewurf (ENT-14)'),
  bz='Reiserahmen des einen PULSE-Fensters; Reisehalt .181', fo='–', si=['ENT-14'])
E('WELT-03', t='Gefahr bei Rast und Warten außerhalb sicherer Unterkunft', s='umgesetzt', e=('beschlossen', 'Nutzer', 'Nutzerfeedback .26 (6a), Paket C'),
  bz='Paket C .164, Dungeon .167', fo='–', w='User02/04/08 (Rastgefahr)', si=['WELT-11'])
E('WELT-04', t='Begrenzte NPC- und Fraktionsuhren', s='nicht umgesetzt', e=('zurückgestellt', 'Roadmap', 'Roadmap 21.11.: erst nach belastbarer E2/E3-/PULSE-Evidenz'),
  fo='B/C', l='Uhr bildet Absicht ab, kein Drehbuch; nur kleine engine-eigene Folgen, nie XP/Geld/Kampf', si=['NPC-06', 'ENT-56'],
  k='HIS stufte „offen“ ein; INV und REG „zurückgestellt“. Entschieden nach Roadmap 21.11. (ausdrückliche Vertagung): zurückgestellt.')
E('WELT-05', t='Gerüchte und Wissensweitergabe außerhalb der Szene', s='teilweise', e=('vorgeschlagen', 'Reviewer (Claude/GPT 28.10.)', 'nur „bei nachgewiesenem Bedarf“'),
  bz='Quellenwissen told/rumor/inferred mit Haltung „suspects“ innerhalb der Szene', r='Verbreitung über Zeit, Ort, kontaktreiche Berufe; Geheimnisse nie', fo='B', c=['src/delta.js:581–610'], si=['ENT-20'])
E('WELT-06', t='Story Sifting: einzelner Anschlusshinweis aus echten Events', s='nicht umgesetzt', e=('vorgeschlagen', 'Reviewer (Claude/GPT 28.10.)', 'nur „bei nachgewiesenem Bedarf“'),
  r='Muster wie Rettung → Wiedersehen, Frist fällig; höchstens ein Hinweis je Zug, nie gebucht', fo='B', si=['ENT-20'])
E('WELT-07', t='Erkundungs- und Fundvielfalt außerhalb von Kämpfen', s='teilweise', e=('gewünscht', 'Nutzer (Spielerfeedback)', 'L2 zurückgestellt (Roadmap 28.11.)'),
  w='User01/02/04/07 (Höhlen, Banditenlager, Campplündern)', fo='G', si=['MON-06'])
E('WELT-08', t='Monster-Sapienz, Lageanlässe, Populationen, sapiente Anführer, Monsterkulturen', s='teilweise', e=('vorgeschlagen', 'Reviewer (Monsteranalyse 28.10.)', 'Nutzerentscheidungen der Monsteranalyse §7 offen (MON-05)'),
  bz='Populationen .132; Temperament und Kapitulation intelligenter NPC-Gegner', r='Kreaturen im Kampf stets sapient:false; Paket C (C1–C4)', fo='G', c=['src/combat.js:88', 'src/v4/population.js'], si=['MON-05', 'KAMPF-07'])
E('WELT-09', t='Orts- und Bewegungsflexibilität (Reiseabsicht, Bewegungsarten, Suche, Ortsbuch)', s='umgesetzt', e=('beschlossen', 'Nutzer', '.190–.265'),
  bz='Ortsbuch .190, Szene/Wahrnehmung .221, Ortswahl .245, Ortsidentität .264, Reisefluss .265', r='Strengeempfinden bei .270 in User21 beobachten', fo='User21')
E('WELT-10', t='Fail-forward bei Hindernissen; faire, vorher erkennbare Natur- und Sturzgefahren', s='nicht umgesetzt', e=('gewünscht', 'Nutzer (Spielerfeedback)', 'Fachplan .208 §2 stellte tödliche Sturzsimulation zurück'),
  w='User09', fo='G', x=[('Fachplan .208', 'patch_plans_10b/FACHPLAN_208_TAGESBOARD_UND_KAMPFAKTIONEN.md')])
E('WELT-11', t='Vorsichtsmaßnahmen (Wache, verstecktes Lager) senken das Rastrisiko', s='nicht umgesetzt', e=('vorgeschlagen', 'Reviewer (Recherche 28.10.)', 'Paket C kennt nur „Dach“'),
  fo='B', x=[('Recherche 28.10. §4.1', 'recherche/AI_RPG_RECHERCHE_20261028.md#41-gefahr-bei-rast-warten-und-reise-nutzerfeedback-6a')])
E('WELT-12', t='PULSE: bekannte Personen bevorzugen; Gespräche vor neuen Anlässen schützen', s='nicht umgesetzt', e=('zur Entscheidung', 'Nutzer', 'zwei Nutzerentscheidungen (Tiefenanalyse 15.11. §10)'),
  fo='B', x=[('Tiefenanalyse 15.11.', 'recherche/PULSE_NPC_E2_E3_SPIELGEFUEHL_TIEFENANALYSE_2026-11-15.md')])
E('WELT-13', t='Städte-Grundgerüst / Stadtgenerator; Offline-Prüfung des Ortsgraphen', s='teilweise', e=('gewünscht', 'Nutzer', 'Nutzeridee Mauer + Distrikte (Diskussion 29.11.)'),
  bz='Gewerbe je Siedlungsgröße (settlement.js)', r='Generator für Mauer/Distrikte, Ortsgraph-Prüfung', fo='G', c=['src/v4/settlement.js'])
E('WELT-14', t='Obhut von Bodenobjekten als Zustand (Diebstahl, Fundsachen, Lager)', s='nicht umgesetzt', e=('vorgeschlagen', 'Reviewer (Gegenreview .275 §9)', 'Architekturfrage'), fo='G')
E('WELT-15', t='PULSE Paket D: Auswertung und Feinjustierung', s='teilweise', e=('zurückgestellt', 'Kanon', 'Kanon §8 [GEPLANT]; nach natürlichen Läufen'),
  bz='.269 änderte Chance und Zählweise außerhalb des Pakets (ENT-47)', r='Abklingzeit/Häufung, Stadt-danger nachts, Reset nach Kampf, Lernen als geeigneter Zug, „Rast, dann Reise“, PULSE-Fenster auf dem kombinierten Rückweg (F1 b)',
  b='natürliche Daten (User21); Forschung B', fo='B', si=['WELT-01', 'ENT-47'],
  x=[('PULSE-Umsetzungsplan Paket D', 'patch_plans_10b/PULSE_W5_W7_TECHNISCHER_UMSETZUNGSPLAN.md')])
E('WELT-16', t='Fremde Abenteurergruppen und wiederkehrende Abenteurer', s='teilweise', e=('vorgeschlagen', 'Katalog (141er)', ''),
  bz='Abenteurergruppen auf Dungeonebenen', r='wiederkehrende Abenteurer außerhalb von Dungeons', fo='B/G', c=['src/v4/living.js:414'])
E('WELT-17', t='Routenbewertung / Gefahrenkarte (sicherer, normaler, gefährlicher Weg)', s='nicht umgesetzt', e=('vorgeschlagen', 'Nutzer (PULSE-Designidee User19)', 'in .269 ausdrücklich nicht umgesetzt'),
  r='braucht kanonische Geografie, Verkehr und Wachen', fo='B', c=['content/rules.json pulse.additive.note „No route rating“'],
  x=[('Abnahme .269', 'recherche/AVERETH_269_USER19_PULSE_KONTINUITAET_ABNAHME.md')])
E('WELT-18', t='Wetter und Ressourcen als PULSE-Modifikatoren', s='nicht umgesetzt', e=('zurückgestellt', 'Reviewer (Claude 15.11.)', '„jetzt nicht begründet“'), fo='B',
  x=[('Tiefenanalyse 15.11. §2', 'recherche/PULSE_NPC_E2_E3_SPIELGEFUEHL_TIEFENANALYSE_2026-11-15.md')])
# NPC
E('NPC-02', t='Stabile NPC-Identität, Wiederbegegnung und Rollenwissen', s='umgesetzt', e=('beschlossen', 'Nutzer', 'E0–E2 .158–.192'), bz='E0–E2, met am erreichten Ort .192',
  fo='–', si=['NPC-11'])
E('NPC-03', t='Absprachen und Persönlichkeitsanker (E2-B/E3)', s='umgesetzt', e=('beschlossen', 'Nutzer', 'D1–D13 (09.11.), .172–.183'),
  bz='Absprachen .172/.173, Anker voice/manner/interest .174, V-1 .183', r='Belegprüfung der Anker modellabhängig (P3)', fo='C')
E('NPC-04', t='Salienz und Beziehungsentwicklung wichtiger NPCs (zweistufiges Gedächtnis, E4)', s='nicht umgesetzt', e=('zurückgestellt', 'Roadmap', 'erst nach realen E2/E3-Daten'),
  l='kein Beziehungs- oder Punktesystem (ENT-09)', fo='C', si=['NPC-05', 'NPC-12', 'ENT-09'])
E('NPC-05', t='Spieler markiert wichtige NPCs (`#npc pin`)', s='nicht umgesetzt', e=('zur Entscheidung', 'Nutzer', 'NPC-Fachplan D7: außerhalb E2/E3'),
  w='User01 (Befehl zum Merken wichtiger NPCs)', fo='C', c=['src/commands.js (#npc nur Infopanel)'])
E('NPC-06', t='NPC-Eigeninitiative mit kleinen gebuchten Folgen (E5)', s='nicht umgesetzt', e=('zurückgestellt', 'Roadmap', 'nach E4 und PULSE-Evidenz'),
  l='keine Tick-Agenten je NPC (ENT-08)', fo='C/B', si=['WELT-04'])
E('NPC-07', t='Plausible kleine Tagesroutinen', s='nicht umgesetzt', e=('zurückgestellt', 'Roadmap (33er W3 „optional“)', ''),
  l='nur als erzählerischer Hinweis', ew=['Reviewer (GPT .251, Claude 04.11.): keine Tagespläne als Engine-Zustand (ENT-56) – Reviewereinwand, keine Nutzerentscheidung'], fo='B/C', si=['ENT-56'])
E('NPC-08', t='NPC-Gedächtnis einsehbar und gezielt korrigierbar', s='teilweise', e=('gewünscht', 'Nutzer', 'Richtung bestätigt (Analyse .200 §9); Umfang offen'),
  bz='#npc-Infopanel, Personenkarten mit Spielerwissen (UI-I3 nur lesend)', r='protokollierte Korrektur (letzte Absprache, später ältere Einträge); Umfang der Geheimniseinsicht',
  fo='C/A', si=['UI-I3'], x=[('Analyse .200 §9', 'recherche/ANALYSE_200_VEREINFACHUNG_UND_NARRATORFREIHEIT_2026-11-17.md#9-bestätigtes-ziel-und-noch-offene-ausgestaltung')])
E('NPC-10', t='Bogen-Gedächtnis: verdichtete Beziehungsgeschichte an Szenenbrüchen', s='nicht umgesetzt', e=('zurückgestellt', 'Reviewer (Recherche 28.10.)', 'erst nach Messung'), fo='C/F', si=['TECH-05'])
E('NPC-11', t='Kontinuitäts-Restbefunde (P3, nur bei natürlichem Befund)', s='teilweise', e=('zurückgestellt', 'Reviewer (GPT/Claude)', 'kein Vorabpatch'),
  bz='Kontinuität .210–.269', r='belegfreier enter-Pfad (D12), Teillieferung relevant (V-2), Schalterbuchung ohne Verb (V-3), „last meaningful“ (K3), parteilose Absprachen (K5), unbenannte NPCs (K6), U19-P1–P3, getrennter Verbündeter nach Sichtverlust',
  b='gezählte Fehlfälle in natürlichen Läufen', fo='C', x=[('Kontinuitätsaudit', 'recherche/NPC_E2_E3_KONTINUITAETSAUDIT_OPUS55.md')])
E('NPC-12', t='Reichweite von Flirt und Romantik; bewusstes Verblassen unwichtiger Momente', s='nicht umgesetzt', e=('zur Entscheidung', 'Nutzer', 'NPC-Kontinuitätsanalyse §7 Nr. 4–5'),
  l='keine automatische Zuneigung aus Flirt (ENT-09)', fo='C', x=[('NPC-Kontinuitätsanalyse', 'recherche/NPC_KONTINUITAET_ANALYSE_20261104.md')])
# PARTY
E('PARTY-01', t='Dauerhafte Party, gemeinsamer Kampf, Teilung', s='umgesetzt', e=('beschlossen', 'Nutzer', 'D1–D12, .217–.267'), fo='–', w='User14, User18',
  x=[('Kanon „Dauerhafte Party“', KAN + '#dauerhafte-party-ab-der-serie-236244-verbindlich')])
E('PARTY-02', t='Party-Onboarding: wann und wie einladen', s='nicht umgesetzt', e=('gewünscht', 'Nutzer (Spielerfeedback)', ''), w='User18', fo='A')
E('PARTY-03', t='Mehrfacheinladung in einem Zug', s='nicht umgesetzt', e=('gewünscht', 'Nutzer (Spielerfeedback)', ''), w='User18 (wie bei #assign)', fo='A/C')
E('PARTY-04', t='P7: Party-Rückübersetzung im X-Vertrag vereinfachen', s='nicht umgesetzt', e=('zurückgestellt', 'Nutzer', 'bis natürliche E-Kampagne'), fo='F/C',
  x=[('Validierung .252', 'recherche/AVERETH_252_VALIDIERUNGSVEREINFACHUNG_ABNAHME.md')])
E('PARTY-05', t='Begleiter: Abfangen, Warten, Obergrenze, eigenes Wachstum, Nachlass, E-Söldner', s='teilweise', e=('vorgeschlagen', 'Fachplan/Reviewer', ''),
  fo='C', si=['PROG-10'])
# KAMPF
E('KAMPF-01', t='Haupt- und Nebenaktion je Zug inkl. Charge-Extraband und NPC-Taktik', s='umgesetzt', e=('beschlossen', 'Nutzer', 'designbeschlossen, .208'), fo='–',
  x=[('Kanon §5', KAN + '#5-kampf-und-progression')])
E('KAMPF-02', t='Flucht und Verfolgung (Chase)', s='teilweise', e=('beschlossen', 'Nutzer', 'Mechanik seit .154; C1–C3 nur Optionen'),
  bz='pcFlee/escapeRoll/chase', r='natürliche End-to-End-Abnahme (C0), Optionen C1–C3', b='Befund in User21', fo='User21', c=['src/combat.js:1348–1351'])
E('KAMPF-04', t='Signaturbaukasten: Status, Resistenz/Schwäche, angekündigte Angriffe, Flug, Rudeltaktik, Bossphasen', s='nicht umgesetzt',
  e=('vorgeschlagen', 'Reviewer (Monsteranalyse 28.10.)', 'Gate (Main/Minor, F→E) erfüllt; Nutzerentscheidungen der Monsteranalyse offen'),
  r='zuerst ein konterbarer Signaturtyp', fo='G/E', c=['src/combat.js:413 (Resistenz nur über Passive)'], si=['MON-05', 'ENT-19'])
E('KAMPF-05', t='Summons', s='nicht umgesetzt', e=('vorgeschlagen', 'Reviewer (Recherche 28.10.)', 'Gate „nach Main/Minor“ erfüllt'),
  l='ein Wesen, Befehl = Nebenaktion, keine Gratisaktionen', fo='E/G', c=['src/combat.js:75 (nur Kommentar)'])
E('KAMPF-06', t='Erweiterte AoE (Mehrband, Sektor, Geometrie)', s='teilweise', e=('zurückgestellt', 'Kanon', 'Kanon §9: erst bei konkretem Bedarf'),
  bz='Band-AoE, eindeutiges Band .157, extra_band', fo='E', c=['src/skills.js (area, extra_band)'])
E('KAMPF-07', t='Kapitulation, Verhandlung und Zusatzwurf', s='teilweise', e=('zurückgestellt', 'Nutzer', 'Zusatzwurf ausdrücklich ohne Freigabe (04)'),
  bz='Surrender und Übergabe .214/.215, Teilfrieden', r='Zusatz-/Verhandlungswurf, Verhandlung mit Monstern (an WELT-08), mehrstufige Abreden', fo='E', w='User13')
E('KAMPF-08', t='Stealth S2: heimliche Suche/TAKE, leises Überwinden', s='nicht umgesetzt', e=('zurückgestellt', 'Nutzer', 'bis nach persönlichem Test (Fachplan 05.11.)'),
  fo='G', c=['src/v4/planner.js:86'], w='User07', si=['ENT-39'])
E('KAMPF-09', t='Gegnerinitiative, First Strike, Tier- vs. Intelligenzverhalten', s='teilweise', e=('gewünscht', 'Nutzer (Spielerfeedback)', 'nie entschieden'),
  w='User02, User04, User18', fo='G/E')
E('KAMPF-10', t='Bewegliche, verwundbare Gegner (z. B. Magier) gegen Fernkampf-Dominanz', s='nicht umgesetzt', e=('gewünscht', 'Nutzer (Spielerfeedback)', ''), w='User05', fo='E')
E('KAMPF-11', t='Kampfbalance-Prüfpunkte: Sidestep-Dominanz, Blink-Zweck, Solo-Aktionsverhältnis, Cleave+Guard', s='nicht umgesetzt', e=('vorgeschlagen', 'Reviewer (Codex/Claude .208)', 'vor Zahländerung messen'),
  fo='E', si=['KAMPF-13'])
E('KAMPF-12', t='Kampfbewegung: Angriff mit Annäherung, Teilbewegung außerhalb des Kampfes, Konter/Lauer, volle Ambush-Phase', s='teilweise',
  e=('vorgeschlagen', 'Fachplan .192', 'Variante A durch .208 entschärft'), bz='Bandschritt als Nebenaktion (.208)', r='Entscheidungskarte „reicht nicht“ (A), Teilbewegung (B), Konter/Lauer (C), Ambush-Kombination',
  fo='E', si=['ENT-37'], x=[('Fachplan .192', 'patch_plans_10b/FACHPLAN_KAMPF_BEWEGUNG_ANGRIFF_192.md')])
E('KAMPF-13', t='Fluchtmalus −10 → −5 je weiterem Verfolger; Gruppen-Burst', s='nicht umgesetzt', e=('vorgeschlagen', 'Fachplan (Kampfwerte .71/.72)', 'historischer Balancekandidat'),
  fo='E', c=['src/combat.js:1350'], x=[('Kampfwerte-Plan', 'patch_plans_10b/PATCH_KAMPFWERTE_GRUPPEN_FLUCHT.md')])
E('KAMPF-14', t='Echte ortsgebundene Deckung als PC-Nebenaktion', s='nicht umgesetzt', e=('vorgeschlagen', 'Fachplan .208', 'vorerst Seitwärtsschritt'), fo='E')
E('KAMPF-15', t='Aktionsökonomie-Erweiterungen: Flucht plus defensive Nebenaktion, spätere Minor-Skills, schnellerer Nahkampf', s='nicht umgesetzt',
  e=('zurückgestellt', 'Fachplan (Main/Minor)', 'braucht neue Nutzerentscheidung'), fo='E', si=['KAMPF-12'])
# MON
E('MON-01', t='Monsterkörper, Bewaffnungsquelle und anatomische Beute', s='teilweise', e=('beschlossen', 'Nutzer', 'A1 .184, A2 .186'),
  r='A1-β (Körperteilvokabular), A2-4 (Ausrüstung in DUNGEON AHEAD), Kreatur-Fernkampf D2, Standard-Loadouts, Entwaffnen', fo='G', c=['src/v4/loot.js:101', 'src/engine.js:557'])
E('MON-02', t='Besondere Belohnung Elite/Guardian/Boss (Bossloot V1)', s='umgesetzt', e=('beschlossen', 'Nutzer', 'U1–U11, .193/.194'), fo='–', si=['MON-06'])
E('MON-03', t='Lootqualität, automatische Beute, Sammelverkauf, Wertbereiche', s='umgesetzt', e=('beschlossen', 'Kanon', ''), fo='–',
  k='REG „teilweise“ (Blockebene), INV „umgesetzt“. Entschieden: umgesetzt (Qualitätsstufen, Autoloot, Gebotsverkauf mehrerer Teile im Handels-HUD .207).')
E('MON-04', t='Stärkere Floor- und Endbosse', s='nicht umgesetzt', e=('gewünscht', 'Nutzer (Spielerfeedback)', 'seit 22.11. nicht mehr geführt'),
  ew=['Reviewer: kein pauschaler Bossbuff ohne Datenbeleg (ENT-33)'], w='User04, User06', fo='E', si=['ENT-33', 'PROG-08'])
E('MON-05', t='Artkonsistenz, Artkarte, Content-Ehrlichkeit; Nutzerentscheidungen der Monsteranalyse', s='nicht umgesetzt',
  e=('zur Entscheidung', 'Nutzer', 'Monsteranalyse §7 (acht Entscheidungen, u. a. Artkarte, Sapienz-Modell, Paket B vorziehen)'),
  r='A3 Artkonsistenz, A4 Elite-Text ohne Mechanik, M-E Artkarte', fo='G', c=['content/monsters.json:546 (elite_boss_text)', 'src/content.js:245'], si=['WELT-08', 'KAMPF-04'])
E('MON-06', t='Bossloot-Erweiterungen: Schatzkammer/Hort, benannte Unikate, Passive Stone ab E, höherer Rang, menschliche Elite', s='nicht umgesetzt',
  e=('zurückgestellt', 'Nutzer (Bossloot U1–U11)', 'eigener E+-Fachplan'), fo='E/G', c=['src/v4/commands.js:1285–1286'], si=['MON-02', 'PROG-08'])
# PROG
E('PROG-01', t='F→E-Balance, XP und Startwerte', s='teilweise', e=('beschlossen', 'Nutzer', 'E-Fachentscheidungen .263; XP nicht zu wenig (ENT-48)'),
  bz='5+0 .195, E-Rang .263', r='natürliche Beobachtung in User21', fo='E', si=['ENT-48'],
  k='REG „umgesetzt als Fachentscheidung“, INV/HIS „teilweise“. Entschieden: teilweise (Beobachtung offen).')
E('PROG-02', t='Ränge D–S, B+-Passivkapazität, Wirtschaft vor D', s='nicht umgesetzt', e=('zurückgestellt', 'Nutzer', 'bis E-Spielerfahrung'),
  r='Materialfaktor, D-Waffen ≈ ×1,4, Wirtschaft ≈ ×2,5, Skill-Rang S-B, Rare Defense', fo='E',
  x=[('E-Fachentscheidungen', 'recherche/AVERETH_263_E_RANK_FACHENTSCHEIDUNGEN.md')])
E('PROG-03', t='Rang-/Qualitätskalibrierung der Ausrüstung (F/E)', s='umgesetzt', e=('beschlossen', 'Nutzer', 'F-fine-Schild .198; E-Waffenwerte .263'),
  bz='f_shield_fine_def 5 (.198); e_weapon_values 20/25/31 (.263)', fo='–', c=['content/gear.json:672–680', 'src/v4/items.js:286'],
  k='REG „offen (F-exceptional 22 > E-exceptional 20)“, INV „teilweise“. Am Code entschieden: umgesetzt; der Rangbruch besteht seit .263 nicht mehr. Weiter reichende Variante „Umfassend“ gehört zu PROG-02.',
  si=['PROG-02'], x=[('E-Fachentscheidungen', 'recherche/AVERETH_263_E_RANK_FACHENTSCHEIDUNGEN.md')])
E('PROG-04', t='Organische Skills, Klassen, Passive und Evolution', s='umgesetzt', e=('beschlossen', 'Nutzer', 'Patch 9, .263'), fo='–', si=['ENT-03', 'ENT-04'])
E('PROG-05', t='Eigene Welteffektarten für Skills (über ability_world hinaus)', s='teilweise', e=('vorgeschlagen', 'Reviewer (Recherche 28.10.)', '„später eigenständig designen“'),
  bz='ability_world: Skill auf Ding/Hindernis mit Kosten und Prüfwurf (seit Patch 6)', r='typisierte kreative Welteffektarten (Licht, Barriere, Objekte bewegen, Wege öffnen); Aspekte ohne Enginewirkung',
  fo='G', c=['src/combat.js:783', 'src/engine.js:232', 'src/skills.js:86–89'])
E('PROG-07', t='Skill-Synergien und Elitefähigkeiten', s='ungeklärt', e=('vorgeschlagen', 'Katalog (141er)', 'nur Blockebene überliefert'), fo='E', si=['KAMPF-04'])
E('PROG-08', t='Tatenbuch: bedeutsame Taten als Entwicklungsbeleg', s='nicht umgesetzt', e=('gewünscht', 'Nutzer (Spielerfeedback)', 'seit 22.11. nicht geführt'),
  w='User04', fo='E', si=['MON-04', 'MON-06', 'TECH-02'])
E('PROG-09', t='E-Einstiege je Startstadt (Glassmere, Alderwatch, Ashbridge)', s='nicht umgesetzt', e=('zur Entscheidung', 'Nutzer', 'Kanonorte offen'), fo='E')
E('PROG-10', t='NPC-Wachstum: Statangleichung und Rare+', s='teilweise', e=('vorgeschlagen', 'Roadmap 21.11.', 'Rare+-Wachstum offen'),
  bz='Menschliche NPCs Basis 5, fünf Punkte je Level (.197)', r='Rare+-Wachstum, NPC-Lernvorhaben, Annahme von Klassen-/Passive-Angeboten', fo='C/E', si=['PARTY-05'])
# QUEST
E('QUEST-01', t='Neue Abenteuer- und Questfamilien (Aufklärung, Schutz, Rettung, Beschaffung/Bergung, organische Abenteuer)', s='nicht umgesetzt',
  e=('vorgeschlagen', 'Roadmap', 'Forschung D'), bz='Zielverben im Generator vorhanden', fo='D', si=['QUEST-09', 'QUEST-02'])
E('QUEST-02', t='Delivery/Escort-Angebote gezielt reaktivieren', s='teilweise', e=('zurückgestellt', 'Kanon', 'Kanon §0/§6: ruhend, nicht abgeschafft'),
  bz='Lieferung/Eskorte im Code erhalten, ruhend', r='neue Angebote', fo='D', c=['src/v4/runtime.js:778', 'src/v4/guild.js:720'])
E('QUEST-03', t='Überlappende Jagden und Spezialziele ohne Doppelcredit', s='nicht umgesetzt', e=('zurückgestellt', 'Kanon', 'Kanon §6 „vorerst keine“; Nutzerwunsch 30.10.'), fo='D')
E('QUEST-04', t='Dungeonvielfalt (Varianten, seltene Ereignisse, Resetvarianten)', s='teilweise', e=('vorgeschlagen', 'Roadmap', ''),
  bz='Abschnitte .190, Reset je Rang, Wanderbegegnung .167', l='Verzweigungen nur mit Kanonänderung (Kanon §7 D1a, ENT-30)', fo='D/G', si=['ENT-30'])
E('QUEST-05', t='Boardzusammensetzung, Qualitätsfilter, Folgetag', s='teilweise', e=('zur Entscheidung', 'Nutzer', '4+1 zur Diskussion; L1-Pflicht entfallen (Sandbox-Wunsch)'),
  w='User07', fo='D', si=['QUEST-08'])
E('QUEST-06', t='Board bei Ankunft erzeugen; Gerüchte als Auftragsinspiration', s='nicht umgesetzt', e=('vorgeschlagen', 'Katalog 04', ''), w='User18', fo='D',
  c=['src/v4/runtime.js:751–757 (Board nur beim Lesen)'])
E('QUEST-07', t='Dungeon-Cull-Credit mit Ortsbezug', s='umgesetzt', e=('beschlossen', 'Nutzer', 'Patch 8.3'), fo='–', c=['src/v4/guild.js:128'])
E('QUEST-08', t='Gildenboard-Grundsystem (Erfüllbarkeit, Fortschritt, READY/Abgabe, keine Trophäen, Tagesboard)', s='umgesetzt', e=('beschlossen', 'Nutzer', ''), fo='–')
E('QUEST-09', t='Höhere Aufträge: Pflicht-/optionale/alternative Meilensteine, alternative Lösungswege', s='teilweise', e=('vorgeschlagen', 'Roadmap', ''),
  bz='Proven-Aufträge .263', fo='D', si=['QUEST-01'])
E('QUEST-10', t='Board mit Weltbezug: kausale Folgeaufträge, regionale Identität', s='nicht umgesetzt', e=('vorgeschlagen', 'Katalog (141er)', ''), fo='D', si=['QUEST-06'])
E('QUEST-11', t='Living-Dungeon-Grundstruktur (System-Dungeon, Gate, Ebenen, Rangwarnung, sichere Rückwege)', s='umgesetzt', e=('beschlossen', 'Kanon', 'Kanon §7'), fo='–')
# HANDEL
E('HANDEL-01', t='Engine-Shops mit Katalog als Alternativentwurf; Standardsortiment', s='nicht umgesetzt', e=('zurückgestellt', 'Kanon', 'Kanon §2: separat zu entscheidender Alternativentwurf'),
  r='Designfragen D1–D6 des Fachplans', l='nie als Fallback für ungültige Belege (ENT-36)', fo='E', si=['ENT-36', 'HANDEL-06'],
  x=[('Fachplan Engine-Shops', 'patch_plans_10b/FACHPLAN_ENGINE_SHOPS.md')])
E('HANDEL-02', t='Bekannte Boards und Angebote ohne erneute Erzählung', s='teilweise', e=('beschlossen', 'Nutzer', 'Dopplung tolerieren (ENT-50)'),
  bz='strukturiertes Board im HUD, native Annahme/Handelsaktionen', r='erneutes Lesen ohne Erzählung; shop.read (Paket B)', fo='F', si=['ENT-50', 'TECH-15'])
E('HANDEL-03', t='Kleinzahlungen ohne zweite Bestätigung, Ausgabengrenze, Standardtavernen', s='teilweise', e=('gewünscht', 'Nutzer', 'Richtung bestätigt (Analyse .200 §9); Grenzen offen'),
  bz='#pay-Karte, Handels-HUD, Bett 24 h', fo='F', w='User08, User12', si=['HANDEL-07'])
E('HANDEL-04', t='Erstgebot direkt verbindlich; eine Preisquelle und Preistransparenz', s='nicht umgesetzt', e=('gewünscht', 'Nutzer (Spielerfeedback)', ''), w='User12', fo='F/D')
E('HANDEL-05', t='Mengenwahl: frei gemischte Mengen, Stapel, Teilmengen, Rest eines Angebots, Warenkorb über Angebote', s='teilweise', e=('vorgeschlagen', 'Fachplan Handels-HUD .207', 'P2-UX'),
  bz='Mengenwähler im Handels-HUD .207', r='Verhandeln übernimmt HUD-Teilmengen nicht; Rest/Warenkorb', fo='A', c=['src/ui_trade.js:49'])
E('HANDEL-06', t='Engine-Ankauf für Standardloot; native Kaufkarte', s='nicht umgesetzt', e=('zurückgestellt', 'Fachplan (Finanz)', '„später gesondert“'), fo='F', si=['HANDEL-01'])
E('HANDEL-07', t='Preis-/Planner-Belegpaket P1a–e/P1g, Rabattsperre mit geprüftem Betrag, pay ohne Verbliste (E-2), Schlaf nur mit Buchung (E-4)', s='nicht umgesetzt',
  e=('zurückgestellt', 'Nutzer', 'Stabilisierung .185: Z4/Z5 bewusst zurückgestellt; E-2 „nur bedingt ja“'), r='Belegpaket; Rabattsperre fällt heute durch übereinstimmendes agreed_cp',
  b='nur bei Handelsreibung in User21', fo='F', c=['src/v4/trade.js:123–124'],
  k='INV „ungeklärt“, HIS „zurückgestellt, nicht umgesetzt“. Quelle REVIEW_STABILIZATION_185 („bewusst zurückgestellten Z4/Z5“) und unveränderter Code: zurückgestellt.',
  x=[('Review Stabilisierung .185', 'patch_plans_10b/REVIEW_STABILIZATION_185_PRODUKTDIFF_GPT.md'), ('Opus-Gegenreview §5.3', 'recherche/ARCHITEKTUR_GEGENREVIEW_10B_OPUS55.md')])
E('HANDEL-08', t='Handwerk/Crafting aus Trophäen und Materialien', s='nicht umgesetzt', e=('zurückgestellt', 'Fachplan (Bossloot)', ''), fo='E')
# PLAN
E('PLAN-01', t='Mehrere Absichten in einer Nachricht zuverlässig umsetzen', s='nicht umgesetzt', e=('gewünscht', 'Nutzer (Spielerfeedback)', 'laut User12-Review „wichtigstes Signal“'),
  w='User12, User18', fo='User21')
E('PLAN-02', t='Smalltalk nicht als Mechanik deuten', s='nicht umgesetzt', e=('gewünscht', 'Nutzer (Spielerfeedback)', ''), w='User02, User12', fo='User21')
E('PLAN-03', t='G1: Planner-Regeln für fehlenden GO und Halt an der Schwelle', s='nicht umgesetzt', e=('zurückgestellt', 'Nutzer', '29.11.; Kostenfreigabe nötig'), fo='–',
  x=[('Phase 1 Planner', 'recherche/AVERETH_PHASE1_PLANNER_RAEUMLICHE_AUTORITAET.md')])
E('PLAN-04', t='Agency-Regel in der tatsächlich verwendeten Character Description', s='umgesetzt', e=('beschlossen', 'Nutzer', 'Richtung bestätigt (Analyse .200 §9)'), fo='–')
E('PLAN-05', t='Agency-Guard und Validierungsreste (P5/P6, Angriffsautorität als Quellentabelle, owner-Feld, Ablehnungsvertrag, Eröffnungslage, Suche am Ziel)', s='nicht umgesetzt',
  e=('vorgeschlagen', 'Reviewer (Fable/Opus/Claude)', 'Etappe F der Validierung nicht ausgeführt'), b='T2-Messung je Route', fo='F',
  x=[('Validierungsarchitektur .251', 'recherche/AVERETH_251_CLAUDE_VALIDIERUNGSARCHITEKTUR_ANALYSE_UND_PLAN.md')])
E('PLAN-06', t='Narratorfreiheit und tolerantere Weltfolgen statt Sonderfall-Validatoren', s='teilweise', e=('beschlossen', 'Nutzer', 'Kanon §1 ab .265; Claim + State .252'),
  r='weitere Routineautonomie (Mitgehen in Nebenräume, Fakten ohne Wortlautbeweis)', fo='A/C', si=['UI-09', 'UI-21'],
  k='INV „umgesetzt“ (Grundsatz), HIS „teilweise“ (Rest benannt). Entschieden: teilweise mit Besitzstand .252/.265.')
E('PLAN-07', t='Eine Ankunftsantwort je Schritt (A4)', s='nicht umgesetzt', e=('zurückgestellt', 'Nutzer', 'D4 (14.11.): nicht umgesetzt; „eine Modellprobe wert“'),
  b='Modellprobe mit Kostenfreigabe', fo='F',
  k='INV „verworfen“ (V-19), HIS/Rohsichtung „zurückgestellt“. Kanon §2: „nicht umgesetzt (D4)“, Architekturnotiz .190: „worth one model probe“ → zurückgestellt, nicht verworfen.',
  x=[('Kanon §2', KAN + '#2-zuständigkeiten-von-llm-und-engine')])
# UI
E('UI-01', t='Lesbares HUD, Kampf- und Skillanzeige, aktive Aufträge, Designsystem', s='umgesetzt', e=('beschlossen', 'Nutzer', 'UI E0–E10 .271–.276'), fo='–')
E('UI-02', t='Weltabgleich-/Speicherstatus mit Vortippen', s='umgesetzt', e=('beschlossen', 'Nutzer', '.203'), r='Ehrlichkeit der Anzeige in User21 beobachten', fo='A')
E('UI-03', t='Ereignis- und Systemkarten (Zugkarte, Quest bereit, Clear, Level-up, Tod)', s='teilweise', e=('beschlossen', 'Nutzer', ''),
  r='eigene Todeskarte CHARACTER DEAD', fo='A')
E('UI-04', t='Ziel- und Fokuszeile', s='umgesetzt', e=('beschlossen', 'Nutzer', ''), bz='Spielerziele per intent.set (GOALS im HUD), „Wege & Ziele“ .271',
  fo='–', c=['content/commands.json intent.set'], k='INV „teilweise“ (Rest: frei angeheftetes Ziel), REG „umgesetzt“. Spielerziele lassen sich seit intent.set festlegen → umgesetzt; Anheften per Klick wäre Komfort.')
E('UI-06', t='Schematische Dungeonkarte', s='umgesetzt', e=('beschlossen', 'Nutzer', 'E9 .274'), fo='–', si=['UI-I1', 'ENT-25'])
E('UI-07', t='Aktionsbereich, Entwürfe, typisierte Züge, Systemaktionen', s='umgesetzt', e=('beschlossen', 'Nutzer', 'E0–E10; ST-Quick-Replies ersetzt (ENT-17)'), fo='–', si=['TECH-15'])
E('UI-08', t='Rast, Warten und Reise als Systemweg', s='teilweise', e=('beschlossen', 'Nutzer', ''), bz='#rest, „Bis zum Abend“, #go, Wege & Ziele',
  r='allgemeiner #wait, modellfreier Rückweg, Rast am Reisehalt', l='kein Teleport (ENT-16)', fo='A/B')
E('UI-09', t='Vorschlagskarte „So übernehmen / Bearbeiten / Verwerfen“ statt Repairrunden; nachträgliches Ortswahlfeld', s='nicht umgesetzt',
  e=('vorgeschlagen', 'Reviewer (Analyse .200)', 'weitgehend durch Kanon §1 (.265) und Claim + State (.252) entschärft'), fo='A', si=['PLAN-06'])
E('UI-18', t='E11 grafische Charaktererstellung', s='nicht umgesetzt', e=('zurückgestellt', 'Nutzer', 'F10: optional, nicht beauftragt'), fo='A')
E('UI-19', t='Hintergrundbilder je Ort', s='umgesetzt', e=('beschlossen', 'Nutzer', 'E5'), fo='–')
E('UI-21', t='Welt-Swipe-Semantik: „letzte Antwort ersetzen“ vs. „anders erzählen“, sichtbarer Rücksprung', s='nicht umgesetzt', e=('zur Entscheidung', 'Nutzer', 'Analyse .200 §7/§9'), fo='A')
E('UI-22', t='.275/.276-Restpunkte (R3 C2–C14, R4 N1–N22, GPT-01–05, T6, Bildschirmleser/Zoom)', s='nicht umgesetzt', e=('zurückgestellt', 'Nutzer', 'nach Spieltest User21'), fo='A',
  x=[('Abnahme .276 §6', 'recherche/AVERETH_276_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md#6-verbleibende-beobachtungs--und-komfortpunkte')])
E('UI-23', t='Aktionsverzeichnis als Grundlage für UI-I1–I8; Turn-Inspector / Debug-Ansicht', s='teilweise', e=('vorgeschlagen', 'Reviewer (Gegenreview .275 §9)', ''),
  bz='#audit/#log', fo='A')
E('UI-24', t='Weitere typisierte Aktionen: Kampf als Vorrang-Panel (F3 b), Untersuchen, Suche, Verkauf, Registrierung, Engine-Angebote, Popup-Dialog', s='nicht umgesetzt',
  e=('zurückgestellt', 'Nutzer', 'F3 b: erst nach M2-Test bzw. bei Bedarf'), fo='A')
E('UI-25', t='Zielknöpfe bei mehrdeutigem Ziel', s='nicht umgesetzt', e=('vorgeschlagen', 'Reviewer (.262)', ''), fo='A')
E('UI-26', t='E-HUD: Gefahrenzeile, Rangaufstiegshinweis, Begleiterrang', s='teilweise', e=('beschlossen', 'Nutzer', '.263'), r='Hinweis „F-Gegner nur halbe XP“', fo='A/E')
E('UI-27', t='Gröbere Orts- und Dungeonanzeige (Schalter/Nischen als Szenendetail)', s='nicht umgesetzt', e=('zurückgestellt', 'Reviewer (Analyse .200)', 'kein Orts-/Dungeonumbau'), fo='A')
# TECH
E('TECH-01', t='Modellaufrufe, Latenz und Kosten je Handlung messen und senken', s='teilweise', e=('beschlossen', 'Nutzer', 'fortlaufend; Forschung F'), fo='F')
E('TECH-02', t='Gegner-Lebenszyklus und kompakte Zählung', s='nicht umgesetzt', e=('zurückgestellt', 'Roadmap', 'nur bei gemessenem Wachstum; Migrationssorge seit 30.11. entfallen'), fo='F', si=['PROG-08'])
E('TECH-03', t='Altpfad-Rückbau (Ruleset 1, V3/V4-A, Pfad A, Privatquest-Reste) und Entflechtung world.js', s='nicht umgesetzt', e=('zurückgestellt', 'Roadmap', 'nach Nutzungskarte; seit 30.11. neu abzuwägen'),
  r='192 Ruleset-Weichen in 28 Dateien; vom C-Pfad mitbenutzte Altmodule; Testfixtures', l='gemeinsam genutzte Funktionen nicht als Legacy entfernen (Kanon §0)', fo='F',
  x=[('Beleg 03 §3 (HIS)', P_HISDIR + '/03_GEGENPROBEN_LINKS_AUFFINDBARKEIT_LEGACY.md#3-umfang-der-altformat-pfade-im-produktcode-276')])
E('TECH-04', t='Explorative Architekturvergleiche (Gen4, Resolver, Craft, dynamischer GM)', s='umgesetzt', e=('beschlossen', 'Nutzer', 'als isolierte Versuche; Produktpfad archiviert (ENT-15)'),
  r='weitere Vergleiche nur als ausdrücklicher Auftrag', fo='F', si=['ENT-15'],
  k='INV „teilweise“, REG „erforscht/ersetzt“, HIS „ersetzt“. Entschieden: als Forschung umgesetzt, als Produktpfad archiviert (ENT-15).')
E('TECH-05', t='Kontext- und Tokenökonomie: Promptpflege, Kontextverdichtung, T7, Fold-Messung', s='teilweise', e=('zurückgestellt', 'Roadmap', 'bis belegter Engpass; Forschung F'), fo='F', si=['NPC-10'])
E('TECH-06', t='Extractor-Skip / Combat-Extractor-lite / kompakter X-Output', s='nicht umgesetzt', e=('vorgeschlagen', 'Reviewer', 'nur kontrollierter Versuch mit Nutzerzustimmung'),
  fo='F', si=['ENT-27'])
E('TECH-07', t='Provider-Caching A/B', s='umgesetzt', e=('beschlossen', 'Nutzer', 'erforscht .203'), r='Ergebnis in Forschung F weiterführen', fo='F')
E('TECH-08', t='Alte Einzelbefunde ohne Folgebeleg (Batch28-Objektidentität, K02-Promptregel, Finanz-Audit §11-2/3/5)', s='ungeklärt',
  e=('zur Entscheidung', 'Nutzer', 'schließen oder bis zur Reproduktion offen halten'), b='Testfall in natürlichem Lauf', fo='–')
E('TECH-09', t='Wartezeitziele je Zugart (20/30/40/< 60 s)', s='nicht umgesetzt', e=('gewünscht', 'Nutzer (Spielerfeedback)', 'unverbindliches Ziel, keine SLA'), w='User07, User12', fo='F',
  si=['ENT-51'])
E('TECH-10', t='Vergleichstest mit anderer KI-RPG-Plattform', s='nicht umgesetzt', e=('vorgeschlagen', 'Reviewer (Recherche 28.10.)', 'optional'), fo='F')
E('TECH-11', t='Modell-/Schema-Experimente: kleineres Modell je Rolle, Ausgabeschema, Antwortlänge/Reasoning, Zusammenlegung von Aufrufen', s='nicht umgesetzt',
  e=('vorgeschlagen', 'Reviewer', 'optional A/B; Ein-Aufruf-Variante von Claude nicht empfohlen'), ew=['Claude (.261): Narration und Deltas in einem Aufruf nicht empfohlen'], fo='F')
E('TECH-12', t='Eigenständige Anwendung statt ST-Erweiterung', s='nicht umgesetzt', e=('zurückgestellt', 'Reviewer (Claude .261)', '„allenfalls, wenn ST-Grenzen real stören“'), fo='–')
E('TECH-13', t='AGENTS.md für Content-Arbeit mit Coding-Agents', s='nicht umgesetzt', e=('vorgeschlagen', 'Reviewer (Craft-Recherche)', ''), fo='–')
E('TECH-14', t='Architektur- und Gerüstgrundsätze (bindender Zustand, Endzustände, Fakten vs. Behauptungen, Spielerwissen)', s='umgesetzt', e=('beschlossen', 'Kanon', 'Kanon §2'), fo='–')
E('TECH-15', t='Modellfreie Systemansichten und -aktionen (Panels, F2-Systemaktionen)', s='teilweise', e=('beschlossen', 'Nutzer', 'F2 .273'),
  bz='#-Befehle, Panels ohne LLM, F2-Verwaltungsaktionen', r='weitere sichere Fastpaths', fo='F', c=['src/v4/native_actions.js'], si=['HANDEL-02', 'UI-07'])
E('TECH-16', t='Architektur-Restarbeiten: Chatspeicher-Diät, Langzeitlauf > 300 Nachrichten, Katalog-Skalierungstest, Invarianten-Prüfer', s='nicht umgesetzt',
  e=('zurückgestellt', 'Reviewer (Claude .261)', ''), fo='F', x=[('Gesamtarchitektur .261', 'recherche/AVERETH_261_GESAMTARCHITEKTUR_EFFIZIENZ_UND_BETA_REIFE_CLAUDE.md')])
E('TECH-17', t='Technik-Beobachtungsfälle: eng gehaltene Parser, Inventarverbrauch aus Prosa, „Stale origin“, Zitatfilter am Dungeoneintritt, ST-Generationstyp loggen, Runner no_result', s='nicht umgesetzt',
  e=('zurückgestellt', 'Reviewer', 'nur bei Wiederholung'), fo='F')
# PROZ
E('PROZ-01', t='Natürliche Langzeittests und Spielgefühl-Metriken', s='teilweise', e=('beschlossen', 'Nutzer', 'Arbeitsweise; Metriken nicht als Werkzeug'),
  r='„unsichtbare Wände“ je 100 Eingaben, 5-Gramm-/Motivwiederholung, Zeit je Handlung', fo='F/User21', si=['ENT-53'])
E('PROZ-02', t='QS-Praxis (Golden-/Replaytests, Regressionen, Livetests)', s='umgesetzt', e=('beschlossen', 'Nutzer', 'seit 30.11. ohne Pflicht zu historischen Kampagnen (ENT-54)'), fo='–')
E('PROZ-03', t='R3a: echte Narrationsprobe mit Modell', s='nicht umgesetzt', e=('zurückgestellt', 'Nutzer', 'gesonderte Kostenfreigabe'), fo='A')
E('PROZ-04', t='Weitere Prüfarten: kreative Freiheit, abgelehnte Deltas, Latenz/Promptwachstum je Release', s='teilweise', e=('vorgeschlagen', 'Katalog (141er)', ''), fo='F')
# UI-I1–I8 (wortgleich aus 04; Status hier ergänzt)
UI_I = {'UI-I1': ('nicht umgesetzt', 'Dungeonkarte vorhanden (UI-06)', ''), 'UI-I2': ('teilweise', '#journal, #quests', 'erweitertes Journal'),
        'UI-I3': ('teilweise', '#npc, Personenkarten mit Spielerwissen', 'Verzeichnis; Korrektur siehe NPC-08'), 'UI-I4': ('nicht umgesetzt', '', ''),
        'UI-I5': ('teilweise', 'Grundvergleich im Inventar', 'erweiterter Vergleich'), 'UI-I6': ('nicht umgesetzt', '', 'F4 b/c Ausblendoption'),
        'UI-I7': ('nicht umgesetzt', '', ''), 'UI-I8': ('nicht umgesetzt', '', '')}
for line in cat04.splitlines():
    m = re.match(r'^\| (UI-I\d) \| (.*?) \| (.*) \|$', line)
    if m:
        st, bz, r = UI_I[m.group(1)]
        S[m.group(1)] = dict(t=m.group(2), nutzen=m.group(3), s=st, e=('vorgeschlagen', 'Nutzer (Ideenvorrat 30.11.)', 'Erweiterungsidee, kein Implementierungsauftrag'),
                             bz=bz, r=r, fo='A', x=[('04 UI-Ideenvorrat (vor Umstellung)', 'https://github.com/Mango1331/Claude-AI-RPG-Game/blob/b60b07c/04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md#ui-ideenvorrat-nach-275-30112026')])
S['UI-I3']['si'] = ['NPC-08']; S['UI-I4']['l'] = 'Spieleransicht erworbenen Wissens, keine Arten-Inhaltsdatenbank (ENT-22)'; S['UI-I4']['si'] = ['ENT-22']
S['UI-I1']['si'] = ['UI-06']; S['UI-I6']['si'] = ['UI-23']
assert all(f'UI-I{i}' in S for i in range(1, 9))

# ---------------------------------------------------------------- Entscheidungen
DEC = []
def DE(i, titel, art, entscheider, gueltig, grund, aliase, seit='', reakt='', siehe=(), x=()):
    DEC.append(dict(id=i, titel=titel, art=art, entscheider=entscheider, gueltig=gueltig, grund=grund, aliase=list(aliase), seit=seit,
                    reaktivierung=reakt, siehe=list(siehe), x=list(x)))
DE('ENT-01', 'Harte Traglast, Waffenhaltbarkeit, Hunger/Durst', 'verworfen', 'Kanon', 'gilt', 'bürokratisch, kein Spielwert (141er 118–130; Kanon §4/§10)', ['INV:V-02', 'INV:V-03', 'INV:V-04', 'REG:VERW-01', 'HIS:EV-02'])
DE('ENT-02', 'Geskriptete Kampagne, Pflicht-Hauptquest, starres Dungeon-Drehbuch', 'verworfen', 'Kanon', 'gilt', 'freie High-Fantasy-Entwicklung (Kanon §7/§10)', ['INV:V-05', 'REG:VERW-02', 'HIS:EV-03'])
DE('ENT-03', 'Feste spätere Skill- und Klassenbäume', 'verworfen', 'Kanon', 'gilt', 'organische Entwicklung (Kanon §8)', ['REG:VERW-03', 'HIS:EV-04'], siehe=['ENT-04', 'PROG-04'])
DE('ENT-04', '#71 Umstellung der Startklassen', 'ersetzt', 'Nutzer', 'gilt',
   '21.10. als isolierte Katalogidee „ignorieren“; am 22.10. durch die Nutzerentscheidung zu Patch 9 ersetzt: drei Startklassen Warrior/Mage/Rogue (.33–.35). Die frühere Ablehnung ist nur noch Entscheidungsgeschichte; die 33er-Liste (04.11.) nennt #71 fälschlich weiter „verworfen“.',
   ['INV:V-01', 'HIS:EV-01', 'REG:PROG-06'], seit='22.10.2026 / .33', siehe=['PROG-04', 'ENT-03'],
   x=[('Klärung 22.10.', 'https://github.com/Mango1331/Claude-AI-RPG-Game/commit/91d2f47f8a74e5cc3065445c81f78b5f272a4745'), ('Kanon §8', KAN + '#8-welt-lore-und-organische-klassen')])
DE('ENT-05', 'PC-Level-Skalierung von NPCs, Monstern und Boards', 'verworfen', 'Kanon', 'gilt', 'Stärke folgt Ort/Population (Kanon §5/§10)', ['REG:VERW-04', 'HIS:EV-18'])
DE('ENT-06', 'Formale Privatquests, Arbeitsnachweise, Trophäen', 'verworfen', 'Kanon', 'gilt', 'nur Gildenquests formal (Kanon §4/§6)', ['REG:VERW-05', 'HIS:EV-16'])
DE('ENT-07', 'Pflichtmenüs, Autopilot-PC, Pflicht-Continues, Bestätigung jeder unsicheren Weltfolge', 'verworfen', 'Kanon', 'gilt', 'Spielerhoheit und Tempo (Kanon §1/§10)', ['REG:VERW-06', 'HIS:EV-17'])
DE('ENT-08', 'Laufende LLM-Agenten, NPC-Vollsimulation, zweite Zustands-/Memorybank, Vektor-DB als Pflicht', 'verworfen', 'Kanon + Reviewerkonsens', 'gilt',
   'eine Zustandsquelle aus dem Eventlog; Kosten und Integrität', ['INV:V-12', 'REG:VERW-07', 'HIS:EV-11', 'HIS:EV-19'], siehe=['ENT-09'])
DE('ENT-09', 'Beziehungs-/Sympathiepunkte, automatische Zuneigung aus Flirt', 'verworfen', 'Kanon', 'gilt', 'E3-Entscheidung D2 (Kanon §3)', ['INV:V-14', 'HIS:EV-15'], siehe=['NPC-04', 'NPC-12'])
DE('ENT-10', 'Persistentes turn.mode-Feld / großes Router-Framework', 'verworfen', 'Reviewer (Konsens 21.10.)', 'gilt', 'abgeleitete Ausführungsprofile genügen', ['INV:V-07', 'REG:VERW-08', 'HIS:EV-06'])
DE('ENT-11', 'Starrer Narrator-Längen-Cap (150 Wörter)', 'verworfen', 'Reviewer (Konsens 21.10.)', 'gilt', 'Richtwerte statt Cap', ['INV:V-06', 'REG:VERW-09', 'HIS:EV-05'])
DE('ENT-12', 'Kostenlose Rettung beim PC-Tod; Wiederbelebung, Downed-Zustand, Ersatzheld', 'verworfen', 'Nutzer (bestätigt)', 'gilt', 'Systemkarte und Swipe genügen', ['REG:VERW-10', 'HIS:EV-08'])
DE('ENT-13', 'PULSE nach Zeitexposition, Hybrid, λ-Zeitrate; Reisegate ausweiten', 'verworfen', 'Nutzer', 'gilt', 'nachrichtenbasiertes PULSE (Nutzer 04.11.); λ-Modell durch Paket C ersetzt',
   ['INV:V-20', 'INV:V-21', 'REG:VERW-11', 'HIS:EV-12'], seit='04.11.2026')
DE('ENT-14', 'Eigenständiger ROAD-AHEAD-Encounterwurf', 'ersetzt', 'Nutzer', 'gilt', 'durch das eine PULSE-Fenster ersetzt (04.11.)', ['REG:VERW-12', 'HIS:EV-13'], siehe=['WELT-02'])
DE('ENT-15', 'Dynamischer GM / Architekturalpha, Hybrid B/C1 als Produktpfad', 'archiviert', 'Nutzer', 'gilt', 'als Produktpfad nicht weiterverfolgt (17.11.)', ['INV:V-15', 'REG:VERW-13', 'HIS:EV-21'], siehe=['TECH-04'])
DE('ENT-16', 'Teleport bzw. universelle Schnellreise', 'verworfen', 'Kanon', 'gilt', 'kompakte bekannte Wege statt Teleport (Kanon §7)', ['REG:VERW-14', 'HIS:EV-23'], siehe=['UI-08'])
DE('ENT-17', 'TTS, Bildgenerierung im Zug, Function Calling, ST-Quick-Replies, modellbefüllte Tracker, Spielerwürfe per Knopf', 'verworfen', 'Nutzer (TTS 29.11.) / Analyse', 'gilt',
   'Quick Replies durch eigenen Aktionsbereich ersetzt', ['INV:V-23', 'INV:V-24', 'REG:VERW-15', 'REG:UI-20', 'HIS:EV-22'], siehe=['UI-07'])
DE('ENT-18', 'User15-D2 (P2-Regel für Basic Attack)', 'verworfen', 'Nutzer', 'gilt', 'bestehende Kostenreduktion bleibt', ['INV:V-16', 'REG:VERW-16', 'HIS:EV-20'])
DE('ENT-19', 'Gegner-Intent jeden Zug als Großumbau', 'verworfen', 'Reviewer (Konsens 21.10.)', 'gilt', 'nur starke Angriffe ankündigen (KAMPF-04)', ['INV:V-10', 'REG:VERW-17', 'HIS:EV-07'], siehe=['KAMPF-04'])
DE('ENT-20', 'Gerüchte-Stufenabstieg, globaler Ruf, Story Sifting als gebuchter Thread', 'verworfen', 'Reviewer (Korrektur 28.10.)', 'gilt', 'nur Quellenwissen und Erzählhinweise', ['REG:VERW-18'], siehe=['WELT-05', 'WELT-06'])
DE('ENT-21', 'Planner abschaffen, Rollen zusammenlegen, Ein-Agent mit Tool-Calls, DB statt Event-Sourcing, zweiter Prosa-Pass; weitere Validierungs-/Architekturausschlüsse', 'verworfen',
   'Reviewer (.251/.261)', 'gilt', 'verschiebt Fehlerklassen, verliert Autorität', ['INV:V-30', 'REG:VERW-19'])
DE('ENT-22', 'Großes Arten-Bestiarium als Inhaltsdatenbank (M-A), LLM-Statblock je Art, Ökosimulation, Moral-/Temperamentzahl, Lootbox-Mechanik, Nemesis', 'verworfen',
   'Reviewer (Monsteranalyse) / Kanon (Temperamentloops)', 'gilt', 'Ankermodell genügt. Abgrenzung: UI-I4 ist eine Spieleransicht erworbenen Wissens, keine Artendatenbank.',
   ['INV:V-28', 'REG:VERW-20', 'HIS:EV-30'], siehe=['UI-I4'])
DE('ENT-23', 'Endliche Händlerlager, Bank, Kredit, Tausch, NPC-Börsen, Marktsimulation als Reparatur', 'verworfen', 'Fachplan / Reviewer', 'gilt', 'Nichtziel des Handelsdesigns',
   ['REG:VERW-21', 'HIS:EV-27'])
DE('ENT-24', '„Engine bucht zuerst“: Vorabbuchung, Umkehr der Ankunftsregel, Ankunft vor Erzählung', 'verworfen', 'Nutzer', 'gilt',
   'Architektur A bleibt (29.11.)', ['INV:V-25', 'REG:VERW-22', 'HIS:EV-34'], seit='29.11.2026', reakt='nur bei ≥ 3 Verlusten je 100 GO')
DE('ENT-25', 'Layout B, Engine-Tag für Ortsfunktionen (F7 c), räumliche Dungeonkarte (F8 b), Anker/Haltung auf Personenkarten (F9 b/c)', 'verworfen', 'Nutzer', 'gilt',
   'Nutzer wählte jeweils Variante a (D1, F1–F12)', ['INV:V-22', 'INV:V-26', 'INV:V-27', 'REG:VERW-23', 'HIS:EV-35'], siehe=['ENT-46'])
DE('ENT-26', 'Persistenter, replay-riskanter Fold-Cache', 'verworfen', 'Reviewer', 'gilt', 'höchstens kurzlebiger Cache', ['INV:V-08', 'HIS:EV-09'])
DE('ENT-27', 'Combat-Extractor-lite per Dialog-/Großbuchstabenheuristik', 'verworfen', 'Reviewer', 'gilt', 'Methode verworfen; Experiment selbst offen (TECH-06)', ['INV:V-09', 'HIS:EV-10'], siehe=['TECH-06'])
DE('ENT-28', 'Globale Temperamentmaschine / Fluchtloops', 'verworfen', 'Kanon', 'gilt', 'Temperament als Neigung (Kanon §10)', ['INV:V-11', 'HIS:EV-24'])
DE('ENT-29', 'Katalog unerwünschter Auswüchse', 'ausgeschlossen', 'Kanon', 'gilt', 'Kanon §10 als Grundsatzliste', ['INV:V-13'])
DE('ENT-30', 'Dungeon-Seitenkammern und Schleifen (D1a)', 'ausgeschlossen', 'Nutzer', 'gilt', 'Living Dungeons als lineare Abschnittsfolge (14.11., Kanon §7)', ['INV:V-17'], siehe=['QUEST-04'])
DE('ENT-31', 'Bedingtes Mitgehen (D2 .190)', 'ausgeschlossen', 'Nutzer', 'gilt', '„Ich folge ihr“ ist GO (Kanon §2)', ['INV:V-18'])
DE('ENT-32', 'Party-Ausschlüsse (Verträge reparieren, Default-Ja/Nein, XP an Anwesende, Gruppeninventar, Loyalitätsdatenbank, Agency lockern)', 'ausgeschlossen', 'Nutzer', 'gilt',
   'natürliche Kooperation (D1–D12)', ['INV:V-29', 'HIS:EV-31'])
DE('ENT-33', 'Balance ohne Datenbeleg (pauschaler Bossbuff, Rüstungsnerf, Rüstungsgewicht)', 'verworfen', 'Reviewer / Arbeitsweise', 'gilt', 'nur mit Messbefund', ['INV:V-31'], siehe=['MON-04'])
DE('ENT-34', 'Nicht gewählte E-Rang-Varianten', 'ersetzt', 'Nutzer', 'gilt', 'E-Fachentscheidungen .263', ['INV:V-32'])
DE('ENT-35', 'PULSE-Frequenzhebel ohne Beleg', 'verworfen', 'Reviewer', 'gilt', 'Änderungen nur nach natürlichen Daten', ['INV:V-33'], siehe=['WELT-15'])
DE('ENT-36', 'Engine-Shop als Notfallback; Shopangebote über canon:true; Pflicht-Verhandlungsphase', 'verworfen', 'Fachplan / Reviewer', 'gilt', 'keine Fallbackbuchung ungültiger Belege',
   ['INV:V-34', 'HIS:EV-14'], siehe=['HANDEL-01'])
DE('ENT-37', 'Stille Teilbuchung der Bewegung bei Angriff mit Annäherung', 'verworfen', 'Fachplan .192', 'gilt', 'keine verdeckte Buchung', ['INV:V-35'], siehe=['KAMPF-12'])
DE('ENT-38', 'Satzparser und neue Sonderwortlisten für Bewegung', 'verworfen', 'Arbeitsweise', 'gilt', 'keine Wortlisten für Einzelfälle', ['INV:V-36'])
DE('ENT-39', 'Stealth-Ressource, Geräuschtabelle, Observer-KI, Dauerstealth', 'ausgeschlossen', 'Fachplan', 'gilt', 'S1 eng; S2 offen (KAMPF-08)', ['INV:V-37', 'HIS:EV-29'], siehe=['KAMPF-08'])
DE('ENT-40', 'Separater Attributpunkte-Editor', 'ersetzt', 'Nutzer', 'gilt',
   'User18: separates HUD unnötig; .267 entfernte den Editor (AP8). Die integrierte Verteilfläche im Charakterbereich (E8, .274) war Bestandteil des vom Nutzer am 29.11. beauftragten UI-Masterplans E0–E10 – kein Verstoß gegen eine Nutzerentscheidung. Ob die integrierte Darstellung dauerhaft bleibt, wird nach User21 entschieden.',
   ['INV:V-38'], seit='.267 / .274', reakt='Entscheidung nach User21',
   x=[('Abnahme .267', 'recherche/AVERETH_267_USER18_KONSOLIDIERUNG_ABNAHME.md'), ('UI-Masterplan E8', 'recherche/AVERETH_UI_MASTERPLAN_UND_IMPLEMENTIERUNGSETAPPEN.md')])
DE('ENT-41', 'Zahlungen: Bagatellschwelle, „alles bestätigen“, Bestätigung per Worten oder zweitem pay, Geschenkdeckel, Betragsduplikatsperre, weitere Verbmuster', 'verworfen',
   'Fachplan / Reviewer', 'gilt', 'natives #pay <ID> (.144)', ['HIS:EV-25'], siehe=['HANDEL-03'])
DE('ENT-42', 'Preise aus Prosa errechnen (Bündel/Stück, Teilpreise), Ankauf über value_cp', 'verworfen', 'Kanon', 'gilt', 'Endsumme für das Los (Kanon §2)', ['HIS:EV-26'])
DE('ENT-43', 'Kampf: Main + Minor + Gratisschritt, Main→Minor-Tausch, Aktionsart aus Tags/LLM, AP-Pool/Geländesystem, Prozent-Siegchancen, garantierte Flucht', 'verworfen',
   'Fachplan', 'gilt', 'Kanon §5', ['HIS:EV-28'], siehe=['KAMPF-01'])
DE('ENT-44', 'PULSE-Umsetzungsvarianten (Wurf in playerTurnV4, Wandergegner-Spawner, wandernder Guard, Rast voll buchen und zurücknehmen, Commit nach Extraktion, 5–8-Nachrichten-Takt, Chancen nach Modellurteil)',
   'verworfen', 'Fachplan / Reviewer', 'gilt', 'PULSE-Pläne 07.–15.11.', ['HIS:EV-32'], siehe=['WELT-01'])
DE('ENT-45', 'Technik: pauschal höheres Tokenbudget, Auto-Respawn, automatische Reparatur alter Saves, reichsweites Kill-Zählen, X parallel oder auslassen, Selbsthosting', 'verworfen',
   'Diverse Reviewer', 'gilt', 'keine Migrationspflicht (Kanon §0)', ['HIS:EV-36'])
DE('ENT-46', 'Bedienung .200: isolierter Skill-Button, Menüs je Halbsatz, Sequenzeditoren, Pflichtcheckbox, typisierter Gesprächsbefehl, Lernen als Systemaktion, Zeitreise-/Reroll-Editor',
   'verworfen', 'Analyse .200 / UI-Entscheidungen', 'gilt', 'Layout A und Aktionsbereich', [], siehe=['ENT-25', 'UI-07'])
DE('ENT-47', 'PULSE-Zählweise: relative globale Serie → additive Chance mit Bereichszählern', 'festgelegt', 'Nutzer', 'gilt',
   'Am 07.11. wurden getrennte Zähler und absoluter Bonus im Umsetzungsplan verworfen; am 29.11. beschloss der Nutzer für .269 die additive Chance außerhalb von Dungeons (Grundwert 3 + Rahmen + Abend/Nacht bei Reise/Wildnis + 1 je Fehlwurf bis 10, Kappe 40 %) mit getrennten Zählbereichen. Dungeons behalten die relative Serie. Die Ablehnung vom 07.11. ist Entscheidungsgeschichte.',
   [], seit='29.11.2026 / .269', siehe=['WELT-01', 'WELT-15'],
   x=[('Abnahme .269', 'recherche/AVERETH_269_USER19_PULSE_KONTINUITAET_ABNAHME.md'), ('Kanon §8', KAN + '#8-welt-lore-und-organische-klassen')])
FEST = [('ENT-48', 'FEST-01', 'XP ist nicht zu wenig; kein Farmnerf ohne Beschluss', 'Nutzer (Spielerfeedback User01)'),
        ('ENT-49', 'FEST-02', 'CLARIFY statt Narrator-Token bei Unklarheit beibehalten', 'Nutzer (Spielerfeedback User01)'),
        ('ENT-50', 'FEST-03', 'Board-Dopplung durch den Narrator tolerieren, solange keine relevante Zeit verloren geht', 'Nutzer (Spielerfeedback User07)'),
        ('ENT-51', 'FEST-04', 'Keine Mikrooptimierung für wenige Tokens; Streaming ist keine Wartezeitlösung', 'Nutzer (Spielerfeedback User07)'),
        ('ENT-52', 'FEST-05', 'Paraphrase der Spielerrede: beobachten', 'Nutzer (Spielerfeedback User12)'),
        ('ENT-53', 'FEST-06', 'Abnahme über natürliche Spielfolgen statt nur grüner Einzeltests', 'Arbeitsweise (01)'),
        ('ENT-54', 'FEST-07', 'Spielstände nur innerhalb eines Builds bis zur Beta', 'Nutzer (30.11.)'),
        ('ENT-55', 'FEST-08', 'Keine eigene Smartphone-/Touch-Optimierung', 'Nutzer (F11)')]
for eid, fid, titel, wer in FEST:
    DE(eid, titel, 'festgelegt', wer, 'gilt', f"{D_DEC[fid][1]}; Quelle laut Bericht D: {D_DEC[fid][2]}", [f'REG:{fid}'])
DE('ENT-56', 'Uhr als Drehbuch; LLM-Bewerter als Abnahmekriterium; Tagespläne als Engine-Zustand', 'verworfen', 'Reviewer (Recherche 28.10., GPT .251)', 'gilt',
   'Reviewereinwand, keine Nutzerentscheidung', ['HIS:EV-33'], siehe=['WELT-04', 'NPC-07', 'ENT-20'])

# ---------------------------------------------------------------- Einträge zusammenbauen
DOM = {'WELT': 'Welt, PULSE und Orte', 'NPC': 'NPC-Gedächtnis und Beziehungen', 'PARTY': 'Party und Begleiter', 'KAMPF': 'Kampf und Aktionen',
       'MON': 'Monster und Beute', 'PROG': 'Progression und Ränge', 'QUEST': 'Aufträge und Dungeons', 'HANDEL': 'Handel und Zahlungen',
       'PLAN': 'Planner, Validierung und Spielerhoheit', 'UI': 'Bedienung und Anzeige', 'TECH': 'Technik und Performance', 'PROZ': 'Prozess und Qualitätssicherung'}
REG_ALIAS = {k: k for k in D_ROWS}
REG_ALIAS.update({'NPC-01': 'PROZ-01', 'NPC-09': 'UI-I3', 'UI-05': 'UI-I2', 'UI-20': 'ENT-17', 'PROG-06': 'ENT-04'})
REG_ALIAS.pop('UI-I1', None)
STILL = {'NPC-01': 'PROZ-01', 'NPC-09': 'UI-I3', 'UI-05': 'UI-I2', 'UI-20': 'ENT-17', 'PROG-06': 'ENT-04'}

entries = {}
for cid, sp in S.items():
    dom = 'UI' if cid.startswith('UI-I') else cid.split('-')[0]
    e = dict(id=cid, domaene=dom, titel=sp['t'], status=sp['s'],
             entscheidung=dict(stand=sp['e'][0], durch=sp['e'][1], hinweis=sp['e'][2]),
             besitzstand=sp.get('bz', ''), rest=sp.get('r', ''), bedingung=sp.get('b', ''), leitplanke=sp.get('l', ''),
             einwaende=sp.get('ew', []), spielerwunsch=sp.get('w', ''), forschung=sp.get('fo', '–'), codebelege=sp.get('c', []),
             siehe=sp.get('si', []), klassifikation=sp.get('k', ''), kennungen=[], aliase=[], belege=[])
    if 'nutzen' in sp: e['nutzen'] = sp['nutzen']
    for t, z in sp.get('x', []): e['belege'].append([t, z])
    entries[cid] = e
# Aliase und Inhalte aus INV
for bid, cid in BMAP.items():
    b = INV_E[bid]; e = entries[cid]
    e['aliase'].append('INV:' + bid)
    for f_inv, f_new in (('umgesetzt', 'besitzstand'), ('rest', 'rest'), ('gate', 'bedingung'), ('leitplanke', 'leitplanke')):
        v = (b.get(f_inv) or '').strip()
        if v and v not in e[f_new]:
            e[f_new] = (e[f_new] + '; ' if e[f_new] else '') + v
    for bl in parse_links(b['belege'], P_INVDIR):
        if bl not in e['belege']: e['belege'].append(bl)
    for k in b['kennungen']:
        target = HKOV.get(k, cid)
        assert target in entries, (k, target)
        entries[target]['kennungen'].append(k)
for k, cid in HKOV.items():
    assert cid in entries, (k, cid)
# REG-Aliase und -Beleg
for rid, cid in REG_ALIAS.items():
    if cid.startswith('ENT-'): continue
    e = entries[cid]; e['aliase'].append('REG:' + rid)
    dom = rid.split('-')[0]
    e['belege'].append([f'Bericht D §3 ({rid})', P_REG + '#' + REG_SEC[dom]])
    cells = D_ROWS.get(rid)
    if cells and len(cells) > 2 and cells[2] and cells[2] != '–':
        e.setdefault('quellen_d', cells[2])
# HIS-Aliase
for hid, cid in HMAP.items():
    entries[cid]['aliase'].append('HIS:' + hid)
    bl = ['Bericht HIS §4 (' + hid + ')', P_HIS + '#' + HIS_SEC]
    if bl not in entries[cid]['belege']: entries[cid]['belege'].append(bl)
# Entscheidungen: Kennungen aus INV, Belege
for d in DEC:
    d['kennungen'] = []; d['belege'] = [[t, z] for t, z in d.pop('x')]
    for a in d['aliase']:
        src, _, oid = a.partition(':')
        if src == 'INV':
            v = INV_D.get(oid) or INV_E.get(oid)
            for k in v['kennungen']: d['kennungen'].append(k)
            for bl in parse_links(v['belege'], P_INVDIR):
                if bl not in d['belege']: d['belege'].append(bl)
        elif src == 'REG':
            d['belege'].append([f'Bericht D §4 ({oid})', P_REG + '#4-entscheidungsgedächtnis-verworfen-ersetzt-festgelegt'])
        elif src == 'HIS':
            d['belege'].append([f'Bericht HIS §5 ({oid})', P_HIS + '#51-verworfene-und-ersetzte-ansätze'])
    if not d['belege']:
        d['belege'].append(['Bericht HIS §5', P_HIS + '#5-entscheidungsgedächtnis'])
# INV-Entscheidung V-19 (A4) ist im Register eine zurückgestellte Idee
v19 = INV_D['V-19']; entries['PLAN-07']['aliase'].append('INV:V-19'); entries['PLAN-07']['kennungen'] += v19['kennungen']
for bl in parse_links(v19['belege'], P_INVDIR): entries['PLAN-07']['belege'].append(bl)
# fehlende Belege: Hauptberichte
for e in entries.values():
    if not e['belege']:
        e['belege'].append(['Bericht D §3', P_REG + '#' + REG_SEC.get(e['domaene'], '3-kompakte-aktuelle-übersicht--kanonisches-register-entwurf')])

# ---------------------------------------------------------------- Register schreiben
def sort_key(i):
    m = re.match(r'([A-Z]+)-(I?)(\d+)', i)
    order = list(DOM)
    return (order.index(m.group(1)) if m.group(1) in order else 99, m.group(2), int(m.group(3)))
reg = {
    'meta': {'stand': '2026-11-30', 'produkt': 'd2a4ba580d5c4f5113994746bf5f48b801e61443', 'ursprung': 'Zusammenführung der drei H-Berichte (INV, REG, HIS) am 30.11.2026',
             'hinweis': 'Einzige gepflegte Quelle für Ideen, Umsetzungs- und Entscheidungsstand. Keine Implementierungsfreigabe.'},
    'status_vokabular': {
        'umgesetzt': 'Kern im Produkt belegt (Code oder Kanon mit Abnahme). Natürliche Bewährung ist damit nicht behauptet.',
        'teilweise': 'Ein Teil ist umgesetzt; Besitzstand und offener Rest sind benannt.',
        'nicht umgesetzt': 'Im Produkt nicht vorhanden.',
        'ungeklärt': 'Aus Quellen und Code nicht sicher bestimmbar; nicht geraten.'},
    'entscheidung_vokabular': {
        'beschlossen': 'Nutzer oder Kanon hat die Umsetzung bzw. Regel beschlossen.',
        'gewünscht': 'Der Nutzer hat den Wunsch oder die Richtung geäußert; Umfang und Umsetzung sind nicht beschlossen.',
        'vorgeschlagen': 'Nur von GPT, Claude, Codex, Sol, Fable, einem Fachplan oder einer Ideenliste vorgeschlagen; keine Nutzerentscheidung.',
        'zur Entscheidung': 'Ausdrücklich als offene Nutzerentscheidung markiert.',
        'zurückgestellt': 'Ausdrücklich vertagt (Nutzer, Kanon, Roadmap oder Reviewer); die Bedingung steht im Eintrag.',
        'abgelehnt': 'Vom Nutzer oder Kanon abgelehnt; Einzelheiten im Entscheidungsgedächtnis.'},
    'entscheidungsarten': {
        'verworfen': 'ausdrücklich abgelehnt', 'ersetzt': 'durch einen anderen, umgesetzten Ansatz abgelöst', 'festgelegt': 'als Regel oder Arbeitsweise festgelegt',
        'ausgeschlossen': 'als Grundsatz ausgeschlossen', 'archiviert': 'als Versuch abgeschlossen und nicht weiterverfolgt'},
    'entscheider_hinweis': 'Nutzer und Kanon sind verbindlich; „Reviewer (…)“, „Fachplan“, „Analyse“, „Katalog“ und „Roadmap“ bezeichnen Empfehlungen oder Planstände, keine Nutzerentscheidungen.',
    'domaenen': DOM,
    'forschungsbereiche': {'A': 'UI-Gesamtqualität', 'B': 'Lebendige Welt und PULSE', 'C': 'NPC-Tiefe und Beziehungen', 'D': 'Neue Abenteuerfamilien',
                           'E': 'Progression F–S und Wirtschaft', 'F': 'Performance', 'G': 'Explorative Spielideen', 'H': 'Historische Ideen und Entscheidungen (abgeschlossen)'},
    'alias_praefixe': {'INV': 'Bericht „Ideen- und Entscheidungsinventur“ (Auftrag B): H-…, V-…', 'REG': 'Bericht „Ideenregister und Katalogpflege“ (Auftrag D): Domänen-IDs, VERW-…, FEST-…',
                       'HIS': 'Bericht „Historische Ideen und Entscheidungen“: IK-…, EV-…'},
    'quellberichte': {'INV': P_INVREP, 'REG': P_REG, 'HIS': P_HIS},
    'stillgelegte_ids': STILL,
    'quellen': inv['quellen'],
    'historische_kennungen': inv['historische_kennungen'],
    'eintraege': [entries[i] for i in sorted(entries, key=sort_key)],
    'entscheidungen': DEC,
}
os.makedirs('ideenregister', exist_ok=True)
with open(OUT, 'w', encoding='utf-8') as f:
    json.dump(reg, f, ensure_ascii=False, indent=1)
    f.write('\n')
print(f"{len(reg['eintraege'])} Einträge, {len(DEC)} Entscheidungen, {len(inv['historische_kennungen'])} historische Kennungen -> {OUT}")
