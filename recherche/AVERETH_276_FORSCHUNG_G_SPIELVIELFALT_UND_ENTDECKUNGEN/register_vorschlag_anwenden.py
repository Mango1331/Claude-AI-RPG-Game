#!/usr/bin/env python3
"""Forschung G – wendet register_vorschlag.json auf ideenregister/register.json an (nur nach Nutzerentscheidung).

Aufruf aus dem Repository-Wurzelverzeichnis:
  python3 -I recherche/AVERETH_276_FORSCHUNG_G_SPIELVIELFALT_UND_ENTDECKUNGEN/register_vorschlag_anwenden.py
  python3 -I ideenregister/register.py --schreiben
Optional: --register <Pfad> (andere register.json, z. B. eine Prüfkopie). Das Format bleibt json.dumps(indent=1,
ensure_ascii=False) + Zeilenende wie im Original. Bereits vorhandene Kennungen werden nicht überschrieben (Abbruch).
"""
import json, os, sys

HERE = os.path.dirname(os.path.abspath(__file__))
reg_path = sys.argv[sys.argv.index('--register') + 1] if '--register' in sys.argv else os.path.join(HERE, '..', '..', 'ideenregister', 'register.json')
vor = json.load(open(os.path.join(HERE, 'register_vorschlag.json'), encoding='utf-8'))
reg = json.load(open(reg_path, encoding='utf-8'))
ids = {e['id'] for e in reg['eintraege']} | {d['id'] for d in reg['entscheidungen']}
for e in vor['neue_eintraege'] + vor['neue_entscheidungen']:
    if e['id'] in ids:
        sys.exit(f"{e['id']} existiert bereits – Vorschlag nicht angewendet")
for n in vor['neue_eintraege']:
    # direkt hinter dem letzten vorhandenen Eintrag derselben Domäne einfügen (keine Umsortierung bestehender Einträge)
    pos = max((i for i, e in enumerate(reg['eintraege']) if e['domaene'] == n['domaene']), default=len(reg['eintraege']) - 1)
    reg['eintraege'].insert(pos + 1, n)
reg['entscheidungen'].extend(vor['neue_entscheidungen'])
by_id = {e['id']: e for e in reg['eintraege']}
for a in vor['aenderungen']:
    e = by_id[a['id']]
    if 'entscheidung' in a:
        e['entscheidung'] = a['entscheidung']
    if a.get('beobachtung_anhaengen'):
        e['beobachtung'] = (e.get('beobachtung', '').rstrip() + ' ' + a['beobachtung_anhaengen']).strip()
    for s in a.get('siehe_anhaengen', []):
        if s not in e.setdefault('siehe', []):
            e['siehe'].append(s)
    for b in a.get('belege_anhaengen', []):
        if b not in e.setdefault('belege', []):
            e['belege'].append(b)
with open(reg_path, 'w', encoding='utf-8') as f:
    f.write(json.dumps(reg, ensure_ascii=False, indent=1) + '\n')
print(f"angewendet: {len(vor['neue_eintraege'])} neue Einträge, {len(vor['neue_entscheidungen'])} Entscheidungen, {len(vor['aenderungen'])} Änderungen -> {reg_path}")
