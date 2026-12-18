"""Balancing II: writes the configs of round II (Etappe 2 variants, Etappe 3 series) from one variant table, so every
series uses the same definitions. python3 -I make.py  (writes d*.json next to this file; c1-c4 are hand-written).

Variants change content values or switch a lab rule of the lab branch's engine copy (rules.json lab_rules; absent = the
product's rule, see core/variants.mjs). Critical hits, hit chances and damage variance stay as they are (Balancing III).
"""
import json, os

HERE = os.path.dirname(os.path.abspath(__file__))
LAB = lambda rules: [{'target': 'rules.json:lab_rules', 'set': rules}]

V = {
    'product': None,
    # 1. Basic Attack 3 STA for warrior and rogue (product 5; classes.json skills[0] and [35])
    'basic3': {'id': 'basic3', 'label': 'Basic Attack of warrior and rogue 3 STA (product 5)',
               'patches': [{'target': 'classes.json:skills[0].cost.amount', 'set': 3}, {'target': 'classes.json:skills[35].cost.amount', 'set': 3}]},
    # 2a. a restorative drink as the secondary action of a Turn (once a Turn, inside the one-primary-one-secondary budget)
    'potion_minor': {'id': 'potion_minor', 'label': 'healing potion as the secondary action (lab rule)', 'patches': LAB({'potion_minor': True})},
    # 2b. relative healing: 25 % of max HP for the common F potion (30 HP), scaled by the potion's own amount
    'potion_pct': {'id': 'potion_pct', 'label': 'healing potion 25 % of max HP x amount/30 (lab rule)', 'patches': LAB({'potion_pct': {'pct': 0.25, 'ref': 30}})},
    # 3. creature scaling with a moderate quadratic term on HP and ATK (Level 1 unchanged; L8 +6 %, L15 +15 %, L18 +20 %)
    'scale_q3': {'id': 'scale_q3', 'label': 'creature HP/ATK + 0.003 g^2 (lab rule)', 'patches': LAB({'scaling_quad': {'hp': 0.003, 'atk': 0.003}})},
    # 4. signatures by experience and kind: a bandit (an untrained road robber in the story, though the template is 'trained')
    #    has one only as a veteran from level 10; guards, hedge mages and adventurers from 5 as now (round I: a global 8)
    'sig_bandit': {'id': 'sig_bandit', 'label': 'bandit signature technique from level 10 (others 5) (lab rule)',
                   'patches': LAB({'signature_level': {'bandit': 10}})},
    # 5. road bandits by the PULSE land of the danger, where the road has no area window (product: the template band 1-6)
    'road_region': {'id': 'road_region', 'label': 'road bandit levels by PULSE land (lab rule)',
                    'patches': LAB({'road_human_levels': {'cael': [1, 3], 'vale': [2, 4], 'nord': [2, 5], 'sued': [2, 5], 'dusk': [3, 6], 'fang': [3, 6], 'ash': [4, 6]}})},
    # 6. warrior: Guard as the secondary action (with his attack in one Turn) (lab rule)
    'guard_minor': {'id': 'guard_minor', 'label': 'warrior Guard as the secondary action (lab rule)', 'patches': LAB({'minor_skills': ['warrior.guard']})},
    # 7. early F: the hunt groups of the common early body plans one larger (content values, product rule of the roll)
    'groups_early': {'id': 'groups_early', 'label': 'hunt groups raptor 1-3, arthropod 1-4, aquatic 1-3 (product 1-2/1-3/1-2)',
                     'patches': [{'target': 'monsters.json:hunt_groups.raptor', 'set': [1, 3]}, {'target': 'monsters.json:hunt_groups.arthropod', 'set': [1, 4]},
                                 {'target': 'monsters.json:hunt_groups.aquatic', 'set': [1, 3]}]},
}


def combined(*names, id='combined', label=None):
    """One variant of several singles: content patches concatenated, lab rules merged into one lab_rules object."""
    patches, rules = [], {}
    for n in names:
        for p in V[n]['patches']:
            if p['target'] == 'rules.json:lab_rules':
                rules.update(p['set'])
            else:
                patches.append(p)
    if rules:
        patches.append({'target': 'rules.json:lab_rules', 'set': rules})
    return {'id': id, 'label': label or ' + '.join(names), 'patches': patches}


# the combined variants (after the single levers of d1-d6): A = the levers that help without a new burden, B = A with the
# two that raise the challenge (scaling, early F groups)
V['combo_a'] = combined('basic3', 'potion_minor', 'guard_minor', 'sig_bandit', 'road_region', id='combo_a', label='A: basic3 + potion_minor + guard_minor + sig_bandit + road_region')
V['combo_b'] = combined('basic3', 'potion_minor', 'guard_minor', 'sig_bandit', 'road_region', 'scale_q3', 'groups_early', id='combo_b', label='B: A + scale_q3 + groups_early')

TACTICAL = {'tactics': {'policy': 'tactical'}}
SITS = {
    'wolf4': {'foe': 'wolf', 'count': 4}, 'goblin2': {'foe': 'goblin', 'count': 2}, 'goblin3': {'foe': 'goblin', 'count': 3},
    'spirit1+5': {'foe': 'spirit', 'count': 1, 'gap': 5}, 'spirit2': {'foe': 'spirit', 'count': 2},
    'bandit1': {'npc': 'bandit', 'count': 1}, 'bandit2': {'npc': 'bandit', 'count': 2}, 'guard1': {'npc': 'guard', 'count': 1},
    'ogre1': {'foe': 'ogre', 'count': 1},
}


def write(name, cfg):
    with open(os.path.join(HERE, name + '.json'), 'w', encoding='utf-8') as f:
        json.dump(cfg, f, indent=1, ensure_ascii=False)
        f.write('\n')


def main():
    singles = ['product', 'basic3', 'potion_minor', 'potion_pct', 'scale_q3', 'sig_bandit', 'guard_minor', 'combo_a', 'combo_b']
    # d1: the fight matrix (classes, levels F/E, both kits, nine situations) for every single lever, paired seeds
    write('d1_levers', {
        '_note': 'Balancing II Etappe 3 · single levers against the corrected baseline (product .314, tactical player) on the fight matrix of round I/II: three classes, levels 3/8/12/16, aoe and single kit, nine situations (groups, superior spirit, two spirits, bandits 1-2, a trained guard as the signature control, an ogre). Same seeds across variants and situations.',
        'task': 'tactics.fight', 'reps': 30, 'pair_ignore': ['foe', 'npc', 'count', 'gap'],
        'defaults': {'stats': 'balanced', 'potions': {'hp': 1}, 'band': 'MEDIUM', 'opening': 'foe', 'gap': 0, 'path': 'play', 'trace': 'none', 'profile_overrides': TACTICAL},
        'grid': {'cls': ['warrior', 'mage', 'rogue'], 'level': [3, 8, 12, 16], 'kit': ['aoe', 'single']},
        'variants': [V[n] for n in singles],
        'cases': [{'id': k, **v} for k, v in SITS.items()]})
    # d2: level gaps and the scaling curve (single foes at -3..+5 around L5/12/18)
    write('d2_gap', {
        '_note': 'Balancing II Etappe 3 · level gaps under the product scaling and the moderate quadratic curve: a single goblin, wolf or spirit from 3 below to 5 above the PC, at L5, L12 and L18; plus the equal-level groups (goblin3) to show what the curve costs at the same level.',
        'task': 'tactics.fight', 'reps': 30, 'pair_ignore': ['gap', 'foe', 'count'],
        'defaults': {'stats': 'balanced', 'kit': 'aoe', 'potions': {'hp': 1}, 'band': 'MEDIUM', 'opening': 'foe', 'path': 'play', 'trace': 'none', 'profile_overrides': TACTICAL},
        'grid': {'cls': ['warrior', 'mage', 'rogue'], 'level': [5, 12, 18], 'gap': [-3, 0, 2, 3, 5]},
        'variants': [V['product'], V['scale_q3']],
        'cases': [{'id': 'goblin', 'foe': 'goblin', 'count': 1}, {'id': 'wolf', 'foe': 'wolf', 'count': 1}, {'id': 'spirit', 'foe': 'spirit', 'count': 1}, {'id': 'goblin3', 'foe': 'goblin', 'count': 3}]})
    # d3: elite and boss (out of scope for changes; the levers' side effects on them)
    write('d3_elite', {
        '_note': 'Balancing II Etappe 3 · elite and boss alone (normal as reference) at the PC level and 3 below, L5/12/18, single kit, two potions: what the potion, STA and scaling levers do to them (no elite/boss change in this round).',
        'task': 'tactics.fight', 'reps': 30, 'pair_ignore': ['foe', 'gap', 'type'],
        'defaults': {'stats': 'balanced', 'kit': 'single', 'potions': {'hp': 2}, 'band': 'MEDIUM', 'opening': 'foe', 'count': 1, 'path': 'play', 'trace': 'none', 'profile_overrides': TACTICAL},
        'grid': {'cls': ['warrior', 'mage', 'rogue'], 'level': [5, 12, 18], 'type': ['normal', 'elite', 'boss'], 'gap': [-3, 0]},
        'variants': [V[n] for n in ['product', 'basic3', 'potion_minor', 'potion_pct', 'scale_q3', 'combo_a', 'combo_b']],
        'cases': [{'id': 'goblin', 'foe': 'goblin'}, {'id': 'ogre', 'foe': 'ogre'}, {'id': 'spirit', 'foe': 'spirit'}]})
    # d4: warrior options: kits with Charge, Guard as the secondary action, against ranged/magical foes and groups
    write('d4_warrior', {
        '_note': 'Balancing II Etappe 3 · the warrior\'s options: four kits of his existing pool skills (Cleave+Guard, Heavy Slash+Guard, Charge+Guard, Cleave+Charge) with and without Guard as the secondary action, against groups, ranged and magical foes; mage and rogue (aoe kit) as the reference on the same seeds.',
        'task': 'tactics.fight', 'reps': 30, 'pair_ignore': ['foe', 'npc', 'count', 'gap'],
        'defaults': {'stats': 'balanced', 'potions': {'hp': 1}, 'band': 'MEDIUM', 'opening': 'foe', 'gap': 0, 'path': 'play', 'trace': 'none', 'profile_overrides': TACTICAL},
        'grid': {'level': [5, 12, 18]},
        'variants': [V['product'], V['guard_minor']],
        'cases': [{'id': f'{k}.{s}', 'cls': 'warrior', 'kit': kit, **sv} for k, kit in [('cleave_guard', ['warrior.cleave', 'warrior.guard']), ('heavy_guard', ['warrior.heavy_slash', 'warrior.guard']), ('charge_guard', ['warrior.charge', 'warrior.guard']), ('cleave_charge', ['warrior.cleave', 'warrior.charge'])]
                  for s, sv in {'goblin3': SITS['goblin3'], 'wolf4': SITS['wolf4'], 'spirit1+5': SITS['spirit1+5'], 'spirit2': SITS['spirit2'], 'bandit2': SITS['bandit2'], 'hedge_mage2': {'npc': 'hedge_mage', 'count': 2}, 'ogre1': SITS['ogre1']}.items()]
                 + [{'id': f'{c}_ref.{s}', 'cls': c, 'kit': 'aoe', **sv} for c in ['mage', 'rogue'] for s, sv in {'goblin3': SITS['goblin3'], 'wolf4': SITS['wolf4'], 'spirit1+5': SITS['spirit1+5'], 'spirit2': SITS['spirit2'], 'bandit2': SITS['bandit2'], 'hedge_mage2': {'npc': 'hedge_mage', 'count': 2}, 'ogre1': SITS['ogre1']}.items()]})
    # d5: resources over a chain of fights (no free regeneration between them)
    write('d5_chain', {
        '_note': 'Balancing II Etappe 3 · resources over a chain: five fights of two goblins (or two wolves) in a row without free regeneration, one potion; where STA and potions bind and what Basic 3 STA and the potion levers change.',
        'task': 'tactics.chain', 'reps': 30, 'pair_ignore': ['foe'],
        'defaults': {'stats': 'balanced', 'kit': 'aoe', 'potions': {'hp': 1}, 'band': 'MEDIUM', 'opening': 'foe', 'gap': 0, 'count': 2, 'chain': 5, 'rest': 'none', 'profile_overrides': TACTICAL},
        'grid': {'cls': ['warrior', 'mage', 'rogue'], 'level': [3, 8, 14]},
        'variants': [V[n] for n in ['product', 'basic3', 'potion_minor', 'potion_pct']],
        'cases': [{'id': 'goblin2', 'foe': 'goblin'}, {'id': 'wolf2', 'foe': 'wolf'}]})
    # d6: F->E careers for every lever (hunts with the product's group roll), reload and permanent death
    write('d6_career', {
        '_note': 'Balancing II Etappe 3 · F->E careers from level 1 at Glassmere for every lever, corrected player, hunts with the product\'s own group roll (encounter groups, quarry.js huntGroupSize; round I/c2: the lab quota 1..min(3, left)); every PULSE danger fought (stress assumption, as round I). Same seeds across variants.',
        'task': 'adventure.run', 'reps': 64, 'pair_ignore': ['death_policy'],
        'defaults': {'level': 1, 'potions': {'hp': 1}, 'max_contracts': 40, 'stop_level': 15, 'strategy': 'sofortkaeufer', 'encounter': 'groups', 'profile_overrides': TACTICAL},
        'grid': {'cls': ['warrior', 'mage', 'rogue'], 'death_policy': ['reload', 'end']},
        # (basic3 and potion_pct dropped after the first 24-rep run: no career row changed with them; reps 24 -> 64)
        'variants': [V[n] for n in ['product', 'potion_minor', 'scale_q3', 'sig_bandit', 'road_region', 'guard_minor', 'groups_early', 'combo_a', 'combo_b']],
        'cases': [{'id': 'hunt', 'kinds': ['hunt']}]})
    # d7: the signature control: a bandit and a trained guard of the same level, alone and in pairs, where the threshold bites
    write('d7_signature', {
        '_note': 'Balancing II Etappe 3 · signatures by kind: a bandit and a trained guard (signature control) of the PC\'s level, one and two, at L5, L8, L9 and L12, product (both from 5) against the bandit threshold 10. Same seeds.',
        'task': 'tactics.fight', 'reps': 40, 'pair_ignore': ['npc', 'count'],
        'defaults': {'stats': 'balanced', 'kit': 'aoe', 'potions': {'hp': 1}, 'band': 'MEDIUM', 'opening': 'foe', 'gap': 0, 'path': 'play', 'trace': 'none', 'profile_overrides': TACTICAL},
        'grid': {'cls': ['warrior', 'mage', 'rogue'], 'level': [5, 8, 9, 12]},
        'variants': [V['product'], V['sig_bandit']],
        'cases': [{'id': 'bandit1', 'npc': 'bandit', 'count': 1}, {'id': 'bandit2', 'npc': 'bandit', 'count': 2}, {'id': 'guard1', 'npc': 'guard', 'count': 1}, {'id': 'guard2', 'npc': 'guard', 'count': 2}]})
    # d8: the bridge between the lab's hunt quota (round I, c2) and the product's group roll (d6), same seeds as d6
    write('d8_groups_bridge', {
        '_note': 'Balancing II Etappe 3 · bridge, the setup of d6 on its own seeds (product content, corrected player; quota and groups paired): the hunt foe count by the lab quota 1..min(3, kills left) (round I and c2) against the product\'s own group roll (quarry.js huntGroupSize, d6).',
        'task': 'adventure.run', 'reps': 64, 'pair_ignore': ['death_policy', 'encounter'],
        'defaults': {'level': 1, 'potions': {'hp': 1}, 'max_contracts': 40, 'stop_level': 15, 'strategy': 'sofortkaeufer', 'profile_overrides': TACTICAL, 'kinds': ['hunt']},
        'grid': {'cls': ['warrior', 'mage', 'rogue'], 'death_policy': ['reload', 'end'], 'encounter': ['quota', 'groups']},
        'cases': [{'id': 'hunt'}]})


if __name__ == '__main__':
    main()
