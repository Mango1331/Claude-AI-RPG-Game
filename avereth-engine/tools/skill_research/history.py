"""Secondary per-skill denominators and a raw manual-learning case, main 53530208."""
from pathlib import Path
import gzip
import json
import sys

root = Path(sys.argv[1])
table = root / 'recherche/AVERETH_TACTICAL_SIMULATION_BALANCE_LAB/daten/historische_kaempfe.jsonl'
rows = [json.loads(line) for line in table.read_text().splitlines()]
usable = [r for r in rows if r.get('records')]
assert (len(rows), len(usable)) == (689, 664)
result = {}
for skill in sorted({s for r in usable for s in r['pc']['skills']}):
    offered = [r for r in usable if skill in r['pc']['skills']]
    used = [r for r in offered if (r.get('pc_skills') or {}).get(skill)]
    result[skill] = dict(equipped=len(offered), used=len(used), actions=sum(r['pc_skills'][skill] for r in used),
                         user_equipped=sum(r['spieler']=='user' for r in offered),
                         user_used=sum(r['spieler']=='user' for r in used))
assert result['mage.arcane_ward']['used'] == 0
assert result['warrior.guard']['used'] == 3
with gzip.open(root/'testrun_10b/openrouter-20261216-ui-naturtest/kampagnen/ivo.events.json.gz') as f:
    e = json.load(f)
skill = 'dyn.runic_ward'
assert e[446]['d']['goal']['source']['name'] == 'Primer of Ward'
assert [e[i]['d']['total'] for i in [448, 496]] == [57, 100]
assert e[499]['t']=='skill.learned' and e[499]['d']['skill']==skill
guard, reply = e[925]['d']['outcome']['records']
assert guard['skill']==skill and guard['cost']['amount']==6
hit, = reply['strikes']
assert hit['target']=='pc' and hit['absorbed']==16 and hit['hp_before']==hit['hp_after']==89
assert e[935]['d']['skill']==skill and e[935]['d']['gained']==18
print(json.dumps(dict(by_skill=result, manual_case='verified'), indent=2))
