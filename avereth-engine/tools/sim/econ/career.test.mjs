// Tool test of the economy on the shared state (Etappe 4, W1), after the economy lab's counter-checks G1–G7:
// trades only through the product's HUD path, gold never below zero, the reload books nothing of the fatal job,
// a contract is paid once, a bought piece is gone from the counter, the party's shares are the engine's, same seed
// same career; the fast mode is marked. node --test tools/sim/econ/career.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadEngine } from '../core/engine.mjs';
import { run } from '../core/runner.mjs';
import { createAdventurer } from '../core/adventurer.mjs';
import { placeAt } from '../travel/journey.mjs';
import { splitPool } from '../../../src/progression.js';
import { contractReward } from '../../../src/v4/quests/core.js';
import { STRATEGIES } from './sim/strategies.mjs';
import { econModel } from './model.mjs';
import { career } from './career.mjs';
import { enterMarket, gearOnOffer, hudTrade, sellTo, buyRestore } from './shop.mjs';
import { fight } from '../tactics/fight.mjs';

const { c } = await loadEngine(null);
const model = await econModel();
const HOME = 'loc.glassmere';
const make = (seed, spec, profile = 'natürlich') => { const a = createAdventurer(c, spec, { seed, profile }); placeAt(a, HOME); return a; };
const booked = (a) => Object.values(a.journal.totals().gold).reduce((n, g) => n + g, 0);
const RISKY = { ...STRATEGIES.draufgaenger, work_offset: [6, 7, 8], potion_stock: 0 };

test('trades go the HUD path: refused without coin (nothing booked), sale and purchase book engine events', () => {
  const a = make(3, { cls: 'warrior', level: 5 });
  const r = fight(a, { foes: [{ anchor: 'wolf', level: 4, count: 2 }] }, { path: 'play' });
  assert.equal(r.outcome, 'win');
  for (const id of a.s.scene.present.filter((x) => x !== 'pc')) a.journal.book([{ t: 'scene.left', d: { id } }], { module: 'test', cause: 'setup' });
  const m = enterMarket(a);
  const n0 = a.journal.entries.length, gold0 = a.pc.gold;
  const dear = gearOnOffer(a, [m.merchants.smith]).sort((x, y) => y.price - x.price)[0];
  const no = hudTrade(a, dear.party, dear.offer, [{ id: dear.line, units: 1 }], 'gear');
  assert.equal(no.ok, false);
  assert.match(no.reason, /exceeds your balance/); // .312: the product's lines in English
  assert.equal(a.journal.entries.length, n0, 'a refused trade books nothing');
  const sale = sellTo(a, m.merchants.loot, (o) => o?.kind === 'resource');
  assert.ok(sale.ok && sale.gold > 0);
  const buy = buyRestore(a, m.merchants.herbs, 'hp', 1);
  assert.ok(buy.ok);
  assert.equal(a.pc.gold, gold0 + sale.gold - buy.gold);
  const kinds = a.journal.entries.slice(n0).map((e) => e.t);
  for (const t of ['transaction.completed', 'coin.changed', 'object.created']) assert.ok(kinds.includes(t), t);
});

test('a bought piece is gone from the counter (gekauft bleibt gekauft, stable identity)', () => {
  const a = make(1, { cls: 'warrior', level: 5 });
  const m = enterMarket(a);
  a.journal.book([{ t: 'coin.changed', d: { id: 'pc', value: 1000, delta: 1000 - a.pc.gold, why: 'test purse' } }], { module: 'test', cause: 'setup' });
  const before = gearOnOffer(a, [m.merchants.armor]);
  const o = before[0];
  assert.ok(hudTrade(a, o.party, o.offer, [{ id: o.line, units: 1 }], 'gear').ok);
  const after = gearOnOffer(a, [m.merchants.armor]);
  assert.equal(after.some((x) => x.offer === o.offer && x.line === o.line), false);
  assert.deepEqual(after.map((x) => x.offer), before.slice(1).map((x) => x.offer), 'the other lines keep their identity');
});

test('a career: gold never below zero, the purse is the sum of its bookings, each finished contract paid once', () => {
  const a = make(1, { cls: 'warrior', level: 1, potions: { hp: 1 } });
  const g0 = a.pc.gold;
  const r = career(a, model, { strategy: STRATEGIES.sofortkaeufer, home: HOME, maxJobs: 6 });
  assert.ok(r.min_gold >= 0);
  assert.ok(a.journal.entries.filter((e) => e.t === 'coin.changed' && e.id === 'pc').length > 0);
  assert.equal(a.pc.gold, g0 + booked(a));
  const done = r.jobs.filter((j) => j.outcome === 'done');
  assert.ok(done.length > 0 && r.purchases.length > 0);
  const payouts = a.journal.entries.filter((e) => e.cause === 'quest' && e.t === 'coin.changed' && e.id === 'pc');
  assert.equal(payouts.length, done.length);
  assert.equal(new Set(payouts.map((e) => e.ref)).size, done.length);
  for (const j of done) assert.equal(j.pay, contractReward(c, { level: j.level, qtype: model.board.families[j.fam].qtype, scope: model.board.families[j.fam].scope }).pay_gold);
  assert.ok(r.jobs.every((j) => j.fights.every((f) => f.outcome)), 'every fight is one played through fight()');
});

test('death: reload books nothing of the fatal job and counts what was lost; end stops the career', () => {
  const a = make(6, { cls: 'mage', level: 1 }, 'draufgänger');
  const g0 = a.pc.gold;
  const r = career(a, model, { strategy: RISKY, home: HOME, maxJobs: 4, deathPolicy: 'reload' });
  assert.equal(r.deaths, 1);
  assert.equal(r.reloads, 1);
  assert.ok(r.lost_inputs > 0 && r.lost_minutes > 0);
  assert.equal(r.jobs[0].outcome, 'death');
  assert.ok(a.journal.reverted.length > 0 && a.journal.reverted.every((x) => x.reverted === 'death in contract.1'), 'what was undone is the fatal job');
  assert.ok(a.journal.reverted.some((x) => x.cause === 'combat') && a.journal.reverted.some((x) => x.cause === 'travel'));
  assert.equal(a.journal.entries.some((e) => e.ref === 'contract.1'), false, 'nothing of the fatal job stays booked');
  assert.equal(a.s.entities.pc.status === 'dead', false);
  assert.equal(a.pc.gold, g0 + booked(a));
  const b = make(6, { cls: 'mage', level: 1 }, 'draufgänger');
  const e = career(b, model, { strategy: RISKY, home: HOME, maxJobs: 4, deathPolicy: 'end' });
  assert.equal(e.ended, 'death');
  assert.equal(e.jobs.length, 1);
});

test('party: the payout is shared by the engine (splitPool in settleQuest), XP too', () => {
  const a = make(2, { cls: 'warrior', level: 1, potions: { hp: 1 }, companions: [{ cls: 'warrior' }, { cls: 'mage' }] });
  const ids = Object.keys(a.s.party.members);
  const purse0 = ids.map((id) => a.s.entities[id].sheet.gold || 0);
  const r = career(a, model, { strategy: STRATEGIES.gruppe2, home: HOME, maxJobs: 3 });
  const pay = r.jobs.reduce((n, j) => n + (j.pay_gross || 0), 0);
  assert.ok(pay > 0);
  let shares = 0;
  for (const j of r.jobs.filter((x) => x.pay_gross)) { const s = splitPool(j.pay_gross, ['pc', ...ids]); shares += s[ids[0]] + s[ids[1]]; }
  assert.equal(-(r.gold_by.share_out || 0), shares);
  // ASL-03: the log's own share is his net as the journal has it, gross and net apart
  assert.equal(r.jobs.reduce((n, j) => n + (j.pay || 0), 0), (r.gold_by.quest || 0) + (r.gold_by.share_out || 0));
  assert.equal(r.jobs.reduce((n, j) => n + (j.quest_xp || 0), 0), r.xp_by.quest || 0);
  assert.equal(ids.reduce((n, id, i) => n + (a.s.entities[id].sheet.gold || 0) - purse0[i], 0), shares);
  assert.ok(a.journal.entries.some((e) => e.t === 'xp.changed' && e.cause === 'quest' && e.id === ids[0]));
});

test('runner: same seed same career (byte-identical rows); the fast mode is marked', async () => {
  const cfg = { task: 'econ.career', reps: 2, defaults: { cls: 'rogue', strategy: 'zielsparer', max_jobs: 4 } };
  const a = await run(cfg), b = await run(cfg);
  assert.equal(JSON.stringify(a.rows), JSON.stringify(b.rows));
  assert.ok(a.rows.every((r) => r.status === 'ok' && r.status_detail === 'state'), JSON.stringify(a.rows.find((r) => r.status !== 'ok') || {}));
  assert.ok(a.summary.cells.length === 1 && a.summary.cells[0].n === 2);
  const f = await run({ task: 'econ.fast', reps: 1, defaults: { cls: 'warrior', strategy: 'sofortkaeufer', max_inputs: 150 } });
  assert.equal(f.rows[0].status, 'ok');
  assert.equal(f.rows[0].status_detail, 'fast');
});
