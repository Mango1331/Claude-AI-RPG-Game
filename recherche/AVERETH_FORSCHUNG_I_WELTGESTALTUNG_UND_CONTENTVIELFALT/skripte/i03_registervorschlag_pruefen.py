#!/usr/bin/env python3
"""Forschung I · Registervorschlag in einer WEGWERFKOPIE anwenden und mit register.py prüfen.

Ändert das echte Repository NICHT. Ablauf:
  1. Hardlink-Kopie des Arbeitsbaums (ohne .git) in ein Zielverzeichnis außerhalb des Repositorys.
  2. register.json und die drei erzeugten Dateien in der Kopie durch echte Kopien ersetzen (Hardlinks lösen),
     damit register.py --schreiben nur die Kopie verändert.
  3. Vorschlag anwenden: Forschungsbereich I, neue Einträge, Beobachtungen und Belege an bestehende Einträge anhängen.
  4. python3 -I ideenregister/register.py --ohne-git --schreiben in der Kopie ausführen und Ergebnis melden.

Aufruf aus dem Repository-Wurzelverzeichnis:
    python3 -I recherche/AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT/skripte/i03_registervorschlag_pruefen.py <zielverzeichnis>
Das Zielverzeichnis darf nicht existieren und muss außerhalb des Repositorys liegen.
"""
import json
import os
import shutil
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..'))
VORSCHLAG = os.path.join(HERE, '..', 'register_vorschlag_forschung_i.json')
GENERATED = ['ideenregister/register.json', 'ideenregister/REGISTER.md', 'ideenregister/ZUORDNUNG.md',
             '04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md']


def hardlink_copy(src, dst):
    def copy(s, d):
        os.link(s, d)
    shutil.copytree(src, dst, copy_function=copy, ignore=shutil.ignore_patterns('.git'))


def main():
    if len(sys.argv) != 2:
        print(__doc__)
        return 2
    target = os.path.abspath(sys.argv[1])
    if os.path.exists(target) or target.startswith(ROOT + os.sep):
        print('Zielverzeichnis existiert bereits oder liegt im Repository:', target)
        return 2
    hardlink_copy(ROOT, target)
    for rel in GENERATED:
        p = os.path.join(target, rel)
        data = open(p, 'rb').read()
        os.unlink(p)                      # Hardlink lösen: neue, eigene Datei
        with open(p, 'wb') as fh:
            fh.write(data)
    reg_path = os.path.join(target, 'ideenregister', 'register.json')
    reg = json.load(open(reg_path, encoding='utf-8'))
    vor = json.load(open(VORSCHLAG, encoding='utf-8'))
    reg['forschungsbereiche'].update(vor['forschungsbereich'])
    known = {e['id'] for e in reg['eintraege']}
    for e in vor['neue_eintraege']:
        if e['id'] in known:
            print('Kennung bereits vergeben:', e['id'])
            return 1
        reg['eintraege'].append(e)
    by_id = {e['id']: e for e in reg['eintraege']}
    for erg in vor['ergaenzungen']:
        e = by_id[erg['id']]
        e['beobachtung'] = (e.get('beobachtung', '') + (' ' if e.get('beobachtung') else '') + erg['beobachtung']).strip()
        if erg['beleg'] not in e['belege']:
            e['belege'].append(erg['beleg'])
    with open(reg_path, 'w', encoding='utf-8') as fh:
        json.dump(reg, fh, ensure_ascii=False, indent=1)
        fh.write('\n')
    run = subprocess.run([sys.executable, '-I', 'ideenregister/register.py', '--ohne-git', '--schreiben'],
                         cwd=target, capture_output=True, text=True)
    print(run.stdout.strip())
    if run.stderr.strip():
        print(run.stderr.strip())
    print('Exitcode register.py:', run.returncode)
    print('Neue Einträge:', ', '.join(e['id'] for e in vor['neue_eintraege']),
          '· ergänzt:', ', '.join(x['id'] for x in vor['ergaenzungen']))
    return run.returncode


if __name__ == '__main__':
    sys.exit(main())
