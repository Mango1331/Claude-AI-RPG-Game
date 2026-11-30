#!/usr/bin/env python3
"""Forschung I · Prüfung der Beispieldateien in ../schemata (nur Vorschläge, kein Produktformat).

Prüft: gültiges JSON; Vorschlagsstatus; nur vorhandene .277-Körperpläne; Ränge nur F/E (keine D+-Inhalte,
ENT-187); Qualität höchstens superior (O-G5-A); keine Berührung bestehender Inhaltsorte oder
Einstiegsdungeons (ENT-101/162, GPT-G-03).

Aufruf aus dem Repository-Wurzelverzeichnis:
    python3 -I recherche/AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT/skripte/i02_schemata_pruefen.py
"""
import json
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
SCHEMATA = os.path.normpath(os.path.join(HERE, '..', 'schemata'))

ANCHORS = {'rat', 'wolf', 'boar', 'deer', 'horse', 'bear', 'feline', 'serpent', 'raptor', 'arthropod', 'aquatic',
           'goblin', 'ogre', 'armored_beast', 'spirit', 'skeleton', 'ghoul', 'slime', 'goblin_shaman'}
EXISTING_IDS = {'loc.alderwatch', 'loc.glassmere', 'loc.ashbridge', 'loc.crownheart', 'loc.asterhall', 'loc.blackgate',
                'loc.cinder_throne', 'loc.thornheart', 'loc.mossback_warrens', 'loc.glimmerdeep_grotto',
                'loc.old_crown_catacombs'}
ENTRY_DUNGEONS = {'loc.mossback_warrens', 'loc.glimmerdeep_grotto', 'loc.old_crown_catacombs'}
RANKS = {'F', 'E'}
QUALITIES = {'crude', 'common', 'fine', 'superior'}


def walk(node, path=''):
    if isinstance(node, dict):
        for k, v in node.items():
            yield path + '.' + k, k, v
            yield from walk(v, path + '.' + k)
    elif isinstance(node, list):
        for i, v in enumerate(node):
            yield from walk(v, f'{path}[{i}]')


def check(name, data):
    errors = []
    status = str(data.get('_status', ''))
    if 'VORSCHLAG' not in status:
        errors.append('kein Vorschlagsstatus (_status)')
    for path, key, value in walk(data):
        if key in ('anchor', 'caster_anchor') and isinstance(value, str) and value not in ANCHORS:
            errors.append(f'{path}: unbekannter Körperplan {value!r}')
        if key in ('min', 'max', 'rank') and isinstance(value, str) and len(value) == 1 and value not in RANKS:
            errors.append(f'{path}: Rang {value!r} außerhalb F/E')
        if key == 'quality' and value not in QUALITIES:
            errors.append(f'{path}: Qualität {value!r} über superior')
        if key == 'touches_existing' and value:
            errors.append(f'{path}: berührt bestehende Inhalte {value!r}')
    if data.get('id') in EXISTING_IDS and name != 'siedlung_character.beispiel.json':
        errors.append(f'id {data.get("id")!r} überschreibt einen bestehenden Inhaltsort')
    if data.get('id') in ENTRY_DUNGEONS:
        errors.append('Einstiegsdungeon darf nicht verändert werden')
    return errors


def main():
    files = sorted(f for f in os.listdir(SCHEMATA) if f.endswith('.json'))
    failed = 0
    for f in files:
        with open(os.path.join(SCHEMATA, f), encoding='utf-8') as fh:
            data = json.load(fh)
        errs = check(f, data)
        print(('OK   ' if not errs else 'FEHL ') + f)
        for e in errs:
            print('     - ' + e)
        failed += bool(errs)
    print(f'{len(files)} Dateien, {failed} mit Fehlern')
    return 1 if failed else 0


if __name__ == '__main__':
    sys.exit(main())
