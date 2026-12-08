"""Describe the actual campaign starts using technical records after the blind reviews are frozen."""
import argparse
import hashlib
import json
from datetime import datetime
from pathlib import Path


LAB = Path(__file__).resolve().parents[1]


def read(path):
    return json.loads(path.read_text(encoding='utf-8'))


def instant(value):
    return datetime.fromisoformat(value.replace('Z', '+00:00'))


def build(lab):
    planned = set(read(lab / 'meter/budget.json')['shares'])
    seeds = {}
    for key in sorted(planned):
        arm, seed = key.split('-')
        seeds.setdefault(int(seed), {})[arm] = key
    if any(set(arms) != {'A0', 'K0'} for arms in seeds.values()):
        raise ValueError('Der festgelegte Plan muss für jeden Seed beide Produktarme enthalten.')

    halt = read(lab / 'meter/halt.json')
    marker = (lab / 'analysis/abschluss/operator-stop').read_text().strip()
    if instant(halt['at']) != instant(marker):
        raise ValueError('Operator-Stopp und Kostenwächter tragen verschiedene Zeitpunkte.')
    refused = set()
    dispatched_campaigns = set()
    for line in (lab / 'meter/ledger.jsonl').read_text().splitlines():
        row = json.loads(line)
        if row.get('attempt') and row.get('role') != 'preflight':
            dispatched_campaigns.add(row['run'])
        if row.get('refused') == 'billing or route audit requires review' and instant(row['at']) >= instant(marker):
            refused.add(row['run'])

    arms = {}
    for file in sorted((lab / 'originals').glob('*/manifest.json')):
        m = read(file)
        key = m['key']
        if key != file.parent.name or key not in planned or key != f"{m['variant']}-{m['seed']}" or key in arms:
            raise ValueError('Unbekannte oder widersprüchliche Laufidentität: ' + key)
        found = list((lab / 'runs' / key).glob('20*/run.json'))
        if len(found) != 1:
            raise ValueError('Widersprüchliche Zahl der technischen Laufakten: ' + key)
        folder = found[0].parent
        check = read(folder / 'campaign-check.json')
        metrics = read(folder / 'metrics.json')
        if metrics['inputs'] != m['inputs'] or check['inputs'] != m['inputs'] or metrics['end'] != m['end']:
            raise ValueError('Technische Laufakte und Manifest widersprechen sich: ' + key)
        initial = json.dumps(check['initialEvents'], sort_keys=True, separators=(',', ':'), ensure_ascii=False).encode()
        arms[key] = dict(lauf=key, arm=m['variant'], seed=m['seed'], begonnen=True, eingaben=m['inputs'],
                         initialereignisseSHA256=hashlib.sha256(initial).hexdigest(),
                         commit=m['commit'], serie=m['cohort'], foldFehler=check['foldErrors'],
                         speichernNeuladen=check['savedReloadEqual'], revisionen=check['revisions'],
                         host=metrics['host'], integritaet=read(folder / 'evaluation.json').get('integrity'),
                         runnerEnde=m['end'], lokaleSperreNachOperatorstopp=key in refused)
    started = {p.parent.parent.name for p in (lab / 'runs').glob('*/20*/run.json')}
    if started != set(arms) or not dispatched_campaigns <= set(arms):
        raise ValueError('Mindestens ein begonnener Lauf fehlt in den Originalmanifesten.')
    complete = [dict(seed=seed, laeufe=list(pair.values())) for seed, pair in seeds.items() if all(key in arms for key in pair.values())]
    return dict(geplanteSeeds=len(seeds), geplanteArme=len(planned), begonneneArme=len(arms),
                nichtBegonneneArme=sorted(planned.difference(arms)), anzahlVollstaendigerSeedpaare=len(complete),
                paare=complete, paarweiserProduktvergleichMoeglich=bool(complete),
                studienende=dict(art='Operator-Stopp', zeit=halt['at'], grund=halt['reason']),
                laeufe=list(arms.values()))


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--lab', type=Path, default=LAB)
    args = parser.parse_args()
    if not (args.lab / 'analysis/blind-main/state-freeze.sha256').is_file():
        parser.exit(2, 'Blindbewertung noch offen; kein Integritätsbericht erstellt.\n')
    report = build(args.lab)
    path = args.lab / 'analysis/integritaet-und-paarstart.json'
    path.write_text(json.dumps(report, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')


if __name__ == '__main__':
    main()
