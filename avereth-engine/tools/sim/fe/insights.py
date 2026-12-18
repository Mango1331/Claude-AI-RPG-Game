"""Summarise earned passives in archived adventure.run journals. Run from tools/sim."""
from argparse import ArgumentParser
from collections import defaultdict
import gzip
import json
from pathlib import Path
from statistics import median


def table(head, rows):
    print('|', ' | '.join(head.split()), '|')
    print('|', ' | '.join('---' for _ in head.split()), '|')
    for row in rows:
        print('|', ' | '.join(map(str, row)), '|')
    print()


def counts(offers):
    return [sum(p['quality'] == q for p in offers) for q in ('ordinary', 'rare', 'legendary')]


def cohort(group, runs):
    logs = [run['fe'] for run in runs]
    offers = [p for log in logs for p in log['passives']]
    learned = [p for p in offers if p['status'] == 'accepted']
    first = [min(p['gained_level'] for p in log['passives'] if p['status'] == 'accepted')
             for log in logs if any(p['status'] == 'accepted' for p in log['passives'])]
    return [*group, len(logs), sum(bool(log['passives']) for log in logs),
            sum(lvl < 15 for lvl in first), len(first), median(first) if first else '-',
            sum(any(p['uses'] for p in log['passives']) for log in logs),
            sum(p['level'] < 15 for p in offers), *counts(offers), len(learned),
            sum(p['status'] == 'declined' for p in offers), sum(p['status'] == 'open' for p in offers),
            sum('lost_level' in p for p in learned), sum(p['fights'] > 0 for p in learned),
            sum(p['uses'] > 0 for p in learned), sum(len(log['pending']) for log in logs),
            sum(len(log['refused']) for log in logs)]


def report(series, split):
    folder = Path('results/fe') / series
    with gzip.open(folder / 'plan.json.gz', 'rt') as f:
        plan = json.load(f)
    if plan['config']['task'] != 'adventure.run':
        raise ValueError(f'{series} needs an adventure.run archive')
    groups = defaultdict(list)
    by_name = defaultdict(list)
    with gzip.open(folder / 'results.jsonl.gz', 'rt') as f:
        for line in f:
            run = json.loads(line)
            if run['status'] != 'ok':
                raise ValueError(f"{series} contains a failed run: {run['case']} {run['seed']}")
            key = (run['variant'], *(run[col] for col in split))
            groups[key + (run['cls'],)].append(run)
            groups[key + ('all',)].append(run)
            for p in run['fe']['passives']:
                by_name[key + (p['name'],)].append(p)
    print(f"## {series} ({plan['commit'][:8]}, seed_base {plan['config']['seed_base']})\n")
    prefix = ' '.join(['arm', *split])
    table(prefix + ' class runs offered_runs learned_before15_runs learned_runs median_first_level active_runs'
          ' offers_before15 ordinary rare legendary accepted declined open replaced followed active pending refused',
          [cohort(key, runs) for key, runs in groups.items()])
    table(prefix + ' name offers followed active crit_opportunities',
          [[*key, len(ps), sum(p['fights'] > 0 for p in ps), sum(p['uses'] > 0 for p in ps),
            sum(p.get('crit_opportunities', 0) for p in ps)] for key, ps in sorted(by_name.items())])


if __name__ == '__main__':
    parser = ArgumentParser(description=__doc__)
    parser.add_argument('series', nargs='+')
    parser.add_argument('--split', action='append', default=[], help='additional run field, e.g. strategy')
    args = parser.parse_args()
    for series in args.series:
        report(series, args.split)
