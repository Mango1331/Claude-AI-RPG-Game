# Count Glimmerdeep fights and PC combat actions in earlier personal runs (from the archived event exports).
import json, os, sys
root = sys.argv[1]
runs = [('archiv/user-20261104-162404', 'events.json'), ('archiv/user-20261105-050449', 'events.json'), ('archiv/user-20261118-011503', 'phase_b_events.json'), ('archiv/user-20261118-011503', 'phase_c_events.json'), ('user-20261130-143042-276', 'events.json'), ('user-20261202-204327-283', 'events.json')]
out = []
for d, f in runs:
    ev = json.load(open(os.path.join(root, 'testrun_10b', d, 'originals', f), encoding='utf-8'))
    encs = {}
    for m in ev:
        for e in m.get('events', []):
            if e.get('t') in ('encounter.started', 'encounter.updated'):
                enc = e['d']['encounter']
                foes = [k for k in enc.get('combatants', {}) if 'glimmerdeep' in k]
                if foes: encs[enc['id']] = {'foes': foes, 'pc_actions': sum(1 for r in enc.get('log', []) if r.get('actor') == 'pc' and r.get('kind') not in ('sprint', 'move')), 'last_i': m['i'], 'pc_level': enc['combatants'].get('pc', {}).get('fixed', {}).get('level')}
    out.append({'run': d, 'file': f, 'fights': len(encs), 'foes_fought': sum(len(v['foes']) for v in encs.values()), 'pc_actions_logged': sum(v['pc_actions'] for v in encs.values()), 'pc_levels_at_fights': [v['pc_level'] for v in encs.values()]})
for r in out: print(r)
json.dump(out, open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'history_fights.json'), 'w'), indent=1)
