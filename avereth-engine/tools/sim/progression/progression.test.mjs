// Tool test of progression on the shared state (Etappe 5): points spent in full by the build, the class evolution at
// level 15 taken in the build's direction through the engine's handler, an equipment effect works and is priced as the
// engine prices it, a rewind removes a development, the ward probe starts both sides alike, a career develops, the
// build comparison spends the same points. node --test tools/sim/progression/progression.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadEngine } from '../core/engine.mjs';
import { run } from '../core/runner.mjs';
import { createAdventurer } from '../core/adventurer.mjs';
import { gearGold, classOption } from '../core/character.mjs';
import { placeAt } from '../travel/journey.mjs';
import { awardXp } from '../../../src/progression.js';
import { deriveCharacter } from '../../../src/derived.js';
import { econModel } from '../econ/model.mjs';
import { career } from '../econ/career.mjs';
import { STRATEGIES } from '../econ/sim/strategies.mjs';
import { develop, buildOf } from './develop.mjs';
import { wardProbe } from './ward.mjs';

const { c } = await loadEngine(null);
const sum = (o) => Object.values(o).reduce((a, b) => a + b, 0);
const levelTo = (a, level) => {
  const need = Array.from({ length: level - a.pc.level }, (_, i) => (a.pc.level + i) * c.rules.progression.xp_to_next_per_level).reduce((x, y) => x + y, 0) - (a.pc.xp || 0);
  a.journal.book(awardXp(a.pc, Math.max(0, need), c, 'test', 'pc'), { module: 'test', cause: 'quest' });
};

test('points: a level-up is spent in full by the build weights (assignStat), every build the same budget', () => {
  const totals = new Set();
  for (const b of ['balanced', 'offensive', 'defensive', 'favored']) {
    const a = createAdventurer(c, { cls: 'warrior', level: 3, stats: buildOf(b).stats }, { seed: 4 });
    levelTo(a, 6);
    assert.ok(a.pc.free_points > 0);
    develop(a, b, a.journal.raw.length);
    assert.equal(a.pc.free_points || 0, 0, `${b}: all points spent`);
    totals.add(sum(a.pc.stats));
    assert.ok(a.journal.entries.some((e) => e.module === 'progression' && e.cause === 'points'));
  }
  assert.equal(totals.size, 1, 'same point budget for every build');
});

test('class evolution at 15: offered by the engine, taken in the build direction through development.accept, then closed', () => {
  const want = { warrior: ['defense', 'Steadfast Warrior'], mage: ['own', 'Arcane Mage'], rogue: ['precision', 'Keen Rogue'] };
  for (const [cls, [direction, name]] of Object.entries(want)) {
    const a = createAdventurer(c, { cls, level: 14 }, { seed: 2 });
    levelTo(a, 15);
    const d = develop(a, { stats: 'balanced', direction }, a.journal.raw.length);
    assert.ok(d.offered.some((o) => o.kind === 'class'), `${cls}: class offered`);
    const ch = d.chosen.find((x) => x.kind === 'class');
    assert.equal(ch?.status, 'resolved', `${cls}: accepted`);
    assert.equal(a.pc.evolution?.name, name);
    assert.ok(!(a.s.decisions || []).some((x) => x.kind === 'class' && !x.closed), 'no open class decision left');
    assert.equal(develop(a, { direction }, a.journal.raw.length).chosen.length, 0, 'nothing offered twice');
  }
  // 'own' = the class's own line (never the defense option); an exact direction when offered
  const opts = [{ id: 'd', direction: 'defense' }, { id: 'a', direction: 'arcane' }, { id: 'o', direction: 'offense' }];
  assert.equal(classOption(opts, 'own').id, 'a');
  assert.equal(classOption(opts, 'offense').id, 'o');
  assert.equal(classOption(opts, 'precision').id, 'a');
  assert.equal(classOption(opts.slice(1), 'defense'), null);
});

test('equipment effect: Ferryman’s Due adds 10 max HP; the engine prices the piece as without it', () => {
  const plain = createAdventurer(c, { cls: 'warrior', level: 5, gear: { weapon: 'fine', armor: 'fine' } }, { seed: 1 });
  const fx = createAdventurer(c, { cls: 'warrior', level: 5, gear: { weapon: 'fine', armor: 'fine', armorEffect: 'ferryman_v1' } }, { seed: 1 });
  assert.equal(deriveCharacter(fx.pc, c).maxHp - deriveCharacter(plain.pc, c).maxHp, 10);
  assert.equal(gearGold(c, fx.pc).total, gearGold(c, plain.pc).total);
  assert.throws(() => createAdventurer(c, { cls: 'warrior', level: 5, gear: { weapon: 'fine', weaponEffect: 'ferryman_v1' } }, { seed: 1 }), /does not exist/);
});

test('a rewind removes a development (journal restore): class, points and raw events are gone', () => {
  const a = createAdventurer(c, { cls: 'mage', level: 14 }, { seed: 6 });
  const snap = a.journal.snapshot(), raw0 = a.journal.raw.length, stats0 = { ...a.pc.stats };
  levelTo(a, 15);
  develop(a, 'balanced', raw0);
  assert.ok(a.pc.evolution);
  a.journal.restore(snap, 'test rewind');
  assert.equal(a.pc.evolution ?? null, null);
  assert.deepEqual({ ...a.pc.stats }, stats0);
  assert.equal(a.journal.raw.length, raw0);
  assert.ok(a.journal.reverted.some((e) => e.module === 'progression'));
});

test('ward probe: both first choices start alike (same seed, same foe strikes), the ward is executed and absorbs', () => {
  const spec = { cls: 'mage', level: 4, kit: 'single', stats: { INT: 1, WIL: 1, AGI: 1 } };
  const situation = { foes: [{ anchor: 'wolf', level: 4, count: 3 }], band: 'ENGAGED', opening: 'foe' };
  const w = wardProbe(createAdventurer(c, spec, { seed: 11 }), situation, { first: 'ward', then: 'attack' });
  const l = wardProbe(createAdventurer(c, spec, { seed: 11 }), situation, { first: 'attack', then: 'attack' });
  assert.equal(w.foe_strikes_before_first, l.foe_strikes_before_first);
  assert.equal(w.hp_first, l.hp_first);
  assert.ok(w.ward_executed && w.absorbed > 0 && w.affordable && !w.refused.length);
  assert.ok(!l.ward_executed);
  assert.ok(w.hp_next_decision > l.hp_next_decision, 'ward buys a better next decision against three wolves');
});

test('career develops: points after each contract, the class evolution once level 15 is reached', async () => {
  const model = await econModel();
  const a = createAdventurer(c, { cls: 'mage', level: 12, potions: { hp: 2 } }, { seed: 5, profile: 'vorsichtig' });
  placeAt(a, 'loc.glassmere');
  const r = career(a, model, { strategy: STRATEGIES.vorsichtig, home: 'loc.glassmere', maxJobs: 12, stopLevel: 16, build: { stats: 'balanced', direction: 'defense' } });
  assert.ok(r.level >= 15, `level ${r.level}`);
  const cls = r.developments.filter((x) => x.kind === 'class');
  assert.equal(cls.length, 1);
  assert.equal(cls[0].direction, 'defense');
  assert.equal(r.class?.name, 'Steadfast Mage');
  assert.equal(a.pc.free_points || 0, 0);
});

test('runner: progression.build spends the same points per situation and pairs with the reference; reruns are identical', async () => {
  const cfg = { task: 'progression.build', reps: 3, pair_ignore: ['build', 'gear'], reference: { build: 'balanced', gear: 'fine' },
    defaults: { cls: 'warrior', level: 15, foe: 'boar', count: 2, opening: 'foe' },
    grid: { build: ['balanced', 'defensive'], gear: [{ label: 'fine', weapon: 'fine', armor: 'fine', rank: 'auto' }] } };
  const a = await run(cfg), b = await run(cfg);
  assert.equal(JSON.stringify(a.rows), JSON.stringify(b.rows));
  assert.ok(Object.values(a.summary.budget).every((x) => x.same_points));
  assert.equal(a.summary.paired[0].pairs, 3);
  assert.ok(a.rows.every((r) => r.status === 'ok' && r.evolution));
});
