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

test('PULSE II: five hostile raptors after a field action stay one real group even without a recorded planner outcome', () => {
  // V_cautious, product, rogue rep 23, halt j40.h0. A local field action cleared last.outcome.
  const run = (outcome) => {
    const a = createAdventurer(c, { cls: 'rogue' }, { seed: 2287422657, profile: 'vorsichtig' });
    a.s.last = { ...a.s.last, input: '#field stand ridge griffin', outcome };
    const start = a.journal.raw.length;
    const { ids } = spawn(a, { tag: 'j40.h0', foes: [{ anchor: 'raptor', count: 5, level: null }], band: 'MEDIUM', opening: 'foe' });
    assert.equal(new Set(ids).size, 5);
    assert.ok(ids.every(id => a.s.scene.present.includes(id) && a.s.entities[id].profile?.anchor === 'raptor'));
    assert.equal(new Set(ids.map(id => a.s.entities[id].group)).size, 1);
    assert.deepEqual(a.s.last.outcome, outcome);
    const events = a.journal.raw.slice(start);
    assert.equal(events.filter(e => e.t === 'entity.created').length, 5);
    assert.ok(!events.some(e => e.d.fact?.p === 'background_fauna'));
    return events;
  };
  const planner = run({ kind: 'v4', auth: { c: true } });
  assert.deepEqual(run(null), planner, 'same group and event stream as an explicit planner turn');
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

test('ASL-05: a core fight is a preview only; the decision record shows what the engine executed', () => {
  const make = () => createAdventurer(c, { cls: 'warrior', level: 10, kit: 'aoe', potions: { hp: 2 } }, { seed: 2358195218, profile: 'natürlich' });
  const sit = { foes: [{ anchor: 'spirit', level: 10, count: 2 }], band: 'MEDIUM', opening: 'foe' };
  // the preview leaves state, journal, counters and streams as they were …
  const a = make(), s0 = JSON.stringify(a.s), n0 = a.journal.entries.length, k0 = JSON.stringify(a.counters);
  const preview = fight(a, sit, { path: 'core', trace: 'none' });
  assert.ok(preview.outcome);
  assert.equal(JSON.stringify(a.s), s0); assert.equal(a.journal.entries.length, n0); assert.equal(JSON.stringify(a.counters), k0);
  // … so the real fight after it is byte-identical to the one without it
  const withPreview = fight(a, sit, { trace: 'all' }), b = make(), without = fight(b, sit, { trace: 'all' });
  assert.equal(JSON.stringify(withPreview), JSON.stringify(without));
  assert.equal(JSON.stringify(a.s), JSON.stringify(b.s));
  // declared Cleave at MEDIUM: the engine moves him closer, no attack is made, both spirits act before his next turn
  const d0 = without.trace[0];
  assert.equal(d0.booked, d0.chose); assert.match(d0.booked, /^warrior\.cleave/);
  assert.deepEqual(d0.executed, ['move:closer (no attack)']); assert.equal(d0.foe_acts, 2);
  assert.ok(without.executed['move (no attack)'] >= 1);
  assert.equal(without.start_band, 'MEDIUM'); assert.equal(without.opening, 'foe');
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

test('ASL-09: turn_aware flees with a potion that adds no Turn and declares no area attack out of reach; the old heuristic stays', async () => {
  const { heuristic } = await import('./policies.mjs');
  const api = { preview: () => [{ skill: 'warrior.basic_attack', min: 5, max: 8, strikes: 1 }], verify: () => 0 };
  const view = (hp, band) => ({ me: { hp, maxHp: 200, sta: 50, maxSta: 50 }, round: 3, rejected: [], areaMin: 0, potionHeal: 30, canFlee: true,
    potions: { hp: 1 }, potionIds: { hp: 'obj.p' }, skills: [{ id: 'warrior.cleave', attack: true, area: true, range: 'ENGAGED' }],
    foes: ['a', 'b'].map((id) => ({ id, hp: 100, band, maxHit: 30, dealt: 0, struckLastRound: false })) });
  const risk = { fleeAt: 0.3, potionAt: 0.45 };
  // 20 of 200 HP, 60 may come in: a potion of 30 adds no Turn he can act in, he loses the race
  assert.equal(heuristic({ risk })(view(20, 'ENGAGED'), api).kind, 'item');
  assert.equal(heuristic({ risk, turnAware: true })(view(20, 'ENGAGED'), api).kind, 'flee');
  // both foes at LONG: Cleave (ENGAGED) would only be an approach
  const old = heuristic({ risk })(view(190, 'LONG'), api), aware = heuristic({ risk, turnAware: true })(view(190, 'LONG'), api);
  assert.equal(old.skill, 'warrior.cleave'); assert.notEqual(aware.skill, 'warrior.cleave');
});

test('BAL-I-01/02: tactical declares no step when the target is in reach, sees Charge two bands out, and leaves a lost race', async () => {
  const { tactical, heuristic } = await import('./policies.mjs');
  const api = (pv) => ({ preview: () => pv, verify: () => 0, legal: () => ({ ok: true }) });
  const view = (me, skills, foes, extra = {}) => ({ me: { maxHp: 100, ...me }, round: 2, rejected: [], areaMin: 0, potionHeal: 30, canFlee: true,
    potions: { hp: 0 }, potionIds: {}, skills, foes, ...extra });
  const risk = { fleeAt: 0.15, potionAt: 0.3 };
  // a mage at MEDIUM with Flame Lance (reach MEDIUM): the old heuristic declares a step, the corrected player does not
  const lance = [{ id: 'mage.flame_lance', attack: true, range: 'MEDIUM' }];
  const foe = { id: 'f', hp: 200, band: 'MEDIUM', maxHit: 10, meanHit: 10, dealt: 10, struckLastRound: true };
  const pv = [{ skill: 'mage.flame_lance', min: 30, max: 36, strikes: 1 }];
  assert.equal(heuristic({ risk })(view({ hp: 100 }, lance, [foe]), api(pv)).move, 'closer');
  const a = tactical({ risk })(view({ hp: 100 }, lance, [foe]), api(pv));
  assert.equal(a.skill, 'mage.flame_lance'); assert.equal(a.move, undefined);
  // a warrior two bands from his foe: no preview there, Charge (one band and one extra) is still declared
  const charge = [{ id: 'warrior.charge', attack: true, range: 'ENGAGED', extraBand: true }];
  const far = { ...foe, band: 'MEDIUM' };
  const c = tactical({ risk })(view({ hp: 100, sta: 50 }, charge, [far]), api([]));
  assert.equal(c.skill, 'warrior.charge'); assert.equal(c.move, 'closer');
  // a race he loses clearly (40 HP, 25 per hit, the foe needs five of his Turns): he leaves while three rolls still fit
  const lost = tactical({ risk })(view({ hp: 40 }, lance, [{ ...foe, band: 'ENGAGED', meanHit: 25, maxHit: 25 }]), api([{ skill: 'mage.flame_lance', min: 38, max: 42, strikes: 1 }]));
  assert.equal(lost.kind, 'flee');
});

test('BAL-II-02: tactical prices a drink by its stated heal and its slot (a secondary drink costs no Turn of the race)', async () => {
  const { tactical } = await import('./policies.mjs');
  const api = { preview: () => [{ skill: 'mage.flame_lance', min: 38, max: 42, strikes: 1 }], verify: () => 0, legal: () => ({ ok: true }) };
  const risk = { fleeAt: 0.15, potionAt: 0.3 };
  // 30 of 200 HP, a foe of three of his Turns hitting 25: 50 HP to take. The F draught heals 30 (not 30 % = 60): drunk as
  // the primary action it costs a Turn of 25 and the race stays lost (he leaves); as the secondary one it wins the race
  const v = (slot) => ({ me: { hp: 30, maxHp: 200 }, round: 2, rejected: [], areaMin: 0, potionHeal: 0, potionKnown: 30, potionSlot: slot, canFlee: true,
    potions: { hp: 1 }, potionIds: { hp: 'o.potion' }, skills: [{ id: 'mage.flame_lance', attack: true, range: 'MEDIUM' }],
    foes: [{ id: 'f', hp: 120, band: 'MEDIUM', maxHit: 25, meanHit: 25, dealt: 25, struckLastRound: true }] });
  assert.equal(tactical({ risk })(v('major'), api).kind, 'flee');
  const a = tactical({ risk })(v('minor'), api);
  assert.equal(a.kind, 'item'); assert.equal(a.phase.length, 2); assert.equal(a.phase[1].skill, 'mage.flame_lance');
});

test('BAL-II-02/03: the view reads the draught from the engine, and a melee opening is an attack with its approach', async () => {
  const { viewOf, newMemory } = await import('./view.mjs');
  const a = createAdventurer(c, { cls: 'warrior', level: 12, potions: { hp: 1 } }, { seed: 5 });
  const v = viewOf(a.s, c, { memory: newMemory(), ids: [] });
  assert.equal(v.potionKnown, 30); assert.equal(v.potionSlot, 'major');
  // under the lab rules: a share of his maximum, and the secondary slot
  const lab = { ...c, rules: { ...c.rules, lab_rules: { potion_pct: { pct: 0.25, ref: 30 }, potion_minor: true } } };
  const w = viewOf(a.s, lab, { memory: newMemory(), ids: [] });
  assert.ok(w.potionKnown > 30); assert.equal(w.potionSlot, 'minor');
  // a warrior opening a fight at MEDIUM: no refused step or hold, no fallback act
  const b = createAdventurer(c, { cls: 'warrior', level: 15, potions: { hp: 1 } }, { seed: 7, profile: { ...a.profile, tactics: { ...a.profile.tactics, policy: 'tactical' } } });
  const r = fight(b, { foes: [{ anchor: 'goblin', level: 15, count: 3 }], band: 'MEDIUM', opening: 'pc' }, { trace: 'all' });
  assert.equal(r.fallbacks, 0); assert.equal(r.rejections, 0);
  assert.match(r.trace[0].why, /^opening/);
});

test('BAL-II review: before his first area hit, tactical reads its size from the single preview and the stated power', async () => {
  const { tactical } = await import('./policies.mjs');
  const risk = { fleeAt: 0.15, potionAt: 0.3 };
  // three foes of 100 HP in contact, 25 per hit; his basic attack previews 40 (stated power 26), his Cleave states 46:
  // 60 on each, two Turns, 75 to take against 150 HP: he cleaves (three quarters of 40 would make it four Turns and a
  // lost race: 225)
  const skills = [{ id: 'warrior.basic_attack', attack: true, range: 'ENGAGED', basic: true, uses: 'ATK', power: 26 },
    { id: 'warrior.cleave', attack: true, area: true, range: 'ENGAGED', uses: 'ATK', power: 46 }];
  const foes = ['a', 'b', 'c'].map((id) => ({ id, hp: 100, band: 'ENGAGED', maxHit: 25, meanHit: 25, dealt: 25, struckLastRound: true }));
  const v = { me: { hp: 150, maxHp: 300, sta: 100 }, round: 2, rejected: [], areaMin: 0, potionHeal: 0, canFlee: true, potions: { hp: 0 }, potionIds: {}, skills, foes };
  const api = { preview: () => [{ skill: 'warrior.basic_attack', min: 38, max: 42, strikes: 1 }], verify: () => 0, legal: () => ({ ok: true }) };
  const a = tactical({ risk })(v, api);
  assert.equal(a.skill, 'warrior.cleave');
  assert.equal(tactical({ risk })({ ...v, skills: skills.map(({ power, ...k }) => k) }, api).kind, 'flee');
});
