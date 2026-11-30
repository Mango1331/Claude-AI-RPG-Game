#!/usr/bin/env python3
"""Avereth – Prüfer und Generator für das Ideen- und Entscheidungsregister.

Einzige gepflegte Quelle: ideenregister/register.json. Daraus erzeugt dieses Skript
  * 04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md   kompakte Übersicht
  * ideenregister/REGISTER.md                 ausführliche Ansicht aller Einträge und Entscheidungen
  * ideenregister/ZUORDNUNG.md                Aliase, historische Kennungen, stillgelegte IDs, Quellen

Aufruf aus dem Repository-Wurzelverzeichnis:
  python3 -I ideenregister/register.py              prüfen; meldet veraltete erzeugte Dateien (Exitcode 1)
  python3 -I ideenregister/register.py --schreiben  prüfen und die drei Dateien neu erzeugen
Optionen: --ohne-git (keine Commitprüfung der historischen Quellen, etwa in flachen Klonen)
Keine Abhängigkeiten außer Python 3 und optional git. Ändert nichts außer den drei erzeugten Dateien.
"""
import json, os, posixpath, re, subprocess, sys, unicodedata
from collections import Counter, defaultdict

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..'))
REG = os.path.join(HERE, 'register.json')
OUT_04 = '04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md'
OUT_DET = 'ideenregister/REGISTER.md'
OUT_ZUO = 'ideenregister/ZUORDNUNG.md'
REPO = 'https://github.com/Mango1331/Claude-AI-RPG-Game'
ID_ENTRY = re.compile(r'^(?:(WELT|NPC|PARTY|KAMPF|MON|PROG|QUEST|HANDEL|PLAN|UI|TECH|PROZ)-\d{2}|UI-I[1-9])$')
ID_DEC = re.compile(r'^ENT-\d{2,}$')

errors, warnings = [], []
def err(m): errors.append(m)
def warn(m): warnings.append(m)

# ---------------------------------------------------------------- Hilfen
def git(*args):
    try:
        return subprocess.run(['git', '-C', ROOT, *args], capture_output=True, text=True, check=False)
    except FileNotFoundError:
        return None

def slug(heading):
    h = re.sub(r'<[^>]+>', '', heading.strip().lower())
    out = []
    for ch in h:
        if ch == ' ': out.append('-')
        elif ch in '-_' or unicodedata.category(ch)[0] in 'LN': out.append(ch)
    return ''.join(out)

def anchors(text):
    res, seen = set(re.findall(r'<a (?:name|id)="([^"]+)"', text)), Counter()
    for line in text.splitlines():
        m = re.match(r'^#{1,6}\s+(.*)$', line)
        if m:
            s = slug(re.sub(r'\[([^\]]*)\]\([^)]*\)', r'\1', m.group(1)).replace('`', '').replace('*', ''))
            res.add(s if not seen[s] else f'{s}-{seen[s]}'); seen[s] += 1
    return res

def rel(target, from_file):
    """wurzelrelatives Ziel -> Link relativ zur erzeugten Datei; URLs unverändert."""
    if re.match(r'^(https?:|mailto:)', target): return target
    path, _, anchor = target.partition('#')
    r = posixpath.relpath(path, posixpath.dirname(from_file) or '.') if path else ''
    return r + ('#' + anchor if anchor else '')

def esc(s):
    return str(s).replace('|', '\\|').replace('\n', ' ').strip()

def aid(i):
    return i.lower()

# ---------------------------------------------------------------- Prüfung
def check(reg, use_git):
    sv, ev, av = set(reg['status_vokabular']), set(reg['entscheidung_vokabular']), set(reg['entscheidungsarten'])
    doms, prefixes, still = reg['domaenen'], set(reg['alias_praefixe']), reg['stillgelegte_ids']
    ids = Counter()
    for e in reg['eintraege']:
        ids[e['id']] += 1
        if not ID_ENTRY.match(e['id']): err(f"{e['id']}: Kennung entspricht nicht dem Schema DOMÄNE-NN")
        dom = 'UI' if e['id'].startswith('UI-I') else e['id'].split('-')[0]
        if e['domaene'] != dom or dom not in doms: err(f"{e['id']}: Domäne {e['domaene']} passt nicht")
        if e['status'] not in sv: err(f"{e['id']}: Umsetzungsstatus '{e['status']}' unbekannt")
        en = e.get('entscheidung') or {}
        if en.get('stand') not in ev: err(f"{e['id']}: Entscheidungsstand '{en.get('stand')}' unbekannt")
        if not en.get('durch'): err(f"{e['id']}: Entscheidung ohne Angabe, wer entschieden oder vorgeschlagen hat")
        if e['status'] == 'teilweise' and not (e.get('besitzstand') and e.get('rest')):
            err(f"{e['id']}: teilweise ohne Besitzstand und Rest")
        if e['status'] == 'umgesetzt' and e.get('rest'): err(f"{e['id']}: umgesetzt, aber offener Rest (Beobachtungen gehören in 'beobachtung')")
        if e['status'] == 'nicht umgesetzt' and e.get('besitzstand'): err(f"{e['id']}: nicht umgesetzt, aber Besitzstand angegeben")
        if en.get('stand') == 'zurückgestellt' and not (e.get('bedingung') or en.get('hinweis')):
            warn(f"{e['id']}: zurückgestellt ohne Bedingung oder Hinweis")
        if not e.get('belege'): err(f"{e['id']}: kein Beleg")
        if e['id'].startswith('UI-I') and not e.get('nutzen'): err(f"{e['id']}: UI-I-Text fehlt")
    for d in reg['entscheidungen']:
        ids[d['id']] += 1
        if not ID_DEC.match(d['id']): err(f"{d['id']}: Kennung entspricht nicht ENT-NN (mindestens zwei Ziffern)")
        if d['art'] not in av: err(f"{d['id']}: Art '{d['art']}' unbekannt")
        if d.get('gueltig') not in ('gilt', 'historisch'): err(f"{d['id']}: Gültigkeit fehlt")
        if not d.get('entscheider'): err(f"{d['id']}: Entscheider fehlt")
        if not d.get('belege'): err(f"{d['id']}: kein Beleg")
    for x in reg['eintraege'] + reg['entscheidungen']:
        if len({tuple(b) for b in x.get('belege', [])}) != len(x.get('belege', [])): warn(f"{x['id']}: doppelter Beleg")
    for i, c in ids.items():
        if c > 1: err(f"Kennung doppelt: {i}")
        if i in still: err(f"Kennung {i} ist stillgelegt und darf nicht wiederverwendet werden")
    for s, t in still.items():
        if t not in ids: err(f"stillgelegte Kennung {s} verweist auf unbekannte {t}")
    for i in range(1, 9):
        if f'UI-I{i}' not in ids: err(f"UI-I{i} fehlt")
    known = set(ids)
    for x in reg['eintraege'] + reg['entscheidungen']:
        for s in x.get('siehe', []):
            if s not in known: err(f"{x['id']}: Querverweis auf unbekannte Kennung {s}")
    # Aliase
    alias_owner = {}
    for x in reg['eintraege'] + reg['entscheidungen']:
        for a in x.get('aliase', []):
            p, _, o = a.partition(':')
            if p not in prefixes or not o: err(f"{x['id']}: Alias '{a}' ohne bekanntes Präfix")
            if a in alias_owner: err(f"Alias {a} doppelt ({alias_owner[a]}, {x['id']})")
            alias_owner[a] = x['id']
    # historische Kennungen
    hids = {}
    for h in reg['historische_kennungen']:
        if h['id'] in hids: err(f"historische Kennung doppelt definiert: {h['id']}")
        hids[h['id']] = h
        if h['quelle'] not in reg['quellen']: err(f"{h['id']}: unbekannte Quelle {h['quelle']}")
    owner = defaultdict(list)
    for x in reg['eintraege'] + reg['entscheidungen']:
        for k in x.get('kennungen', []): owner[k].append(x['id'])
    for k in hids:
        if not owner.get(k): err(f"historische Kennung ohne Zuordnung: {k}")
        elif len(owner[k]) > 1: err(f"historische Kennung mehrfach zugeordnet: {k} -> {owner[k]}")
    for k in owner:
        if k not in hids: err(f"Zuordnung auf undefinierte historische Kennung: {k}")
    # Vollständigkeit gegenüber den drei Quellberichten (solange sie im Repository liegen)
    q = reg.get('quellberichte', {})
    def need(prefix, found):
        for o in sorted(found):
            if f'{prefix}:{o}' not in alias_owner: err(f"Kennung {prefix}:{o} aus dem Quellbericht ist nicht zugeordnet")
    inv_json = os.path.join(ROOT, os.path.dirname(q.get('INV', '')), os.path.basename(q.get('INV', '')).replace('.md', ''), 'inventar.json')
    if os.path.exists(inv_json):
        inv = json.load(open(inv_json, encoding='utf-8'))
        need('INV', {e['id'] for e in inv['eintraege']} | {d['id'] for d in inv['entscheidungen']})
    if os.path.exists(os.path.join(ROOT, q.get('REG', '-'))):
        t = open(os.path.join(ROOT, q['REG']), encoding='utf-8').read()
        need('REG', set(re.findall(r'^\| \*{0,2}((?:[A-Z]+-\d+))\*{0,2} \|', t, re.M)) - {'I-1', 'I-2', 'I-3', 'I-4', 'I-5', 'I-6', 'I-7'})
    if os.path.exists(os.path.join(ROOT, q.get('HIS', '-'))):
        t = open(os.path.join(ROOT, q['HIS']), encoding='utf-8').read()
        need('HIS', set(re.findall(r'^\| ((?:IK-[A-G]\d+|EV-\d+)) \|', t, re.M)))
    # Belege: Dateien und Anker; Quellcommits
    cache = {}
    for x in reg['eintraege'] + reg['entscheidungen']:
        for text, ziel in x.get('belege', []):
            if not ziel: err(f"{x['id']}: Beleg '{text}' ohne Ziel"); continue
            if re.match(r'^https?:', ziel): continue
            path, _, anc = ziel.partition('#')
            full = os.path.join(ROOT, path)
            if not os.path.exists(full): err(f"{x['id']}: Beleg {ziel} – Datei fehlt"); continue
            if anc and full.endswith('.md'):
                if full not in cache: cache[full] = anchors(open(full, encoding='utf-8').read())
                if anc.lower() not in cache[full]: err(f"{x['id']}: Beleg {ziel} – Anker fehlt")
    if use_git:
        if git('rev-parse', '--git-dir') is None:
            warn('Commitprüfung übersprungen (git nicht verfügbar)')
        else:
            missing = [k for k, s in reg['quellen'].items() if s.get('commit') and git('cat-file', '-e', f"{s['commit']}^{{commit}}").returncode != 0]
            for k in missing:
                (warn if git('rev-parse', '--is-shallow-repository').stdout.strip() == 'true' else err)(
                    f"Quelle {k}: Commit {reg['quellen'][k]['commit'][:8]} lokal nicht vorhanden (git fetch --unshallow origin main)")
    return hids, owner, alias_owner

# ---------------------------------------------------------------- Darstellung
def belege(x, f):
    return ' · '.join(f"[{esc(t)}]({rel(z, f)})" if z else esc(t) for t, z in x.get('belege', []))

def ent_text(e):
    en = e['entscheidung']
    return f"{en['stand']} · {en['durch']}"

def render_04(reg):
    f = OUT_04
    E, D = reg['eintraege'], reg['entscheidungen']
    st, es = Counter(e['status'] for e in E), Counter(e['entscheidung']['stand'] for e in E)
    det = rel(OUT_DET, f)
    L = ['# Avereth Engine – Ideen- und Entscheidungsübersicht', '',
         f"> **Erzeugt aus [`ideenregister/register.json`]({rel('ideenregister/register.json', f)}) mit `python3 -I ideenregister/register.py --schreiben`. Nicht von Hand bearbeiten:** Änderungen an Ideen, Status und Entscheidungen erfolgen nur im Register.", '',
         f"Unpriorisierte Übersicht, **keine Implementierungsfreigabe**. Strategische Auswahl künftiger Arbeit: [07]({rel('07_ROADMAP_NACH_10B_ENTWURF.md', f)}) · verbindliche Regeln: [02]({rel('02_DESIGN_KANON.md', f)}) · Projektstand: [03]({rel('03_AKTUELLER_PROJEKTSTAND.md', f)}) · Einzelheiten, Belege und Einwände: [Register]({det}) · historische Kennungen: [Zuordnung]({rel(OUT_ZUO, f)}) · Pflege: [Arbeitsweise]({rel('01_ARBEITSWEISE_GPT_CODEX.md', f)}#ideen-und-entscheidungsregister).", '',
         f"**Stand {reg['meta']['stand']}:** {len(E)} Einträge (" + ', '.join(f"{st.get(s, 0)} {s}" for s in reg['status_vokabular']) + f") · {len(D)} Entscheidungen.", '',
         '**Lesart:** *Umsetzung* beschreibt den Produktstand; *Entscheidung* sagt, wer was entschieden oder nur vorgeschlagen hat. Nutzer und Kanon sind verbindlich; Reviewer (GPT, Claude, Codex, Sol, Fable), Fachpläne und Kataloge machen Vorschläge. Historische Kennungen werden außerhalb ihres Ursprungsdokuments mit Quelle zitiert (z. B. „33er-Liste W8“ → WELT-04).', '',
         '## Offene, teilweise umgesetzte und ungeklärte Ideen', '']
    for dom, name in reg['domaenen'].items():
        rows = [e for e in E if e['domaene'] == dom and e['status'] != 'umgesetzt' and not e['id'].startswith('UI-I')]
        if not rows: continue
        L += [f'### {dom} – {name}', '', '| ID | Idee | Umsetzung | Entscheidung | Rest / Bedingung |', '|---|---|---|---|---|']
        for e in rows:
            rb = '; '.join(x for x in (e.get('rest'), e.get('bedingung')) if x)
            L.append(f"| [{e['id']}]({det}#{aid(e['id'])}) | {esc(e['titel'])} | {e['status']} | {esc(ent_text(e))} | {esc(rb) or '–'} |")
        L.append('')
    L += ['## UI-Ideenvorrat nach .275 (30.11.2026)', '',
          'Unpriorisierte Erweiterungsideen, kein Implementierungsauftrag; Text unverändert seit 30.11.2026, Status aus dem Register.', '',
          '| ID | Idee | Möglicher Nutzen / Leitplanke | Umsetzung |', '|---|---|---|---|']
    for e in [e for e in E if e['id'].startswith('UI-I')]:
        L.append(f"| [{e['id']}]({det}#{aid(e['id'])}) | {esc(e['titel'])} | {esc(e['nutzen'])} | {e['status']} |")
    L += ['', '## Umgesetzter Besitzstand', '', 'Vollständig umgesetzte historische Ideen (Einzelheiten im Register):', '']
    for dom, name in reg['domaenen'].items():
        rows = [e for e in E if e['domaene'] == dom and e['status'] == 'umgesetzt']
        if rows:
            L.append(f"- **{dom}:** " + ' · '.join(f"[{e['id']}]({det}#{aid(e['id'])}) {esc(e['titel'])}" for e in rows))
    L += ['', '<a name="historische-ideen-und-entscheidungsgedächtnis"></a>', '', '## Entscheidungsgedächtnis', '',
          'Verworfene, ersetzte und festgelegte Ansätze. Sie werden nicht still wiederbelebt; eine Wiederaufnahme braucht eine ausdrückliche Nutzerentscheidung.', '',
          '| ID | Ansatz | Art | Entscheider | Gültigkeit |', '|---|---|---|---|---|']
    for d in D:
        L.append(f"| [{d['id']}]({det}#{aid(d['id'])}) | {esc(d['titel'])} | {d['art']} | {esc(d['entscheider'])} | {d['gueltig']} |")
    L += ['', '## Historische Quellen', '',
          'Die Forschung H hat alle historischen Listen gegen .276 abgeglichen und ist abgeschlossen; ihre Berichte bleiben unveränderte Belege: ' +
          ' · '.join(f"[{k}]({rel(v, f)})" for k, v in reg['quellberichte'].items()) +
          f" · [Konsolidierung]({rel('recherche/AVERETH_276_FORSCHUNG_H_KONSOLIDIERUNG.md', f)}).",
          f"Frühere Fassungen dieser Datei: [Katalog bis 30.11.2026]({REPO}/blob/b60b07c/04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md) · [33 Kandidaten]({REPO}/blob/834fcd33de0f5043becf981bb16d675a6cdf0f73/07_ROADMAP_NACH_10B_ENTWURF.md) · [verdichteter 141-Punkte-Index, Einzelpunkte nie im Repository]({REPO}/blob/0ebf4496f185a69ebac235a337ab9dd2e2b470c7/04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md). Grundsätzlich ausgeschlossene Auswüchse: [Kanon §10]({rel('02_DESIGN_KANON.md', f)}#10-explizit-unerwünschte-auswüchse).", '']
    return '\n'.join(L)

def render_det(reg, hids):
    f = OUT_DET
    L = ['# Avereth – Ideen- und Entscheidungsregister (Detailansicht)', '',
         f"> **Erzeugt aus [`register.json`](register.json) mit `python3 -I ideenregister/register.py --schreiben`. Nicht von Hand bearbeiten.** Kompakte Übersicht: [04]({rel(OUT_04, f)}) · Zuordnung historischer Kennungen: [ZUORDNUNG.md](ZUORDNUNG.md).", '',
         '## Begriffe', '', '| Umsetzung | Bedeutung |', '|---|---|']
    L += [f'| {k} | {esc(v)} |' for k, v in reg['status_vokabular'].items()]
    L += ['', '| Entscheidung | Bedeutung |', '|---|---|'] + [f'| {k} | {esc(v)} |' for k, v in reg['entscheidung_vokabular'].items()]
    L += ['', f"**Wer entscheidet:** {esc(reg['entscheider_hinweis'])}", '',
          '**Forschung:** aktuelle Zuordnung zu den Forschungsbereichen ' + ', '.join(f'{k} {v}' for k, v in reg['forschungsbereiche'].items()) + '. Sie kann sich ändern; die Kennung bleibt.', '']
    for dom, name in reg['domaenen'].items():
        L += [f'## {dom} – {name}', '']
        for e in [e for e in reg['eintraege'] if e['domaene'] == dom]:
            en = e['entscheidung']
            L += [f'<a name="{aid(e["id"])}"></a>', '', f"### {e['id']} · {esc(e['titel'])}", '',
                  f"- **Umsetzung:** {e['status']} · **Entscheidung:** {en['stand']} – {esc(en['durch'])}" + (f" ({esc(en['hinweis'])})" if en.get('hinweis') else '') + f" · **Forschung:** {e.get('forschung') or '–'}"]
            if e.get('nutzen'): L.append(f"- **Möglicher Nutzen / Leitplanke (wortgleich):** {esc(e['nutzen'])}")
            for key, lab in (('besitzstand', 'Besitzstand'), ('rest', 'Offener Rest'), ('beobachtung', 'Beobachtung'), ('bedingung', 'Bedingung'), ('leitplanke', 'Leitplanke'), ('spielerwunsch', 'Spielerwunsch')):
                if e.get(key): L.append(f"- **{lab}:** {esc(e[key])}")
            for x in e.get('einwaende', []): L.append(f"- **Einwand:** {esc(x)}")
            if e.get('klassifikation'): L.append(f"- **Abweichende Einstufung der Quellberichte:** {esc(e['klassifikation'])}")
            if e.get('codebelege'): L.append(f"- **Codebelege (.276 `{reg['meta']['produkt'][:8]}`, `avereth-engine/`):** " + ' · '.join(f'`{esc(c)}`' for c in e['codebelege']))
            if e.get('quellen_d'): L.append(f"- **Quellenhinweise aus Bericht D:** {esc(e['quellen_d'])}")
            if e.get('aliase'): L.append(f"- **Aliase:** " + ', '.join(f'`{a}`' for a in e['aliase']))
            if e.get('kennungen'): L.append(f"- **Historische Kennungen:** " + ', '.join(f'`{k}`' for k in e['kennungen']))
            if e.get('siehe'): L.append(f"- **Siehe:** " + ', '.join(f'[{s}](#{aid(s)})' for s in e['siehe']))
            L += [f"- **Belege:** {belege(e, f)}", '']
    L += ['## Entscheidungsgedächtnis', '']
    for d in reg['entscheidungen']:
        L += [f'<a name="{aid(d["id"])}"></a>', '', f"### {d['id']} · {esc(d['titel'])}", '',
              f"- **Art:** {d['art']} · **Entscheider:** {esc(d['entscheider'])} · **Gültigkeit:** {d['gueltig']}" + (f" · **Seit:** {esc(d['seit'])}" if d.get('seit') else ''),
              f"- **Inhalt/Grund:** {esc(d['grund'])}"]
        if d.get('reaktivierung'): L.append(f"- **Wiederaufnahme nur:** {esc(d['reaktivierung'])}")
        if d.get('aliase'): L.append(f"- **Aliase:** " + ', '.join(f'`{a}`' for a in d['aliase']))
        if d.get('kennungen'): L.append(f"- **Historische Kennungen:** " + ', '.join(f'`{k}`' for k in d['kennungen']))
        if d.get('siehe'): L.append(f"- **Siehe:** " + ', '.join(f'[{s}](#{aid(s)})' for s in d['siehe']))
        L += [f"- **Belege:** {belege(d, f)}", '']
    return '\n'.join(L).rstrip() + '\n'

def render_zuo(reg, hids, owner, alias_owner):
    f = OUT_ZUO
    by = {x['id']: x for x in reg['eintraege'] + reg['entscheidungen']}
    t = lambda i: esc(by[i]['titel']) if i in by else '?'
    L = ['# Avereth – Zuordnung von Aliasen und historischen Kennungen', '',
         f"> **Erzeugt aus [`register.json`](register.json) mit `python3 -I ideenregister/register.py --schreiben`. Nicht von Hand bearbeiten.** Detailansicht: [REGISTER.md](REGISTER.md).", '',
         '## Alias-Präfixe', '', '| Präfix | Bedeutung | Bericht |', '|---|---|---|']
    for p, v in reg['alias_praefixe'].items():
        L.append(f"| `{p}:` | {esc(v)} | [{p}]({rel(reg['quellberichte'][p], f)}) |")
    L += ['', f"## Aliase der drei H-Berichte ({len(alias_owner)})", '', '| Alias | → | Titel |', '|---|---|---|']
    for a in sorted(alias_owner, key=lambda s: (s.split(':')[0], [int(n) if n.isdigit() else n for n in re.split(r'(\d+)', s)])):
        L.append(f"| `{a}` | [{alias_owner[a]}](REGISTER.md#{aid(alias_owner[a])}) | {t(alias_owner[a])} |")
    L += ['', '## Stillgelegte Kennungen', '', 'Diese Kennungen werden nie wiederverwendet.', '', '| Kennung | aufgegangen in |', '|---|---|']
    L += [f"| `{s}` | [{z}](REGISTER.md#{aid(z)}) |" for s, z in reg['stillgelegte_ids'].items()]
    L += ['', f"## Historische Kennungen ({len(hids)})", '',
          'Qualifizierte Kennungen aus der Inventur (Auftrag B): Präfix = Quelle (siehe unten), danach die Kennung im Ursprungsdokument.', '',
          '| Historische Kennung | Inhalt laut Quelle | → | Titel |', '|---|---|---|---|']
    for k, h in hids.items():
        o = owner[k][0]
        L.append(f"| `{k}` | {esc(h['text'])} | [{o}](REGISTER.md#{aid(o)}) | {t(o)} |")
    L += ['', '## Quellen der historischen Kennungen', '', '| Kürzel | Quelle | Fundstelle |', '|---|---|---|']
    for k, s in reg['quellen'].items():
        c = s.get('commit')
        link = f"[{c[:8]}]({REPO}/blob/{c}/{s['pfad']})" if c and s.get('pfad') else (f"[{s['pfad']}]({rel(s['pfad'], f)})" if s.get('pfad') and os.path.exists(os.path.join(ROOT, s['pfad'].split('#')[0])) else esc(s.get('pfad') or '–'))
        L.append(f"| {k} | {esc(s['titel'])} | {link} |")
    return '\n'.join(L).rstrip() + '\n'

def main():
    write = '--schreiben' in sys.argv
    reg = json.load(open(REG, encoding='utf-8'))
    hids, owner, alias_owner = check(reg, '--ohne-git' not in sys.argv)
    outputs = {}
    if not errors:
        outputs = {OUT_04: render_04(reg), OUT_DET: render_det(reg, hids), OUT_ZUO: render_zuo(reg, hids, owner, alias_owner)}
        for path, text in outputs.items():
            full = os.path.join(ROOT, path)
            old = open(full, encoding='utf-8').read() if os.path.exists(full) else None
            if write:
                if old != text:
                    with open(full, 'w', encoding='utf-8') as fh: fh.write(text)
                    print(f"geschrieben: {path}")
            elif old != text:
                err(f"{path} ist nicht aktuell – mit --schreiben neu erzeugen")
        # Links der erzeugten Texte prüfen
        for path, text in outputs.items():
            base = posixpath.dirname(path)
            for m in re.finditer(r'\]\(([^)\s]+)\)', re.sub(r'`[^`\n]*`', '', text)):
                u = m.group(1)
                if re.match(r'^(https?:|mailto:)', u): continue
                p, _, a = u.partition('#')
                target = posixpath.normpath(posixpath.join(base, p)) if p else path
                full = os.path.join(ROOT, target)
                if not os.path.exists(full) and target not in outputs: err(f"{path}: Link {u} – Datei fehlt"); continue
                if a and target.endswith('.md'):
                    content = outputs.get(target) or open(full, encoding='utf-8').read()
                    if a.lower() not in anchors(content): err(f"{path}: Link {u} – Anker fehlt")
    E = reg['eintraege']
    print(f"Register: {len(E)} Einträge, {len(reg['entscheidungen'])} Entscheidungen, {len(hids)} historische Kennungen, {len(alias_owner)} Aliase")
    print('Umsetzung: ' + ', '.join(f"{k} {v}" for k, v in Counter(e['status'] for e in E).items()))
    print('Entscheidung: ' + ', '.join(f"{k} {v}" for k, v in Counter(e['entscheidung']['stand'] for e in E).items()))
    for w in warnings: print('WARNUNG:', w)
    for e in errors: print('FEHLER:', e)
    print('OK' if not errors else f'{len(errors)} Fehler')
    sys.exit(1 if errors else 0)

if __name__ == '__main__':
    main()
