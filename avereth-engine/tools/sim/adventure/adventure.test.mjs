// Tool test of the shared adventure loop (Etappe 6): the Guild path through the engine's handlers (registration once,
// the day's board once, a hunt counted by the engine, a turn-in paid once and never twice), the loop's state checks
// find a double payout and a purse changed outside the journal, a loop runs without violations, a death rewinds the
// whole cycle, the runner repeats byte for byte; series pair strategies on one seed (Etappe 7).
// node --test tools/sim/adventure/adventure.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadEngine } from '../core/engine.mjs';
import { run } from '../core/runner.mjs';
import { createAdventurer } from '../core/adventurer.mjs';
import { placeAt, journey } from '../travel/journey.mjs';
import { fight } from '../tactics/fight.mjs';
import { econModel } from '../econ/model.mjs';
import { STRATEGIES } from '../econ/sim/strategies.mjs';
import { membership } from '../../../src/v4/domain.js';
import { coinMove } from '../../../src/v4/cash.js';
import { enterHall, leaveHall, register, readBoard, playable, huntCount, accept, turnIn } from './guild.mjs';
import { check } from './invariants.mjs';
import { adventure } from './loop.mjs';

const { c } = await loadEngine(null);
const model = await econModel();
const HOME = 'loc.glassmere';
const make = (seed, spec, profile = 'natürlich') => { const a = createAdventurer(c, spec, { seed, profile }); placeAt(a, HOME); return a; };

test('Guild path: registration once, the day’s board once, a hunt the engine counts, one payout, a second turn-in refused', () => {
  const a = make(3, { cls: 'warrior', level: 3 });
  const gold0 = a.pc.gold;
  enterHall(a);
  const reg = register(a);
  assert.ok(reg.ok && reg.fee > 0);
  assert.equal(membership(a.s).rank, 'Novice');
  assert.equal(a.pc.gold, gold0 - reg.fee);
  assert.equal(register(a).fee, 0, 'no second fee');
  const b1 = readBoard(a), b2 = readBoard(a);
  assert.ok(b1.posted > 0 && b1.listed.length > 0);
  assert.equal(b2.posted, 0, 'the day’s board is posted once');
  const q = b1.listed.find((x) => playable(x));
  assert.ok(q, 'a playable hunt on the board');
  assert.equal(accept(a, q).status, 'resolved');
  leaveHall(a);
  assert.equal(journey(a, { to: q.hunt.at, danger: { on: false } }).outcome, 'arrived');
  for (let k = 0; k < 6 && huntCount(a, q).done < huntCount(a, q).need; k++) {
    const r = fight(a, { foes: [{ anchor: q.hunt.anchor, species: q.hunt.species, level: q.hunt.levels[0], count: 1 }], opening: 'pc' });
    assert.equal(r.outcome, 'win');
    for (const id of a.s.scene.present.filter((x) => x !== 'pc')) a.journal.book([{ t: 'scene.left', d: { id } }], { module: 'test', cause: 'setup' });
  }
  assert.equal(huntCount(a, q).done, huntCount(a, q).need, 'the engine counts the kills');
  assert.equal(journey(a, { to: HOME, danger: { on: false } }).outcome, 'arrived');
  enterHall(a);
  const g = a.pc.gold, n0 = a.journal.entries.length;
  const r = turnIn(a, q);
  assert.equal(r.status, 'resolved');
  assert.equal(a.pc.gold - g, a.s.quests[q.id].payout_gold);
  assert.equal(a.s.quests[q.id].status, 'completed');
  assert.ok(a.journal.entries.slice(n0).some((e) => e.t === 'xp.changed' && e.cause === 'quest'));
  const g2 = a.pc.gold, n1 = a.journal.entries.length;
  assert.equal(turnIn(a, q).status, 'refused');
  assert.equal(a.pc.gold, g2);
  assert.equal(a.journal.entries.length, n1, 'a refused turn-in books nothing');
  assert.deepEqual(check(a, 'test', { gold0 }), []);
});

test('state checks find a double payout and a purse changed outside the journal', () => {
  const a = make(5, { cls: 'mage', level: 2 });
  const gold0 = a.pc.gold;
  const pay = (ref) => a.journal.book([coinMove(a.s, { id: 'pc', delta: 10, why: 'test payout', base: a.pc.gold })], { module: 'test', cause: 'quest', ref });
  pay('quest:x');
  assert.deepEqual(check(a, 'once', { gold0 }), []);
  assert.throws(() => pay('quest:x'), /double booking/, 'the journal refuses a second booking under the same ref');
  a.s.entities.pc.sheet.gold += 5;
  assert.ok(check(a, 'outside', { gold0 }).some((v) => v.rule === 'gold'));
});

test('a loop runs on the Guild’s board without a state violation; every payout once', () => {
  const a = make(3, { cls: 'mage', level: 1, potions: { hp: 1 } });
  const gold0 = a.pc.gold;
  const r = adventure(a, model, { strategy: STRATEGIES.vorsichtig, home: HOME, maxContracts: 6 });
  assert.deepEqual(r.violations, []);
  assert.ok(r.contracts.filter((x) => x.source === 'guild' && x.pay > 0).length >= 1, 'a Guild contract turned in');
  assert.equal(a.pc.gold, gold0 + Object.values(a.journal.totals().gold).reduce((n, x) => n + x, 0));
  assert.ok(r.level > 1 && r.registration.ok);
  assert.ok(Object.values(a.s.quests).filter((q) => q.status === 'completed').length === r.contracts.filter((x) => x.source === 'guild' && x.pay > 0).length);
});

test('a death rewinds the whole cycle (reload): contract, purchases, fights and XP of it are reverted, nothing booked', () => {
  const a = make(4, { cls: 'warrior', level: 1, potions: { hp: 0 } }, 'draufgänger');
  const r = adventure(a, model, { strategy: { ...STRATEGIES.draufgaenger, work_offset: [4, 5, 6], potion_stock: 0 }, home: HOME, maxContracts: 2 });
  assert.ok(r.deaths >= 1);
  assert.deepEqual(r.violations, []);
  const lost = a.journal.reverted.filter((e) => /death in contract 1/.test(e.reverted || ''));
  assert.ok(lost.length > 0);
  assert.ok(new Set(lost.map((e) => e.cause)).has('combat'));
  assert.equal(a.s.entities.pc.status === 'dead', false);
});

test('runner: adventure.run repeats byte for byte; rows carry the loop’s counts', async () => {
  const cfg = { task: 'adventure.run', reps: 2, defaults: { level: 1, max_contracts: 3 }, grid: { strategy: ['vorsichtig'], cls: ['rogue'] } };
  const x = await run(cfg), y = await run(cfg);
  assert.equal(JSON.stringify(x.rows), JSON.stringify(y.rows));
  assert.ok(x.rows.every((r) => r.status === 'ok' && r.violation_count === 0 && r.contracts >= 1));
  assert.equal(x.summary.violations, 0);
});

test('series (Etappe 7): strategies paired on the same seed, pooled per series and class, bought gear priced by the engine', async () => {
  const cfg = { task: 'adventure.run', reps: 2, pair_ignore: ['strategy', 'label'], reference: { label: 'sofortkaeufer' },
    defaults: { level: 1, max_contracts: 2 }, grid: { cls: ['warrior'] }, cases: [{ id: 'a', strategy: 'sofortkaeufer' }, { id: 'b', strategy: 'beobachtet' }] };
  const x = await run(cfg);
  const seeds = (l) => x.rows.filter((r) => r.label === l).map((r) => r.seed);
  assert.deepEqual(seeds('beobachtet'), seeds('sofortkaeufer'));
  assert.deepEqual(x.summary.series.map((s) => [s.series, s.death_policy, s.n]), [['sofortkaeufer', 'reload', 2], ['beobachtet', 'reload', 2]]);
  assert.equal(x.summary.classes[0].n, 4);
  assert.deepEqual(x.summary.paired.map((p) => [p.series, p.death_policy, p.pairs]), [['beobachtet', 'reload', 2]]);
  assert.deepEqual([x.summary.unpaired.missing, x.summary.unpaired.ambiguous], [0, 0]);
  assert.ok(x.rows.filter((r) => r.label === 'beobachtet').every((r) => r.gear_gold === 0), 'beobachtet buys no gear');
  // review A (ASL-01): two strategies × two variants: four detail cells, four series, two comparisons, one per variant
  const v = await run({ ...cfg, reps: 1, defaults: { level: 1, max_contracts: 1 }, variants: [null, { id: 'hp', patches: [{ target: 'rules.json:derived.max_hp.per_vit', mul: 1.5 }] }] });
  assert.equal(v.summary.cells.length, 4);
  assert.equal(v.summary.series.length, 4);
  assert.deepEqual(v.summary.paired.map((p) => [p.variant, p.series, p.pairs]).sort(), [['hp', 'beobachtet', 1], ['product', 'beobachtet', 1]]);
  const bought = x.rows.filter((r) => r.label === 'sofortkaeufer' && /F/.test(r.gear_ranks));
  assert.ok(bought.every((r) => r.gear_gold > 0), 'worn bought gear has an engine price');
});
