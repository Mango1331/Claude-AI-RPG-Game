// Tool test of journeys on the shared state (Etappe 3): time balance with halts and turning back, PULSE windows
// consumed, no HP from travelling, lab variants marked, runner task.
// node --test tools/sim/travel/journey.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadEngine } from '../core/engine.mjs';
import { run } from '../core/runner.mjs';
import { createAdventurer } from '../core/adventurer.mjs';
import { journey, placeAt } from './journey.mjs';

const { c } = await loadEngine(null);
const go = (seed, spec, opts, profile = 'vorsichtig') => {
  const a = createAdventurer(c, spec, { seed, profile });
  placeAt(a, 'loc.glassmere');
  return { a, r: journey(a, opts) };
};

test('a halt splits the way, the travel minutes add up to the plan (no double booking)', () => {
  let seen = 0;
  for (let seed = 1; seed <= 12 && seen < 2; seed++) {
    const { r } = go(seed, { cls: 'warrior', level: 5, potions: { hp: 2 } }, { to: 'loc.blackgate' }, 'natürlich');
    if (r.outcome !== 'arrived' || !r.halts.length) continue;
    seen++;
    assert.equal(r.minutes_by_cause.travel, r.planned_minutes);
    assert.equal(r.stretches.reduce((n, s) => n + s.travelled, 0), r.planned_minutes);
    assert.equal(r.minutes, Object.values(r.minutes_by_cause).reduce((n, m) => n + m, 0));
  }
  assert.ok(seen > 0, 'a journey with a halt');
});

test('turning back: the way home is the way travelled out, computed by the engine from the passage', () => {
  // seed 1: he turns back (the seed moved with the journeys' own halt tags, review B)
  const { a, r } = go(1, { cls: 'warrior', level: 6 }, { to: 'loc.blackgate', danger: { level: 'pc', offset: [-1, 1] } });
  assert.equal(r.outcome, 'returned');
  assert.equal(r.at, 'loc.glassmere');
  assert.equal(a.s.scene.at, 'loc.glassmere');
  const out = r.stretches.filter((s) => s.to === 'loc.blackgate').reduce((n, s) => n + s.travelled, 0);
  const back = r.stretches.filter((s) => s.to === 'loc.glassmere').reduce((n, s) => n + s.travelled, 0);
  assert.equal(back, out);
  assert.equal(r.minutes_by_cause.travel, out + back);
  assert.equal(a.s.scene.passage, undefined, 'the arrival closes the passage');
});

test('PULSE: the windows of the travelled minutes are consumed; travelling restores MP/STA, never HP', () => {
  const a = createAdventurer(c, { cls: 'mage', level: 4 }, { seed: 2, profile: 'natürlich' });
  placeAt(a, 'loc.glassmere');
  a.pc.hp -= 20; a.pc.mp -= 20;
  const hp = a.pc.hp, mp = a.pc.mp;
  const r = journey(a, { to: 'loc.asterhall' });
  assert.equal(r.outcome, 'arrived');
  if (!r.halts.length) assert.equal(a.pc.hp, hp);
  assert.ok(a.pc.mp > mp);
  assert.ok(a.journal.entries.some((e) => e.t === 'pulse.rolled'));
  assert.equal(a.s.pulse?.road, undefined, 'no road windows left open');
});

test('lab variants: a horse on the road, the AGI pace; the product foot journey stays product', () => {
  const foot = go(1, { cls: 'rogue', level: 4 }, { to: 'loc.asterhall' }).r;
  const horse = go(1, { cls: 'rogue', level: 4 }, { to: 'loc.asterhall', travel: { mode: 'horse' } }).r;
  assert.ok(horse.planned_minutes < foot.planned_minutes);
  assert.ok(horse.assumptions.includes('travel-profile'));
  assert.equal(horse.status_detail, 'lab');
  if (!foot.halts.length) assert.equal(foot.status_detail, 'product');
  const agi = go(1, { cls: 'rogue', level: 4 }, { to: 'loc.blackgate', travel: { agi: true } }).r;
  assert.ok(agi.profile.multiplier > 1);
});

test('runner task travel.journey', async () => {
  const r = await run({ task: 'travel.journey', reps: 2, defaults: { cls: 'warrior', level: 5, from: 'loc.glassmere', deadline: 1500 }, cases: [{ id: 'road', to: 'loc.asterhall' }, { id: 'overland', to: 'loc.blackgate' }] });
  assert.equal(r.rows.length, 4);
  assert.equal(r.summary.errors, 0);
  assert.equal(r.summary.cells.length, 2);
  // review A (ASL-01): fast and sheltered on the same way stay two cells, told apart by name
  const p = await run({ task: 'travel.journey', reps: 1, defaults: { cls: 'warrior', level: 5, from: 'loc.glassmere', to: 'loc.blackgate' }, grid: { prefer: ['fast', 'sheltered'] } });
  assert.equal(p.summary.cells.length, 2);
  assert.equal(new Set(p.summary.cells.map((x) => x.cell)).size, 2);
});
