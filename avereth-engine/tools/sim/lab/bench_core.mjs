// Tactical Simulation Lab · research prototype (not product): throughput of the real engine combat core.
// Measures (1) fights/s through runCombat with the harness policy (legality trial on structuredClone copies),
// (2) fights/s with a clone-free policy, (3) cost of one state+encounter fork, (4) JSON size of the fork.
import { load, setup, choose } from '../combat.mjs';
import { runCombat, terminal, alive, damagePreview } from '../../../src/combat.js';
const c = await load();
const sc = (cls, anchor, level, count, type = 'normal', band = 'SHORT') => ({ id: `${cls}-${anchor}`, pc: { class: cls, level, skills: { warrior: ['warrior.cleave', 'warrior.guard'], mage: ['mage.flame_lance', 'mage.arcane_wave'], rogue: ['rogue.fan_of_blades', 'rogue.evasive_step'] }[cls] }, opponent: { anchor, level, count, type }, band, tactic: 'skill' });
const scenarios = [sc('warrior', 'wolf', 5, 2), sc('mage', 'goblin', 5, 2), sc('rogue', 'bear', 8, 1, 'elite'), sc('warrior', 'skeleton', 10, 3)];
// cheap policy: first attack of the HUD preview on the first living foe (no clone), else step closer
function cheap(ctx) {
  const t = Object.values(ctx.enc.combatants).find((x) => x.side === 'hostile' && alive(x)); if (!t) return null;
  const p = damagePreview(ctx.enc, c, t.id, ctx.state).sort((a, b) => (b.min + b.max) * b.strikes - (a.min + a.max) * a.strikes)[0];
  return p ? { kind: 'attack', skill: p.skill, target: t.id, move: 'closer' } : { kind: 'move', dir: 'closer', target: t.id };
}
function fight(scn, seed, policy) {
  const ctx = setup(c, scn, seed); let steps = 0, decisions = 0;
  while (!terminal(ctx.enc) && ctx.enc.round <= 100 && steps++ < 300) { decisions++; const r = runCombat(ctx, policy(ctx)); if (r.illegal) { const t = Object.values(ctx.enc.combatants).find((x) => x.side === 'hostile' && alive(x)); runCombat(ctx, { kind: 'move', dir: 'closer', target: t?.id }); } }
  return { ctx, decisions, win: !ctx.enc.combatants.pc.current.defeated };
}
function bench(name, policy, n) {
  let fights = 0, dec = 0, wins = 0; const t0 = performance.now();
  for (let i = 0; i < n; i++) for (const s of scenarios) { const r = fight(s, 1000 + i, policy); fights++; dec += r.decisions; wins += r.win; }
  const ms = performance.now() - t0;
  console.log(`${name}: ${fights} fights in ${ms.toFixed(0)} ms -> ${(fights / ms * 1000).toFixed(0)} fights/s, ${(ms / dec).toFixed(3)} ms/decision, ${(dec / fights).toFixed(1)} decisions/fight, win ${(100 * wins / fights).toFixed(0)}%`);
}
// warm-up
for (let i = 0; i < 20; i++) fight(scenarios[i % 4], i, cheap);
bench('harness choose (clone legality trial)', (ctx) => choose(ctx, 'skill'), 100);
bench('cheap preview policy (no clone)', cheap, 100);
// setup cost alone
{ const t0 = performance.now(); for (let i = 0; i < 400; i++) setup(c, scenarios[i % 4], i); console.log(`setup only: ${((performance.now() - t0) / 400).toFixed(3)} ms/fight`); }
// fork cost
{ const ctx = setup(c, scenarios[3], 5); runCombat(ctx, cheap(ctx));
  const n = 2000; let t0 = performance.now(); for (let i = 0; i < n; i++) { structuredClone(ctx.state); structuredClone(ctx.enc); } const full = (performance.now() - t0) / n;
  t0 = performance.now(); for (let i = 0; i < n; i++) structuredClone(ctx.enc); const encOnly = (performance.now() - t0) / n;
  console.log(`fork state+enc: ${full.toFixed(3)} ms, enc only: ${encOnly.toFixed(3)} ms; JSON bytes state ${JSON.stringify(ctx.state).length}, enc ${JSON.stringify(ctx.enc).length}`); }
