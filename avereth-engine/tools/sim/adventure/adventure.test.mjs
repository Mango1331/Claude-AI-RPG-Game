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
import { job } from '../econ/career.mjs';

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
  assert.ok(x.rows.every((r) => r.status === 'ok' && r.violation_count === 0 && r.attempts >= 1));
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

test('review B (ASL-02): a reload takes the cycle’s purchases and nights back; effort keeps them; the limit is checked before the reload', () => {
  const S = { ...STRATEGIES.draufgaenger, work_offset: [4, 5, 6], potion_stock: 0, comfort: 1 };
  const a = make(4, { cls: 'warrior', level: 1, potions: { hp: 0 } }, 'draufgänger');
  const r = adventure(a, model, { strategy: S, home: HOME, maxContracts: 1 });
  assert.ok(r.deaths >= 1, 'the probe dies');
  const kept = (cause) => a.journal.entries.filter((e) => e.t === 'coin.changed' && e.cause === cause).length;
  assert.equal(r.lodging, kept('lodging'), 'nights in the valid state = nights booked and kept');
  assert.ok(r.effort.discarded.lodging >= 1 && r.effort.attempts >= 1 && r.effort.reloads === r.reloads);
  assert.ok(r.effort.min_gold_seen <= r.min_gold);
  // limit 0: no reload at all, the run ends at the first death
  const b = make(4, { cls: 'warrior', level: 1, potions: { hp: 0 } }, 'draufgänger');
  const z = adventure(b, model, { strategy: S, home: HOME, maxContracts: 3, maxReloads: 0 });
  assert.deepEqual([z.ended, z.reloads, b.journal.reverted.length], ['reload-limit', 0, 0]);
  // the stubborn stress case keeps the hunt; the normal player gives it up after two deaths on it
  const c = make(4, { cls: 'warrior', level: 1, potions: { hp: 0 } }, 'draufgänger');
  const y = adventure(c, model, { strategy: S, home: HOME, maxContracts: 6, avoidAfter: 2 });
  assert.ok(Object.values(y.memory.quest).every((n) => n <= 2), 'never a third death on the same hunt');
});

test('review B (ASL-03): the log’s pay and Quest XP are his own share and add up to the journal, solo and in a group', () => {
  for (const [seed, S, spec] of [[3, STRATEGIES.vorsichtig, { cls: 'mage', level: 1 }], [5, STRATEGIES.gruppe1, { cls: 'warrior', level: 1, companions: [{ cls: 'mage' }] }]]) {
    const a = make(seed, spec);
    const r = adventure(a, model, { strategy: S, home: HOME, maxContracts: 4, idleDays: 0 });
    const kept = r.contracts.filter((x) => !x.reverted);
    assert.equal(kept.reduce((n, x) => n + (x.quest_xp || 0), 0), r.xp_by.quest || 0);
    assert.equal(kept.reduce((n, x) => n + (x.pay || 0), 0), (r.gold_by.quest || 0) + (r.gold_by.share_out || 0));
    if (spec.companions) assert.ok(kept.some((x) => (x.pay_gross ?? 0) > (x.pay ?? 0)), 'the group’s gross is more than his share');
  }
});

test('review B (ASL-04): turned back is not arrived; work done means home; a way home turned back is tried again', () => {
  // seed 1 turns back on the way out (journey.test.mjs): no arrival, no slack
  const a = make(1, { cls: 'warrior', level: 6 }, 'vorsichtig');
  const j = journey(a, { to: 'loc.blackgate', danger: { level: 'pc', offset: [-1, 1] }, deadlineMinute: 999999 });
  assert.equal(j.outcome, 'returned');
  assert.deepEqual([j.deadline.arrival, j.deadline.slack, j.deadline.late, j.deadline.status], [null, null, null, 'not arrived']);
  const probe = { fam: 'probe', site: 'loc.blackgate', level: 6, row: { fight: false } }, danger = { level: 'pc', offset: [-1, 1] };
  // seed 37: arrived, work done, turned back on the way home, home on the second try: done, and at home
  const b = make(37, { cls: 'warrior', level: 6 }, 'vorsichtig');
  const x = job(b, model, probe, HOME, { danger });
  assert.deepEqual([x.reached, x.work, x.home, x.back.tries, x.outcome, b.s.scene.at], [true, 'done', 'arrived', 2, 'done', HOME]);
  // seed 8: turned back twice on the way home, then killed: death, never done away from home
  const d = make(8, { cls: 'warrior', level: 6 }, 'vorsichtig');
  const y = job(d, model, probe, HOME, { danger });
  assert.deepEqual([y.reached, y.home, y.outcome], [true, 'death', 'death']);
});
