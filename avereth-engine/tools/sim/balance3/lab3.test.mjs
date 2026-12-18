// Balancing III: the lab rules of the strike (src/lab_combat.js) are neutral without their keys, act through the
// engine's own strike pipeline with them, and every variant stays on the product's dice. node --test tools/sim/balance3/lab3.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadEngine } from '../core/engine.mjs';
import { createAdventurer } from '../core/adventurer.mjs';
import { fight } from '../tactics/fight.mjs';
import { critProfile, rollCrit, critExpectation, costPct } from '../../../src/lab_combat.js';
import { skillCostAmount } from '../../../src/passives.js';

const LAB = (rules) => ({ id: 'v', patches: [{ target: 'rules.json:lab_rules', set: rules }] });
const run = async (rules, { cls = 'rogue', level = 6, foe = 'goblin', count = 1, seed = 11, opening = 'foe', band = 'MEDIUM', kit } = {}) => {
  const { c } = await loadEngine(rules ? LAB(rules) : null);
  const adv = createAdventurer(c, { cls, level, ...(kit ? { kit } : {}) }, { seed });
  return fight(adv, { tag: 't', foes: [{ anchor: foe, count, level }], band, opening }, { trace: 'none' });
};
const sig = (r) => JSON.stringify([r.outcome, r.rounds, r.after, r.strikes.pc.hits, r.strikes.foe.sum]);

test('neutral: no lab rule, an empty crit table and empty lists give the product fight on the same seed', async () => {
  for (const seed of [1, 2, 3]) {
    const base = sig(await run(null, { seed }));
    assert.equal(sig(await run({ crit: { sources: [] }, mods: [], cost: [] }, { seed })), base);
    assert.equal(sig(await run({ potion_minor: false }, { seed })), base);
  }
});

test('crit profile: flat chance enables, pp and rel only on a capable strike, multiplier adds', async () => {
  const { c } = await loadEngine(null);
  const ctx = (rules) => ({ content: { ...c, rules: { ...c.rules, lab_rules: rules } }, state: { entities: {} } });
  const pc = { id: 'pc', side: 'ally', model: 'character', fixed: { class: 'rogue', level: 8, weapon_family: 'melee' } };
  const foe = { id: 'g', side: 'hostile', model: 'creature', fixed: { level: 8, type: 'normal', body_plan: 'humanoid' } };
  const skill = { id: 'rogue.razor_cut', tags: ['Precision'], attack: { uses: 'ATK', damage_type: 'physical' } };
  const sources = [{ id: 'w', when: { side: 'pc', weapon: 'melee' }, chance: 10 }, { id: 'p', when: { class: 'rogue' }, pp: 20 }, { id: 'r', when: { tag: ['Precision'] }, rel: 20 }, { id: 'm', when: { class: 'warrior' }, mult_add: 0.5 }];
  const p = critProfile(ctx({ crit: { sources } }), pc, foe, skill.attack, { skill });
  assert.ok(p.capable); assert.equal(+p.chance.toFixed(4), 0.36); assert.equal(p.mult, 1.5);
  const noWeapon = critProfile(ctx({ crit: { sources: sources.slice(1) } }), pc, foe, skill.attack, { skill });
  assert.equal(noWeapon.capable, false); assert.equal(noWeapon.chance, 0);
  const w = critProfile(ctx({ crit: { sources } }), { ...pc, fixed: { ...pc.fixed, class: 'warrior' } }, foe, skill.attack, { skill });
  assert.equal(w.mult, 2); assert.equal(+w.chance.toFixed(4), 0.12);
  // ambush modes on the opening strike
  const amb = (ambush, chance) => rollCrit({ ...p, chance, ambush: { mode: 'product', ...ambush } }, { seed: 5, n: 3 });
  assert.equal(amb({ mode: 'product' }, 0).mult, 1.5);
  assert.equal(amb({ mode: 'guaranteed_bonus', mult_add: 0.5 }, 0).mult, 2);
  assert.equal(amb({ mode: 'guaranteed_roll', stack: 'mult' }, 1).mult, 2.25);
  assert.equal(amb({ mode: 'guaranteed_roll', stack: 'add' }, 1).mult, 2);
  assert.equal(amb({ mode: 'pp' }, 0), null);
  assert.equal(amb({ mode: 'roll', roll: 100 }, 0).kind, 'ambush_roll');
  assert.equal(critExpectation({ ...p, chance: 0.2, ambush: null }), 1.1);
  assert.equal(amb({ mode: 'product_roll', stack: 'mult' }, 1).mult, 2.25);
  assert.equal(amb({ mode: 'product_roll', stack: 'add' }, 1).mult, 2);
  assert.equal(amb({ mode: 'product_roll' }, 0).mult, 1.5);
  // ambush.side 'pc': a foe's ambush keeps the product rule
  const foeAmb = critProfile(ctx({ crit: { sources, ambush: { mode: 'pp', pp: 50, side: 'pc' } } }), foe, pc, { uses: 'ATK', damage_type: 'physical' }, { ambush: true });
  assert.equal(foeAmb.ambush.mode, 'product');
  const pcAmb = critProfile(ctx({ crit: { sources, ambush: { mode: 'pp', pp: 50, side: 'pc' } } }), pc, foe, skill.attack, { skill, ambush: true });
  assert.equal(pcAmb.ambush.mode, 'pp'); assert.equal(+pcAmb.chance.toFixed(4), 0.86);
});

test('a certain crit doubles nothing else: every strike of his crits, ×1.5, on the same dice as without', async () => {
  const always = { crit: { sources: [{ id: 'all', when: { side: 'pc' }, chance: 100 }] } };
  const a = await run(null, { seed: 4, count: 2, level: 10 }), b = await run(always, { seed: 4, count: 2, level: 10 });
  assert.equal(b.strikes.pc.crit, b.strikes.pc.n - b.strikes.pc.miss);
  assert.equal(a.strikes.pc.crit, 0);
  assert.ok(b.strikes.pc.hits[0] >= Math.round(a.strikes.pc.hits[0] * 1.5) - 1 && b.strikes.pc.hits[0] <= Math.round(a.strikes.pc.hits[0] * 1.5) + 1);
  assert.equal(b.strikes.foe.crit, 0);
});

test('foe crits, mods, hit arm and cost act on their side only', async () => {
  const foeCrit = await run({ crit: { sources: [{ id: 'gob', when: { side: 'foe', model: 'creature' }, chance: 100 }] } }, { seed: 6 });
  assert.equal(foeCrit.strikes.pc.crit, 0);
  assert.ok(foeCrit.strikes.foe.crit > 0 && foeCrit.strikes.foe.crit === foeCrit.strikes.foe.n - foeCrit.strikes.foe.miss);
  const miss = await run({ hit: { physical: { base: 0, stat: 'PER', vs: 'AGI', per_point: 0, min: 0, max: 0 } } }, { seed: 6 });
  assert.equal(miss.strikes.pc.miss, miss.strikes.pc.n); assert.equal(miss.strikes.pc.sum, 0);
  const weak = await run({ mods: [{ id: 'm', when: { side: 'pc' }, dmg_pct: -50 }] }, { seed: 6 }), base = await run(null, { seed: 6 });
  assert.ok(weak.strikes.pc.hits[0] < base.strikes.pc.hits[0] * 0.6);
  const { c } = await loadEngine(LAB({ cost: [{ id: 'mp', when: { class: 'mage', resource: 'mp' }, pct: 20 }, { id: 'area', when: { class: 'mage', area: true }, pct: 30 }] }));
  const sk = (id) => c.skills.get(id);
  assert.equal(skillCostAmount(c, sk('mage.arcane_bolt'), 1), 12);
  assert.equal(skillCostAmount(c, sk('mage.arcane_wave'), 1), 21);
  assert.equal(skillCostAmount(c, sk('warrior.heavy_slash'), 1), 7);
  assert.equal(costPct(c, sk('rogue.razor_cut')), 0);
});

test('level gap: damage by the level difference, both sides, capped', async () => {
  const { c } = await loadEngine(LAB({ level_gap: { pct: 10, cap: 3 } }));
  const { strikeMods } = await import('../../../src/lab_combat.js');
  const ctx = { content: c, state: { entities: {} } };
  const a = { id: 'pc', side: 'ally', fixed: { level: 12 } }, t = (l) => ({ id: 'g', side: 'hostile', fixed: { level: l } });
  assert.equal(strikeMods(ctx, a, t(10), { damage_type: 'physical' }, {}).pct, 20);
  assert.equal(strikeMods(ctx, a, t(2), { damage_type: 'physical' }, {}).pct, 30);
  assert.equal(strikeMods(ctx, t(2), a, { damage_type: 'physical' }, {}).pct, -30);
  assert.equal(strikeMods(ctx, a, t(12), { damage_type: 'physical' }, {}).pct, 0);
});

test('potions between fights: drunk on the product path (HUD use, useItem) only below the threshold, stock booked', async () => {
  const { drinkBetween } = await import('../tactics/chain.mjs');
  const { deriveCharacter } = await import('../../../src/derived.js');
  const { c } = await loadEngine(null);
  const adv = createAdventurer(c, { cls: 'warrior', level: 6, potions: { hp: 2 } }, { seed: 5 });
  const max = deriveCharacter(adv.pc, adv.c).maxHp;
  assert.equal(drinkBetween(adv, 0.5), 0); // full HP: nothing drunk
  adv.journal.book([{ t: 'resource.changed', d: { id: 'pc', resource: 'hp', value: Math.floor(max * 0.2), why: 'test' } }], { module: 'tactics', cause: 'test' });
  const n = drinkBetween(adv, 0.5);
  assert.ok(n >= 1 && n <= 2);
  assert.ok(adv.pc.hp > max * 0.2);
  assert.equal(drinkBetween(adv, 0.99) + n <= 2, true); // never more than he holds
});

test('crit filter on passives: a sheet keeps its passives by id (object), as a career grants them', async () => {
  const { c } = await loadEngine(null);
  const content = { ...c, rules: { ...c.rules, lab_rules: { crit: { sources: [{ id: 'p', from: 'passive', when: { side: 'pc', passive: ['x.keen'] }, chance: 30 }] } } } };
  const pc = { id: 'pc', side: 'ally', model: 'character', fixed: { class: 'rogue', level: 8, weapon_family: 'precision' } };
  const foe = { id: 'm', side: 'hostile', model: 'creature', fixed: { level: 8 } };
  const atk = { id: 'rogue.basic_attack', damage_type: 'physical' };
  const withP = critProfile({ content, state: { entities: { pc: { sheet: { passives: { 'x.keen': { id: 'x.keen' } } } } } } }, pc, foe, atk, {});
  const without = critProfile({ content, state: { entities: { pc: { sheet: { passives: {} } } } } }, pc, foe, atk, {});
  assert.equal(withP.chance, 0.3);
  assert.equal(without.chance, 0);
});
