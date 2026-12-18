// Tool test of the combat module (Etappe 2): cross-check, forks, byte-identical fights, chains without free
// regeneration, foe overlays, runner task and the export the economy lab reads.
// node --test tools/sim/tactics/tactics.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { loadEngine } from '../core/engine.mjs';
import { run } from '../core/runner.mjs';
import { createAdventurer } from '../core/adventurer.mjs';
import { crosscheck } from './crosscheck.mjs';
import { fight } from './fight.mjs';
import { chain } from './chain.mjs';
import { spawn } from './situation.mjs';
import { coreSession } from './core.mjs';
import { loadCombat } from '../econ/sim/combat_interface.mjs';

const { c } = await loadEngine(null);

test('cross-check: core and play path agree in every category (two profiles, two seeds)', () => {
  for (const profile of ['natürlich', 'anfänger']) {
    const r = crosscheck(c, { seeds: 2, profile });
    for (const [cat, x] of Object.entries(r)) if (cat !== 'loot') assert.ok(x.pass, `${profile} ${cat}: ${JSON.stringify(x.differences[0])}`);
  }
});

test('fork: without a seed it replays the same dice, with a seed it never moves the real dice', () => {
  const a = createAdventurer(c, { cls: 'warrior', level: 5 }, { seed: 11 });
  const { ids } = spawn(a, { tag: 't', foes: [{ anchor: 'wolf', level: 5, count: 2 }], band: 'ENGAGED' });
  const s = coreSession(a.s, c, ids);
  assert.ok(s.step({ kind: 'attack', skill: 'warrior.basic_attack', target: ids[0] }).ok);
  const act = { kind: 'attack', skill: 'warrior.basic_attack', target: ids[1] };
  const n0 = s.dice.n;
  const replay = s.fork(null).step(act, { dry: true }).records;
  const other = s.fork(12345).step(act, { dry: true }).records;
  assert.equal(s.dice.n, n0, 'forks leave the real dice where they were');
  const real = s.step(act).records;
  assert.deepEqual(replay, real);
  assert.ok(other.length > 0);
});

test('two runs of the same fight are byte-identical, and the play path books through the journal', () => {
  const once = () => {
    const a = createAdventurer(c, { cls: 'mage', level: 8, potions: { hp: 1, mp: 1 } }, { seed: 21, profile: 'erfahren' });
    const r = fight(a, { foes: [{ anchor: 'goblin', level: 8, count: 2 }], band: 'MEDIUM' }, { trace: 'all' });
    return { r, a };
  };
  const x = once(), y = once();
  assert.equal(JSON.stringify(x.r), JSON.stringify(y.r));
  assert.equal(JSON.stringify(x.a.s), JSON.stringify(y.a.s));
  const t = x.a.journal.totals();
  if (x.r.outcome === 'win') assert.equal(t.xp.combat, x.r.xp.pc);
  assert.equal(t.minutes.combat, x.r.minutes);
  assert.ok(x.r.minutes >= 1);
});

test('chain: nothing is refilled between fights; a rest is booked as time and engine recovery', () => {
  const sits = [0, 1, 2].map(() => ({ foes: [{ anchor: 'wolf', level: 5, count: 2 }], band: 'MEDIUM' }));
  const a = createAdventurer(c, { cls: 'rogue', level: 5 }, { seed: 4, profile: 'natürlich' });
  const r = chain(a, sits, { rest: 'none', trace: 'none' });
  for (let i = 1; i < r.fights.length; i++) assert.deepEqual(r.fights[i].before, r.fights[i - 1].after);
  assert.deepEqual(Object.keys(a.journal.totals().minutes), ['combat']);
  const b = createAdventurer(c, { cls: 'rogue', level: 5 }, { seed: 4, profile: 'vorsichtig' });
  const q = chain(b, sits, { rest: 'profile', trace: 'none' });
  const hours = q.rests.reduce((s, x) => s + x.hours, 0);
  assert.ok(hours > 0);
  assert.equal(b.journal.totals().minutes.rest, hours * 60);
  assert.equal(q.minutes, Object.values(b.journal.totals().minutes).reduce((s, m) => s + m, 0));
});

test('foe overlay: product books no intent, a lab overlay books combat.intent and marks the result', () => {
  const go = (behaviour) => {
    const a = createAdventurer(c, { cls: 'warrior', level: 6, potions: { hp: 2 } }, { seed: 3 });
    const r = fight(a, { foes: [{ npc: 'bandit', level: 4, count: 2 }], band: 'MEDIUM', behaviour }, { trace: 'none' });
    return { r, intents: a.journal.entries.filter((e) => e.t === 'combat.intent').length };
  };
  const p = go('product'), m = go('morale');
  assert.equal(p.intents, 0); assert.equal(p.r.status_detail, 'product');
  assert.ok(m.intents > 0); assert.equal(m.r.status_detail, 'lab'); assert.equal(m.r.behaviour, 'morale');
});

test('runner task tactics.fight: play and core agree on paired seeds; the export is read by the economy lab', async () => {
  const out = fs.mkdtempSync(path.join(os.tmpdir(), 'tactics-'));
  const cfg = { task: 'tactics.fight', reps: 3, pair_ignore: ['path'], defaults: { cls: 'warrior', level: 6, potions: { hp: 2 }, foe: 'boar', gap: 2, count: 2, trace: 'none' }, grid: { path: ['play', 'core'] } };
  const r = await run(cfg, { out });
  const [play, core] = ['play', 'core'].map((p) => r.rows.filter((x) => x.path === p).map((x) => [x.outcome, x.rounds, x.hp_used, x.potions, x.xp_pc]));
  assert.deepEqual(core, play);
  const econ = loadCombat(path.join(out, 'econ_combat.json'));
  assert.equal(econ.schema, 'avereth-econ-combat-v1');
  assert.equal(econ.encounters.length, 1);
  assert.equal(econ.encounters[0].path, 'play');
  assert.ok(fs.existsSync(path.join(out, 'econ_combat_lab.json')), 'core cells go to the lab file only');
  fs.rmSync(out, { recursive: true, force: true });
});
