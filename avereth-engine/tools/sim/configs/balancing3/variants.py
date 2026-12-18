"""Balancing III: the one variant table of the round (imported by make.py; written out as variants.json for reuse).

Every variant either patches content values or switches a lab rule of the lab branch's engine copy (rules.json lab_rules,
absent = the product). The strike rules (crit, mods, cost, hit) are read by src/lab_combat.js; the Balancing II rules
(potion_minor, minor_skills, signature_level, road_human_levels, scaling_quad) by their own places. combine() merges
several variants into one: content patches concatenated, lab_rules merged (lists such as crit.sources, mods and cost
concatenated, crit.ambush and scalars of the later one win).
"""
import copy

LAB_T = 'rules.json:lab_rules'


def lab(rules, id, label):
    return {'id': id, 'label': label, 'patches': [{'target': LAB_T, 'set': rules}]}


def merge_rules(a, b):
    out = copy.deepcopy(a)
    for k, v in b.items():
        if k in out and isinstance(out[k], list) and isinstance(v, list):
            out[k] = out[k] + copy.deepcopy(v)
        elif k in out and isinstance(out[k], dict) and isinstance(v, dict):
            out[k] = merge_rules(out[k], v)
        else:
            out[k] = copy.deepcopy(v)
    return out


def combine(*vs, id, label=None):
    patches, rules = [], {}
    for v in vs:
        for p in v['patches']:
            if p['target'] == LAB_T:
                rules = merge_rules(rules, p['set'])
            else:
                patches.append(copy.deepcopy(p))
    if rules:
        patches.append({'target': LAB_T, 'set': rules})
    return {'id': id, 'label': label or ' + '.join(v['id'] for v in vs), 'patches': patches}


V = {'product': None}

# ---------------------------------------------------------------- Balancing II levers kept as comparison (unchanged)
V['potion_minor'] = lab({'potion_minor': True}, 'potion_minor', 'healing potion as the secondary action (B-II)')
V['basic3'] = {'id': 'basic3', 'label': 'Basic Attack of warrior and rogue 3 STA (B-II)',
               'patches': [{'target': 'classes.json:skills[0].cost.amount', 'set': 3}, {'target': 'classes.json:skills[35].cost.amount', 'set': 3}]}
V['guard_minor'] = lab({'minor_skills': ['warrior.guard']}, 'guard_minor', 'warrior Guard as the secondary action (B-II)')
V['sig_bandit'] = lab({'signature_level': {'bandit': 10}}, 'sig_bandit', 'bandit signature from level 10 (B-II)')
V['road_region'] = lab({'road_human_levels': {'cael': [1, 3], 'vale': [2, 4], 'nord': [2, 5], 'sued': [2, 5], 'dusk': [3, 6], 'fang': [3, 6], 'ash': [4, 6]}},
                       'road_region', 'road bandit levels by PULSE land (B-II)')
V['combo_a'] = combine(V['basic3'], V['potion_minor'], V['guard_minor'], V['sig_bandit'], V['road_region'], id='combo_a',
                       label='A: basic3 + potion_minor + guard_minor + sig_bandit + road_region (B-II)')

# ---------------------------------------------------------------- crit designs (lab_rules.crit, src/lab_combat.js)
PC = {'side': 'pc'}


def crit(sources, id, label, **extra):
    return lab({'crit': {'sources': sources, **extra}}, id, label)


W_SRC = [
    {'id': 'w_weapon', 'from': 'weapon', 'when': {**PC, 'class': 'warrior', 'weapon': 'melee', 'area': False}, 'chance': 5},
    {'id': 'w_heavy', 'from': 'skill', 'when': {**PC, 'skill': ['warrior.heavy_slash', 'warrior.power_strike']}, 'chance': 5},
    {'id': 'w_brutal', 'from': 'passive', 'when': {**PC, 'class': 'warrior'}, 'mult_add': 0.75},
]
R_SRC = [
    {'id': 'r_dagger', 'from': 'weapon', 'when': {**PC, 'class': 'rogue', 'weapon': 'precision', 'area': False}, 'chance': 10},
    {'id': 'r_precision', 'from': 'passive', 'when': {**PC, 'class': 'rogue'}, 'pp': 10},
    {'id': 'r_skill', 'from': 'skill', 'when': {**PC, 'class': 'rogue', 'tag': ['Precision']}, 'rel': 25},
]
# (the mage kits of the lab carry Flame Lance, not Arcane Bolt: the lance is the selected crit spell of both kits; Arcane
# Bolt stands for a lightning bolt where a kit has it)
M_SRC = [{'id': 'm_bolt', 'from': 'skill', 'when': {**PC, 'skill': ['mage.arcane_bolt']}, 'chance': 20},
         {'id': 'm_lance', 'from': 'skill', 'when': {**PC, 'skill': ['mage.flame_lance']}, 'chance': 10}]


def scaled(src, f):
    out = copy.deepcopy(src)
    for s in out:
        for k in ('chance', 'pp'):
            if k in s:
                s[k] = s[k] * f
    return out


V['crit_flat10'] = crit([{'id': 'all10', 'from': 'rule', 'when': {**PC, 'area': False}, 'chance': 10}], 'crit_flat10',
                        'reference: every single-target attack of his 10 % ×1.5 (no class identity)')
V['crit_class'] = crit(W_SRC + R_SRC + M_SRC, 'crit_class',
                       'class identity K1: warrior 5 % (+5 % Heavy Slash/Power Strike) ×2.25; rogue dagger 10 % +10 pp, Precision skills +25 % rel., ×1.5; mage Flame Lance 10 % (Arcane Bolt 20 %) ×1.5; area attacks never')
V['crit_class_low'] = crit(scaled(W_SRC + R_SRC + M_SRC, 0.5), 'crit_class_low', 'K1 with half the chances')
V['crit_class_high'] = crit(scaled(W_SRC + R_SRC + M_SRC, 2), 'crit_class_high', 'K1 with twice the chances')
V['crit_class_area'] = crit(W_SRC + R_SRC + M_SRC + [
    {'id': 'w_area', 'from': 'weapon', 'when': {**PC, 'class': 'warrior', 'area': True}, 'chance': 5},
    {'id': 'r_area', 'from': 'weapon', 'when': {**PC, 'class': 'rogue', 'area': True}, 'chance': 10},
    {'id': 'm_area', 'from': 'skill', 'when': {**PC, 'class': 'mage', 'area': True}, 'chance': 10}], 'crit_class_area',
    'K1 and area attacks crit too (warrior 5 %, rogue 10 % +pp/rel, mage 10 %)')
V['crit_warrior'] = crit(W_SRC, 'crit_warrior', 'K1 warrior part only')
V['crit_rogue'] = crit(R_SRC, 'crit_rogue', 'K1 rogue part only')
V['crit_mage'] = crit(M_SRC, 'crit_mage', 'K1 mage part only')
V['crit_rogue_build'] = crit(R_SRC + [{'id': 'r_build', 'from': 'gear', 'when': {**PC, 'class': 'rogue'}, 'pp': 15, 'mult_add': 0.25}], 'crit_rogue_build',
                             'rogue crit build: K1 + a gear piece +15 pp and +0.25 multiplier ((10+25)×1.25 = 44 % ×1.75)')
V['crit_warrior_heavy'] = crit([*W_SRC[:2], {'id': 'w_brutal2', 'from': 'passive', 'when': {**PC, 'class': 'warrior'}, 'mult_add': 1.5}], 'crit_warrior_heavy',
                               'warrior rare and very heavy: 5/10 % ×3.0')
# foes with crits of their own (selected kinds only)
FOE_SRC = [
    {'id': 'f_bandit', 'from': 'weapon', 'when': {'side': 'foe', 'template': 'bandit'}, 'chance': 10},
    {'id': 'f_guard', 'from': 'weapon', 'when': {'side': 'foe', 'template': 'guard'}, 'chance': 5, 'mult_add': 0.5},
    {'id': 'f_wolf', 'from': 'natural', 'when': {'side': 'foe', 'anchor': 'wolf'}, 'chance': 10},
    {'id': 'f_ogre', 'from': 'natural', 'when': {'side': 'foe', 'anchor': 'ogre'}, 'chance': 10, 'mult_add': 0.5},
]
V['crit_foes'] = crit(FOE_SRC, 'crit_foes', 'foes: bandit 10 %, guard 5 % ×2, wolf 10 %, ogre 10 % ×2 (others none)')
V['crit_foes_elite'] = crit([{'id': 'f_elite', 'from': 'rank', 'when': {'side': 'foe', 'type': ['elite', 'boss']}, 'chance': 15, 'mult_add': 0.5}], 'crit_foes_elite',
                            'elites and bosses 15 % ×2 (others none)')
V['crit_class_foes'] = combine(V['crit_class'], V['crit_foes'], id='crit_class_foes', label='K1 + crit_foes')

# ambush variants (all on K1; the product's ambush is a guaranteed crit ×1.5)
AMB = {
    'amb_product': ({'mode': 'product'}, 'guaranteed ×1.5 (product)'),
    'amb_guaranteed': ({'mode': 'guaranteed'}, 'guaranteed, his own multiplier'),
    'amb_bonus': ({'mode': 'guaranteed_bonus', 'mult_add': 0.5}, 'guaranteed, multiplier +0.5'),
    'amb_pp50': ({'mode': 'pp', 'pp': 50}, '+50 pp on his regular roll (no guarantee)'),
    'amb_roll50': ({'mode': 'roll', 'roll': 50}, 'an own 50 % roll besides the regular one'),
    'amb_double': ({'mode': 'guaranteed_roll', 'stack': 'mult'}, 'guaranteed + regular roll; both = M×M'),
    'amb_double_add': ({'mode': 'guaranteed_roll', 'stack': 'add'}, 'guaranteed + regular roll; both = M+(M-1)'),
}
AMB['amb_product_roll'] = ({'mode': 'product_roll', 'stack': 'mult'}, 'guaranteed ×1.5 (product) + regular roll; his crit = ×1.5×M')
AMB['amb_product_roll_add'] = ({'mode': 'product_roll', 'stack': 'add'}, 'guaranteed ×1.5 (product) + regular roll; his crit = ×(1.5+M-1)')
# (x2 first run: the variants held for both sides, a foe's Ambush included; from the rerun on they are his alone,
# side 'pc', and two symmetric ones show what the foes' side gets)
for k, (a, txt) in AMB.items():
    V[k] = lab({'crit': {'sources': W_SRC + R_SRC + M_SRC, 'ambush': {**a, 'side': 'pc'}}}, k, f'K1 + his ambush: {txt}')
V['amb_bonus_sym'] = lab({'crit': {'sources': W_SRC + R_SRC + M_SRC, 'ambush': {'mode': 'guaranteed_bonus', 'mult_add': 0.5}}}, 'amb_bonus_sym', 'K1 + ambush multiplier +0.5 for both sides')
V['amb_pp50_sym'] = lab({'crit': {'sources': W_SRC + R_SRC + M_SRC, 'ambush': {'mode': 'pp', 'pp': 50}}}, 'amb_pp50_sym', 'K1 + ambush +50 pp (no guarantee) for both sides')
V['amb_product_roll_rbuild'] = lab({'crit': {'sources': W_SRC + R_SRC + M_SRC + [{'id': 'r_build', 'from': 'gear', 'when': {**PC, 'class': 'rogue'}, 'pp': 15, 'mult_add': 0.25}],
                                            'ambush': {'mode': 'product_roll', 'stack': 'mult', 'side': 'pc'}}}, 'amb_product_roll_rbuild',
                                   'rogue crit build + his ambush ×1.5 and his regular roll on top (44 % ×1.75 → ×2.63)')

# ---------------------------------------------------------------- mage levers
MAGE = {'side': 'pc', 'class': 'mage'}
for p in (5, 10):
    V[f'mage_dmg{p}'] = lab({'mods': [{'id': f'mage_dmg{p}', 'when': {**MAGE, 'damage_type': 'magical'}, 'dmg_pct': -p}]}, f'mage_dmg{p}', f'his magical damage -{p} %')
for p in (20, 30):
    V[f'mage_dmg{p}'] = lab({'mods': [{'id': f'mage_dmg{p}', 'when': {**MAGE, 'damage_type': 'magical'}, 'dmg_pct': -p}]}, f'mage_dmg{p}', f'his magical damage -{p} % (threshold search)')
for p in (20, 40):
    V[f'mage_mp{p}'] = lab({'cost': [{'id': f'mage_mp{p}', 'when': {'class': 'mage', 'resource': 'mp'}, 'pct': p}]}, f'mage_mp{p}', f'mage spells +{p} % MP')
for p in (30, 60):
    V[f'mage_area{p}'] = lab({'cost': [{'id': f'mage_area{p}', 'when': {'class': 'mage', 'area': True}, 'pct': p}]}, f'mage_area{p}', f'mage area spells +{p} % MP')
for p in (10, 20):
    V[f'mage_frail{p}'] = lab({'mods': [{'id': f'mage_frail{p}', 'target': MAGE, 'when': {'damage_type': 'physical'}, 'dmg_pct': p}]}, f'mage_frail{p}', f'he takes +{p} % physical damage')
V['mage_mix_a'] = combine(V['mage_dmg5'], V['mage_area30'], id='mage_mix_a', label='mage -5 % damage, area +30 % MP')
V['mage_mix_b'] = combine(V['mage_dmg5'], V['mage_mp20'], V['mage_frail10'], id='mage_mix_b', label='mage -5 % damage, +20 % MP, +10 % physical taken')

# ---------------------------------------------------------------- warrior: anti-magic tools (separate arms)
WAR = {'side': 'pc', 'class': 'warrior'}
V['aw_gear_resist'] = lab({'mods': [{'id': 'aw_gear_resist', 'target': WAR, 'when': {'damage_type': 'magical'}, 'dmg_pct': -20}]}, 'aw_gear_resist', 'warrior armour: magical damage taken -20 % (a gear effect)')
V['aw_gear_mdef'] = lab({'mods': [{'id': 'aw_gear_mdef', 'target': WAR, 'mdef': 6}]}, 'aw_gear_mdef', 'warrior armour: MDEF +6 (a warded shield or armour)')
V['aw_passive'] = lab({'mods': [{'id': 'aw_passive', 'target': {**WAR, 'min_level': 8}, 'when': {'damage_type': 'magical'}, 'dmg_pct': -30}]}, 'aw_passive', 'warrior passive from level 8: magical damage taken -30 %')
GUARD_EFF = [{'kind': 'temp_def', 'base': 3, 'stat': 'VIT', 'coef': 0.5, 'floor': True, 'until': 'own_next_turn'}]
V['aw_guard_ward'] = {'id': 'aw_guard_ward', 'label': 'Guard also gives temporary MDEF (2 + WIL×0.4, as the guardian\'s Brace)',
                      'patches': [{'target': 'classes.json:skills[2].effects', 'set': GUARD_EFF + [{'kind': 'temp_mdef', 'base': 2, 'stat': 'WIL', 'coef': 0.4, 'floor': True, 'until': 'own_next_turn'}]}]}
V['aw_guard_ward_vit'] = {'id': 'aw_guard_ward_vit', 'label': 'Guard also gives temporary MDEF scaled by VIT (2 + VIT×0.4)',
                          'patches': [{'target': 'classes.json:skills[2].effects', 'set': GUARD_EFF + [{'kind': 'temp_mdef', 'base': 2, 'stat': 'VIT', 'coef': 0.4, 'floor': True, 'until': 'own_next_turn'}]}]}
V['aw_charge'] = lab({'mods': [{'id': 'aw_charge', 'when': {**WAR, 'skill': 'warrior.charge'}, 'target': {'magical': True}, 'dmg_pct': 40}],
                      'cost': [{'id': 'aw_charge_cost', 'when': {'class': 'warrior', 'skill': 'warrior.charge'}, 'pct': -25}]}, 'aw_charge',
                     'Charge against a caster/ranged-magical foe +40 % damage, Charge -25 % STA')

# ---------------------------------------------------------------- heavy foes (x4c): the matchup instead of the class
HEAVY = [{'anchor': 'ogre'}, {'template': 'guard'}]
V['heavy_resist'] = lab({'mods': [{'id': f'heavy_resist_{i}', 'target': t, 'when': {'damage_type': 'magical'}, 'dmg_pct': -30} for i, t in enumerate(HEAVY)]},
                        'heavy_resist', 'ogre and NPC guard: magical damage taken -30 % (their warding, not the mage)')
V['heavy_soft'] = lab({'mods': [{'id': f'heavy_soft_{i}', 'target': t, 'when': {'damage_type': 'physical'}, 'dmg_pct': 30} for i, t in enumerate(HEAVY)]},
                      'heavy_soft', 'ogre and NPC guard: physical damage taken +30 % (weak spots a fighter finds)')
V['heavy_both'] = combine(V['heavy_resist'], V['heavy_soft'], id='heavy_both', label='heavy_resist + heavy_soft')

# ---------------------------------------------------------------- Guard variants
def guard(id, label, effects=None, cost=None, minor=False):
    patches = []
    if effects is not None:
        patches.append({'target': 'classes.json:skills[2].effects', 'set': effects})
    if cost is not None:
        patches.append({'target': 'classes.json:skills[2].cost.amount', 'set': cost})
    if minor:
        patches.append({'target': LAB_T, 'set': {'minor_skills': ['warrior.guard']}})
    return {'id': id, 'label': label, 'patches': patches}


V['guard_major'] = guard('guard_major', 'Guard as the main action (product)')
V['guard_minor_b2'] = guard('guard_minor_b2', 'Guard as the secondary action, product effect (B-II)', minor=True)
V['guard_minor_half'] = guard('guard_minor_half', 'Guard as the secondary action, half effect (1 + VIT×0.25)', effects=[{**GUARD_EFF[0], 'base': 1, 'coef': 0.25}], minor=True)
V['guard_minor_sta10'] = guard('guard_minor_sta10', 'Guard as the secondary action, 10 STA (product 5)', cost=10, minor=True)
V['guard_major_strong'] = guard('guard_major_strong', 'Guard as the main action, stronger (5 + VIT×0.8) and MDEF 2 + WIL×0.4',
                                effects=[{**GUARD_EFF[0], 'base': 5, 'coef': 0.8}, {'kind': 'temp_mdef', 'base': 2, 'stat': 'WIL', 'coef': 0.4, 'floor': True, 'until': 'own_next_turn'}])

# ---------------------------------------------------------------- potions (fight side; price levers are content values)
HP_POT = 'gear.json:item_effects.effects[1].restore.amount'
V['potion_20'] = {'id': 'potion_20', 'label': 'healing potion 20 HP (product 30)', 'patches': [{'target': HP_POT, 'set': 20}]}
V['potion_45'] = {'id': 'potion_45', 'label': 'healing potion 45 HP (product 30)', 'patches': [{'target': HP_POT, 'set': 45}]}
V['potion_pct'] = lab({'potion_pct': {'pct': 0.25, 'ref': 30}}, 'potion_pct', 'healing potion 25 % of max HP × amount/30 (B-II)')
V['potion_minor_20'] = combine(V['potion_minor'], V['potion_20'], id='potion_minor_20', label='potion_minor with 20 HP')
V['potion_minor_pct'] = combine(V['potion_minor'], V['potion_pct'], id='potion_minor_pct', label='potion_minor with relative healing')
# the shop price of the healing potion by the product's own surcharge hook (prices.json factors.effects: ENT-495/496)
for f in (50, 100, 200):
    V[f'price{f}'] = {'id': f'price{f}', 'label': f'healing potion +{f} % shop price (prices.json factors.effects.heal)',
                      'patches': [{'target': 'prices.json:factors.effects', 'set': {'heal': f / 100}}]}

# ---------------------------------------------------------------- scaling curves (monsters, players, both)
V['scale_q15'] = lab({'scaling_quad': {'hp': 0.0015, 'atk': 0.0015}}, 'scale_q15', 'creature HP/ATK + 0.0015 g² (half of B-II scale_q3)')
V['scale_q3_from13'] = lab({'scaling_quad': {'hp': 0.003, 'atk': 0.003, 'from': 13}}, 'scale_q3_from13', 'creature HP/ATK + 0.003 (g-13)² from L14 (bends at the E boundary)')
V['player_hp8'] = {'id': 'player_hp8', 'label': 'PC and person HP +8 per level (product 5)', 'patches': [{'target': 'rules.json:derived.max_hp.per_level', 'set': 8}]}
V['player_pts6'] = {'id': 'player_pts6', 'label': '6 free points per level (product 5)', 'patches': [{'target': 'rules.json:progression.free_points_per_level', 'set': 6}]}
V['level_gap4'] = lab({'level_gap': {'pct': 4, 'cap': 10}}, 'level_gap4', 'damage ±4 % per level between attacker and target (cap ±10 levels), both sides')
V['level_gap8'] = lab({'level_gap': {'pct': 8, 'cap': 8}}, 'level_gap8', 'damage ±8 % per level between attacker and target (cap ±8 levels), both sides')
V['joint_scale'] = combine(V['scale_q3_from13'], V['player_hp8'], id='joint_scale', label='both sides: creature curve from L14 + HP +8 per level')

# ---------------------------------------------------------------- hit chance (separate small arm; never with the crit baseline)
V['hit_per'] = lab({'hit': {'physical': {'base': 90, 'stat': 'PER', 'vs': 'AGI', 'per_point': 1, 'min': 60, 'max': 100},
                            'magical': {'base': 90, 'stat': 'WIL', 'vs': 'WIL', 'per_point': 1, 'min': 60, 'max': 100},
                            'creature_stat': {'base': 5, 'per_level': 0.5}}}, 'hit_per', 'hit roll: 90 % + (PER-AGI) physical, + (WIL-WIL) magical, 60..100 %; creatures stat 5 + level/2')
V['hit_per_flat'] = lab({'hit': {'physical': {'base': 85, 'stat': 'PER', 'vs': 'AGI', 'per_point': 0, 'min': 85, 'max': 85},
                                 'magical': {'base': 85, 'stat': 'WIL', 'vs': 'WIL', 'per_point': 0, 'min': 85, 'max': 85}}}, 'hit_per_flat', 'hit roll: a flat 85 % for everyone (control of hit_per)')

# ---------------------------------------------------------------- combinations of promising changes
V['a_crit'] = combine(V['combo_a'], V['crit_class'], id='a_crit', label='A + K1 crit')
V['a_crit_mage'] = combine(V['combo_a'], V['crit_class'], V['mage_mix_a'], id='a_crit_mage', label='A + K1 + mage -5 % damage, area +30 % MP')
V['a_crit_mage_ward'] = combine(V['a_crit_mage'], V['aw_guard_ward'], id='a_crit_mage_ward', label='A + K1 + mage mix A + Guard with MDEF')
V['a_crit_price100'] = combine(V['a_crit'], V['price100'], id='a_crit_price100', label='A + K1 + healing potion price +100 %')
V['a_price100'] = combine(V['combo_a'], V['price100'], id='a_price100', label='A + healing potion price +100 %')
V['a_price200'] = combine(V['combo_a'], V['price200'], id='a_price200', label='A + healing potion price +200 %')
V['a_price50'] = combine(V['combo_a'], V['price50'], id='a_price50', label='A + healing potion price +50 %')
V['a_potion45'] = combine(V['combo_a'], V['potion_45'], id='a_potion45', label='A + healing potion 45 HP (price follows: 36 gold)')
V['a_potion20'] = combine(V['combo_a'], V['potion_20'], id='a_potion20', label='A + healing potion 20 HP (price follows: 16 gold)')


def v(name):
    return copy.deepcopy(V[name])
