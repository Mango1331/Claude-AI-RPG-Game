// Throughput of Simulator V2 (.277 research code, unchanged) on this checkout: expedition = 5 fights via playerTurn.
// V2 lives on main (docs branch): V2_SIM=/path/to/main/recherche/AVERETH_277_FACHPLAN_E_SIMULATOR_V2_KALIBRIERUNG/sim
import { pathToFileURL } from 'node:url';
const V2 = process.env.V2_SIM || new URL('../../../../../Claude-AI-RPG-Game/recherche/AVERETH_277_FACHPLAN_E_SIMULATOR_V2_KALIBRIERUNG/sim', import.meta.url).pathname;
const { lib } = await import(pathToFileURL(`${V2}/simv2lib.mjs`));
const { strategies } = await import(pathToFileURL(`${V2}/strategies.mjs`));
const { FLOORS_V2, buildFloor } = await import(pathToFileURL(`${V2}/runner.mjs`));
const root = new URL('../../../', import.meta.url).pathname;
const L = await lib(root); const S = strategies(L);
const prof = {}; const wrap = (obj, k) => { const f = obj[k]; obj[k] = (...a) => { const t = performance.now(); try { return f(...a); } finally { prof[k] = (prof[k] || 0) + performance.now() - t; } }; };
const floor = buildFloor(FLOORS_V2, 'feste', 'F_K');
const n = Number(process.argv[2] || 20);
for (const cls of ['warrior', 'mage', 'rogue']) {
  const pc = { cls, level: 11, kit: 'aoe', prof: 3, learned: true, learnedProf: 2, gear: { weapon: 'superior', armor: 'fine' }, potions: 3 };
  const cfg = { pc, companions: [], strategy: S.make('K', cls), startBand: 'v1' };
  let fights = 0, cleared = 0; const t0 = performance.now();
  for (let k = 0; k < n; k++) { const m = L.expedition(cfg, L.planFrom(floor, `B|${k}`), floor, 100 + k); fights += m.fights; cleared += m.cleared; }
  const ms = performance.now() - t0;
  console.log(`V2 ${cls}: ${n} expeditions, ${fights} fights, ${ms.toFixed(0)} ms -> ${(ms / fights).toFixed(1)} ms/fight, ${(fights / ms * 1000).toFixed(0)} fights/s, cleared ${cleared}/${n}`);
}
// where does a fight spend its time? sample a timed run of playerTurn vs. legal()
const { playerTurn } = L; let ptMs = 0, ptN = 0;
const origFight = L.fight;
const t1 = performance.now();
{ const pc = { cls: 'warrior', level: 11, kit: 'aoe', prof: 3, learned: true, learnedProf: 2, gear: { weapon: 'superior', armor: 'fine' }, potions: 3 };
  let s = L.newPc(pc, 7); const tNew = performance.now() - t1;
  const plan = L.planFrom(floor, 'B|0'); const t2 = performance.now(); const sp = L.spawn(s, plan[1], 'x'); const tSpawn = performance.now() - t2;
  const t3 = performance.now(); const r = L.fight(sp.state, S.make('K', 'warrior')); const tFight = performance.now() - t3;
  const t4 = performance.now(); for (let i = 0; i < 50; i++) L.legal(r.state.encounter ? r.state : sp.state, { kind: 'hold' }); const tLegal = (performance.now() - t4) / 50;
  const t5 = performance.now(); for (let i = 0; i < 50; i++) structuredClone(sp.state); const tClone = (performance.now() - t5) / 50;
  console.log(`newPc ${tNew.toFixed(1)} ms, spawn ${tSpawn.toFixed(1)} ms, one fight via playerTurn ${tFight.toFixed(1)} ms (${r.out.steps} playerTurn steps), structuredClone(campaign state) ${tClone.toFixed(2)} ms, JSON ${JSON.stringify(sp.state).length} bytes, events in fight ${r.out.events.length}`);
}
