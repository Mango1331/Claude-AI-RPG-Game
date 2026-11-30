// Fachplan E · Experimente P1 (obere F-Hälfte), P2 (obere E-Hälfte), P3 (.277-Vorprobe), Referenz Glimmerdeep.
// Usage: node run_plan.mjs <avereth-engine checkout> <outdir> <tag> [nF] [nE] [subset]
//   subset 'vorprobe' runs only spans A with retinue, rest+potions solo and the parties (for the .277 head).
import fs from 'node:fs';
import path from 'node:path';
import { lib } from './simplanlib.mjs';
const [root, out, tag, nF = '60', nE = '40', subset = 'full'] = process.argv.slice(2);
const L = await lib(root);
const DEF = JSON.parse(fs.readFileSync(new URL('./beispieletagen.json', import.meta.url)));
fs.mkdirSync(out, { recursive: true });
const rows = [];
const t0 = Date.now();
const EVO = { warrior: 'offense', mage: 'arcane', rogue: 'precision' };
const ALLY_ORDER = { warrior: ['mage', 'rogue', 'warrior'], mage: ['warrior', 'rogue', 'warrior'], rogue: ['warrior', 'mage', 'warrior'] };
// Profiles (transparent assumptions, Fachplan §A4): skills grow during the expedition (ppGrow), levels too (grow)
const F_STRONG = (cls, level) => ({ cls, level, kit: 'aoe', prof: 3, learned: true, learnedProf: 2, gear: { weapon: 'superior', armor: 'fine' } });
const F_DEV = (cls, level) => ({ cls, level, kit: 'aoe', prof: 2, learned: true, learnedProf: 2, gear: 'fine' });
const E_STRONG = (cls, level) => ({ cls, level, kit: 'aoe', prof: 4, learned: true, learnedProf: 3, gear: { rank: 'E', weapon: 'superior', armor: 'fine' }, evolution: ['normal', EVO[cls]], eTech: true });
const E_DEV = (cls, level) => ({ cls, level, kit: 'aoe', prof: 3, learned: true, learnedProf: 3, gear: { rank: 'E', weapon: 'fine', armor: 'fine' }, evolution: ['normal', EVO[cls]], eTech: true });
const allies = (cls, k, level, gear) => ALLY_ORDER[cls].slice(0, k).map((a) => ({ cls: a, level, gear }));
// player profiles (Fachplan §A4): P* "vorsichtig" V (as Forschung E: under 40 % HP a draught, else a defensive Skill as
// main action); A* "entschlossen" A (no draught/defensive main action); A5 A with draughts out of combat before the rest
// decision ("Tränke vor Rast"); A6 A with an emergency draught under 25 % HP and no defensive Skill ("Notfalltrank")
const REST = { rest: 'needed', restHp: 0.7, restRes: 0.5, maxRestH: 8 };
const POL = {
  P0_none: { rest: 'none' },
  P1_potions: { rest: 'none' },
  P2_rest: { ...REST },
  P3_rest_potions: { ...REST },
  A0_none: { rest: 'none', potionAt: 0 },
  A2_rest: { ...REST, potionAt: 0 },
  A5_between: { ...REST, potionAt: 0, drinkBetween: true },
  A6_emergency: { ...REST, potionAt: 0.25, defensive: false },
};
const POTS = { P1_potions: 3, P3_rest_potions: 3, A5_between: 3, A6_emergency: 3 };
const GROW = { grow: true, ppGrow: true };
const run = (exp, floorKey, spanKey, retinue, caseName, base, polKey, n, extra = {}) => {
  const fl = DEF.floors[floorKey];
  const floor = { spans: DEF.spans[spanKey], slots: fl.slots.map((s) => retinue ? s : { ...s, retinue: [] }) };
  const r = L.many(base, (k) => L.planFrom(floor, `${tag === 'r276' || tag === 'r277' ? 'P' : tag}|${floorKey}|${spanKey}|c${k}`), n, { ...POL[polKey], ...GROW, ...extra });
  rows.push({ exp, floor: floorKey, spans: spanKey, retinue, case: caseName, cls: base.cls, level: base.level, party: 1 + (base.allies?.length || 0), policy: polKey, ...extra, ...r });
};
const NF = Number(nF), NE = Number(nE), VOR = subset === 'vorprobe';
for (const floorKey of Object.keys(DEF.floors)) for (const spanKey of VOR ? ['F_K'] : ['F_K', 'F_H']) for (const retinue of VOR ? [true] : [false, true]) {
  for (const cls of ['warrior', 'mage', 'rogue']) {
    for (const level of [11, 13]) for (const pk of VOR ? ['P3_rest_potions', 'A2_rest', 'A6_emergency'] : Object.keys(POL)) {
      run('P1', floorKey, spanKey, retinue, `solo-strong-L${level}`, { ...F_STRONG(cls, level), potions: POTS[pk] || 0 }, pk, NF);
    }
    for (const level of [11, 13]) for (const pk of ['P3_rest_potions', 'A2_rest']) run('P1', floorKey, spanKey, retinue, `solo-strong-L${level}-stealth`, { ...F_STRONG(cls, level), potions: 3 }, pk, NF, { stealthOpen: true });
    if (!VOR) for (const pk of ['P3_rest_potions', 'A2_rest']) run('P1', floorKey, spanKey, retinue, 'solo-dev-L7', { ...F_DEV(cls, 7), potions: 3 }, pk, NF);
    if (!VOR) for (const pk of ['P3_rest_potions', 'A2_rest']) run('P1', floorKey, spanKey, retinue, 'solo-dev-L9', { ...F_DEV(cls, 9), potions: 3 }, pk, NF);
    for (const k of [2, 3]) for (const [gname, gear] of [['template', 'template'], ['fine', 'fine']]) for (const pk of VOR ? ['P0_none', 'A0_none'] : ['P0_none', 'P2_rest', 'A0_none']) {
      if (VOR && gname !== 'template') continue;
      run('P1', floorKey, spanKey, retinue, `party${k + 1}-L10-${gname}`, { ...F_DEV(cls, 10), allies: allies(cls, k, 10, gear) }, pk, NF);
    }
  }
}
if (!VOR) for (const floorKey of Object.keys(DEF.floors)) for (const spanKey of ['E_K', 'E_H']) for (const retinue of [false, true]) for (const cls of ['warrior', 'mage', 'rogue']) {
  for (const level of [26, 28]) for (const pk of ['P0_none', 'P2_rest', 'P3_rest_potions', 'A0_none', 'A2_rest', 'A5_between', 'A6_emergency']) run('P2', floorKey, spanKey, retinue, `solo-strong-L${level}`, { ...E_STRONG(cls, level), potions: POTS[pk] || 0 }, pk, NE);
  for (const pk of ['P3_rest_potions', 'A2_rest']) run('P2', floorKey, spanKey, retinue, 'solo-strong-L26-stealth', { ...E_STRONG(cls, 26), potions: 3 }, pk, NE, { stealthOpen: true });
  for (const k of [2, 3]) for (const pk of ['P0_none', 'P2_rest', 'A0_none']) run('P2', floorKey, spanKey, retinue, `party${k + 1}-L25-Ecommon`, { ...E_DEV(cls, 25), allies: allies(cls, k, 25, { rank: 'E', weapon: 'common', armor: 'common' }) }, pk, NE);
}
// reference: the unchanged entry floor Glimmerdeep F1 with a L1 Mage, as in the natural runs (growth on)
for (const cls of ['mage', 'warrior', 'rogue']) for (const stealthOpen of [false, true]) for (const pk of ['P2_rest', 'A2_rest']) {
  const r = L.many({ cls, level: 1, kit: 'aoe', prof: 1, gear: 'starter' }, (k) => L.floorPlan('loc.glimmerdeep_grotto', 1, `REF|c${k}`), NF, { ...POL[pk], ...GROW, stealthOpen });
  rows.push({ exp: 'REF', floor: 'glimmerdeep', spans: 'ist', retinue: false, case: 'solo-rookie-L1', cls, level: 1, party: 1, policy: pk, stealthOpen, ...r });
}
const meta = { tag, root: path.basename(path.dirname(root)), version: JSON.parse(fs.readFileSync(path.join(root, 'manifest.json'))).version, node: process.version, nF: NF, nE: NE, subset, ms: Date.now() - t0 };
fs.writeFileSync(path.join(out, `plan_${tag}.json`), JSON.stringify({ meta, rows }));
console.log(JSON.stringify(meta), rows.length);
