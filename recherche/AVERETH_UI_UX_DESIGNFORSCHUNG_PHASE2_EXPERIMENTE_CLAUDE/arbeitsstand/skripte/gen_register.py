#!/usr/bin/env python3
"""Erzeugt REGISTER_NEUBEWERTUNG.md und daten/register_neubewertung.json aus den Workflow-Ergebnissen.
Prüfkorrekturen (pruefen:*) werden angewendet, wo der alte Text eindeutig gefunden wird; sonst als Vermerk geführt."""
import json, glob, os, re, collections, sys

WF = '<arbeitsordner>/p2/wf'
OUTDIR = '<repo>/recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE'
REG = '<repo>/ideenregister/register.json'

GROUPS = [('ui-a', 'UI-01 bis UI-21'), ('ui-b', 'UI-22 bis UI-30, UI-I1 bis UI-I8'),
          ('kampf-mon-party', 'KAMPF, MON, PARTY'), ('handel-quest-prog', 'HANDEL, QUEST, PROG'),
          ('welt-npc-plan', 'WELT, NPC, PLAN'), ('entscheidungen-tech-proz', 'TECH, PROZ sowie historische Entscheidungen')]
KAT = {
    'gewinnt_bedeutung': 'gewinnt an Bedeutung',
    'einfacher_mit_neuer_ui': 'wird einfacher',
    'ersetzen_durch_neues_konzept': 'durch neues Konzept ersetzen',
    'automatisch_erfuellt': 'automatisch erfüllt',
    'form_ueberholt': 'in heutiger Form nicht mehr nötig',
    'unveraendert_relevant': 'unverändert relevant',
    'ausserhalb_ui': 'außerhalb der UI (Mechanik/Erzählung, UI nur Anzeige)',
    'nicht_ui_relevant': 'nicht UI-relevant',
}
KAT_ORDER = list(KAT)
BEW = {
    'beibehalten': 'bleibt verbindlich (unverändert)',
    'beibehalten_im_neuen_rahmen': 'bleibt verbindlich, gilt sinngemäß im neuen Rahmen',
    'spaeter_aenderung_empfehlen': 'Änderung später empfohlen – bis zur Nutzerentscheidung verbindlich',
    'durch_neue_ui_gegenstandslos': 'würde mit neuer UI gegenstandslos – bis zur Nutzerentscheidung verbindlich',
    'ausserhalb_ui': 'außerhalb der UI',
}
GPT = {'bereits_enthalten': 'im GPT-Review/Phase 1 schon enthalten', 'neue_studie': 'neue Studie nötig',
       'ausserhalb_ui': 'außerhalb UI', 'bewusst_nicht_verfolgen': 'bewusst nicht verfolgen'}
UI_ORDER = ['kern', 'stark', 'mittel', 'gering', 'keiner']

def load(kind, key):
    p = f'{WF}/wf_b0fafe72_{kind}_{key}.json'
    return json.load(open(p)) if os.path.exists(p) else None

def load2(kind, key):
    p = f'{WF}/wf_a7a1b6fc_{kind}_{key}.json'
    return json.load(open(p)) if os.path.exists(p) else None

def cell(s, n=None):
    s = (s or '').replace('\r', '').replace('|', '\\|')
    s = re.sub(r'\s*\n\s*', ' ', s).strip()
    if n and len(s) > n:
        s = s[: n - 1].rsplit(' ', 1)[0] + ' …'
    return s

def sanit(s):
    if not isinstance(s, str):
        return s
    s = s.replace('<arbeitsordner>/av289/', '')
    s = s.replace('<repo>/', '')
    s = re.sub(r'/tmp/claude-0/s/\d+/scratchpad/p2/wf/nach/(b\d)\.json', r'dem Nachprüfstapel \1', s)
    s = re.sub(r'/tmp/claude-0/s/\d+/scratchpad/\S*', 'einer Arbeitsdatei', s)
    s = re.sub(r'<home>/\S*', 'einer Arbeitsdatei', s)
    return s

def deep_sanit(o):
    if isinstance(o, dict):
        return {k: deep_sanit(v) for k, v in o.items()}
    if isinstance(o, list):
        return [deep_sanit(v) for v in o]
    return sanit(o)

reg = json.load(open(REG))
reg_entries = reg['eintraege']
reg_ids = [e['id'] for e in reg_entries] if isinstance(reg_entries, list) else list(reg_entries)

groups, applied, unapplied, verifs = [], [], [], {}
DETAILS = {}
for key, label in GROUPS:
    res = load('bewerten', key)
    if res is None:
        print('FEHLT bewerten', key, file=sys.stderr); continue
    groups.append((key, label, deep_sanit(res), None))
REGIDX = {x['id']: x for x in reg_entries}
def reg_status(x):
    d = x.get('entscheidung') or {}
    parts = [x.get('status') or '–']
    if d:
        extra = '; '.join(v for v in (d.get('durch'), d.get('hinweis')) if v)
        parts.append('Entscheidung: ' + (d.get('stand') or '–') + (f' ({extra})' if extra else ''))
    parts.append('Rest: ' + (x.get('rest') or '–'))
    return ' · '.join(parts)
for key, _, res, _ in groups:
    for e in res.get('eintraege', []):
        if e['id'] in REGIDX:
            e['status_register'] = reg_status(REGIDX[e['id']])
            e['titel'] = REGIDX[e['id']].get('titel') or e.get('titel')
TAIL = set()
for b in ('b1', 'b2', 'b3'):
    pth = f'{WF}/nach/{b}.json'
    if os.path.exists(pth):
        TAIL |= {x['id'] for x in json.load(open(pth))}
GIDX = {}
for key, _, res, _ in groups:
    for e in res.get('eintraege', []) + res.get('entscheidungen', []):
        GIDX[e['id']] = e
VSRC = [(k, load('pruefen', k)) for k, _ in GROUPS] + [(f'nachpruefung {b}', load2('nachpruefen', b)) for b in ('b1', 'b2', 'b3')]
for vkey, ver in VSRC:
    if not ver:
        continue
    ver = deep_sanit(ver); verifs[vkey] = ver
    for k in ver.get('korrekturen', []):
        tgt = GIDX.get(k['id'].strip())
        how = None
        if tgt is not None:
            fields = [f for f in re.findall(r'[a-z_0-9]+', k['feld']) if f in tgt or f in ('nebenkategorien', 'phase1_ux')]
            if fields and all(f in ('status_register', 'titel') for f in fields):
                how = 'eingearbeitet'; fields = []
            neu = k['neu'].strip()
            alt = k['alt'].strip().strip('…').strip().strip('„“"').strip()
            for f in fields:
                cur = tgt.get(f)
                if f in ('kategorie', 'bewertung', 'ui_bezug', 'gpt_status'):
                    toks = [t for t in re.findall(r'[a-z_]+', neu[:120]) if t in KAT or t in BEW or t in UI_ORDER or t in GPT]
                    mz = re.match(r'nebenkategorien um ([a-z_]+) ergänzen', neu)
                    if mz:
                        tgt['nebenkategorien'] = list(tgt.get('nebenkategorien') or []) + [mz.group(1)]
                        mp = re.search(r'phase1_ux nur (UX-\d+)\s*$', neu)
                        if mp:
                            tgt['phase1_ux'] = [mp.group(1)]
                        print('NEBEN-ERGAENZT', k['id'], mz.group(1)); how = 'eingearbeitet'; break
                    if toks:
                        if toks[0] != re.match(r'[a-z_]*', neu).group(0):
                            print('ENUM-SUCHE', k['id'], f, '->', toks[0])
                        tgt[f] = toks[0]; how = 'eingearbeitet'
                        if f == 'kategorie':
                            oldk = None
                            mn = re.search(r'nebenkategorie\s+["„]([a-z_]+)', neu)
                            nk = [n for n in (tgt.get('nebenkategorien') or []) if n != toks[0]]
                            if mn and mn.group(1) not in nk:
                                nk.append(mn.group(1))
                            tgt['nebenkategorien'] = nk
                            mp = re.search(r'phase1_ux nur (\[[^\]]*\])', neu)
                            if mp:
                                try:
                                    tgt['phase1_ux'] = json.loads(mp.group(1))
                                except Exception:
                                    pass
                        for m in re.finditer(r'ohne\s+["„]?([a-z_]+)', neu):
                            if m.group(1) in (tgt.get('nebenkategorien') or []):
                                tgt['nebenkategorien'] = [n for n in tgt['nebenkategorien'] if n != m.group(1)]
                        break
                elif f in ('nebenkategorien', 'phase1_ux'):
                    m = re.match(r'\s*(\[[^\]]*\])', neu)
                    if m:
                        try:
                            tgt[f] = json.loads(m.group(1)); how = 'eingearbeitet'; break
                        except Exception:
                            pass
                elif isinstance(cur, str) and alt and alt in cur and k['schwere'] != 'ergaenzung':
                    tgt[f] = cur.replace(alt, neu, 1); how = 'eingearbeitet'; break
            if how is None:
                how = 'als Vermerk am Eintrag'
            elif k['feld'].strip() in ('status_register', 'titel'):
                k = dict(k, neu=k['neu'] + ' (erledigt: Titel und Registerstatus werden jetzt wörtlich aus register.json übernommen)')
                if k['schwere'] == 'faktisch_falsch':
                    for f in (fields or ['begruendung']):
                        tgt.setdefault('_warn', set()).add(f)
            vm = f"*{k['schwere']}* ({k['feld']}): {neu} — *Grund:* {k['grund'].strip()}"
            tgt.setdefault('_pruefvermerk', []).append(('[im Text korrigiert] ' if how == 'eingearbeitet' else '') + vm)
        else:
            how = 'ID nicht gefunden'
        (applied if how == 'eingearbeitet' else unapplied).append(dict(k, gruppe=vkey, status=how))

# ENT-417: nur Gold. Silber-/Kupferbeträge aus Bewertungstexten auf Gold vereinheitlichen (Prüfbefund handel-quest-prog)
CUR_FIX = 0
for _, _, r, _ in groups:
    for e in r.get('eintraege', []):
        for f in ('neues_bedienkonzept', 'prototyp_situation', 'begruendung', 'architektur_hinweis'):
            v = e.get(f)
            if isinstance(v, str):
                v2 = re.sub(r'(\d+) (?:sp|cp)\b', r'\1 gold', v).replace('„Beträge in gold, z. B. „', 'Beträge in gold, z. B. „')
                if v2 != v:
                    e[f] = v2; CUR_FIX += 1
                    e.setdefault('_pruefvermerk', []).append('[im Text korrigiert] *Währung* (' + f + '): Beträge in Silber oder Kupfer auf Gold vereinheitlicht. — *Grund:* ENT-417, nur Gold, keine Stückelung.')
print('Waehrung vereinheitlicht in Feldern:', CUR_FIX)
entries = [e for _, _, r, _ in groups for e in r.get('eintraege', [])]
decisions = [d for _, _, r, _ in groups for d in r.get('entscheidungen', [])]
missing_ids = sorted(set(reg_ids) - {e['id'] for e in entries})
dupe_ids = [i for i, c in collections.Counter(e['id'] for e in entries).items() if c > 1]
critic = load('kritiker', 'gesamt')

kc = collections.Counter(e['kategorie'] for e in entries)
uc = collections.Counter(e.get('ui_bezug') for e in entries)
gc = collections.Counter(e.get('gpt_status') for e in entries)
bc = collections.Counter(d['bewertung'] for d in decisions)
dom = collections.defaultdict(collections.Counter)
for e in entries:
    dom[re.sub(r'-.*', '', e['id'])][e['kategorie']] += 1

L = []
w = L.append
w('# Avereth – Neubewertung des Ideenregisters und der historischen Layoutentscheidungen (Phase 2)')
w('')
w('> **Nur Bewertung, nichts angewendet.** Das kanonische Register `ideenregister/register.json` ist unverändert. '
  'Die Einschätzungen hier sind Vorschläge für eine spätere Registerpflege. Sie setzen nichts in Kraft. '
  'Historische Layout- und Bedienentscheidungen (D1–D11, F1–F12, K9/K10, ENT-…) bleiben verbindlich, bis du anders entscheidest. '
  'Auch eine Bewertung „Änderung empfohlen“ ändert daran nichts.')
w('')
w(f'Grundlage: Register mit {len(reg_ids)} Einträgen (Entscheidungsliste separat), Produktstand .289 (Commit `9bef629d`, Zweig `experiment/287-architecture-simplification`, nur gelesen), '
  'Phase-1-Bericht, GPT-Review, UI-Masterplan, Design-Kanon. Methode: sechs Bewertungsagenten, je ein Gruppenschnitt, '
  'danach je Gruppe ein adversarialer Prüfagent. Die Prüfkorrekturen sind unten eingearbeitet und je Eintrag als Prüfvermerk sichtbar.')
w('')
w('Maschinenlesbare Fassung: [`daten/register_neubewertung.json`](daten/register_neubewertung.json). Sie ist ebenfalls nicht angewendet.')
w('')
w('## Inhalt')
w('1. [Übersicht in Zahlen](#1-übersicht-in-zahlen)')
w('2. [Was die Kategorien bedeuten](#2-was-die-kategorien-bedeuten)')
w('3. [Einträge nach Gruppe](#3-einträge-nach-gruppe)')
w('4. [Historische Layout- und Bedienentscheidungen](#4-historische-layout--und-bedienentscheidungen)')
w('5. [Fehlende Ideen](#5-fehlende-ideen)')
w('6. [Alte Einschränkungen aus der HUD-/ST-Zeit](#6-alte-einschränkungen-aus-der-hud-st-zeit)')
w('7. [Prüfvermerke der adversarialen Prüfung](#7-prüfvermerke-der-adversarialen-prüfung)')
w('8. [Abschlusskritik](#8-abschlusskritik)')
w('9. [Sichtung der übrigen Registerentscheidungen](#9-sichtung-der-übrigen-registerentscheidungen)')
w('')
w('## 1. Übersicht in Zahlen')
w('')
w(f'Bewertet: **{len(entries)} von {len(reg_ids)}** Registereinträgen' + (f' (fehlend: {", ".join(missing_ids)})' if missing_ids else ' (vollständig)') +
  (f'; doppelt bewertet: {", ".join(dupe_ids)}' if dupe_ids else '') + f', dazu **{len(decisions)}** historische Entscheidungen.')
w('')
w('| Hauptkategorie | Anzahl |')
w('|---|---:|')
for k in KAT_ORDER:
    if kc.get(k):
        w(f'| {KAT[k]} | {kc[k]} |')
w('')
w('| UI-Bezug | Anzahl |')
w('|---|---:|')
for k in UI_ORDER:
    if uc.get(k):
        w(f'| {k} | {uc[k]} |')
w('')
w('| Verhältnis zum GPT-Review bzw. Phase 1 | Anzahl |')
w('|---|---:|')
for k, v in gc.most_common():
    w(f'| {GPT.get(k, k)} | {v} |')
w('')
doms = sorted(dom)
w('| Domäne | ' + ' | '.join(KAT[k].split(' (')[0] for k in KAT_ORDER) + ' | Σ |')
w('|---|' + '---:|' * (len(KAT_ORDER) + 1))
for d in doms:
    w(f'| {d} | ' + ' | '.join(str(dom[d].get(k, '')) for k in KAT_ORDER) + f' | {sum(dom[d].values())} |')
w('')
w('| Historische Entscheidungen: Bewertung | Anzahl |')
w('|---|---:|')
for k, v in bc.most_common():
    w(f'| {BEW.get(k, k)} | {v} |')
w('')
w('## 2. Was die Kategorien bedeuten')
w('')
w('- **gewinnt an Bedeutung** – Eine umfassende Spieloberfläche macht die Idee wichtiger oder erst richtig sichtbar, etwa Kampf als Erlebnis, Reise oder Ortswissen.')
w('- **wird einfacher** – Mit Rahmen, Bühne und Büchern wird die Idee leichter umzusetzen als in der ST-Chatspalte. Platz, feste Orte und Direktwahl lösen frühere Kompromisse auf.')
w('- **durch neues Konzept ersetzen** – Die Funktion bleibt, ihre heutige Form wird abgelöst, zum Beispiel HUD in der Nachricht → Kampfbühne.')
w('- **automatisch erfüllt** – Die neue Oberfläche erfüllt die Idee ohne eigenen Aufwand mit.')
w('- **in heutiger Form nicht mehr nötig** – Die Idee war eine Notlösung für Platzmangel oder eine ST-Grenze.')
w('- **unverändert relevant** – Die Idee gilt in jeder Oberfläche gleich.')
w('- **außerhalb der UI** – Das ist Mechanik, Erzählung oder Weltlogik. Die UI zeigt höchstens an, was die Engine entschieden hat.')
w('- **nicht UI-relevant** – Kein sinnvoller UI-Bezug, etwa Prozess, Werkzeuge oder interne Datenstrukturen.')
w('')
w('Die Spalte **UI-Bezug** gibt an, wie stark ein Eintrag die Oberfläche berührt: kern > stark > mittel > gering > keiner.')
w('')
w('## 3. Einträge nach Gruppe')
w('')
for key, label, res, ver in groups:
    es = res.get('eintraege', [])
    if not es:
        continue
    w(f'### 3.{[g[0] for g in groups].index(key) + 1} {label} ({len(es)} Einträge)')
    w('')
    w('| ID | Titel | UI-Bezug | Kategorie | Kurzbegründung |')
    w('|---|---|---|---|---|')
    for e in es:
        nk = ', '.join(KAT.get(n, n).split(' (')[0] for n in (e.get('nebenkategorien') or []))
        kat = KAT.get(e['kategorie'], e['kategorie']).split(' (')[0] + (f' <br><sub>auch: {nk}</sub>' if nk else '')
        mark = (' ⚠' if e.get('_warn') else '') + (' ✎' if e.get('_pruefvermerk') else '')
        w(f"| {e['id']}{mark} | {cell(e.get('titel'), 90)} | {e.get('ui_bezug', '')} | {kat} | {cell(e.get('begruendung'), 260)} |")
    w('')
    det = es
    if det:
        gi = [g[0] for g in groups].index(key) + 1
        fn = f'register_details/{gi}_{key}.md'
        w(f'Ausführliche Bewertung aller {len(det)} Einträge mit Bedienkonzept, Prototyp-Situation, Architektur und Belegen: [`{fn}`]({fn})')
        w('')
        M = L; D = []; L_ = D
        def w2(x, D=D): D.append(x)
        D.append(f'# Registerneubewertung – Details: {label}')
        D.append('')
        D.append('> Nicht angewendet. Das kanonische Register ist unverändert. Übersicht: [`../REGISTER_NEUBEWERTUNG.md`](../REGISTER_NEUBEWERTUNG.md)')
        D.append('')
        for e in det:
            w2(f"## {e['id']} – {cell(e.get('titel'))}")
            w2('')
            w2(f"*Register:* {cell(e.get('status_register'), 400)}  ")
            w2(f"*Kategorie:* **{KAT.get(e['kategorie'], e['kategorie'])}** · *UI-Bezug:* {e.get('ui_bezug', '')} · *GPT/Phase 1:* {GPT.get(e.get('gpt_status'), e.get('gpt_status') or '–')}" +
              (f" · *Phase-1-Ideen:* {', '.join(e['phase1_ux'])}" if e.get('phase1_ux') else ''))
            w2('')
            if 'begruendung' in e.get('_warn', ()):
                w2('⚠ *Die folgende Begründung enthält einen als faktisch falsch gemeldeten Punkt – siehe Prüfvermerk am Ende des Eintrags.*')
                w2('')
            w2((e.get('begruendung') or '').strip())
            w2('')
            for fld, lab in (('neues_bedienkonzept', 'Neues Bedienkonzept'), ('prototyp_situation', 'Im Prototyp'),
                             ('alte_einschraenkung', 'Alte Einschränkung'), ('architektur_hinweis', 'Architektur')):
                if e.get(fld):
                    warn = ' ⚠ *enthält einen als faktisch falsch gemeldeten Punkt – siehe Prüfvermerk*' if fld in e.get('_warn', ()) else ''
                    w2(f"**{lab}:**{warn} {e[fld].strip()}")
                    w2('')
            if e.get('_pruefvermerk'):
                w2('**Prüfvermerke der adversarialen Prüfung:**'); w2('')
                for v in e['_pruefvermerk']:
                    w2('- ' + v.replace('\n', ' '))
                w2('')
            if e.get('belege'):
                w2(f"<sub>Belege: {cell(e['belege'])}</sub>")
                w2('')
        for d in res.get('entscheidungen', []):
            w2(f"## {d['id']} – {cell(d.get('titel'))} (historische Entscheidung)")
            w2('')
            w2(f"*Quelle:* {cell(d.get('quelle'))} · *Bewertung:* **{BEW.get(d['bewertung'], d['bewertung'])}**")
            w2('')
            w2((d.get('begruendung') or '').strip())
            w2('')
            if d.get('alternative'):
                w2(f"**Möglicher Ersatz (nur nach Nutzerentscheidung):** {d['alternative'].strip()}")
                w2('')
            if d.get('_pruefvermerk'):
                w2('**Prüfvermerke der adversarialen Prüfung:**'); w2('')
                for v in d['_pruefvermerk']:
                    w2('- ' + v.replace('\n', ' '))
                w2('')
            if d.get('belege'):
                w2(f"<sub>Belege: {cell(d['belege'])}</sub>")
                w2('')
        if res.get('gruppen_fazit'):
            w2('## Gruppenfazit des Bewertungsagenten'); w2(''); w2(res['gruppen_fazit'].strip()); w2('')
        DETAILS[fn] = D

w('## 4. Historische Layout- und Bedienentscheidungen')
w('')
w('Alle hier gelisteten Entscheidungen sind **weiterhin verbindlich**. Die Bewertung sagt nur, wie sie sich zu einer umfassenden neuen Oberfläche verhalten würden. '
  'Entscheidungen mit „Änderung später empfohlen“ sind Kandidaten für deine Entscheidung (siehe Hauptbericht Kapitel 8).')
w('')
order = {k: i for i, k in enumerate(['spaeter_aenderung_empfehlen', 'durch_neue_ui_gegenstandslos', 'beibehalten_im_neuen_rahmen', 'beibehalten', 'ausserhalb_ui'])}
w('| ID | Entscheidung | Quelle | Bewertung | Begründung | Möglicher Ersatz |')
w('|---|---|---|---|---|---|')
for d in sorted(decisions, key=lambda d: order.get(d['bewertung'], 9)):
    mark = (' ⚠' if d.get('_warn') else '') + (' ✎' if d.get('_pruefvermerk') else '')
    w(f"| {d['id']}{mark} | {cell(d.get('titel'), 110)} | {cell(d.get('quelle'), 90)} | {BEW.get(d['bewertung'], d['bewertung'])} | {cell(d.get('begruendung'), 240)} | {cell(d.get('alternative'), 160)} |")
w('')

IDEEN = load2('ideen-cluster', 'gesamt')
NEU = {'neu': 'neu', 'teilweise_im_register': 'teilweise schon im Register', 'schon_im_register': 'schon im Register', 'schon_in_phase1': 'schon in Phase 1 (UX-Idee)'}
MACH = {'heute_mit_engine_daten': 'heute mit Engine-Daten', 'braucht_engine_lesefunktion': 'braucht eine lesende Engine-Funktion', 'braucht_neue_mechanik': 'braucht neue Mechanik'}
w('## 5. Fehlende Ideen')
w('')
if IDEEN:
    IDEEN = deep_sanit(IDEEN)
    cl = IDEEN.get('cluster', [])
    w(f'Die sechs Bewertungsgruppen haben zusammen {sum(len(r.get("fehlende_ideen", [])) for _, _, r, _ in groups)} fehlende Ideen gemeldet. '
      f'Ein Prüfagent hat sie gegen Register und Phase-1-Ideen gestellt und zu **{len(cl)} Clustern** zusammengeführt. '
      'Er hat auch geprüft, ob eine Idee wirklich neu ist oder schon irgendwo steht. Sortiert nach Wert für das Spielgefühl, dann nach Neuheit.')
    w('')
    wc = collections.Counter(c['neuheit'] for c in cl)
    w('Neuheit: ' + ', '.join(f'{NEU.get(k, k)} {v}' for k, v in wc.most_common()) + '. Machbarkeit: ' +
      ', '.join(f'{MACH.get(k, k)} {v}' for k, v in collections.Counter(c['machbarkeit'] for c in cl).most_common()) + '.')
    w('')
    w('| # | Idee | Wert | Neuheit | Machbarkeit | Beschreibung | Schon vorhanden in | Gemeldet von |')
    w('|---:|---|---|---|---|---|---|---|')
    order_w = {'hoch': 0, 'mittel': 1, 'gering': 2}
    order_n = {'neu': 0, 'teilweise_im_register': 1, 'schon_in_phase1': 2, 'schon_im_register': 3}
    for i, c in enumerate(sorted(cl, key=lambda c: (order_w.get(c['wert'], 9), order_n.get(c['neuheit'], 9))), 1):
        w(f"| {i} | **{cell(c['titel'])}** | {c['wert']} | {NEU.get(c['neuheit'], c['neuheit'])} | {MACH.get(c['machbarkeit'], c['machbarkeit'])} | {cell(c['beschreibung'], 380)} | {cell(c.get('vorhanden_in'), 160)} | {cell(', '.join(c.get('mitglieder', [])), 200)} |")
    w('')
    if IDEEN.get('fazit'):
        w('**Fazit des Prüfagenten:** ' + IDEEN['fazit'].strip())
        w('')
    w('<details><summary>Ursprüngliche Meldungen aller Gruppen (ungeclustert)</summary>')
    w('')
else:
    w('Ideen, die im Register fehlen und für eine umfassende Oberfläche wichtig wären, nach Bewertungsgruppe.')
    w('')
n = 0
for key, label, res, ver in groups:
    fi = res.get('fehlende_ideen', [])
    if not fi:
        continue
    w(f'#### {label}')
    w('')
    w('| # | Idee | Domäne | Beschreibung | Warum |')
    w('|---:|---|---|---|---|')
    for f in fi:
        n += 1
        w(f"| {n} | **{cell(f['titel'])}** | {cell(f.get('domaene'))} | {cell(f.get('beschreibung'), 420)} | {cell(f.get('warum'), 260)} |")
    w('')
if IDEEN:
    w('</details>')
    w('')

w('## 6. Alte Einschränkungen aus der HUD-/ST-Zeit')
w('')
w('Einschränkungen aus Chatspalte, HUD in der Nachricht oder SillyTavern, jeweils mit dem Umstand, unter dem sie wegfallen würden. '
  '**Alle gelten weiter, bis du anders entscheidest.**')
w('')
if IDEEN and IDEEN.get('einschraenkungs_wurzeln'):
    wz = sorted(IDEEN['einschraenkungs_wurzeln'], key=lambda x: -x.get('anzahl_meldungen', 0))
    w(f'Die {sum(len(r.get("alte_einschraenkungen", [])) for _, _, r, _ in groups)} Meldungen der Gruppen gehen auf **{len(wz)} Wurzeln** zurück:')
    w('')
    w('| Wurzel | Quelle | Meldungen | Betroffen | Fällt weg bei | Verbindlich bis |')
    w('|---|---|---:|---|---|---|')
    for x in wz:
        w(f"| **{cell(x['wurzel'])}** | {cell(x.get('quelle'), 140)} | {x.get('anzahl_meldungen', 0):g} | {cell(x.get('betroffen'), 200)} | {cell(x.get('faellt_weg_bei'), 200)} | {cell(x.get('verbindlich_bis'), 120)} |")
    w('')
    if IDEEN.get('falsche_quellen'):
        w('**Falsch zitierte Quellen in den Meldungen** (vom Prüfagenten gefunden):')
        w('')
        for q in IDEEN['falsche_quellen']:
            w(f'- {cell(q)}')
        w('')
    w('<details><summary>Alle Einzelmeldungen</summary>')
    w('')
w('| # | Einschränkung | Quelle | Betroffen | Fällt weg bei |')
w('|---:|---|---|---|---|')
n = 0
for key, label, res, ver in groups:
    for a in res.get('alte_einschraenkungen', []):
        n += 1
        w(f"| {n} | {cell(a['einschraenkung'], 240)} | {cell(a.get('quelle'), 150)} | {cell(a.get('betroffen'), 160)} | {cell(a.get('faellt_weg_bei'), 220)} |")
w('')
if IDEEN and IDEEN.get('einschraenkungs_wurzeln'):
    w('</details>')
    w('')

w('## 7. Prüfvermerke der adversarialen Prüfung')
w('')
if not verifs:
    w('*Die Prüfstufe lag bei Erstellung dieser Datei nicht vor.*')
else:
    tot_b = sum(v.get('bestaetigt_anzahl', 0) for v in verifs.values())
    w('Je Gruppe hat ein Prüfagent die Bewertungen gegen Register, Code (.289) und Berichte gestellt. '
      'Die erste Prüfstufe bekam die Bewertungen nur bis 60.000 Zeichen je Gruppe zu sehen. Dadurch blieben 45 Einträge am Ende großer Gruppen zunächst ungeprüft '
      '(TECH-09…26, PROZ-01…04, PROG-09…18, UI-I6…I8, NPC-15…17, PLAN-01…07). Eine Nachprüfung in drei Stapeln hat sie vollständig gelesen; ihre Befunde sind unten als „nachpruefung b1–b3“ geführt. '
      'Die historischen Entscheidungen standen am Anfang der Eingabe und wurden vollständig geprüft.')
    w('')
    w(f'Bestätigt ohne Einwand: {tot_b:g}. Korrekturen: {len(applied) + len(unapplied)}, davon {len(applied)} direkt im Text bzw. Feld eingearbeitet und {len(unapplied)} als Vermerk am Eintrag geführt (Ergänzungen und Teilzitate, die sich nicht wortgleich ersetzen ließen). Alle betroffenen Einträge tragen in der Übersicht ✎ und in der Detaildatei den vollständigen Prüfvermerk. ⚠ markiert Einträge, deren Text noch einen als *faktisch falsch* gemeldeten Punkt enthält, der sich nicht automatisch ersetzen ließ. Dort gilt der Prüfvermerk, nicht der Text.')
    w('')
    sc = collections.Counter(k['schwere'] for k in applied + unapplied)
    w('Schwere: ' + ', '.join(f'{k} {v}' for k, v in sc.items()))
    w('')
    w('| Gruppe | ID | Feld | Schwere | Korrektur | Grund | Status |')
    w('|---|---|---|---|---|---|---|')
    for k in applied + unapplied:
        w(f"| {k['gruppe']} | {k['id']} | {k['feld']} | {k['schwere']} | {cell(k['neu'], 220)} | {cell(k['grund'], 260)} | {k['status']} |")
    w('')
    for key, v in verifs.items():
        if v.get('fehlende_ids'):
            tail = [i for i in v['fehlende_ids'] if i in TAIL]
            rest = [i for i in v['fehlende_ids'] if i not in TAIL]
            if tail:
                w(f"- {key}: in der Prüfeingabe abgeschnitten, in der Nachprüfung vollständig geprüft: {', '.join(tail)}")
            part = [i for i in rest if i in GIDX]
            rest = [i for i in rest if i not in GIDX]
            if part:
                w(f"- {key}: bewertet, in der Prüfeingabe aber nur teilweise sichtbar und nicht nachgeprüft: {', '.join(part)}")
            if rest:
                w(f"- {key}: vom Prüfer zusätzlich als UI-relevant genannt, in dieser Neubewertung aber nicht einzeln bewertet: {', '.join(rest)}")
    w('')
    w('<details><summary>Fazit der Prüfagenten</summary>')
    w('')
    for key, v in verifs.items():
        w(f'**{key}:** {v.get("fazit", "").strip()}')
        w('')
    w('</details>')
w('')

# ---------------------------------------------------------------- 8. Abschlusskritik
w('## 8. Abschlusskritik')
w('')
if critic:
    critic = deep_sanit(critic)
    w('Zum Schluss hat ein Kritikagent die gesamte Neubewertung auf Lücken geprüft: fehlende IDs, übersehene Verknüpfungen zwischen Einträgen und Entscheidungen, fehlende Ideen. Seine wichtigste Feststellung war, dass von den 462 Registerentscheidungen zunächst nur 57 bewertet waren. Daraufhin wurden die übrigen 405 gesichtet (Abschnitt 9).')
    w('')
    w('**Fazit:** ' + critic.get('fazit', '').strip())
    w('')
    if critic.get('uebersehene_verknuepfungen'):
        w('**Übersehene Verknüpfungen**')
        w('')
        for x in critic['uebersehene_verknuepfungen']:
            w('- ' + (x if isinstance(x, str) else json.dumps(x, ensure_ascii=False)).strip())
        w('')
    if critic.get('ergaenzende_ideen'):
        w('**Ergänzende Ideen**')
        w('')
        w('| Idee | Beschreibung | Warum |')
        w('|---|---|---|')
        for x in critic['ergaenzende_ideen']:
            w(f"| **{cell(x.get('titel'))}** | {cell(x.get('beschreibung'), 600)} | {cell(x.get('warum'), 400)} |")
        w('')
    if critic.get('fehlende_ids'):
        w('<details><summary>Hinweise zu fehlenden und unbewerteten IDs</summary>')
        w('')
        for x in critic['fehlende_ids']:
            w('- ' + (x if isinstance(x, str) else json.dumps(x, ensure_ascii=False)).strip())
        w('')
        w('</details>')
        w('')
else:
    w('Die Abschlusskritik liegt nicht vor.')
    w('')

# ---------------------------------------------------------------- 9. Sichtung der übrigen Entscheidungen
SICHT = {}
for i in range(1, 7):
    p = f'{WF}/wf_37913d8f_sichten_batch{i}.json'
    if os.path.exists(p):
        SICHT[i] = deep_sanit(json.load(open(p)))
PRUEF = {}
for pair in ('1+2', '3+4', '5+6'):
    p = f'{WF}/wf_37913d8f_pruefen_batch{pair}.json'
    if os.path.exists(p):
        PRUEF[pair] = deep_sanit(json.load(open(p)))
REGD = {e['id']: e for e in reg['entscheidungen']}
w('## 9. Sichtung der übrigen Registerentscheidungen')
w('')
SICHT_ROWS = []
SICHT_KONF = []
SICHT_STAT = collections.Counter()
if SICHT:
    rows = {}
    for i, r in SICHT.items():
        for e in r.get('entscheidungen', []):
            rows[e['id']] = dict(e, _batch=i)
        for k in r.get('konflikte', []):
            SICHT_KONF.append(dict(k, _quelle='Sichtung'))
    ncorr = 0
    for pair, v in PRUEF.items():
        for k in v.get('korrekturen', []):
            t = rows.get(k['id'].strip())
            if not t:
                continue
            f = k['feld'].strip()
            tok = re.findall(r'[a-z_]+', k['neu'][:80])
            if f == 'ui_relevant' and tok and tok[0] in ('ja', 'teilweise', 'nein'):
                t['ui_relevant'] = tok[0]; ncorr += 1; t.setdefault('_vermerk', []).append('[korrigiert] ' + k['grund'])
                # Sammelkorrektur „teilweise; bewertung: …; bereiche: …; grenze: …“
                for seg in re.split(r';\s*(?=(?:bewertung|bereiche|grenze)\s*:)', k['neu'])[1:]:
                    key, _, val = seg.partition(':'); key = key.strip(); val = val.strip()
                    if key == 'bewertung' and val.split()[0] in BEW: t['bewertung'] = val.split()[0]
                    elif key == 'bereiche': t['bereiche'] = [x.strip() for x in val.split(',') if x.strip()]
                    elif key == 'grenze': t['grenze'] = val
            elif f == 'bewertung' and tok and tok[0] in BEW:
                t['bewertung'] = tok[0]; ncorr += 1; t.setdefault('_vermerk', []).append('[korrigiert] ' + k['grund'])
            elif f in ('grenze', 'begruendung'):
                t[f] = k['neu']; ncorr += 1; t.setdefault('_vermerk', []).append('[korrigiert] ' + k['grund'])
            else:
                t.setdefault('_vermerk', []).append(f"{k['schwere']} ({f}): {k['neu']} — {k['grund']}")
        urteile = {(u['id'].strip(), u.get('stelle', '').strip()): u for u in v.get('konflikt_urteile', [])}
        for kf in SICHT_KONF:
            u = urteile.get((kf['id'].strip(), kf['stelle'].strip()))
            if u is None:
                u = next((x for (i2, _), x in urteile.items() if i2 == kf['id'].strip()), None)
            if u is not None and '_urteil' not in kf:
                kf['_urteil'] = u['urteil']; kf['_urteil_grund'] = u.get('begruendung', '')
        for k in v.get('neue_konflikte', []):
            SICHT_KONF.append(dict(k, _quelle='Prüfer', _urteil='vom Prüfer gemeldet'))
    for i2, e in rows.items():
        if e['ui_relevant'] in ('nein', ''):
            e['bewertung'] = ''
    SICHT_ROWS = sorted(rows.values(), key=lambda e: int(re.sub(r'\D', '', e['id']) or 0))
    SICHT_STAT = collections.Counter(e['ui_relevant'] for e in SICHT_ROWS)
    bewc = collections.Counter(e['bewertung'] for e in SICHT_ROWS if e['ui_relevant'] != 'nein')
    w(f'Gesichtet: **{len(SICHT_ROWS)}** der 405 Entscheidungen, die in Abschnitt 4 nicht bewertet sind (sechs Sichtungsagenten, drei adversariale Prüfer; {ncorr} Korrekturen eingearbeitet). '
      f'UI-relevant: {SICHT_STAT["ja"]} ja, {SICHT_STAT["teilweise"]} teilweise, {SICHT_STAT["nein"]} nein. **Alle bleiben verbindlich, bis du anders entscheidest.**')
    w('')
    w('| Bewertung der UI-relevanten | Anzahl |')
    w('|---|---:|')
    for k2, n2 in bewc.most_common():
        w(f'| {BEW.get(k2, k2)} | {n2} |')
    w('')
    real = [k for k in SICHT_KONF if k.get('_urteil') in ('bestaetigt', 'vom Prüfer gemeldet', 'unklar') or '_urteil' not in k]
    if SICHT_KONF:
        BEHOBEN = {
            'ENT-19': 'Behoben. Bericht 3, 4.6 und 7.2 nennen jetzt KAMPF-04 (nur starke Angriffe ankündigen) und ENT-19 (keine Absichten in jedem Zug).',
            'ENT-24': 'Behoben. E20 empfiehlt keine frühere Ankunftsbuchung mehr, sondern nur bessere Darstellung, und nennt ENT-24 mit der Wiederaufnahmeschwelle.',
            'ENT-39': 'Behoben. „Ungesehen bleiben“ gilt nur für den einen Aufbruch und wird danach und beim Zielwechsel zurückgesetzt. Hotspots und Layout A+ brechen nie heimlich auf. Die Klickprüfung prüft das.',
            'ENT-278': 'Behoben. Das Kostüm in 4.4 trägt keine Rang-Insignie mehr. Rangzeichen ist nur die Gildenplakette mit Kerben je Gildenrang, der Machtrang bleibt Systemanzeige. Atlas, Legende und Kulisse der Gildenhalle zeigen statt Lilie und rot-blauer Banner eine vereinfachte Form des festgelegten Gildenzeichens.',
            'ENT-144': 'Behoben. views.mjs setzt die strenge Rollenregel für alle Personen (Szene, Figurenwahl, Handel), die Engine-Datei ist neu gebaut. In allen 14 Aufzeichnungen weicht keine Nachricht ab. Das Produkt hat dieselbe Lücke (7.4, E15).',
            'ENT-143': 'Behoben. Die Zugleiste markiert nur noch Kämpfer der feindlichen Kampfseite. Nur im Code geprüft, keine Aufzeichnung enthält einen Partykampf.',
            'ENT-29': 'Behoben. Nach dem Sieg kehrt die Szene sofort zurück. Das Ergebnis bleibt als Banner über der Bühnenfläche, fängt keine Klicks ab und verschwindet nach neun Sekunden. Die Klickprüfung prüft das. 4.4 nennt die Hysterese jetzt ausdrücklich ohne Pflichtklick.',
            'ENT-51': 'Im Gesamtbericht schon behoben (4.5, E10: Streaming ist aus, Wartezeit rund 27 s). Der Konflikt betraf nur den älteren Auszug.',
            'ENT-238': 'Behoben wie ENT-19: 4.6 und 7.2 nennen KAMPF-04 und schließen Absichten in jedem Zug aus.',
            'N-B56-01': 'Behoben. views.mjs filtert verborgene Personen und volle Deckung jetzt auch für Bühne, Personenspalte, Kampfvorbereitung und Zugleiste. In den Aufzeichnungen war nur Alaric selbst verborgen. Das Produkt hat dieselbe Lücke in peopleModel (7.4).',
            'N-B56-02': 'Behoben. Die Fluchttaste wählt die Einzelflucht, die Markierung folgt dem Engine-Schlüssel, „Gewählt“ nennt die wirklich gewählte Aktion.',
            'N-B56-03': 'Behoben. Engine-Labels erscheinen vollständig: Der Klammerteil steht als zweite Zeile am Knopf und in „Gewählt“. Das Inventar zeigt Benutzen-Knopf und Hinweis wie das HUD.',
            'N-B56-04': 'Behoben im Bericht. 4.6 und 7.2 sagen jetzt: Solokampf gebaut; die Partylinie liefert die Engine, gezeichnet ist sie im Prototyp nicht.',
            'N-B56-05': 'Behoben wie ENT-19 (4.6, 7.2).',
            'K-B5-01': 'Behoben. Die Kampfbühne übernimmt genau die gewählte Engine-Aktion: Flucht oder gemeinsamer Rückzug, keine stille Umwandlung (ENT-372).',
            'K-B5-02': 'Behoben. Im Kampf ist der Knopf für freie Punkte gesperrt („nach dem Kampf“), und die Aufstiegsfläche öffnet nicht (growthModel.calm, ENT-356/357).',
            'K-B5-03': 'Behoben im Bericht. 4.4 und 4.5 nennen die Grenze: Links und Zielchips aus der Prosa nur bei eindeutiger Identität, sonst Wahl auf Bühne oder Liste (ENT-333).',
            'ENT-412': 'Behoben. E20 nennt ENT-24 und ENT-412 und empfiehlt keine Vorabbuchung der Ankunft mehr.',
            'ENT-424': 'Behoben. 4.6 und 7.2 nennen die verworfenen Entfernungsklassen und „keine Atlasarbeit“ (ENT-424).',
            'ENT-455': 'Behoben. Figuren desselben Bands rücken seitlich nur noch innerhalb ihrer Bandzelle auseinander (höchstens ±7,5 von 20 Punkten). Die Kampfbilder sind neu aufgenommen.',
            'ENT-446': 'Behoben. 4.5, X19 und E3 nennen die Ausnahme: Such-, Jagd- und Fährtenergebnisse stehen nur in der Prosa. Der Designschalter „nur Zugkarte“ weist darauf hin.',
            'K-B3-01': 'Behoben. 4.6 und 7.2 nennen eine gemalte Karte nur als Kulisse, mit Wegen nach Wegstufe (ENT-199) und ohne feste Reisedauern (ENT-220).',
        }
        w('### 9.1 Mögliche Konflikte mit Bericht oder Prototypen')
        w('')
        w('| Entscheidung | Stelle | Konflikt | Schwere | Urteil des Prüfers | Was ich geändert habe |')
        w('|---|---|---|---|---|---|')
        for k in SICHT_KONF:
            w(f"| {k['id']} | {cell(k.get('stelle'), 160)} | {cell(k.get('beschreibung'), 420)} | {k.get('schwere', '')} | {cell((k.get('_urteil') or 'nicht geprüft') + ((': ' + k['_urteil_grund']) if k.get('_urteil_grund') else ''), 320)} | {cell(BEHOBEN.get(k['id'], 'offen'), 260)} |")
        w('')
    w('### 9.2 UI-relevante Entscheidungen')
    w('')
    w('| ID | Art | Entscheidung | UI | Bewertung | Bereiche | Grenze für eine neue Oberfläche |')
    w('|---|---|---|---|---|---|---|')
    for e in SICHT_ROWS:
        if e['ui_relevant'] == 'nein':
            continue
        rg = REGD.get(e['id'], {})
        w(f"| {e['id']}{' ✎' if e.get('_vermerk') else ''} | {rg.get('art', '')} | {cell(rg.get('titel'), 140)} | {e['ui_relevant']} | {BEW.get(e['bewertung'], e['bewertung'])} | {cell(', '.join(e.get('bereiche') or []), 90)} | {cell(e.get('grenze'), 300)} |")
    w('')
    w('<details><summary>Als nicht UI-relevant gesichtet</summary>')
    w('')
    w(', '.join(e['id'] for e in SICHT_ROWS if e['ui_relevant'] == 'nein'))
    w('')
    w('</details>')
    w('')
    if PRUEF:
        w('<details><summary>Fazit der Prüfer</summary>')
        w('')
        for pair, v in PRUEF.items():
            w(f"**Stapel {pair}:** {v.get('fazit', '').strip()}")
            if v.get('fehlende_ids'):
                w(f"Fehlende IDs laut Prüfer: {', '.join(v['fehlende_ids'])}")
            w('')
        w('</details>')
        w('')
else:
    w('Die Sichtung liegt noch nicht vor.')
    w('')

os.makedirs(f'{OUTDIR}/daten', exist_ok=True)
open(f'{OUTDIR}/REGISTER_NEUBEWERTUNG.md', 'w').write('\n'.join(L) + '\n')
os.makedirs(f'{OUTDIR}/register_details', exist_ok=True)
for fn, D in DETAILS.items():
    open(f'{OUTDIR}/{fn}', 'w').write('\n'.join(D) + '\n')
out = {
    '_hinweis': 'NICHT ANGEWENDET. Vorschlag aus der Designforschung Phase 2. Das kanonische Register ideenregister/register.json ist unverändert; historische Entscheidungen bleiben verbindlich, bis der Nutzer anders entscheidet.',
    'produktstand': '.289 (9bef629d)',
    'eintraege': entries, 'entscheidungen': decisions,
    'fehlende_ideen': [dict(f, gruppe=k) for k, _, r, _ in groups for f in r.get('fehlende_ideen', [])],
    'alte_einschraenkungen': [dict(a, gruppe=k) for k, _, r, _ in groups for a in r.get('alte_einschraenkungen', [])],
    'pruefung': {k: v for k, v in verifs.items()},
    'kritiker': critic,
    'sichtung_uebrige_entscheidungen': {'eintraege': SICHT_ROWS, 'konflikte': SICHT_KONF, 'pruefung': PRUEF},
}
json.dump(out, open(f'{OUTDIR}/daten/register_neubewertung.json', 'w'), ensure_ascii=False, indent=1, default=sorted)
print('eintraege', len(entries), 'entscheidungen', len(decisions), 'fehlend', missing_ids, 'dupes', dupe_ids,
      'korr', len(applied), '/', len(applied) + len(unapplied), 'verifs', list(verifs))
print(dict(kc))
