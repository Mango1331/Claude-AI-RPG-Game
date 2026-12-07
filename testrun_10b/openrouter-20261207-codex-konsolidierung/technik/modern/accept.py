"""Write the reviewed fingerprints only when the verified diffs match their separately reviewed causes."""
from pathlib import Path
import collections
import json
import sys

evidence = Path(__file__).parent
tag, engine = sys.argv[1:3]
read = lambda file: json.loads(file.read_text())
reference = read(Path(engine) / 'tests/replay/reference/modern.json')
result = read(evidence / (tag + '-inspected.json'))
records = read(evidence / (tag + '-records.json'))
review = read(evidence / (tag + '-review.json'))['cases']
reasons = read(evidence / 'reviewed-effects.json')
prior = read(evidence / 'finance-6ffd9460-inspected.json')
patterns = {
    '93379ed731747b22bd': 'schema',
    '9bbd7325d6db1b7605': 'schema and dungeon roster',
}
assert set(review) == set(result['changes']) == set(records)
assert set(patterns) == set(result['patterns'])
assert set(reasons) == set(result['non_prompt'])
entries = {}
for ident, draft in review.items():
    record = records[ident]
    segments = result['changes'][ident]
    assert isinstance(segments, list), (ident, segments)
    rationale = []
    if ident in reasons:
        assert result['non_prompt'][ident] == prior['non_prompt'][ident], ident
        assert record['state'] or record['output'], ident
        rationale.append(reasons[ident])
    else:
        assert record['state'] == record['output'] == [], ident
        assert record['fields'] == ['prompts'], ident
    assert record['before']['unused'] == record['after']['unused'], ident
    assert record['before']['unexpected'] == record['after']['unexpected'], ident
    calls = collections.Counter()
    for purpose, fingerprint, size in segments:
        assert purpose in ('extract','extract_repair')
        assert fingerprint in patterns
        assert size == (448 if fingerprint == '9bbd7325d6db1b7605' else 306)
        calls[purpose] += 1
        if fingerprint == '9bbd7325d6db1b7605':
            assert ident == 'aa-234#45'
            rationale.append('Der Raumkatalog fordert für die in der Erzählung dort gezeigten Überlebenden vorhandene IDs und belegte Distanzen an. Der Originalreport bucht dieselbe Position und denselben Goblin.')
    if calls:
        counts = ', '.join(f'{n}× {purpose}' for purpose,n in calls.items())
        rationale.append(f'In {counts} kommen die Erklärung zum örtlichen Leichenfund und das optionale Zitatfeld found_dead in genau zwei bestehenden Einführungsformen hinzu.')
        if ident not in reasons:
            rationale.append('Die archivierte Antwort erzeugt dieselben Ereignisse und denselben gefalteten Weltzustand.')
    if ident == 'vale-242#24':
        rationale.append('Der klassifizierte Altfall behält die Schemaablehnungen der beiden Gruppenentscheidungen am Gildenschalter. Beiden archivierten Meldungen fehlt das Feld act.')
    if ident == 'vale-242#34':
        rationale.append('Der klassifizierte Altfall behält die Ablehnungen zum Gildenstatus, zum ungültigen Feld aware der Kreaturenmeldung, zur abhängigen Wahrnehmung und zu Ossens Vertragsbedingungen in den Katakomben.')
    assert rationale
    row = {'entry':draft['entry'], 'reason':' '.join(rationale)}
    if reference['classes'].get(ident) == 'bekannter_fehler_akzeptiert':
        row['known_error'] = True
    entries[ident] = row
accepted = {'format':'avereth-modern-accepted-1', 'reference_sha':reference['sha'],'rules':[],'cases':entries}
out = Path(engine) / 'tests/replay/reference/modern_accepted.json'
out.write_text(json.dumps(accepted,ensure_ascii=False,indent=1)+'\n')
print(f'{len(entries)} individually checked entries, {len(reasons)} changes outside prompts, 0 general rules')
