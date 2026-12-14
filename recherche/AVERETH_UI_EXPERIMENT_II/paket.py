"""Reproducible, offline installation archive. Input is a local Git checkout with the pinned object."""
import hashlib
import io
import json
from pathlib import Path
import re
import subprocess
import sys
import zipfile

REV = '4b246b8f56f40eab91c59db5bffcbcd6674bc0f7'
REPO = Path(sys.argv[1]).resolve()
OUTPUT = Path(sys.argv[2]).resolve()
PREFIX = 'avereth-engine/'
INCLUDE = ['manifest.json','package.json','index.js','style.css','src','content','regex','lorebook','presets','schemas',
           'tools/media','docs/ATMOSPHAERE_MEDIEN.md','docs/BUEHNE_290.md','docs/TESTS.md','README.md']

def git(*args):
    return subprocess.check_output(['git', '-C', str(REPO), *args])

assert git('rev-parse', REV).decode().strip() == REV
archive = git('archive', '--format=zip', REV, '--', *[PREFIX + part for part in INCLUDE])
with zipfile.ZipFile(io.BytesIO(archive)) as source:
    files = {f.filename: source.read(f) for f in source.infolist() if not f.is_dir()}
assert all(path.startswith(PREFIX) and '..' not in Path(path).parts for path in files)
assert json.loads(files[PREFIX+'manifest.json'])['version'] == '4.3.0-c.6.6.290'
runner = git('show', REV+':avereth-engine/tools/st_live/run_c.mjs').decode()
greeting = re.search(r"^const first = '([^']+)';", runner, re.M)[1].replace('\\n','\n')
contract = files[PREFIX+'content/narrator/Avereth_Narrator_Contract_v4.txt'].decode()
world = 'Avereth World Lore v0.15'
data = dict(name='Avereth V4', description=contract, personality='', scenario='', first_mes=greeting,
            mes_example='', creator_notes='Avereth UI II · .290', system_prompt='', post_history_instructions='',
            alternate_greetings=[], tags=[], creator='Avereth RPG project', character_version='4.3.0-c.6.6.290',
            extensions={'world':world})
card = dict(spec='chara_card_v2', spec_version='2.0', data=data, **{k:data[k] for k in
            ['name','description','personality','scenario','first_mes','mes_example']})
files['Import/Avereth V4.json'] = (json.dumps(card, ensure_ascii=False, indent=2)+'\n').encode()
files['Import/'+world+'.json'] = files[PREFIX+'lorebook/Avereth_World_Lore_v0.15.json']
files['Import/Avereth Narrator V4.json'] = files[PREFIX+'presets/Avereth Narrator V4.json']
files['START-HIER.md'] = f"""# Avereth · Spielbühne II · .290

Experimentstand [{REV[:8]}](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/{REV}/avereth-engine). Die reguläre Engine trägt dieselbe Versionsnummer.

## Wenn das erste Bühnenpaket bereits läuft

Beende ST und sichere den bisherigen Ordner `avereth-engine` außerhalb des Erweiterungsverzeichnisses. Setze dort den ganzen neuen Ordner aus der ZIP ein. Die `manifest.json` liegt direkt in `avereth-engine`. Starte ST neu und lade den Browser mit Strg + Umschalt + R neu. Karte, Narrator-Vertrag, Preset und Lorebook des ersten Bühnenpakets kannst du unverändert weiterverwenden. Zusätzliche Importe sind in diesem Fall unnötig.

Für die Spielprobe empfehlen wir eine neue Einzelkampagne in einer getrennten Installation. Wähle **✦ Bühne** über der Eingabe. Über ⚙ kannst du „Figuren“, „Spektakel“ und „Klar“ vergleichen. Die Gilde kann auf einen ausdrücklichen Klick sofort registrieren oder einen Auftrag buchen. In der Anleitung steht, wann reguläre Modellaufrufe möglich bleiben.

## Nur für eine neue Einrichtung

1. Nutze eine separate ST-Installation 1.19.1 und eine neue Kampagne. Starte eine frische Installation zunächst einmal und beende sie wieder, damit der Datenordner existiert. Bei beendetem ST nur den Ordner `avereth-engine` nach `SillyTavern/data/<Benutzer>/extensions/` kopieren. Einen alten Ordner vorher außerhalb von ST sichern.
2. ST starten. Unter API-Verbindungen **Chat Completion** auswählen. Aus `Import` zuerst `Avereth World Lore v0.15.json` als Weltinfo, dann `Avereth Narrator V4.json` als Chat-Completion-Preset und `Avereth V4.json` als Charakter importieren. Den Dateinamen der Weltinfo beibehalten.
3. Das Preset auswählen und die Karte in der Charakterliste öffnen. Mit Umschalt+Klick auf den Globus der Karte prüfen, dass „Primary Lorebook“ auf „Avereth World Lore v0.15“ steht. Eine globale Aktivierung ist dafür unnötig.
4. Eine neue Einzelkampagne mit aktivierter Avereth-Erweiterung verwendet automatisch V4-C. Wähle nach der Begrüßung „✦ Bühne“ über der Texteingabe. Rechts oben führt „ST“ zurück. Bei „Speichern offen“ den aktuellen Chat prüfen und bei zutreffendem Stand „Abschluss prüfen / fortsetzen“ verwenden. Das löst keine zweite Spielhandlung aus.
5. Vor dem ersten Senden einschließlich der Klassenwahl eine funktionierende eigene Chat-Completion-Verbindung herstellen. Die Karte enthält die Beschreibung und Begrüßung der isolierten Testinstallation. Prüfe, ob die Kontext- und Antwortlänge des Presets zum gewählten Modell passen. Das Paket enthält weder Zugangsdaten noch eine Modellverbindung. Bei kostenpflichtigen Modellen können Kosten entstehen.

[Bedienung, Rückfall, Medien und bekannte Grenzen](avereth-engine/docs/BUEHNE_290.md) · [Prüfbericht](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/main/recherche/AVERETH_UI_EXPERIMENT_II/README.md)
""".encode()
files['SHA256SUMS.txt'] = ''.join(hashlib.sha256(files[k]).hexdigest()+'  '+k+'\n' for k in sorted(files)).encode()
with zipfile.ZipFile(OUTPUT, 'w') as bundle:
    for name in sorted(files):
        entry = zipfile.ZipInfo(name, (2026,12,14,0,0,0))
        entry.external_attr = 0o100644 << 16
        bundle.writestr(entry, files[name], compress_type=zipfile.ZIP_DEFLATED, compresslevel=8)
with zipfile.ZipFile(OUTPUT) as bundle:
    assert not bundle.testzip()
    assert json.loads(bundle.read('Import/Avereth V4.json'))['data']['description'] == contract
    assert all(bundle.read(path) == payload for path, payload in files.items())
print(len(files), 'Dateien', OUTPUT.stat().st_size, 'Bytes', hashlib.sha256(OUTPUT.read_bytes()).hexdigest())
