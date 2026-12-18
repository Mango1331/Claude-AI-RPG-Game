// Parallel throughput with worker_threads: each worker runs the core-path fights of bench_core's cheap policy.
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
if (isMainThread) {
  const W = Number(process.argv[2] || 4), per = Number(process.argv[3] || 400);
  const t0 = performance.now();
  const res = await Promise.all(Array.from({ length: W }, (_, i) => new Promise((ok, no) => { const w = new Worker(new URL(import.meta.url), { workerData: { i, per } }); w.on('message', ok); w.on('error', no); })));
  const ms = performance.now() - t0; const fights = res.reduce((a, r) => a + r.fights, 0);
  console.log(`${W} workers: ${fights} fights in ${ms.toFixed(0)} ms (incl. worker start/module load) -> ${(fights / ms * 1000).toFixed(0)} fights/s; per-worker pure ${res.map((r) => (r.fights / r.ms * 1000).toFixed(0)).join('/')} fights/s`);
} else {
  const { load, setup } = await import('../combat.mjs');
  const { runCombat, terminal, alive, damagePreview } = await import('../../../src/combat.js');
  const c = await load();
  const sc = (cls, anchor, level, count, type = 'normal') => ({ id: cls, pc: { class: cls, level, skills: { warrior: ['warrior.cleave', 'warrior.guard'], mage: ['mage.flame_lance', 'mage.arcane_wave'], rogue: ['rogue.fan_of_blades', 'rogue.evasive_step'] }[cls] }, opponent: { anchor, level, count, type }, band: 'SHORT', tactic: 'skill' });
  const scs = [sc('warrior', 'wolf', 5, 2), sc('mage', 'goblin', 5, 2), sc('rogue', 'bear', 8, 1, 'elite'), sc('warrior', 'skeleton', 10, 3)];
  const pol = (ctx) => { const t = Object.values(ctx.enc.combatants).find((x) => x.side === 'hostile' && alive(x)); if (!t) return null; const p = damagePreview(ctx.enc, c, t.id, ctx.state)[0]; return p ? { kind: 'attack', skill: p.skill, target: t.id, move: 'closer' } : { kind: 'move', dir: 'closer', target: t.id }; };
  const t0 = performance.now(); let fights = 0;
  for (let k = 0; k < workerData.per; k++) { const ctx = setup(c, scs[k % 4], workerData.i * 1e6 + k); let s = 0; while (!terminal(ctx.enc) && s++ < 300) { const r = runCombat(ctx, pol(ctx)); if (r.illegal) break; } fights++; }
  parentPort.postMessage({ fights, ms: performance.now() - t0 });
}
