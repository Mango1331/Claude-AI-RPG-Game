// Balancing II: the lab rules of the lab branch's engine copy (rules.json lab_rules) are off without the key, act through
// the engine's own paths with it, and a variant can switch them. node --test tools/sim/balance2/rules.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadEngine } from '../core/engine.mjs';
import { normaliseVariant, applyPatches } from '../core/variants.mjs';
import { combatSlot } from '../../../src/combat.js';
import { restoreEffect } from '../../../src/v4/items.js';
import { scaleCreature, roadHumanWindow } from '../../../src/npcgen.js';
import { createAdventurer } from '../core/adventurer.mjs';
import { fight } from '../tactics/fight.mjs';

const { c } = await loadEngine(null);
const withRules = (rules) => ({ ...c, rules: { ...c.rules, lab_rules: rules } });

test('lab rules are absent in the product content; a variant creates them, other missing keys still fail', () => {
  assert.equal(c.rules.lab_rules, undefined);
  const v = normaliseVariant({ id: 'x', patches: [{ target: 'rules.json:lab_rules', set: { potion_minor: true } }] });
  assert.deepEqual(applyPatches('rules.json', { damage: {} }, v.patches).lab_rules, { potion_minor: true });
  const bad = normaliseVariant({ id: 'y', patches: [{ target: 'rules.json:no_such_section', set: 1 }] });
  assert.throws(() => applyPatches('rules.json', { damage: {} }, bad.patches), /no no_such_section/);
});

test('secondary action: a drink and a named skill only with the lab rule', () => {
  const drink = { kind: 'item', item: 'obj.p' }, guard = { kind: 'skill', skill: 'warrior.guard' };
  assert.equal(combatSlot(drink, c, {}), 'major');
  assert.equal(combatSlot(guard, c, {}), 'major');
  const lab = withRules({ potion_minor: true, minor_skills: ['warrior.guard'] });
  assert.equal(combatSlot(drink, lab, {}), 'minor');
  assert.equal(combatSlot(guard, lab, {}), 'minor');
  assert.equal(combatSlot({ kind: 'flee' }, lab, {}), 'whole');
});

test('relative healing: 25 % of max HP for the common potion, scaled by its amount, never above the maximum', () => {
  const p = { resource: 'hp', amount: 30, title: 'Healing Potion' }, at = (cc, cur, max) => restoreEffect(cc, p, { level: 5, current: { hp: cur }, max: { hp: max } });
  assert.equal(at(c, 10, 200).amount, 30);
  const lab = withRules({ potion_pct: { pct: 0.25, ref: 30 } });
  assert.equal(at(lab, 10, 200).amount, 50);
  assert.equal(at(lab, 180, 200).amount, 20);
  assert.equal(restoreEffect(lab, { ...p, amount: 45 }, { level: 5, current: { hp: 10 }, max: { hp: 200 } }).amount, 75);
});

test('quadratic scaling leaves level 1 alone and grows with the level; road window only without an area window', () => {
  const a = c.monsters.anchors.find((x) => x.id === 'goblin'), lab = withRules({ scaling_quad: { hp: 0.003, atk: 0.003 } });
  assert.deepEqual([scaleCreature(a, 1, 'normal', lab).max_hp, scaleCreature(a, 1, 'normal', lab).atk], [scaleCreature(a, 1, 'normal', c).max_hp, scaleCreature(a, 1, 'normal', c).atk]);
  assert.ok(scaleCreature(a, 15, 'normal', lab).max_hp > scaleCreature(a, 15, 'normal', c).max_hp && scaleCreature(a, 15, 'normal', lab).atk > scaleCreature(a, 15, 'normal', c).atk);
  const road = withRules({ road_human_levels: { cael: [1, 3] } });
  assert.equal(roadHumanWindow(c, null, 'cael'), null);
  assert.deepEqual(roadHumanWindow(road, null, 'cael'), [1, 3]);
  assert.deepEqual(roadHumanWindow(road, [4, 6], 'cael'), [4, 6]);
});

test('signature by template: a common bandit at level 6 has none under the lab rule, a guard keeps it', async () => {
  const sig = async (rules, npc) => {
    const { c: cc } = await loadEngine(rules ? { id: 'v', patches: [{ target: 'rules.json:lab_rules', set: rules }] } : null);
    const adv = createAdventurer(cc, { cls: 'warrior', level: 6 }, { seed: 7 });
    const r = fight(adv, { tag: 't', foes: [{ npc, count: 1, level: 6 }], band: 'MEDIUM', opening: 'foe' }, { trace: 'none' });
    const id = r.foes[0].id;
    return !!adv.s.entities[id]?.sheet?.generated?.signature;
  };
  assert.equal(await sig(null, 'bandit'), true);
  assert.equal(await sig({ signature_level: { bandit: 7 } }, 'bandit'), false);
  assert.equal(await sig({ signature_level: { bandit: 7 } }, 'guard'), true);
});
