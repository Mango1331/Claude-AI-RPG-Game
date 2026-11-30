// Fachplan E · Simulator V2 · Experiment K-Ablation: which part of the class strategy helps or hurts (GPT-E-04).
// Usage: node run_ablation.mjs <root> <outdir> <tag> [n]
import fs from 'node:fs';
import path from 'node:path';
import { lib } from './simv2lib.mjs';
import { strategies } from './strategies.mjs';
import { FLOORS_V2, buildFloor, cell } from './runner.mjs';
const [root, out, tag, nArg = '30'] = process.argv.slice(2);
const L = await lib(root); const S = strategies(L); const n = Number(nArg);
const EVO = { warrior: 'offense', mage: 'arcane', rogue: 'precision' };
const F_STRONG = (cls, level) => ({ cls, level, kit: 'aoe', prof: 3, learned: true, learnedProf: 2, gear: { weapon: 'superior', armor: 'fine' }, potions: 3 });
const E_STRONG = (cls, level) => ({ cls, level, kit: 'aoe', prof: 4, learned: true, learnedProf: 3, gear: { rank: 'E', weapon: 'superior', armor: 'fine' }, evolution: ['normal', EVO[cls]], eTech: true, potions: 3 });
const VARIANTS = { K: {}, noEmergency: { noEmergency: true }, noDefensive: { noDefensive: true }, weakest: { weakest: true }, noTopUp: { noTopUp: true }, noKite: { noKite: true }, noEvasive: { noEvasive: true }, noAdvance: { noAdvance: true },
  K2: { noEmergency: true, weakest: true } };
const CELLS = [['gruft', 'E_K', 26, E_STRONG], ['feste', 'E_H', 26, E_STRONG], ['feste', 'F_K', 11, F_STRONG], ['klamm', 'F_K', 11, F_STRONG], ['gruft', 'F_K', 11, F_STRONG]];
const rows = []; const t0 = Date.now();
for (const [fk, sp, lv, P] of CELLS) for (const cls of ['warrior', 'mage', 'rogue']) {
  const floor = buildFloor(FLOORS_V2, fk, sp);
  for (const [vk, ab] of Object.entries(VARIANTS)) {
    if (vk === 'noKite' && cls !== 'mage') continue; if (vk === 'noEvasive' && cls !== 'rogue') continue; if (vk === 'noAdvance' && cls !== 'warrior') continue;
    const r = cell(L, { pc: P(cls, lv), strategy: S.make('K', cls, { ablate: ab }), startBand: 'v1' }, floor, n, { keyPrefix: 'C' });
    rows.push({ floor: fk, spans: sp, level: lv, cls, variant: vk, ...r });
  }
  const a = cell(L, { pc: P(cls, lv), strategy: S.make('A', cls), startBand: 'v1' }, floor, n, { keyPrefix: 'C' });
  rows.push({ floor: fk, spans: sp, level: lv, cls, variant: 'A', ...a });
}
const meta = { tag, n, version: JSON.parse(fs.readFileSync(path.join(root, 'manifest.json'))).version, node: process.version, ms: Date.now() - t0 };
fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(path.join(out, `ablation_${tag}.json`), JSON.stringify({ meta, rows }));
console.log(JSON.stringify(meta), rows.length);
