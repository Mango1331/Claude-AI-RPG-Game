"""Check the frozen reviews without exposing assignments, text or individual counts."""
import argparse
import hashlib
import json
from pathlib import Path


def require(condition, message):
    if not condition:
        raise ValueError(message)


def verify(group):
    complete = {p.stem: json.loads(p.read_bytes())['inputs'] for p in (group / 'complete').glob('*.json')}
    require(len(complete) == 4, 'Vier abgeschlossene Laufmarker werden benötigt.')
    for folder, suffix in [('story','jsonl'),('state','jsonl'),('lesung1','tsv'),('lesung2','tsv'),('freeze','json')]:
        aliases = {p.stem.split('-')[0] for p in (group/folder).glob('*.'+suffix)}
        require(aliases == set(complete), 'Anonyme Quellen, Lesungen oder Festschreibungen sind unvollständig.')
    for name,phase in [('story-freeze.sha256','lesung1'),('state-freeze.sha256','lesung2')]:
        ledger = group/name
        if ledger.is_file():
            frozen = {}
            for line in ledger.read_text().splitlines():
                checksum,relative = line.split(maxsplit=1)
                require(relative not in frozen, 'Doppelter Eintrag in der gemeinsamen Festschreibung.')
                frozen[relative] = checksum
            actual = {f.relative_to(group).as_posix():hashlib.sha256(f.read_bytes()).hexdigest() for f in (group/phase).glob('*.tsv')}
            require(frozen==actual, 'Die gemeinsame Festschreibung weicht von den Bewertungen ab.')
    for alias,count in complete.items():
        require(type(count) is int and count>0, 'Ungültige Eingabenzahl.')
        ids = list(range(1,count+1))
        story_hashes = {}
        digest = hashlib.sha256(b'[')
        for channel in ('story','state'):
            with (group/channel/(alias+'.jsonl')).open() as stream:
                seen = []
                for number,line in enumerate(stream,1):
                    row = json.loads(line)
                    seen.append(row['turn'])
                    if channel == 'story':
                        if number>1:
                            digest.update(b', ')
                        digest.update(json.dumps(row,ensure_ascii=False).encode())
                        end = digest.copy()
                        end.update(b']')
                        story_hashes[number] = end.hexdigest()
                require(seen == ids, 'Quellenprojektion unvollständig oder unsortiert.')
        for phase in ('lesung1','lesung2'):
            fields = 3 if phase=='lesung1' else 4
            documents = {}
            covered = []
            for block in sorted((group/phase).glob(alias+'-*.tsv')):
                payload = block.read_bytes()
                segments = [line.split('\t') for line in payload.decode().splitlines() if line.strip()]
                require(segments and all(len(row)==fields and all(v.strip() for v in row) for row in segments),
                        'Mindestens eine Bewertungszeile hat fehlende Felder.')
                require(all(row[0].isdigit() for row in segments), 'Eingabenummer der Lesung fehlt.')
                if phase=='lesung2':
                    require(all(row[1] in {'F','P','L','O','C'} for row in segments), 'Ungültiges Zustandsurteil.')
                numbers = [int(row[0]) for row in segments]
                covered.extend(numbers)
                documents[block.name] = (numbers,hashlib.sha256(payload).hexdigest())
            require(covered==ids, 'Eine Lesung hat Lücken, Duplikate oder zusätzliche Eingaben.')
            signed = set()
            for pin in (group/'freeze').glob(f'{alias}-{phase}-*.json'):
                record = json.loads(pin.read_bytes())
                through = record['through']
                require(through in story_hashes and record['storySHA256']==story_hashes[through],
                        'Originalprojektion stimmt nicht mit ihrer Festschreibung überein.')
                chosen = record['review']
                require(set(chosen)<=set(documents) and all(chosen[k]==documents[k][1] for k in chosen),
                        'Nachträglich veränderte oder fehlende Lesung.')
                require(sorted(n for k in chosen for n in documents[k][0])==list(range(1,through+1)),
                        'Festschreibung enthält keinen lückenlosen Präfix.')
                signed.add(through)
            require(count in signed, 'Die endgültige Lesung ist noch nicht vollständig festgeschrieben.')
    return complete


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('group', nargs='?', default='blind-main')
    args = parser.parse_args()
    folder = Path(__file__).resolve().parents[1]/'analysis'/args.group
    try:
        verify(folder)
    except (OSError,ValueError,TypeError,KeyError):
        raise SystemExit('Blindprüfung offen oder Belege inkonsistent.') from None
    print('Vier unabhängige Kampagnen sind in beiden Lesungen vollständig und lückenlos festgeschrieben.')
