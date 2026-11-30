#!/usr/bin/env python3
"""Forschung H – Prüfer und Generator für das Ideen- und Entscheidungsregister.

Liest inventar.json (im selben Ordner), prüft die Konsistenz und erzeugt ZUORDNUNG.md.
Ändert nichts außerhalb dieses Ordners. Aufruf aus dem Repository-Wurzelverzeichnis:

    python3 -I recherche/AVERETH_276_FORSCHUNG_H_IDEEN_UND_ENTSCHEIDUNGSINVENTUR/pruefe_inventar.py

Optional --bericht <pfad>: prüft zusätzlich relative Links und Commit-SHAs eines Markdown-Berichts.
Exitcode 0 = keine Fehler (Warnungen möglich), 1 = Fehler.
"""
import json, os, re, subprocess, sys
from collections import Counter, defaultdict

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
REG = os.path.join(HERE, 'inventar.json')
OUT = os.path.join(HERE, 'ZUORDNUNG.md')

errors, warnings = [], []
def err(m): errors.append(m)
def warn(m): warnings.append(m)

def git(*args):
    try:
        return subprocess.run(['git', '-C', ROOT, *args], capture_output=True, text=True, check=False)
    except FileNotFoundError:
        return None

def commit_exists(sha):
    r = git('cat-file', '-e', f'{sha}^{{commit}}')
    return r is not None and r.returncode == 0

def load():
    with open(REG, encoding='utf-8') as f:
        return json.load(f)

def check(reg):
    vocab = set(reg['status_vokabular'])
    dvocab = set(reg['entscheidungsarten'])
    srcs = reg['quellen']
    hids = {}
    for h in reg['historische_kennungen']:
        if h['id'] in hids: err(f"historische Kennung doppelt definiert: {h['id']}")
        hids[h['id']] = h
        if h['quelle'] not in srcs: err(f"{h['id']}: unbekannte Quelle {h['quelle']}")
    for k, s in srcs.items():
        if s.get('commit') and not commit_exists(s['commit']):
            err(f"Quelle {k}: Commit {s['commit']} lokal nicht vorhanden (git fetch origin main)")
        if s.get('commit') and s.get('pfad'):
            r = git('cat-file', '-e', f"{s['commit']}:{s['pfad']}")
            if r is None or r.returncode != 0: err(f"Quelle {k}: {s['pfad']} fehlt in {s['commit'][:8]}")
    owner = defaultdict(list)
    ids = Counter()
    for e in reg['eintraege']:
        ids[e['id']] += 1
        if e['status'] not in vocab: err(f"{e['id']}: Status '{e['status']}' nicht im Vokabular")
        if not e.get('kennungen'): err(f"{e['id']}: keine historische Kennung")
        if not e.get('belege'): err(f"{e['id']}: kein Beleg")
        if e['status'] in ('teilweise', 'offen', 'zurückgestellt') and not e.get('rest'):
            err(f"{e['id']}: Status {e['status']} ohne benannten offenen Rest")
        if e['status'] == 'zurückgestellt' and not e.get('gate'):
            warn(f"{e['id']}: zurückgestellt ohne Wiederaufnahmebedingung")
        for k in e.get('kennungen', []): owner[k].append(e['id'])
    for d in reg['entscheidungen']:
        ids[d['id']] += 1
        if d['art'] not in dvocab: err(f"{d['id']}: Entscheidungsart '{d['art']}' unbekannt")
        if not d.get('belege'): err(f"{d['id']}: kein Beleg")
        for k in d.get('kennungen', []): owner[k].append(d['id'])
    for i, c in ids.items():
        if c > 1: err(f"kanonische ID doppelt: {i}")
    known = set(ids)
    for e in reg['eintraege'] + reg['entscheidungen']:
        for x in e.get('siehe', []):
            if x not in known: err(f"{e['id']}: Querverweis auf unbekannte ID {x}")
    for k in hids:
        if not owner.get(k): err(f"historische Kennung ohne kanonischen Eintrag: {k}")
        elif len(owner[k]) > 1: err(f"historische Kennung mehrfach primär zugeordnet: {k} -> {owner[k]}")
    for k in owner:
        if k not in hids: err(f"Eintrag verweist auf undefinierte historische Kennung: {k} ({owner[k]})")
    return hids, owner

def esc(s):
    return str(s).replace('|', '\\|').replace('\n', ' ')

def render(reg, hids, owner):
    by_id = {e['id']: e for e in reg['eintraege'] + reg['entscheidungen']}
    stat = Counter(e['status'] for e in reg['eintraege'])
    arts = Counter(d['art'] for d in reg['entscheidungen'])
    src_count = Counter(h['quelle'] for h in reg['historische_kennungen'])
    L = ['# Forschung H – Zuordnung aller historischen Kennungen', '',
         f"Automatisch erzeugt von `pruefe_inventar.py` aus `inventar.json` (Registerstand {reg['meta']['stand']}). Nicht von Hand bearbeiten.", '',
         f"**{len(hids)} historische Kennungen** aus {len(reg['quellen'])} Quellen → **{len(reg['eintraege'])} kanonische Einträge** und **{len(reg['entscheidungen'])} Entscheidungen**.", '',
         '| Status kanonischer Einträge | Anzahl |', '|---|---:|']
    L += [f'| {s} | {stat.get(s, 0)} |' for s in reg['status_vokabular']]
    L += ['', '| Entscheidungsart | Anzahl |', '|---|---:|']
    L += [f'| {a} | {arts.get(a, 0)} |' for a in reg['entscheidungsarten']]
    L += ['', '## Quellen', '', '| Kürzel | Quelle | Commit | Kennungen |', '|---|---|---|---:|']
    for k, s in reg['quellen'].items():
        c = s.get('commit')
        link = f"[{c[:8]}](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/{c}/{s['pfad']})" if c and s.get('pfad') else (s.get('pfad') or '–')
        L.append(f"| {k} | {esc(s['titel'])} | {link} | {src_count.get(k, 0)} |")
    L += ['', '## Historische Kennung → kanonischer Eintrag', '',
          '| Historische Kennung | Inhalt laut Quelle | → | Status | Kanonischer Titel |', '|---|---|---|---|---|']
    for k, h in hids.items():
        o = owner.get(k, ['?'])[0]
        e = by_id.get(o, {})
        st = e.get('status') or e.get('art', '?')
        L.append(f"| `{k}` | {esc(h['text'])} | {o} | {st} | {esc(e.get('titel', '?'))} |")
    L += ['', '## Kanonische Einträge im Detail', '']
    for e in reg['eintraege']:
        L.append(f"### {e['id']} · {esc(e['titel'])}")
        L.append('')
        L.append(f"- **Status:** {e['status']} · **Feld:** {e['feld']} · **Forschung:** {e.get('forschung') or '–'}")
        if e.get('umgesetzt'): L.append(f"- **Umgesetzt:** {esc(e['umgesetzt'])}")
        if e.get('rest'): L.append(f"- **Offener Rest:** {esc(e['rest'])}")
        if e.get('gate'): L.append(f"- **Wiederaufnahme:** {esc(e['gate'])}")
        if e.get('leitplanke'): L.append(f"- **Leitplanke:** {esc(e['leitplanke'])}")
        L.append(f"- **Historische Kennungen:** {', '.join('`'+k+'`' for k in e['kennungen'])}")
        if e.get('siehe'): L.append(f"- **Siehe auch:** {', '.join(e['siehe'])}")
        L.append(f"- **Belege:** {' · '.join(e['belege'])}")
        L.append('')
    L += ['## Entscheidungsgedächtnis (verworfen, ersetzt, ausgeschlossen)', '']
    for d in reg['entscheidungen']:
        L.append(f"### {d['id']} · {esc(d['titel'])}")
        L.append('')
        L.append(f"- **Art:** {d['art']} · **Seit:** {d.get('seit', '–')}")
        L.append(f"- **Inhalt/Grund:** {esc(d['grund'])}")
        if d.get('reaktivierung'): L.append(f"- **Wiederöffnen nur:** {esc(d['reaktivierung'])}")
        if d.get('kennungen'): L.append(f"- **Historische Kennungen:** {', '.join('`'+k+'`' for k in d['kennungen'])}")
        if d.get('siehe'): L.append(f"- **Siehe auch:** {', '.join(d['siehe'])}")
        L.append(f"- **Belege:** {' · '.join(d['belege'])}")
        L.append('')
    with open(OUT, 'w', encoding='utf-8') as f:
        f.write('\n'.join(L).rstrip() + '\n')

LINK = re.compile(r'\]\(([^)\s]+)\)')
SHA = re.compile(r'github\.com/Mango1331/Claude-AI-RPG-Game/(?:blob|tree|commit)/([0-9a-f]{7,40})')

def check_report(path):
    base = os.path.dirname(os.path.abspath(path))
    text = open(path, encoding='utf-8').read()
    # Codeblöcke (``` oder ````) enthalten einbaufertigen Text für andere Dateien; ihre Links gelten dort, nicht hier
    text = re.sub(r'(?ms)^(`{3,})[^\n]*\n.*?^\1[ \t]*$', '', text)
    n_rel = n_sha = 0
    for m in LINK.finditer(text):
        u = m.group(1)
        if u.startswith(('http://', 'https://', '#', 'mailto:')):
            continue
        n_rel += 1
        p = os.path.normpath(os.path.join(base, u.split('#')[0]))
        if not os.path.exists(p): err(f"Bericht: relativer Link ohne Ziel: {u}")
    for m in SHA.finditer(text):
        n_sha += 1
        if not commit_exists(m.group(1)): err(f"Bericht: Commit {m.group(1)} lokal nicht auflösbar")
    return n_rel, n_sha

def main():
    reg = load()
    hids, owner = check(reg)
    render(reg, hids, owner)
    print(f"Register: {len(hids)} historische Kennungen, {len(reg['eintraege'])} Einträge, {len(reg['entscheidungen'])} Entscheidungen")
    print('Status:', dict(Counter(e['status'] for e in reg['eintraege'])))
    if '--bericht' in sys.argv:
        for p in sys.argv[sys.argv.index('--bericht') + 1:]:
            n_rel, n_sha = check_report(p)
            print(f"Bericht {os.path.relpath(p, ROOT)}: {n_rel} relative Links, {n_sha} Commit-Links geprüft")
    for w in warnings: print('WARNUNG:', w)
    for e in errors: print('FEHLER:', e)
    print('ERGEBNIS:', 'OK' if not errors else f'{len(errors)} Fehler')
    sys.exit(1 if errors else 0)

if __name__ == '__main__':
    main()
