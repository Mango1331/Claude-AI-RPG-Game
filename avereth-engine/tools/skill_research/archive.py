"""Count booked actions in a fixed archive sample. Never parse prompts, variants or prose."""
from collections import Counter
import gzip
import json
import lzma
from pathlib import Path
import sys

ARCHIVE = 'bd593d6c8b04a9f6f182c83368919dc0af77e2b6'
SAMPLE = {
    'U28': 'user-20261212-025145-287/originals/events_02.json',
    'U29': 'user-20261212-092111-287/originals/events_02.json',
    'U30-part': 'user-20261213-083903-288/snapshot_03/originals/events.json',
    'U32': 'user-20261214-180151-290/snapshot_02/avereth-events*.json',
    'U33': 'user-20261215-024428-290/avereth-events*.json',
}
for ident in ['W-43001-N8', 'R-43002-N8-T3', 'M-43003-N8-T1']:
    SAMPLE['N8-' + ident[0]] = f'openrouter-20261211-nutzertest/kampagnen/phase3/P3-{ident}/*/avereth-events.json.xz'
for ident in ('B1', 'B3', 'B4', 'B5b', 'B6'):
    SAMPLE[ident] = f'openrouter-20261217-naturtest-305/kampagnen/phase_b/{ident}-*.rawchat.json.gz'
for ident in ('A1-krieger-r', 'A2-schurke', 'A3-magier-r3', 'A4-ersatz'):
    SAMPLE[ident[:2]] = f'openrouter-20261218-naturtest-307k/kampagnen/{ident}.rawchat.json.gz'


def inspect(path):
    reader = {'.xz': lzma.open, '.gz': gzip.open}.get(path.suffix, open)
    with reader(path, 'rb') as f:
        rows = json.load(f)
    blocks = [(row.get('i', i), row.get('extra', {}).get('avereth', row).get('events', []))
              for i, row in enumerate(rows)]
    assert len(set(m for m, _ in blocks)) == len(blocks)
    usage, other, pp, cost = (Counter() for _ in range(4))
    milestones, starts, choices, hits, fights = [], [], [], [], []
    reply_damage = {}
    level = 1
    for m, events in blocks:
        for e in events:
            t, d = e['t'], e['d']
            if t == 'campaign.started':
                starts.append(d['seed'])
            if t == 'creation.completed':
                choices.append(d['skills'])
            if t == 'level.up' and d['id'] == 'pc':
                level = d['level']
            if t == 'encounter.started':
                fights.append(d['encounter']['id'])
            if t == 'skill.progress' and d['id'] == 'pc':
                pp[d['skill']] += 1
                if d['to']['prof'] > d['from']['prof']:
                    milestones.append([m, d['skill'], d['to']['prof']])
            if t in ('growth.opened', 'growth.progress', 'growth.evidence', 'class.evolved',
                     'passive.gained', 'skill.evolved', 'skill.learned', 'skill.defined'):
                milestones.append([m, t])
            if t != 'outcome.recorded':
                continue
            outcome = d['outcome']
            # Damage later in this exact combat outcome only. This is not a forecast.
            seen_pc_attack = False
            for record in outcome.get('records', []):
                if seen_pc_attack and record.get('actor') != 'pc':
                    loss = sum(h['hp_before'] - h['hp_after'] for h in record.get('strikes', [])
                               if h['target'] == 'pc')
                    if loss:
                        reply_damage[m] = reply_damage.get(m, 0) + loss
                if record.get('actor') != 'pc' or record.get('illegal'):
                    continue
                kind, sid = record['kind'], record.get('skill')
                if sid:
                    usage[sid] += 1
                    if record.get('cost'):
                        debit = record['cost']
                        cost[debit['resource']] += debit['before'] - debit['after']
                    if kind == 'attack':
                        seen_pc_attack = True
                        strikes = record['strikes']
                        hits.append([m, sid, len(strikes), sum(h.get('defeated', False) for h in strikes)])
                else:
                    other[kind] += 1
    assert len(starts) == len(choices) == 1 and len(fights) == len(set(fights))
    return dict(seed=starts[0], end=blocks[-1][0], level=level, encounters=len(fights),
                starters=choices[0], usage=usage, other=other, progress_events=pp,
                costs=cost, reply_damage=reply_damage, milestones=milestones, attacks=hits)


def main(root):
    data = {}
    for key, pattern in SAMPLE.items():
        path, = (Path(root) / 'testrun_10b').glob(pattern)
        data[key] = inspect(path)
    assert len({r['seed'] for r in data.values()}) == len(data), 'overlapping campaign IDs'
    print(json.dumps(dict(archive=ARCHIVE, runs=data), indent=2, sort_keys=True))


if __name__ == '__main__':
    main(sys.argv[1])
