// Fachplan E · Experiment K: calibration grid for the upper F floors (spans × group size × retinue), solo strong L12
// with rest + 3 potions (open and with stealth opening; profiles vorsichtig and entschlossen), parties of 3/4 at L10 with template companions.
// Usage: node run_grid.mjs <avereth-engine> <outdir> <tag> [n] [band: F|E]
import fs from 'node:fs'; import path from 'node:path';
import { lib } from './simplanlib.mjs';
const [root, out, tag, nArg = '30', band = 'F'] = process.argv.slice(2); const N = Number(nArg);
const L = await lib(root);
const DEF = JSON.parse(fs.readFileSync(new URL('./beispieletagen.json', import.meta.url)));
const EVO = { warrior: 'offense', mage: 'arcane', rogue: 'precision' };
// spans of the grid (the F grid was run before the E grid gained G_20_24; E rows A_24_28 of the first E run are superseded)
const SPANS = band === 'F'
  ? { A_9_13: { minion: [9, 11], guard: [11, 12], boss: [12, 13] }, C_8_12: { minion: [8, 10], guard: [10, 11], boss: [11, 12] }, D_7_11: { minion: [7, 9], guard: [9, 10], boss: [10, 11] } }
  : { C_23_27: { minion: [23, 25], guard: [25, 26], boss: [26, 27] }, D_22_26: { minion: [22, 24], guard: [24, 25], boss: [25, 26] }, G_20_24: { minion: [20, 22], guard: [22, 23], boss: [23, 24] } };
const SOLO_L = band === 'F' ? 12 : 27, PARTY_L = band === 'F' ? 10 : 25;
const solo = (cls) => band === 'F' ? { cls, level: SOLO_L, kit: 'aoe', prof: 3, learned: true, learnedProf: 2, gear: { weapon: 'superior', armor: 'fine' }, potions: 3 }
  : { cls, level: SOLO_L, kit: 'aoe', prof: 4, learned: true, learnedProf: 3, gear: { rank: 'E', weapon: 'superior', armor: 'fine' }, evolution: ['normal', EVO[cls]], potions: 3, eTech: true };
const lead = (cls) => band === 'F' ? { cls, level: PARTY_L, kit: 'aoe', prof: 2, learned: true, learnedProf: 2, gear: 'fine' }
  : { cls, level: PARTY_L, kit: 'aoe', prof: 3, learned: true, learnedProf: 3, gear: { rank: 'E', weapon: 'fine', armor: 'fine' }, evolution: ['normal', EVO[cls]], eTech: true };
const allyGear = band === 'F' ? 'template' : { rank: 'E', weapon: 'common', armor: 'common' };
const ORDER = { warrior: ['mage', 'rogue', 'warrior'], mage: ['warrior', 'rogue', 'warrior'], rogue: ['warrior', 'mage', 'warrior'] };
const REST = { rest: 'needed', restHp: 0.7, restRes: 0.5, maxRestH: 8, grow: true, ppGrow: true };
const rows = []; const t0 = Date.now();
for (const fk of Object.keys(DEF.floors)) for (const [sk, spans] of Object.entries(SPANS)) for (const size of ['standard', 'small']) for (const retinue of [false, true]) {
  const floor = { spans, slots: DEF.floors[fk].slots.map((s) => ({ ...s, ...(s.role === 'minion' ? { count: size === 'small' ? [1, 2] : s.count_raster_standard } : {}), ...(retinue ? {} : { retinue: [] }) })) };
  const plan = (k) => L.planFrom(floor, `K|${fk}|${sk}|${size}|c${k}`);
  const cell = (name, base, pol) => rows.push({ floor: fk, spans: sk, size, retinue, case: name, cls: base.cls, ...L.many(base, plan, N, pol) });
  for (const cls of ['warrior', 'mage', 'rogue']) {
    cell(`solo-L${SOLO_L}`, solo(cls), REST);
    cell(`solo-L${SOLO_L}-stealth`, solo(cls), { ...REST, stealthOpen: true });
    // profile "entschlossen" A (Fachplan §A4): no draught/defensive main action, rests as needed
    cell(`solo-L${SOLO_L}-A`, solo(cls), { ...REST, potionAt: 0 });
    cell(`solo-L${SOLO_L}-A-stealth`, solo(cls), { ...REST, potionAt: 0, stealthOpen: true });
    cell(`party3-L${PARTY_L}`, { ...lead(cls), allies: ORDER[cls].slice(0, 2).map((a) => ({ cls: a, level: PARTY_L, gear: allyGear })) }, { rest: 'none', grow: true, ppGrow: true });
  }
  cell(`party4-L${PARTY_L}`, { ...lead('mage'), allies: ORDER.mage.map((a) => ({ cls: a, level: PARTY_L, gear: allyGear })) }, { rest: 'none', grow: true, ppGrow: true });
}
fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(path.join(out, `grid_${band}_${tag}.json`), JSON.stringify({ meta: { tag, band, n: N, version: JSON.parse(fs.readFileSync(path.join(root, 'manifest.json'))).version, ms: Date.now() - t0 }, rows }));
console.log(band, tag, rows.length, Date.now() - t0);
