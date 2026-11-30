// Fachplan E · Simulator V2 · Experiment Z (Zerlegung): old (V1, unchanged) and new simulator on the same floors, the
// same slot draws (keys P|floor|spans|c{k}) and the same profiles; stepwise:
//   D0  V1 simulator (Fachplan E), unchanged, on the given product root
//   D1  V2 product paths, V1 player policy (A / V), V1 PP rule (ppMode flat18), V1 start bands (melee SHORT, mage MEDIUM)
//   D2  D1 with the product's own PP (fightProgress)                         -> effect of the actual PP bookings
//   D3  D2 with the class strategies (K)                                      -> effect of the player strategy
//   D4  D3 on the new candidate floors (floors_v2.json, same spans)           -> effect of the floor profile
// Companion growth (GPT-E-02) differs between D0 and D1+ in party cells; its size is measured counterfactually in V2
// (coupled level = start + PC level gain) since V2 cannot switch the product's own XP booking off.
// Usage: node run_compare.mjs <root> <outdir> <tag> <part: v1|v2> [nF] [nE]
import fs from 'node:fs';
import path from 'node:path';
import { lib } from './simv2lib.mjs';
import { strategies } from './strategies.mjs';
import { FLOORS_V1, FLOORS_V2, buildFloor, cell } from './runner.mjs';
const [root, out, tag, part = 'v2', nF = '60', nE = '40'] = process.argv.slice(2);
const NF = Number(nF), NE = Number(nE);
const EVO = { warrior: 'offense', mage: 'arcane', rogue: 'precision' };
const F_STRONG = (cls, level) => ({ cls, level, kit: 'aoe', prof: 3, learned: true, learnedProf: 2, gear: { weapon: 'superior', armor: 'fine' } });
const E_STRONG = (cls, level) => ({ cls, level, kit: 'aoe', prof: 4, learned: true, learnedProf: 3, gear: { rank: 'E', weapon: 'superior', armor: 'fine' }, evolution: ['normal', EVO[cls]], eTech: true });
const F_DEV = (cls, level) => ({ cls, level, kit: 'aoe', prof: 2, learned: true, learnedProf: 2, gear: 'fine' });
const ALLY = { warrior: ['mage', 'rogue', 'warrior'], mage: ['warrior', 'rogue', 'warrior'], rogue: ['warrior', 'mage', 'warrior'] };
const rows = []; const t0 = Date.now();
const CELLS = [];
for (const floor of ['tierbau', 'goblinfeste', 'gruft']) for (const retinue of [false, true]) for (const cls of ['warrior', 'mage', 'rogue']) {
  CELLS.push({ id: 'F_solo_L11_A', floor, spans: 'F_K', retinue, cls, level: 11, band: 'F', policy: 'A', potions: 0, n: NF });
  CELLS.push({ id: 'F_solo_L11_V', floor, spans: 'F_K', retinue, cls, level: 11, band: 'F', policy: 'V', potions: 3, n: NF });
  CELLS.push({ id: 'F_solo_L11_A_stealth', floor, spans: 'F_K', retinue, cls, level: 11, band: 'F', policy: 'A', potions: 0, stealth: true, n: NF });
  CELLS.push({ id: 'E_solo_L26_A', floor, spans: 'E_K', retinue, cls, level: 26, band: 'E', policy: 'A', potions: 0, n: NE });
  CELLS.push({ id: 'F_party3_L10_V0', floor, spans: 'F_K', retinue, cls, level: 10, band: 'F', policy: 'V', potions: 0, party: 2, rest: 'none', n: NF });
}

if (part === 'v1') {
  const { lib: lib1 } = await import('../../AVERETH_FACHPLAN_E_PROGRESSION_UND_WIRTSCHAFT/sim/simplanlib.mjs');
  const L1 = await lib1(root);
  const POL = { A: { rest: 'needed', restHp: 0.7, restRes: 0.5, maxRestH: 8, potionAt: 0 }, V: { rest: 'needed', restHp: 0.7, restRes: 0.5, maxRestH: 8 } };
  for (const x of CELLS) {
    const fl = FLOORS_V1.floors[x.floor]; const floor = { spans: FLOORS_V1.spans[x.spans], slots: fl.slots.map((s) => (x.retinue ? s : { ...s, retinue: [] })) };
    const prof = x.band === 'E' ? E_STRONG(x.cls, x.level) : x.party ? F_DEV(x.cls, x.level) : F_STRONG(x.cls, x.level);
    const base = { ...prof, potions: x.potions, ...(x.party ? { allies: ALLY[x.cls].slice(0, x.party).map((a) => ({ cls: a, level: x.level, gear: 'template' })) } : {}) };
    const pol = { ...POL[x.policy], ...(x.rest === 'none' ? { rest: 'none' } : {}), grow: true, ppGrow: true, ...(x.stealth ? { stealthOpen: true } : {}) };
    const r = L1.many(base, (k) => L1.planFrom(floor, `P|${x.floor}|${x.spans}|c${k}`), x.n, pol);
    rows.push({ step: 'D0', ...x, clear: r.clear, death: r.death, rests: r.rests, restH: r.restH, potions: r.potions, endLevel: r.endLevel, promotions: r.promotions, ambushes: r.ambushes, fights: r.fights });
  }
} else {
  const L = await lib(root); const S = strategies(L);
  const run = (step, x, cfgMod, floorSet = FLOORS_V1, floorKey = x.floor) => {
    const floor = buildFloor(floorSet, floorKey, x.spans, null, { retinue: x.retinue });
    const prof = x.band === 'E' ? E_STRONG(x.cls, x.level) : x.party ? F_DEV(x.cls, x.level) : F_STRONG(x.cls, x.level);
    const cfg = { pc: { ...prof, potions: x.potions }, companions: x.party ? ALLY[x.cls].slice(0, x.party).map((a) => ({ cls: a, level: x.level, gear: 'template' })) : [],
      startBand: 'v1', ...cfgMod };
    const r = cell(L, cfg, floor, x.n, { keyPrefix: 'P' });
    rows.push({ step, ...x, floor: floorKey, ...r });
  };
  const mk = (x, profile) => S.make(profile, x.cls, { rest: x.rest || 'needed', party: !!x.party, ...(x.stealth ? { stealth: true } : {}) });
  for (const x of CELLS) {
    run('D1', x, { strategy: mk(x, x.policy), ppMode: 'flat18' });
    run('D2', x, { strategy: mk(x, x.policy), ppMode: 'product' });
    if (x.policy === 'A' || x.party) run('D3', x, { strategy: mk(x, 'K'), ppMode: 'product' });
  }
  const MAP = { tierbau: 'klamm', goblinfeste: 'feste', gruft: 'gruft' };
  for (const x of CELLS.filter((y) => y.policy === 'A' || y.party)) run('D4', x, { strategy: mk(x, 'K'), ppMode: 'product' }, FLOORS_V2, MAP[x.floor]);
}
const meta = { tag, part, version: JSON.parse(fs.readFileSync(path.join(root, 'manifest.json'))).version, node: process.version, nF: NF, nE: NE, ms: Date.now() - t0 };
fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(path.join(out, `compare_${part}_${tag}.json`), JSON.stringify({ meta, rows }));
console.log(JSON.stringify(meta), rows.length);
