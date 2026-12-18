// Tool test of the shared adventure loop (Etappe 6): the Guild path through the engine's handlers (registration once,
// the day's board once, a hunt counted by the engine, a turn-in paid once and never twice), the loop's state checks
// find a double payout and a purse changed outside the journal, a loop runs without violations, a death rewinds the
// whole cycle, the runner repeats byte for byte; series pair strategies on one seed (Etappe 7).
// node --test tools/sim/adventure/adventure.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadEngine } from '../core/engine.mjs';
import { run, jobsOf, runJob } from '../core/runner.mjs';
import { pairsOf } from '../core/cells.mjs';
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
  // seed 2 turns back on the way out (journey.test.mjs; .314: PULSE II's road foes): no arrival, no slack
  const a = make(2, { cls: 'warrior', level: 6 }, 'vorsichtig');
  const j = journey(a, { to: 'loc.blackgate', deadlineMinute: 999999 });
  assert.equal(j.outcome, 'returned');
  assert.deepEqual([j.deadline.arrival, j.deadline.slack, j.deadline.late, j.deadline.status], [null, null, null, 'not arrived']);
  const probe = { fam: 'probe', site: 'loc.blackgate', level: 6, row: { fight: false } }, danger = {};
  // seed 59: arrived, work done, turned back on the way home, home on a later try (Balancing II: the third, since the road
  // group's members have first names of their own): done, and at home
  const b = make(59, { cls: 'warrior', level: 6 }, 'vorsichtig');
  const x = job(b, model, probe, HOME, { danger });
  assert.deepEqual([x.reached, x.work, x.home, x.back.tries, x.outcome, b.s.scene.at], [true, 'done', 'arrived', 3, 'done', HOME]);
  // seed 20: killed on the way home: death, never done away from home
  const d = make(20, { cls: 'warrior', level: 6 }, 'vorsichtig');
  const y = job(d, model, probe, HOME, { danger });
  assert.deepEqual([y.reached, y.home, y.outcome], [true, 'death', 'death']);
});

test('review C (ASL-07): kit, gear and danger reach the adventurer; the start shows them; other keys are refused with their task', async () => {
  const cfg = (extra) => ({ task: 'adventure.run', reps: 1, defaults: { cls: 'warrior', level: 3, max_contracts: 1, ...extra } });
  const plain = (await run(cfg({}))).rows[0], quick = (await run(cfg({ kit: ['warrior.quick_slash', 'warrior.cleave'], gear: 'fine', danger_behaviour: 'morale' }))).rows[0];
  assert.equal(plain.status, 'ok'); assert.equal(quick.status, 'ok');
  // two legal start sets differ in the first state already
  assert.deepEqual(plain.start.skills.filter((k) => k !== 'warrior.basic_attack').sort(), ['warrior.cleave', 'warrior.guard']);
  assert.ok(quick.start.skills.includes('warrior.quick_slash') && !quick.start.skills.includes('warrior.guard'));
  assert.notDeepEqual(plain.start.gear, quick.start.gear);
  assert.deepEqual([plain.kit, quick.kit, plain.gear_setup, quick.gear_setup], ['aoe', 'warrior.quick_slash+warrior.cleave', 'starter', 'fine']);
  assert.deepEqual([plain.danger, quick.danger], [{ foes: 'pulse' }, { foes: 'pulse', behaviour: 'morale' }]);
  // .314: the road foes are PULSE II's; the lab's danger table and its level keys are refused
  await assert.rejects(run(cfg({ danger_level: 'pc' })), /"danger_level" \(use nothing since \.314: PULSE II/);
  assert.deepEqual([quick.buy, quick.fight_policy, quick.encounter], ['sofortkaeufer', 'natürlich', 'quota']);
  // a travel mode or AGI is the travel task's; no silent fall back to walking: the config is refused before any job (ASL-R04)
  await assert.rejects(run(cfg({ mode: 'horse', agi: true })), /"mode" \(use travel\.journey.*"agi" \(use travel\.journey/);
});

test('review C (ASL-09): a fixed encounter meets the pack whatever is left; the old quota rule stays the default', () => {
  const S = STRATEGIES.sofortkaeufer;
  const go = (encounter) => adventure(make(5, { cls: 'warrior', level: 4, potions: { hp: 3 } }), model, { strategy: S, home: HOME, maxContracts: 2, idleDays: 0, encounter });
  // the rule is the Guild hunt's (a lab contract's fights stay the economy lab's row)
  const sizes = (r) => { const guild = new Set(r.contracts.filter((x) => x.source === 'guild').map((x) => x.n)); return r.encounters.filter((e) => e.where === 'site' && guild.has(e.n)).map((e) => e.foes.length); };
  const fixed = go({ fixed: 3 }), quota = go('quota');
  assert.ok(sizes(fixed).length > 0 && sizes(fixed).every((n) => n === 3), JSON.stringify(sizes(fixed)));
  assert.ok(sizes(quota).every((n) => n >= 1 && n <= 3));
  assert.ok(fixed.contracts.some((x) => x.source === 'guild' && x.need === 1 && x.done === 1), 'one kill needed, three met, the engine counts one');
  assert.ok(fixed.assumptions.includes('hunt-fixed-3'));
});

test('review D (ASL-08, ASL-10): guild-only never takes lab work; sources add up; three turn-ins end the run; the follow-up starts from his end state', async () => {
  const cfg = { task: 'adventure.run', reps: 1, pair_ignore: ['fallback'], defaults: { cls: 'warrior', level: 1, max_contracts: 6, stop_turn_ins: 3, follow_up: { anchor: 'boar', offset: [-1, 0], count: 3 } },
    cases: [{ id: 'wait', fallback: 'wait' }, { id: 'lab', fallback: 'lab' }] };
  const r = await run(cfg), [w, l] = ['wait', 'lab'].map((id) => r.rows.find((x) => x.case === id));
  assert.ok(w.status === 'ok' && l.status === 'ok');
  assert.equal(w.by_source.lab, undefined); assert.equal(w.lab_contracts, 0);
  for (const x of [w, l]) {
    const sum = Object.values(x.by_source).reduce((a, s) => ({ attempts: a.attempts + s.attempts, pay: a.pay + s.pay }), { attempts: 0, pay: 0 });
    assert.equal(sum.attempts, x.attempts);
    assert.equal(sum.pay, x.contract_log.filter((c) => !c.reverted).reduce((n, c) => n + c.pay, 0));
    assert.ok(x.board.distinct <= x.board.listed && x.board.distinct_hunts <= x.board.distinct);
    if (x.ended === 'turn-ins') assert.equal(x.contract_log.filter((c) => !c.reverted && c.outcome === 'done').length, 3);
    if (x.follow_up && !x.follow_up.skipped) { assert.equal(x.follow_up.hp_before, x.end.hp); assert.equal(x.follow_up.foes.length, 3); }
  }
  assert.ok(r.summary.end_state.length === 2);
});

test('replay: one row again on its own seed, the same result, with the decision records of every fight', async () => {
  const cfg = { task: 'adventure.run', reps: 2, defaults: { cls: 'rogue', level: 2, max_contracts: 2, follow_up: { anchor: 'wolf', count: 2 } } };
  const series = await run(cfg), { cases, variants } = jobsOf(cfg);
  cases[0] = { ...cases[0], trace: 'all' };
  const again = await runJob(cfg, cases, variants, { ci: 0, vi: 0, rep: 1 }), row = series.rows[1];
  const strip = (r) => JSON.stringify({ ...r, fights: undefined, follow_up: r.follow_up && { ...r.follow_up, trace: undefined }, spec: undefined });
  assert.equal(again.seed, row.seed);
  assert.equal(strip(again), strip(row));
  assert.ok(again.fights.length === row.encounters.length && again.fights.every((f) => f.trace.length > 0));
});

test('review D (ASL-08): a live capture through the product: the field choice, a failed and a passed AGI check, the latch at the hall, one payout', async () => {
  const cfg = { task: 'adventure.run', reps: 1, defaults: { cls: 'warrior', level: 1, max_contracts: 8, kinds: ['hunt', 'catch'], catch_tries: 1, build: 'offensive' } }; // .314: level 1 (the road moved the seed's story)
  const r = (await run(cfg)).rows[0];
  assert.equal(r.status, 'ok'); assert.equal(r.violation_count, 0); assert.equal(r.kinds, 'hunt+catch');
  const caught = r.contract_log.filter((x) => x.kind === 'catch');
  const failed = caught.find((x) => x.outcome === 'short'), done = caught.filter((x) => x.outcome === 'done');
  // a failed check: home without the animal, nothing paid; the same contract later, caught and paid once
  assert.ok(failed && failed.field.checks.length === 1 && !failed.field.checks[0].success && failed.pay === 0 && failed.done === 0);
  assert.ok(done.some((x) => x.id === failed.id && x.field.checks[0].success && x.pay > 0 && x.xp > 0 && x.done === 1));
  assert.ok(done.every((x) => x.field.checks.at(-1).stat === 'AGI'));
  assert.ok(r.assumptions.includes('field-tries'));
  // hunts only (the default): a capture stays on the board as BRING
  const h = (await run({ ...cfg, defaults: { ...cfg.defaults, kinds: undefined } })).rows[0];
  assert.ok(!h.contract_log.some((x) => x.kind === 'catch') && !h.board.kinds.catch);
});

test('ASL-R01: a pair only on the same seed; a series axis outside pair_ignore is named as a configuration error', async () => {
  const row = (label, seed) => ({ variant: 'v', rep: 0, seed, spec: { cls: 'warrior', label } });
  const isRef = (r) => r.spec.label === 'a';
  assert.deepEqual(pairsOf([row('a', 1), row('b', 2)], { axis: ['label'], isRef }), { pairs: [], missing: 0, ambiguous: 0, seed_mismatch: 1 });
  assert.equal(pairsOf([row('a', 1), row('b', 1)], { axis: ['label'], isRef }).pairs.length, 1);
  const cfg = (extra) => ({ task: 'adventure.run', reps: 1, reference: { label: 'a' }, defaults: { cls: 'warrior', level: 1, max_contracts: 1 },
    cases: [{ id: 'a', label: 'a', strategy: 'sofortkaeufer' }, { id: 'b', label: 'b', strategy: 'zielsparer' }], ...extra });
  const off = (await run(cfg({}))).summary, on = (await run(cfg({ pair_ignore: ['strategy', 'label'] }))).summary;
  assert.ok(off.unpaired.seed_mismatch === 1 && off.paired.length === 0, JSON.stringify(off.unpaired));
  assert.ok(on.unpaired.seed_mismatch === 0 && on.paired.length > 0);
});

test('ASL-R04: one config check for every task: a key a task does not read refuses the config before any job', async () => {
  const tasks = { 'tactics.fight': { cls: 'warrior', level: 1, foe: 'wolf' }, 'travel.journey': { from: 'a', to: 'b' }, 'econ.career': { cls: 'warrior' },
    'progression.build': { cls: 'warrior', level: 1 }, 'progression.ward': { cls: 'warrior', level: 1 }, 'core.character': { cls: 'warrior', level: 1 }, 'tactics.chain': { cls: 'warrior', level: 1 } };
  for (const [task, d] of Object.entries(tasks)) await assert.rejects(run({ task, reps: 1, defaults: { ...d, spead: 3 } }), new RegExp(`config: ${task.replace('.', '\\.')} does not take "spead"`), task);
  // a key of the task and the common ones (id, label, profile) pass the check
  assert.equal((await run({ task: 'core.character', reps: 1, cases: [{ id: 'x', label: 'x', cls: 'warrior', level: 1 }] })).rows[0].status, 'ok');
});

test('ASL-R02, ASL-R03 and the drive: field inputs counted; levels at the fight\'s start; a drive through the product, paid once or failed by the engine', async () => {
  const cfg = { task: 'adventure.run', reps: 2, defaults: { cls: 'warrior', level: 2, max_contracts: 16, kinds: ['hunt', 'drive'], drive_tries: 1, build: 'offensive' } };
  const rows = (await run(cfg)).rows;
  for (const r of rows) {
    assert.equal(r.status, 'ok'); assert.equal(r.violation_count, 0); assert.equal(r.kinds, 'hunt+drive');
    // ASL-R02: every input once, the field choice (failed tries included) among them
    assert.equal(Object.values(r.inputs_by).reduce((a, b) => a + b, 0), r.inputs);
    const drives = r.contract_log.filter((x) => x.kind === 'drive');
    assert.equal(r.inputs_by.field, drives.reduce((n, x) => n + x.field.tries + x.field.stands, 0));
    // ASL-R03: his level and the foes' when the fight began; the gap from them; an elite apart
    assert.equal(r.encounters[0][4], 2);
    for (const [, , foes, , lvl, , gap, elites] of r.encounters) {
      const ls = foes.split('+').map((f) => Number(f.split('@')[1].replace('*', '')));
      assert.equal(gap, Math.max(...ls) - lvl); assert.equal(elites, foes.split('+').filter((f) => f.endsWith('*')).length);
    }
  }
  // .314: the rows by what happened in them (the road's foes moved the seeds' stories)
  const paid = rows.find((r) => r.contract_log.some((x) => x.kind === 'drive' && x.outcome === 'done')), failed = rows.find((r) => r.failed === 1);
  // a drive: a WIL check per occupier, the watch held, judged at the window's end, paid once at the desk
  const done = paid.contract_log.find((x) => x.kind === 'drive' && x.outcome === 'done');
  assert.ok(done && done.pay > 0 && done.xp > 0 && done.done === 1 && done.field.checks.every((c) => c.stat === 'WIL') && done.field.stands > 0);
  // the occupier back and the check failed: home without pay; the window passes and the engine fails the contract
  const short = failed.contract_log.find((x) => x.kind === 'drive' && x.outcome !== 'done');
  assert.ok(short.outcome === 'short' && short.pay === 0 && short.done === 0 && short.field.checks.some((c) => !c.success));
  assert.equal(failed.failed, 1);
  // (Balancing II: the failed run may hold a paid drive of another contract too; only done drives are paid)
  assert.ok(failed.contract_log.filter((x) => x.kind === 'drive' && x.pay > 0).every((x) => x.outcome === 'done'));
});
