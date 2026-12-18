// Tool test of the foundation (Etappe 1): variants, pairing, byte-identical reruns, workers, journal, profiles, stats.
// node --test tools/sim/core/core.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { loadEngine } from './engine.mjs';
import { run, expandCases } from './runner.mjs';
import { Journal } from './journal.mjs';
import { resolveProfile, PROFILE_NAMES } from './profiles.mjs';
import { wilson, mcnemar, band } from './stats.mjs';
import { createCharacter } from './character.mjs';
import { cellsOf, pairsOf } from './cells.mjs';
import { matchEncounter } from '../econ/sim/combat_interface.mjs';
import { coinMove } from '../../../src/v4/cash.js';
import { recoveryEvents } from '../../../src/v4/commands.js';
import { deriveCharacter } from '../../../src/derived.js';

const VIT = { id: 'vit', patches: [{ target: 'rules.json:derived.max_hp.per_vit', mul: 1.5 }] };
const REGEN = { id: 'regen', patches: [{ target: 'rules.json:recovery.per_hour_pct.hp', set: 20 }] };

test('a content variant changes what the engine derives, the product stays unchanged', async () => {
  const p = await loadEngine(null), v = await loadEngine(VIT);
  assert.equal(p.c.rules.derived.max_hp.per_vit, 5);
  assert.equal(v.c.rules.derived.max_hp.per_vit, 8); // 7.5 rounded: whole content values stay whole
  assert.notEqual(p.contentHash, v.contentHash);
  const a = createCharacter(p.c, { cls: 'warrior', level: 5 }, 1).state.entities.pc.sheet;
  const b = createCharacter(v.c, { cls: 'warrior', level: 5 }, 1).state.entities.pc.sheet;
  assert.deepEqual(a.stats, b.stats);
  assert.equal(deriveCharacter(b, v.c).maxHp - deriveCharacter(a, p.c).maxHp, 3 * a.stats.VIT);
  await assert.rejects(loadEngine({ id: 'bad', patches: [{ target: 'monsters.json:anchors[id=nope].atk', mul: 2 }] }), /matches nothing/);
  await assert.rejects(loadEngine({ id: 'bad2', lab: { 'nope.param': 1 } }), /unknown lab parameter/);
});

test('cases are paired across variants, repetitions differ, reruns are byte-identical, workers agree', async () => {
  const config = { task: 'core.rest', reps: 2, grid: { cls: ['warrior', 'mage'] }, defaults: { level: 6, hours: 3 }, variants: [null, REGEN] };
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'asl-core-'));
  const a = await run(config, { out: path.join(dir, 'a') });
  const b = await run(config, { out: path.join(dir, 'b') });
  const w = await run(config, { workers: 2 });
  assert.equal(fs.readFileSync(path.join(dir, 'a/results.jsonl'), 'utf8'), fs.readFileSync(path.join(dir, 'b/results.jsonl'), 'utf8'));
  assert.equal(JSON.stringify(a.rows), JSON.stringify(w.rows));
  const seeds = (v, rep) => a.rows.filter((r) => r.variant === v && r.rep === rep).map((r) => r.seed);
  assert.deepEqual(seeds('product', 0), seeds('regen', 0));
  assert.notDeepEqual(seeds('product', 0), seeds('product', 1));
  // the engine's recovery under the variant: 20 % instead of 10 % per hour, rounded down, capped
  const pr = a.rows.find((r) => r.variant === 'product' && r.cls === 'warrior' && r.rep === 0);
  const vr = a.rows.find((r) => r.variant === 'regen' && r.cls === 'warrior' && r.rep === 0);
  assert.equal(pr.after.hp - pr.before.hp, Math.floor((pr.max.hp * 10 * 180) / 6000));
  assert.equal(vr.after.hp - vr.before.hp, Math.floor((vr.max.hp * 20 * 180) / 6000));
  assert.equal(pr.totals.minutes.rest, 180);
  assert.equal(expandCases(config).length, 2);
  const meta = JSON.parse(fs.readFileSync(path.join(dir, 'a/meta.json'), 'utf8'));
  assert.equal(meta.variants[1].patches[0].target, 'rules.json:recovery.per_hour_pct.hp');
  assert.match(meta.source_sha256, /^[0-9a-f]{64}$/);
});

test('the journal books once, keeps the purse whole and rewinds with the reverted entries kept', async () => {
  const { c } = await loadEngine(null);
  const { state } = createCharacter(c, { cls: 'rogue', level: 2 }, 3);
  const j = new Journal(state);
  const gold = state.entities.pc.sheet.gold;
  j.book([coinMove(j.s, { id: 'pc', delta: 25, why: 'test pay' })], { module: 'test', cause: 'quest', ref: 'q1:pay' });
  assert.throws(() => j.book([coinMove(j.s, { id: 'pc', delta: 25, why: 'again' })], { module: 'test', cause: 'quest', ref: 'q1:pay' }), /double booking/);
  assert.throws(() => j.book([{ t: 'coin.changed', d: { id: 'pc', value: 0, delta: 5, why: 'wrong chain' } }], { module: 'test', cause: 'x' }), /purse/);
  assert.throws(() => coinMove(j.s, { id: 'pc', delta: -(gold + 1000), why: 'too much' }), /below zero/);
  const snap = j.snapshot();
  j.book([{ t: 'time.advanced', d: { minutes: 90, why: 'rest' } }, ...recoveryEvents(j.s, c, 90, 'rest').events], { module: 'test', cause: 'rest' });
  assert.equal(j.totals().minutes.rest, 90);
  j.restore(snap, 'death: Rücksprung');
  assert.equal(j.s.clock.minute, snap.state.clock.minute);
  assert.equal(j.totals().minutes.rest, undefined);
  assert.equal(j.totals().lostMinutes, 90);
  assert.equal(j.s.entities.pc.sheet.gold, gold + 25);
  assert.throws(() => j.book([{ t: 'time.advanced', d: { minutes: 0, why: 'none' } }], { module: 'test', cause: 'x' }), /time.advanced/);
});

test('the five shared profiles resolve on three axes; L3 is no profile', () => {
  for (const n of PROFILE_NAMES) { const p = resolveProfile(n); assert.ok(p.tactics.info && p.risk.stance && p.economy.strategy, n); }
  assert.equal(resolveProfile().name, 'natürlich');
  assert.equal(resolveProfile('vorsichtig').risk.stance, 'cautious');
  assert.equal(resolveProfile('draufgänger', { risk: { fleeAt: 0.2 } }).risk.fleeAt, 0.2);
  assert.equal(resolveProfile('natürlich', { economy: { strategy: 'zielsparer' } }).economy.strategy, 'zielsparer');
  assert.throws(() => resolveProfile('optimal'), /unknown profile/);
  assert.throws(() => resolveProfile('erfahren', { tactics: { info: 'L3' } }), /reference/);
});

test('statistics: Wilson, McNemar, quantile band', () => {
  const w = wilson(8, 10);
  assert.ok(Math.abs(w.lo - 0.4902) < 1e-3 && Math.abs(w.hi - 0.9433) < 1e-3);
  assert.equal(mcnemar(0, 0).p, 1);
  assert.ok(mcnemar(10, 0).p < 0.01);
  const b = band([1, 2, 3, 4, 5]);
  assert.equal(b.median, 3); assert.equal(b.p25, 2);
});

test('review A (ASL-01, ASL-06): cells keep every case apart, pairs stay within a variant, McNemar stays finite, failed rows are counted', async () => {
  // two gears × four repetitions: two cells of four, never one of eight
  const cfg = { task: 'tactics.fight', reps: 4, pair_ignore: ['gear'], defaults: { cls: 'warrior', level: 3, foe: 'wolf', count: 1, trace: 'none' }, grid: { gear: ['starter', { rank: 'F', quality: 'exceptional' }] } };
  const x = await run(cfg);
  assert.deepEqual(x.summary.cells.map((c) => c.n), [4, 4]);
  assert.equal(new Set(x.summary.cells.map((c) => c.setup)).size, 2, 'the report tells the gears apart');
  // two strategies × two variants: four detail cells; pairs only within a variant; the variants' order changes nothing
  const rows = ['product', 'v'].flatMap((variant) => ['a', 'b'].flatMap((s) => [0, 1].map((rep) => ({ variant, rep, spec: { strategy: s, cls: 'warrior' }, strategy: s, win: s === 'a' }))));
  assert.equal(cellsOf(rows).length, 4);
  const P = pairsOf(rows, { axis: ['strategy'], isRef: (r) => r.strategy === 'a' });
  assert.equal(P.pairs.length, 4);
  assert.ok(P.pairs.every(([a, b]) => a.variant === b.variant && a.rep === b.rep));
  assert.deepEqual(pairsOf([...rows].reverse(), { axis: ['strategy'], isRef: (r) => r.strategy === 'a' }).pairs.length, 4);
  // a reference that is not unique blocks the pair; one that is missing is counted
  const dup = pairsOf([...rows, { ...rows[0] }], { axis: ['strategy'], isRef: (r) => r.strategy === 'a' });
  assert.equal(dup.ambiguous, 1);
  assert.equal(pairsOf(rows.filter((r) => !(r.strategy === 'a' && r.rep === 1)), { axis: ['strategy'], isRef: (r) => r.strategy === 'a' }).missing, 2);
  // McNemar: small exact, symmetric, large balanced, one-sided
  assert.equal(mcnemar(550, 550).p, 1);
  assert.equal(mcnemar(5, 5).p, 1);
  assert.ok(Math.abs(mcnemar(1, 9).p - 22 / 1024) < 1e-12);
  assert.equal(mcnemar(1, 9).p, mcnemar(9, 1).p);
  assert.ok(mcnemar(0, 1000).p > 0 && mcnemar(0, 1000).p < 1e-250);
  // a failing case is a counted row, the run is incomplete
  const bad = await run({ task: 'tactics.fight', reps: 1, cases: [{ id: 'ok', cls: 'warrior', level: 3, foe: 'wolf', trace: 'none' }, { id: 'bad', cls: 'warrior', level: 3, foe: 'no_such_anchor', trace: 'none' }] });
  assert.deepEqual([bad.summary.runner.ok, bad.summary.runner.error, bad.summary.runner.complete], [1, 1, false]);
  assert.equal(bad.summary.runner.errors[0].case, 'bad');
  // the fast mode's encounter rows: several kinds match alike: a declared pool, the same in any order
  const list = [{ cls: 'warrior', level: [5, 5], gap: [0, 0], foes: [2, 2], p_win: 1, p_death: 0, n: 10, foe: '2×wolf' }, { cls: 'warrior', level: [5, 5], gap: [0, 0], foes: [2, 2], p_win: 0, p_death: 1, n: 30, foe: '2×bandit' }];
  const enc = { kind: 'normal', level: 5, foes: [{}, {}] }, ctx = { cls: 'warrior', level: 5 };
  const one = matchEncounter(list, enc, ctx), two = matchEncounter([...list].reverse(), enc, ctx);
  assert.deepEqual(one, two);
  assert.deepEqual([one.p_win, one.p_death, one.pool], [0.25, 0.75, ['2×bandit', '2×wolf']]);
});
