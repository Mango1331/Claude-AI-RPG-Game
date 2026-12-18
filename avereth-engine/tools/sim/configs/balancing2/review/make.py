"""Balancing II review (BAL-II-01..08): small control runs for the corrected mechanics of the player (stated potion heal
and slot, BAL-II-02; a valid melee opening, BAL-II-03), derived from the round II configs so that cases, grid, reps and
seeds stay those of round II; only the variants concerned run. python3 -I make.py (writes next to itself)."""
import json, os
here = os.path.dirname(os.path.abspath(__file__)); up = os.path.dirname(here)
def load(n): return json.load(open(os.path.join(up, n + '.json')))
def keep(cfg, ids):
    cfg['variants'] = [v for v in cfg['variants'] if (v is None and 'product' in ids) or (v and v['id'] in ids)]
    return cfg
def write(n, cfg, note):
    cfg['_note'] = 'Balancing II review · ' + note + ' Derived from ' + cfg.pop('_src') + ' (same cases, grid, reps and seeds).'
    json.dump(cfg, open(os.path.join(here, n + '.json'), 'w'), indent=1, ensure_ascii=False)
POTION = ['product', 'potion_minor', 'potion_pct', 'combo_a']
for n, src, ids, note in [
    ('r1_levers', 'd1_levers', POTION, 'BAL-II-02 control: the fight matrix for the potion levers and combination A with the corrected drink pricing.'),
    ('r2_elite', 'd3_elite', POTION, 'BAL-II-02 control: elite and boss for the potion levers and combination A.'),
    ('r3_chain', 'd5_chain', None, 'BAL-II-02/07 control: chains of five fights, all chain variants.'),
    ('r4_career', 'd6_career', ['product', 'combo_a'], 'BAL-II-02 control: F->E careers, product against combination A.'),
]:
    cfg = load(src); cfg['_src'] = src
    if ids: keep(cfg, ids)
    write(n, cfg, note)
# BAL-II-03: c3/c4 lacked the opening of every other fight series (the foe commits); the corrected configs
for n, src in [('r5_attr', 'c3_attr'), ('r6_erank', 'c4_erank')]:
    cfg = load(src); cfg['_src'] = src; cfg['defaults']['opening'] = 'foe'
    write(n, cfg, 'BAL-II-03: ' + src + ' with the foe opening of all other fight series (round II ran it with his own opening, then refused).')
# and the E controls with his own opening, now declared validly (an attack with its approach): what the opening costs
cfg = load('c4_erank'); cfg['_src'] = 'c4_erank'
write('r7_erank_pc', cfg, 'BAL-II-03: c4_erank with his own opening, declared as an attack with its approach (no refused step, no fallback).')
# BAL-II-01/06: the careers without the lab board (he waits for the guild board, at most 60 idle days), hunts only and
# hunts with the field families the guild posts (catch, drive), against the lab board; product, reload, d6 seeds
cfg = load('d6_career'); cfg['_src'] = 'd6_career'
keep(cfg, ['product'])
cfg['grid'] = {'cls': ['warrior', 'mage', 'rogue'], 'death_policy': ['reload'], 'fallback': ['lab', 'wait']}
cfg['pair_ignore'] = ['death_policy', 'fallback']
cfg['cases'] = [{'id': 'hunt', 'kinds': ['hunt']}, {'id': 'field', 'kinds': ['hunt', 'catch', 'drive']}]
write('r8_wait', cfg, 'BAL-II-01/06: careers on the real guild board alone (fallback wait) against the lab board (fallback lab), hunts only and hunts with catch and drive; product, reload.')
