"""UI-01: tests/ui01/scenarios.json.gz for the prototype's travel tests from the prep_scenarios.mjs output
(archived model-series prefixes; the display-only hud/panel strings removed). Usage: make_test_fixture.py <scenarios dir> <out.json.gz>"""
import json, gzip, sys, os
src, out = sys.argv[1], sys.argv[2]
data = {}
for k in ['s01_stadt', 's05_pulse_halt', 's06_dungeon', 's10_charakter', 's02_gildenbrett', 's08_handel', 's09_party', 's07_kampf']:
    d = json.load(open(os.path.join(src, k + '.json')))
    for m in d['chat']:
        a = (m.get('extra') or {}).get('avereth')
        if isinstance(a, dict): a.pop('hud', None); a.pop('panel', None)
    data[k] = {'source': d['source'], 'index': d['index'], 'chat': d['chat']}
open(out, 'wb').write(gzip.compress(json.dumps(data).encode(), 9))
