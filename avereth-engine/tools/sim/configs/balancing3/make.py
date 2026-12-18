"""Balancing III: writes the configs of the round from one variant table (variants.py) and writes that table out as
variants.json. python3 -I make.py  (writes next to this file).

Series (all with the corrected player `tactical` of Balancing II review, paired seeds across variants):
  x1_crit      fight matrix of Balancing II (d1/r1): crit designs, foe crits, A and A + crit
  x2_ambush    his true Ambush (and theirs) at SHORT: the ambush variants on the K1 crit
  x3_targets   single normal/elite/boss foes at the PC level and 3 below: crit designs and foe crits
  x4_mage      the mage alone on the matrix and on chains: damage, MP, area cost, frailty
  x5_warrior   the warrior against magic and the physical references: anti-magic tools, kits
  x6_guard     Guard variants on two bases (potion as main or secondary action)
  x7_potion    potion strength, relative healing, slot and stock on fights and chains
  x8_attr      single attributes and builds (F/E, D outlook), the hit-chance arm apart
  x9_scaling   level gaps under monster, player and joint curves
  x10_groups   mixed groups, opening distances and who opens, companions
  x11_dungeon  chains as a dungeon walk: mixed foes, rest between fights, potions
  c1..c3       careers (adventure.run), see make_careers()
"""
import json, os, sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from variants import V, v  # noqa: E402

TACTICAL = {'tactics': {'policy': 'tactical'}}
SITS = {
    'wolf4': {'foe': 'wolf', 'count': 4}, 'goblin2': {'foe': 'goblin', 'count': 2}, 'goblin3': {'foe': 'goblin', 'count': 3},
    'spirit1+5': {'foe': 'spirit', 'count': 1, 'gap': 5}, 'spirit2': {'foe': 'spirit', 'count': 2},
    'bandit1': {'npc': 'bandit', 'count': 1}, 'bandit2': {'npc': 'bandit', 'count': 2}, 'guard1': {'npc': 'guard', 'count': 1},
    'ogre1': {'foe': 'ogre', 'count': 1},
}
FIGHT = {'stats': 'balanced', 'potions': {'hp': 1}, 'band': 'MEDIUM', 'opening': 'foe', 'gap': 0, 'path': 'play', 'trace': 'none', 'profile_overrides': TACTICAL}


def write(name, cfg):
    with open(os.path.join(HERE, name + '.json'), 'w', encoding='utf-8') as f:
        json.dump(cfg, f, indent=1, ensure_ascii=False)
        f.write('\n')


def vs(*names):
    return [v(n) for n in names]


def main():
    write('variants', {k: x for k, x in V.items() if x})
    # x1: the fight matrix of round II (d1/r1 seeds: the product arm reproduces r1's product rows) for the crit designs
    write('x1_crit', {
        '_note': 'Balancing III x1 · crit designs on the fight matrix of Balancing II (three classes, L3/8/12/16, aoe and single kit, nine situations, foe opens at MEDIUM, one potion), paired seeds; product arm = r1 product.',
        'task': 'tactics.fight', 'reps': 30, 'pair_ignore': ['foe', 'npc', 'count', 'gap'], 'defaults': FIGHT,
        'grid': {'cls': ['warrior', 'mage', 'rogue'], 'level': [3, 8, 12, 16], 'kit': ['aoe', 'single']},
        'variants': vs('product', 'crit_flat10', 'crit_class', 'crit_class_low', 'crit_class_high', 'crit_class_area', 'crit_warrior_heavy', 'crit_rogue_build',
                       'crit_foes', 'crit_class_foes', 'combo_a', 'a_crit'),
        'cases': [{'id': k, **x} for k, x in SITS.items()]})
    # x2: his true Ambush from SHORT (a single opening attack), and theirs on him
    amb_cases = {'goblin1': {'foe': 'goblin', 'count': 1}, 'goblin3': SITS['goblin3'], 'wolf4': SITS['wolf4'], 'bandit1': SITS['bandit1'],
                 'bandit2': SITS['bandit2'], 'guard1': SITS['guard1'], 'ogre1': SITS['ogre1'], 'ogre_elite': {'foe': 'ogre', 'count': 1, 'type': 'elite'}}
    write('x2_ambush', {
        '_note': 'Balancing III x2 · a true Ambush (Core #24, engine state: the foes unaware, he concealed) opened by him from SHORT with one attack, and the foes ambushing him (opening foe_ambush); the ambush variants on K1 crits; reference product and K1 without an ambush variant (= the product ambush).',
        'task': 'tactics.fight', 'reps': 30, 'pair_ignore': ['foe', 'npc', 'count', 'type'],
        'defaults': {**FIGHT, 'band': 'SHORT'},
        'grid': {'cls': ['warrior', 'mage', 'rogue'], 'level': [3, 8, 12, 16], 'kit': ['single', 'aoe'], 'opening': ['ambush', 'foe_ambush']},
        'variants': vs('product', 'crit_class', 'amb_guaranteed', 'amb_bonus', 'amb_pp50', 'amb_roll50', 'amb_double', 'amb_double_add', 'amb_product_roll', 'amb_product_roll_add',
                       'amb_bonus_sym', 'amb_pp50_sym', 'crit_rogue_build', 'amb_product_roll_rbuild'),
        'cases': [{'id': k, **x} for k, x in amb_cases.items()]})
    # x3: single foes of the three kinds as normal, elite and boss
    write('x3_targets', {
        '_note': 'Balancing III x3 · one foe alone as normal, elite or boss at the PC level and 3 below (L5/12/18, single kit, two potions; d3/r2 setup): crit designs, foe crits on elites/bosses, A and A + crit.',
        'task': 'tactics.fight', 'reps': 30, 'pair_ignore': ['foe', 'gap', 'type'],
        'defaults': {**FIGHT, 'kit': 'single', 'potions': {'hp': 2}, 'count': 1},
        'grid': {'cls': ['warrior', 'mage', 'rogue'], 'level': [5, 12, 18], 'type': ['normal', 'elite', 'boss'], 'gap': [-3, 0]},
        'variants': vs('product', 'crit_class', 'crit_class_high', 'crit_rogue_build', 'crit_warrior_heavy', 'crit_foes_elite', 'combo_a', 'a_crit'),
        'cases': [{'id': 'goblin', 'foe': 'goblin'}, {'id': 'ogre', 'foe': 'ogre'}, {'id': 'spirit', 'foe': 'spirit'}]})
    # x4: the mage's levers on the matrix (mage only: the levers touch no other class) and on chains (where MP bind)
    write('x4_mage', {
        '_note': 'Balancing III x4 · mage levers on the x1 matrix (mage rows only; the other classes are unchanged by them): damage -5/-10 %, MP +20/+40 %, area MP +30/+60 %, physical frailty +10/+20 %, two mixes; on product and on A.',
        'task': 'tactics.fight', 'reps': 30, 'pair_ignore': ['foe', 'npc', 'count', 'gap'], 'defaults': {**FIGHT, 'cls': 'mage'},
        'grid': {'level': [3, 8, 12, 16], 'kit': ['aoe', 'single']},
        'variants': vs('product', 'mage_dmg5', 'mage_dmg10', 'mage_mp20', 'mage_mp40', 'mage_area30', 'mage_area60', 'mage_frail10', 'mage_frail20', 'mage_mix_a', 'mage_mix_b', 'combo_a', 'a_crit', 'a_crit_mage'),
        'cases': [{'id': k, **x} for k, x in SITS.items()]})
    write('x4_mage_chain', {
        '_note': 'Balancing III x4b · the mage over chains of five fights without regeneration (d5 setup, one potion): where MP costs bind.',
        'task': 'tactics.chain', 'reps': 30, 'pair_ignore': ['foe'],
        'defaults': {'stats': 'balanced', 'kit': 'aoe', 'potions': {'hp': 1}, 'band': 'MEDIUM', 'opening': 'foe', 'gap': 0, 'count': 2, 'chain': 5, 'rest': 'none', 'profile_overrides': TACTICAL, 'cls': 'mage'},
        'grid': {'level': [3, 8, 14]},
        'variants': vs('product', 'mage_dmg10', 'mage_mp20', 'mage_mp40', 'mage_area30', 'mage_area60', 'mage_mix_a', 'mage_mix_b'),
        'cases': [{'id': 'goblin2', 'foe': 'goblin'}, {'id': 'wolf2', 'foe': 'wolf'}, {'id': 'goblin3', 'foe': 'goblin', 'count': 3}]})
    # x5: the warrior against magic (and physical references), each tool as its own arm
    W_SITS = {'spirit1': {'foe': 'spirit', 'count': 1}, 'spirit1+5': SITS['spirit1+5'], 'spirit2': SITS['spirit2'], 'hedge_mage2': {'npc': 'hedge_mage', 'count': 2},
              'shaman2': {'foe': 'goblin_shaman', 'count': 2}, 'goblin3': SITS['goblin3'], 'bandit2': SITS['bandit2'], 'ogre1': SITS['ogre1']}
    KITS = {'cleave_guard': ['warrior.cleave', 'warrior.guard'], 'heavy_guard': ['warrior.heavy_slash', 'warrior.guard'], 'charge_guard': ['warrior.charge', 'warrior.guard']}
    write('x5_warrior', {
        '_note': 'Balancing III x5 · the warrior against spirits, hedge mages and goblin shamans (and goblins, bandits, an ogre as physical references), three kits of his pool, L5/12/18: potion as secondary action, a mage-free lever check, and each anti-magic tool apart.',
        'task': 'tactics.fight', 'reps': 30, 'pair_ignore': ['foe', 'npc', 'count', 'gap'], 'defaults': {**FIGHT, 'cls': 'warrior'},
        'grid': {'level': [5, 12, 18]},
        'variants': vs('product', 'potion_minor', 'aw_gear_resist', 'aw_gear_mdef', 'aw_passive', 'aw_guard_ward', 'aw_guard_ward_vit', 'aw_charge', 'combo_a', 'a_crit', 'a_crit_mage_ward'),
        'cases': [{'id': f'{k}.{s}', 'kit': kit, **sv} for k, kit in KITS.items() for s, sv in W_SITS.items()]})
    # x6: Guard as main or secondary action, weaker, dearer, stronger; on product potions and on potion_minor (the
    # potion and Guard then compete for the one secondary action)
    from variants import combine
    g_vars = ['guard_major', 'guard_minor_b2', 'guard_minor_half', 'guard_minor_sta10', 'guard_major_strong']
    variants = vs(*g_vars) + [combine(V[g], V['potion_minor'], id=f'{g}+pm', label=f'{V[g]["label"]} + potion_minor') for g in g_vars]
    write('x6_guard', {
        '_note': 'Balancing III x6 · Guard variants for the warrior (kits with Guard), physical and magical foes, L5/12/18, one potion; each Guard variant with the potion as main action and as secondary action (then both compete for the secondary action). Measured: how often he guards, and the outcomes.',
        'task': 'tactics.fight', 'reps': 30, 'pair_ignore': ['foe', 'npc', 'count', 'gap'], 'defaults': {**FIGHT, 'cls': 'warrior'},
        'grid': {'level': [5, 12, 18]},
        'variants': variants,
        'cases': [{'id': f'{k}.{s}', 'kit': kit, **sv} for k, kit in [('cleave_guard', KITS['cleave_guard']), ('heavy_guard', KITS['heavy_guard'])]
                  for s, sv in {'goblin1': {'foe': 'goblin', 'count': 1}, 'goblin3': SITS['goblin3'], 'wolf4': SITS['wolf4'], 'bandit2': SITS['bandit2'], 'ogre1': SITS['ogre1'],
                                'guard1': SITS['guard1'], 'spirit2': SITS['spirit2']}.items()]})

    make_more()
    make_careers()
    make_deep()


def make_deep():
    # deepening after the first two waves
    write('x9b_levelgap', {
        '_note': 'Balancing III x9b · the level difference as its own damage factor (±4 % or ±8 % per level, both sides, capped) against the curves: the x9 gap series.',
        'task': 'tactics.fight', 'reps': 30, 'pair_ignore': ['gap', 'foe', 'count'], 'defaults': {**FIGHT, 'kit': 'aoe'},
        'grid': {'cls': ['warrior', 'mage', 'rogue'], 'level': [5, 12, 18, 24], 'gap': [-3, 0, 3, 6]},
        'variants': vs('product', 'level_gap4', 'level_gap8', 'scale_q3_from13', 'joint_scale'),
        'cases': [{'id': 'goblin', 'foe': 'goblin', 'count': 1}, {'id': 'wolf', 'foe': 'wolf', 'count': 1}, {'id': 'spirit', 'foe': 'spirit', 'count': 1}, {'id': 'goblin3', 'foe': 'goblin', 'count': 3}]})
    R_SITS = {k: SITS[k] for k in ('goblin3', 'wolf4', 'bandit2', 'guard1', 'ogre1', 'spirit2')}
    write('x4b_mage_range', {
        '_note': 'Balancing III x4b · where the mage\'s edge comes from: the start distance (SHORT/MEDIUM/LONG, foe opens) for all three classes, and stronger damage cuts for the mage (-10/-20/-30 %) to find where his certain wins start to fall.',
        'task': 'tactics.fight', 'reps': 20, 'pair_ignore': ['foe', 'npc', 'count', 'gap'], 'defaults': {**FIGHT, 'kit': 'aoe'},
        'grid': {'cls': ['warrior', 'mage', 'rogue'], 'level': [5, 12, 18], 'band': ['SHORT', 'MEDIUM', 'LONG']},
        'variants': vs('product', 'mage_dmg10', 'mage_dmg20', 'mage_dmg30'),
        'cases': [{'id': k, **x} for k, x in R_SITS.items()]})
    write('x4c_heavy', {
        '_note': 'Balancing III x4c · the mage\'s certain wins against single heavy foes come from the matchup: heavy foes (ogre, NPC guard) with magical damage taken -30 % and/or physical +30 %, three classes, L5/12/18, MEDIUM, with groups as controls.',
        'task': 'tactics.fight', 'reps': 30, 'pair_ignore': ['foe', 'npc', 'count', 'gap'], 'defaults': {**FIGHT, 'kit': 'aoe'},
        'grid': {'cls': ['warrior', 'mage', 'rogue'], 'level': [5, 12, 18]},
        'variants': vs('product', 'heavy_resist', 'heavy_soft', 'heavy_both'),
        'cases': [{'id': k, **SITS[k]} for k in ('ogre1', 'guard1', 'goblin3', 'bandit2')]})
    G_SITS = {'goblin1': {'foe': 'goblin', 'count': 1}, 'goblin3': SITS['goblin3'], 'bandit2': SITS['bandit2'], 'ogre1': SITS['ogre1']}
    write('x6b_guard_trace', {
        '_note': 'Balancing III x6b · Guard as the secondary action with the full decision trace: in how many of his Turns after a foe struck him he guards (the "duty" question).',
        'task': 'tactics.fight', 'reps': 10, 'pair_ignore': ['foe', 'npc', 'count', 'gap'], 'defaults': {**FIGHT, 'cls': 'warrior', 'kit': 'aoe', 'trace': 'all'},
        'grid': {'level': [5, 12, 18]},
        'variants': vs('guard_minor_b2', 'guard_minor_half', 'guard_minor_sta10', 'combo_a'),
        'cases': [{'id': k, **x} for k, x in G_SITS.items()]})


def make_more():
    # x7: potion strength, relative healing and the slot, by the number he carries
    P_SITS = {k: SITS[k] for k in ('goblin3', 'wolf4', 'bandit2', 'spirit2', 'guard1', 'ogre1')}
    write('x7_potion', {
        '_note': 'Balancing III x7 · the healing potion in a fight: 20/30/45 HP, relative healing, main or secondary action, carried 0/1/2/3; three classes, L3/8/12/16, aoe kit, six hard situations.',
        'task': 'tactics.fight', 'reps': 20, 'pair_ignore': ['foe', 'npc', 'count', 'gap'], 'defaults': {**FIGHT, 'kit': 'aoe'},
        'grid': {'cls': ['warrior', 'mage', 'rogue'], 'level': [3, 8, 12, 16]},
        'variants': vs('product', 'potion_20', 'potion_45', 'potion_pct', 'potion_minor', 'potion_minor_20', 'potion_minor_pct', 'combo_a'),
        'cases': [{'id': f'p{n}.{k}', 'potions': {'hp': n}, **x} for n in (0, 1, 2, 3) for k, x in P_SITS.items()]})
    write('x7_potion_chain', {
        '_note': 'Balancing III x7b · potions over chains of five fights without rest (d5 setup), carried 1 or 3: where the stock binds.',
        'task': 'tactics.chain', 'reps': 30, 'pair_ignore': ['foe'],
        'defaults': {'stats': 'balanced', 'kit': 'aoe', 'band': 'MEDIUM', 'opening': 'foe', 'gap': 0, 'count': 2, 'chain': 5, 'rest': 'none', 'profile_overrides': TACTICAL},
        'grid': {'cls': ['warrior', 'mage', 'rogue'], 'level': [3, 8, 14]},
        'variants': vs('product', 'potion_minor', 'potion_minor_20', 'potion_45', 'combo_a'),
        'cases': [{'id': f'p{n}.{k}', 'potions': {'hp': n}, 'foe': k} for n in (1, 3) for k in ('goblin', 'wolf')]})
    write('x7c_potion_drink', {
        '_note': 'Balancing III x7c · the chains of x7b with potions drunk between fights below 50 % HP (the HUD use action, commands.js useItem outside a fight), carried 0/1/3: the stock as a resource over a chain.',
        'task': 'tactics.chain', 'reps': 30, 'pair_ignore': ['foe'],
        'defaults': {'stats': 'balanced', 'kit': 'aoe', 'band': 'MEDIUM', 'opening': 'foe', 'gap': 0, 'count': 2, 'chain': 5, 'rest': 'none', 'drink_below': 0.5, 'profile_overrides': TACTICAL},
        'grid': {'cls': ['warrior', 'mage', 'rogue'], 'level': [3, 8, 14]},
        'variants': vs('product', 'potion_20', 'potion_45', 'potion_pct', 'potion_minor', 'combo_a'),
        'cases': [{'id': f'p{n}.{k}', 'potions': {'hp': n}, 'foe': k} for n in (0, 1, 3) for k in ('goblin', 'wolf')]})
    # x8: attributes: 5 and 10 points moved from VIT into each other stat (budget-equal), F/E levels and an early-D
    # outlook (L30), single foes and a pair; and the hit-chance arm apart (PER and WIL then matter for hitting)
    shifts = {'base': None}
    for st in ('STR', 'AGI', 'INT', 'PER', 'WIL'):
        for d in (5, 10):
            shifts[f'{st}+{d}'] = {st: d, 'VIT': -d}
    shifts['VIT+10'] = 'main'
    MAIN = {'warrior': 'STR', 'mage': 'INT', 'rogue': 'AGI'}
    cases = []
    for cls in ('warrior', 'mage', 'rogue'):
        for k, sh in shifts.items():
            shift = {'VIT': 10, MAIN[cls]: -10} if sh == 'main' else sh
            for sit, sv in {'goblin1': {'foe': 'goblin', 'count': 1}, 'goblin2': SITS['goblin2'], 'spirit1': {'foe': 'spirit', 'count': 1}, 'bandit1': SITS['bandit1']}.items():
                cases.append({'id': f'{cls}.{k}.{sit}', 'cls': cls, **({'shift': shift} if shift else {}), **sv})
    write('x8_attr', {
        '_note': 'Balancing III x8 · attribute value: 5 or 10 points moved from VIT into STR/AGI/INT/PER/WIL (budget-equal; VIT+10 takes them from the main stat), L8/15/22/29 (the product simulates F and E only: D is a mathematical outlook), four situations; the hit-chance arm apart (hit_per: PER vs AGI physical, WIL vs WIL magical; flat 85 % control).',
        'task': 'tactics.fight', 'reps': 30, 'pair_ignore': ['shift', 'id'], 'defaults': {**FIGHT, 'kit': 'aoe'},
        'grid': {'level': [8, 15, 22, 29]},
        'variants': vs('product', 'hit_per', 'hit_per_flat'),
        'cases': cases})
    # x9: level gaps under monster, player and joint curves (single foes from -3 to +6 and the equal-level trio)
    write('x9_scaling', {
        '_note': 'Balancing III x9 · level gaps under scaling curves: product (linear), creature curve 0.0015 g², creature curve 0.003 (g-13)² (bends at E), PC HP +8 per level, 6 points per level, and both sides (joint); L5/12/18/24, single goblin/wolf/spirit from -3 to +6, three goblins at gap 0.',
        'task': 'tactics.fight', 'reps': 30, 'pair_ignore': ['gap', 'foe', 'count'],
        'defaults': {**FIGHT, 'kit': 'aoe'},
        'grid': {'cls': ['warrior', 'mage', 'rogue'], 'level': [5, 12, 18, 24], 'gap': [-3, 0, 3, 6]},
        'variants': vs('product', 'scale_q15', 'scale_q3_from13', 'player_hp8', 'player_pts6', 'joint_scale'),
        'cases': [{'id': 'goblin', 'foe': 'goblin', 'count': 1}, {'id': 'wolf', 'foe': 'wolf', 'count': 1}, {'id': 'spirit', 'foe': 'spirit', 'count': 1}, {'id': 'goblin3', 'foe': 'goblin', 'count': 3}]})
    # x10: mixed groups, opening distance and who opens, alone or with one companion
    MIX = {'gob2+wolf2': [('goblin', 2), ('wolf', 2)], 'gob2+shaman': [('goblin', 2), ('goblin_shaman', 1)], 'wolf6': [('wolf', 6)],
           'spirit+gob2': [('spirit', 1), ('goblin', 2)], 'ogre+gob2': [('ogre', 1), ('goblin', 2)], 'gob_elite+gob2': [('goblin', 1, 'elite'), ('goblin', 2)],
           'bandit+wolf2': [('npc:bandit', 1), ('wolf', 2)]}
    OPEN = {'foe.MEDIUM': ('foe', 'MEDIUM'), 'foe.LONG': ('foe', 'LONG'), 'pc.MEDIUM': ('pc', 'MEDIUM'), 'ambush.SHORT': ('ambush', 'SHORT'), 'foe_ambush.SHORT': ('foe_ambush', 'SHORT')}
    cases = []
    for lv in (5, 12, 18):
        for mk, grp in MIX.items():
            foes = [({'npc': g[0][4:]} if g[0].startswith('npc:') else {'anchor': g[0]}) | {'count': g[1], 'level': lv} | ({'type': g[2]} if len(g) > 2 else {}) for g in grp]
            for ok, (op, band) in OPEN.items():
                for comp in (0, 1):
                    cases.append({'id': f'L{lv}.{mk}.{ok}.c{comp}', 'level': lv, 'foes': foes, 'opening': op, 'band': band,
                                  **({'companions': [{'cls': 'warrior', 'level': lv}]} if comp else {})})
    write('x10_groups', {
        '_note': 'Balancing III x10 · mixed groups (seven compositions of the same level), five openings (foe at MEDIUM / LONG, his own at MEDIUM, his ambush and theirs at SHORT), alone or with one warrior companion of his level; L5/12/18, three classes; product, A, A + K1.',
        'task': 'tactics.fight', 'reps': 15, 'pair_ignore': ['foes', 'opening', 'band', 'companions', 'id'], 'defaults': {**FIGHT, 'kit': 'aoe'},
        'grid': {'cls': ['warrior', 'mage', 'rogue']},
        'variants': vs('product', 'combo_a', 'a_crit'),
        'cases': cases})
    # x11: dungeon walks: four mixed fights in a row, rest by the profile or none, two potions
    WALKS = {'warrens': [{'foe': 'goblin', 'count': 2}, {'foe': 'wolf', 'count': 3}, {'foes_rel': [('goblin', 2, 0), ('goblin_shaman', 1, 0)]}, {'foe': 'goblin', 'count': 1, 'type': 'elite'}],
             'crypt': [{'foe': 'skeleton', 'count': 2}, {'foe': 'spirit', 'count': 1}, {'foe': 'ghoul', 'count': 2}, {'foe': 'skeleton', 'count': 1, 'type': 'boss'}],
             'road': [{'npc': 'bandit', 'count': 1}, {'foe': 'wolf', 'count': 2}, {'npc': 'bandit', 'count': 2}]}
    cases = []
    for lv in (5, 12, 18):
        for wk, steps in WALKS.items():
            seq = []
            for st in steps:
                if 'foes_rel' in st:
                    seq.append({'foes': [{'anchor': a, 'count': n, 'level': lv + g} for a, n, g in st['foes_rel']]})
                else:
                    seq.append({k: x for k, x in st.items()} | {'gap': 0})
            for rest in ('profile', 'none'):
                cases.append({'id': f'L{lv}.{wk}.{rest}', 'level': lv, 'sequence': seq, 'rest': rest})
    write('x11b_dungeon_drink', {
        '_note': 'Balancing III x11b · the dungeon walks of x11 with potions drunk between fights below half HP (the HUD use action, commands.js useItem), rest by profile or none; two potions; product, A, the potion variants.',
        'task': 'tactics.chain', 'reps': 30, 'pair_ignore': ['sequence', 'rest', 'id'],
        'defaults': {'stats': 'balanced', 'kit': 'aoe', 'potions': {'hp': 2}, 'band': 'MEDIUM', 'opening': 'foe', 'drink_below': 0.5, 'profile_overrides': TACTICAL},
        'grid': {'cls': ['warrior', 'mage', 'rogue']},
        'variants': vs('product', 'potion_20', 'potion_45', 'potion_pct', 'combo_a'),
        'cases': cases})
    write('x11_dungeon', {
        '_note': 'Balancing III x11 · dungeon walks: three fixed sequences of mixed fights (warrens with an elite at the end, a crypt with spirits and a boss skeleton, a road of bandits and wolves), rest by the profile between fights or none, two potions; L5/12/18, three classes; product, A, A + K1, A + K1 + mage mix A.',
        'task': 'tactics.chain', 'reps': 30, 'pair_ignore': ['sequence', 'rest', 'id'],
        'defaults': {'stats': 'balanced', 'kit': 'aoe', 'potions': {'hp': 2}, 'band': 'MEDIUM', 'opening': 'foe', 'profile_overrides': TACTICAL},
        'grid': {'cls': ['warrior', 'mage', 'rogue']},
        'variants': vs('product', 'combo_a', 'a_crit', 'a_crit_mage'),
        'cases': cases})


CAREER = {'level': 1, 'potions': {'hp': 1}, 'max_contracts': 40, 'stop_level': 15, 'strategy': 'sofortkaeufer', 'encounter': 'groups', 'profile_overrides': TACTICAL}


def make_careers():
    # c1: F->E careers on the d6 setup, the lab's stand-in board (as round II) and the real board alone (wait), both
    # death policies; the comparison states and the promising combinations
    write('c1_career', {
        '_note': 'Balancing III c1 · F->E careers (d6 setup: Glassmere, hunts with the product group roll, every PULSE danger fought, sofortkaeufer), the lab stand-in board (fallback lab, as round II) and the real Guild board alone (fallback wait), reload and permanent death; product, A, the K1 crit, and combinations.',
        'task': 'adventure.run', 'reps': 96, 'pair_ignore': ['death_policy', 'fallback'], 'defaults': CAREER,
        'grid': {'cls': ['warrior', 'mage', 'rogue'], 'death_policy': ['reload', 'end'], 'fallback': ['lab', 'wait']},
        'variants': vs('product', 'combo_a', 'crit_class', 'a_crit', 'a_crit_mage', 'a_crit_mage_ward'),
        'cases': [{'id': 'hunt', 'kinds': ['hunt']}]})
    # c2: the potion economy on the real board: price by the product's surcharge hook, potion strength (its price
    # follows its amount), the stock he keeps; potion as main action (product) and secondary action (A)
    write('c2_economy', {
        '_note': 'Balancing III c2 · the healing potion as an economy lever on the real Guild board (fallback wait, reload): shop price +0/50/100/200 % (prices.json factors.effects.heal), potion strength 20/30/45 HP (price follows the amount), the stock he restocks to (1/2/4); product and A (potion as the secondary action).',
        'task': 'adventure.run', 'reps': 64, 'pair_ignore': ['death_policy', 'fallback', 'strategy_overrides'], 'defaults': {**CAREER, 'death_policy': 'reload', 'fallback': 'wait'},
        'grid': {'cls': ['warrior', 'mage', 'rogue']},
        'variants': vs('product', 'price50', 'price100', 'price200', 'combo_a', 'a_price50', 'a_price100', 'a_price200', 'a_potion20', 'a_potion45'),
        'cases': [{'id': f'stock{k}', 'kinds': ['hunt'], 'strategy_overrides': {'potion_stock': k}} for k in (1, 2, 4)]})
    # c2b: the same economy with potions drunk between the site's fights (risk.drinkBelow 0.5: he drinks before he
    # would rest) – time against gold; rest stays free below restBelow when no potion is left
    write('c2b_economy_drink', {
        '_note': 'Balancing III c2b · c2 with potions drunk between the fights at the site below half HP (lab option risk.drinkBelow, the HUD use action, commands.js useItem) instead of resting first: what a potion costs when the player trades gold for time; stock 2/4, price +0/50/100/200 %, product and A.',
        'task': 'adventure.run', 'reps': 64, 'pair_ignore': ['death_policy', 'fallback', 'strategy_overrides'],
        'defaults': {**CAREER, 'death_policy': 'reload', 'fallback': 'wait', 'profile_overrides': {**TACTICAL, 'risk': {'drinkBelow': 0.5}}},
        'grid': {'cls': ['warrior', 'mage', 'rogue']},
        'variants': vs('product', 'price50', 'price100', 'price200', 'combo_a', 'a_price100', 'a_potion45'),
        'cases': [{'id': f'stock{k}', 'kinds': ['hunt'], 'strategy_overrides': {'potion_stock': k}} for k in (2, 4)]})
    # c4m: the E careers with the master market (the product sells E gear only at a city master: counter.js)
    write('c4m_erank_master', {
        '_note': 'Balancing III c4m · control of c4: careers L1→L22 on the real board (wait, reload) with the master market (market master), since the product sells gear of a higher rank only at an established city master; product and A.',
        'task': 'adventure.run', 'reps': 32, 'pair_ignore': ['death_policy', 'fallback', 'market'],
        'defaults': {**CAREER, 'death_policy': 'reload', 'fallback': 'wait', 'stop_level': 22, 'max_contracts': 80, 'market': 'master'},
        'grid': {'cls': ['warrior', 'mage', 'rogue']},
        'variants': vs('product', 'combo_a'),
        'cases': [{'id': 'hunt', 'kinds': ['hunt']}]})
    # c3: risk strategies and a companion on the real board
    write('c3_risk', {
        '_note': 'Balancing III c3 · risk strategies (sofortkaeufer, vorsichtig: stock 4, quests below his level; draufgaenger: quests well above, stock 3) and a companion (gruppe1) on the real Guild board (fallback wait), reload and permanent death; product, A, A + K1.',
        'task': 'adventure.run', 'reps': 64, 'pair_ignore': ['death_policy', 'fallback', 'strategy'], 'defaults': {**CAREER, 'fallback': 'wait'},
        'grid': {'cls': ['warrior', 'mage', 'rogue'], 'death_policy': ['reload', 'end'], 'strategy': ['sofortkaeufer', 'vorsichtig', 'draufgaenger', 'gruppe1']},
        'variants': vs('product', 'combo_a', 'a_crit'),
        'cases': [{'id': 'hunt', 'kinds': ['hunt']}]})
    # c4: on into E (to L22): development, gear and gold after the rank change
    write('c4_erank', {
        '_note': 'Balancing III c4 · careers from L1 on into E (stop at L22, at most 80 contracts), reload, both boards: what E gives (gear, gold, potions) under product, A, A + K1 and A with a dearer potion.',
        'task': 'adventure.run', 'reps': 48, 'pair_ignore': ['death_policy', 'fallback'], 'defaults': {**CAREER, 'max_contracts': 80, 'stop_level': 22, 'death_policy': 'reload'},
        'grid': {'cls': ['warrior', 'mage', 'rogue'], 'fallback': ['lab', 'wait']},
        'variants': vs('product', 'combo_a', 'a_crit', 'a_price100'),
        'cases': [{'id': 'hunt', 'kinds': ['hunt']}]})


if __name__ == '__main__':
    main()
