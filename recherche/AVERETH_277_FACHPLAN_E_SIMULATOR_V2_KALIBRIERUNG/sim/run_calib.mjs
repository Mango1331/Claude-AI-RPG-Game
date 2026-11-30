// Fachplan E · Simulator V2 · Experiment C (Kalibrierung): the new candidate floors (floors_v2.json) after O-A1–A7,
// solo and groups, several strategies as a comparison band (O-A3-C), spans, variants, start bands.
// Usage: node run_calib.mjs <root> <outdir> <tag> <part> [n]
//   parts: F_solo | F_prof | KP | edge | retreat | F_var | F_dev | F_party | E_solo | E_party | E_var
import fs from 'node:fs';
import path from 'node:path';
import { lib } from './simv2lib.mjs';
import { strategies } from './strategies.mjs';
import { FLOORS_V2, buildFloor, cell } from './runner.mjs';
const [root, out, tag, part, nArg] = process.argv.slice(2);
const L = await lib(root); const S = strategies(L);
const EVO = { warrior: 'offense', mage: 'arcane', rogue: 'precision' };
const F_STRONG = (cls, level) => ({ cls, level, kit: 'aoe', prof: 3, learned: true, learnedProf: 2, gear: { weapon: 'superior', armor: 'fine' }, potions: 3 });
const F_DEV = (cls, level) => ({ cls, level, kit: 'aoe', prof: 2, learned: true, learnedProf: 2, gear: 'fine', potions: 3 });
const E_STRONG = (cls, level) => ({ cls, level, kit: 'aoe', prof: 4, learned: true, learnedProf: 3, gear: { rank: 'E', weapon: 'superior', armor: 'fine' }, evolution: ['normal', EVO[cls]], eTech: true, potions: 3 });
const E_DEV = (cls, level) => ({ cls, level, kit: 'aoe', prof: 3, learned: true, learnedProf: 3, gear: { rank: 'E', weapon: 'fine', armor: 'fine' }, evolution: ['normal', EVO[cls]], eTech: true, potions: 3 });
const FLOORS = ['klamm', 'feste', 'gruft'];
const CLS = ['warrior', 'mage', 'rogue'];
const rows = []; const t0 = Date.now();
const strat = (profile, cls, opts = {}) => {
  if (profile === 'K0') return S.make('K', cls, { ...opts, rest: 'none' });
  if (profile === 'A0') return S.make('A', cls, { ...opts, rest: 'none' });
  return S.make(profile, cls, opts);
};
function run(meta, pc, companions, profile, floor, n, cfgMod = {}) {
  const cfg = { pc, companions, strategy: strat(profile, pc.cls, { party: companions.length > 0 }), startBand: 'v1', ...cfgMod };
  const r = cell(L, cfg, floor, n, { keyPrefix: 'C' });
  rows.push({ ...meta, profile, floor: floor.key, spans: floor.spansKey, variant: floor.variant || null, startBand: cfg.startBand, ...r });
}
const PARTIES_F = {
  p3_W: { lead: 'warrior', allies: [{ cls: 'mage', level: 10, gear: 'template' }, { cls: 'rogue', level: 10, gear: 'template' }] },
  p3_M: { lead: 'mage', allies: [{ cls: 'warrior', level: 10, gear: 'template' }, { cls: 'warrior', level: 10, gear: 'template' }] },
  p3_R: { lead: 'rogue', allies: [{ cls: 'warrior', level: 10, gear: 'template' }, { cls: 'mage', level: 10, gear: 'template' }] },
  p4_W: { lead: 'warrior', allies: [{ cls: 'mage', level: 10, gear: 'template' }, { cls: 'rogue', level: 10, gear: 'template' }, { cls: 'warrior', level: 10, gear: 'template' }] },
  p3_weak: { lead: 'warrior', allies: [{ cls: 'mage', level: 8, gear: 'template' }, { cls: 'rogue', level: 8, gear: 'template' }] },
  p3_strong: { lead: 'warrior', allies: [{ cls: 'mage', level: 12, gear: 'fine' }, { cls: 'rogue', level: 12, gear: 'fine' }] },
};
const EG = { rank: 'E', weapon: 'common', armor: 'common' };
const PARTIES_E = {
  p3_W: { lead: 'warrior', allies: [{ cls: 'mage', level: 25, gear: EG }, { cls: 'rogue', level: 25, gear: EG }] },
  p4_W: { lead: 'warrior', allies: [{ cls: 'mage', level: 25, gear: EG }, { cls: 'rogue', level: 25, gear: EG }, { cls: 'warrior', level: 25, gear: EG }] },
  p3_weak: { lead: 'warrior', allies: [{ cls: 'mage', level: 22, gear: 'template' }, { cls: 'rogue', level: 22, gear: 'template' }] },
};
const n = Number(nArg || (part.startsWith('E') ? 30 : 40));
if (part === 'F_solo') {
  for (const fk of FLOORS) for (const sp of ['F_K', 'F_H']) for (const cls of CLS) for (const lv of [11, 13]) for (const prof of ['A', 'V', 'K', 'K0']) {
    run({ part, case: `solo-L${lv}`, cls, level: lv }, F_STRONG(cls, lv), [], prof, buildFloor(FLOORS_V2, fk, sp), n);
  }
  for (const fk of FLOORS) for (const cls of CLS) for (const lv of [11, 13]) run({ part, case: `solo-L${lv}`, cls, level: lv }, F_STRONG(cls, lv), [], 'K', buildFloor(FLOORS_V2, fk, 'F_K'), n, { startBand: 'MEDIUM' });
  for (const fk of FLOORS) for (const cls of CLS) run({ part, case: 'solo-L11', cls, level: 11 }, F_STRONG(cls, 11), [], 'K', buildFloor(FLOORS_V2, fk, 'F_L'), n);
}
if (part === 'F_prof') {
  // the remaining V1 profiles for the comparison band (O-A3-C): draughts before rest, emergency draught, no rest; and
  // stealth for Warrior/Mage (K uses it for the Rogue only)
  for (const fk of FLOORS) for (const cls of CLS) for (const lv of [11, 13]) {
    for (const prof of ['AT', 'AN', 'A0']) run({ part, case: `solo-L${lv}`, cls, level: lv }, F_STRONG(cls, lv), [], prof, buildFloor(FLOORS_V2, fk, 'F_K'), n);
    if (cls !== 'rogue') run({ part, case: `solo-L${lv}-stealth`, cls, level: lv }, F_STRONG(cls, lv), [], 'K', buildFloor(FLOORS_V2, fk, 'F_K'), n, { strategy: S.make('K', cls, { stealth: true }) });
    if (cls === 'rogue') run({ part, case: `solo-L${lv}-open`, cls, level: lv }, F_STRONG(cls, lv), [], 'K', buildFloor(FLOORS_V2, fk, 'F_K'), n, { strategy: S.make('K', cls, { stealth: false }) });
  }
}
if (part === 'KP') {
  // K without the in-combat emergency draught (the harmful part per Experiment K-Ablation): upper edge of the band
  for (const fk of FLOORS) for (const sp of ['F_K', 'F_H']) for (const cls of CLS) for (const lv of [11, 13]) run({ part, case: `solo-L${lv}`, cls, level: lv }, F_STRONG(cls, lv), [], 'KP', buildFloor(FLOORS_V2, fk, sp), 40, { strategy: S.make('K', cls, { ablate: { noEmergency: true } }) });
  for (const fk of FLOORS) for (const sp of ['E_K', 'E_H']) for (const cls of CLS) for (const lv of [26, 28]) run({ part, case: `solo-L${lv}`, cls, level: lv }, E_STRONG(cls, lv), [], 'KP', buildFloor(FLOORS_V2, fk, sp), 30, { strategy: S.make('K', cls, { ablate: { noEmergency: true } }) });
}
if (part === 'edge') {
  // where the challenge starts: the next harder spans and the rest-restricted chain on the harder candidates
  const KPs = (cls) => S.make('K', cls, { ablate: { noEmergency: true } });
  for (const fk of FLOORS) for (const cls of CLS) {
    for (const lv of [11, 13]) {
      for (const prof of ['A', 'V', 'K']) run({ part, case: `solo-L${lv}`, cls, level: lv }, F_STRONG(cls, lv), [], prof, buildFloor(FLOORS_V2, fk, 'F_HH'), 40);
      run({ part, case: `solo-L${lv}`, cls, level: lv }, F_STRONG(cls, lv), [], 'KP', buildFloor(FLOORS_V2, fk, 'F_HH'), 40, { strategy: KPs(cls) });
      run({ part, case: `solo-L${lv}`, cls, level: lv }, F_STRONG(cls, lv), [], 'KP', buildFloor(FLOORS_V2, fk, 'F_H', 'kette'), 40, { strategy: KPs(cls) });
    }
    for (const lv of [26, 28]) {
      for (const prof of ['A', 'K']) run({ part, case: `solo-L${lv}`, cls, level: lv }, E_STRONG(cls, lv), [], prof, buildFloor(FLOORS_V2, fk, 'E_HH'), 30);
      run({ part, case: `solo-L${lv}`, cls, level: lv }, E_STRONG(cls, lv), [], 'KP', buildFloor(FLOORS_V2, fk, 'E_HH'), 30, { strategy: KPs(cls) });
      run({ part, case: `solo-L${lv}`, cls, level: lv }, E_STRONG(cls, lv), [], 'KP', buildFloor(FLOORS_V2, fk, 'E_H', 'kette'), 30, { strategy: KPs(cls) });
    }
  }
  for (const fk of FLOORS) for (const sp of ['F_HH']) for (const pk of ['p3_W', 'p3_weak']) run({ part, case: pk, cls: PARTIES_F[pk].lead, level: 10 }, F_DEV(PARTIES_F[pk].lead, 10), PARTIES_F[pk].allies, 'K0', buildFloor(FLOORS_V2, fk, sp), 40);
  for (const fk of FLOORS) for (const sp of ['E_HH']) for (const pk of ['p3_W', 'p3_weak']) run({ part, case: pk, cls: PARTIES_E[pk].lead, level: 25 }, E_DEV(PARTIES_E[pk].lead, 25), PARTIES_E[pk].allies, 'K0', buildFloor(FLOORS_V2, fk, sp), 30);
}
if (part === 'retreat') {
  // GPT-E-04 retreat: where solo runs die (heavy boss, ranged retinue, chain), KP with a retreat from a hopeless fight
  // (under 20 % HP, foes' remaining HP over three of his best hits) even with draughts in the pack
  for (const [fk, v] of [['klamm', 'baer_boss'], ['gruft', 'fern_gefolge'], ['feste', 'kette']]) for (const cls of CLS) for (const lv of [11]) {
    run({ part, case: `solo-L${lv}`, cls, level: lv }, F_STRONG(cls, lv), [], 'KP', buildFloor(FLOORS_V2, fk, 'F_K', v), 40, { strategy: S.make('K', cls, { ablate: { noEmergency: true } }) });
    run({ part, case: `solo-L${lv}`, cls, level: lv }, F_STRONG(cls, lv), [], 'KR', buildFloor(FLOORS_V2, fk, 'F_K', v), 40, { strategy: S.make('K', cls, { ablate: { noEmergency: true, retreatAnyway: true, retreatAt: 0.2 } }) });
  }
}
if (part === 'F_var') {
  for (const v of ['ohne_gefolge', 'fern_gefolge', 'gross', 'sechs', 'vier', 'baer_boss', 'kette']) for (const fk of FLOORS) {
    if (v === 'baer_boss' && fk !== 'klamm') continue;
    if (v === 'fern_gefolge' && fk === 'klamm') continue;
    for (const cls of CLS) for (const lv of [11, 13]) for (const prof of ['K', 'A']) run({ part, case: `solo-L${lv}`, cls, level: lv }, F_STRONG(cls, lv), [], prof, buildFloor(FLOORS_V2, fk, 'F_K', v), n);
  }
}
if (part === 'F_dev') {
  for (const fk of FLOORS) for (const cls of CLS) for (const lv of [7, 9]) for (const prof of ['K', 'A']) run({ part, case: `dev-L${lv}`, cls, level: lv }, F_DEV(cls, lv), [], prof, buildFloor(FLOORS_V2, fk, 'F_K'), n);
}
if (part === 'F_party') {
  for (const fk of FLOORS) for (const sp of ['F_K', 'F_H']) for (const [pk, p] of Object.entries(PARTIES_F)) for (const prof of ['K0', 'K']) {
    run({ part, case: pk, cls: p.lead, level: 10 }, F_DEV(p.lead, 10), p.allies, prof, buildFloor(FLOORS_V2, fk, sp), n);
  }
}
if (part === 'E_solo') {
  for (const fk of FLOORS) for (const sp of ['E_K', 'E_H']) for (const cls of CLS) for (const lv of [26, 28]) for (const prof of ['A', 'K', 'K0']) {
    run({ part, case: `solo-L${lv}`, cls, level: lv }, E_STRONG(cls, lv), [], prof, buildFloor(FLOORS_V2, fk, sp), n);
  }
}
if (part === 'E_var') {
  for (const fk of FLOORS) for (const cls of CLS) for (const lv of [26]) {
    run({ part, case: `solo-L${lv}`, cls, level: lv }, E_STRONG(cls, lv), [], 'K', buildFloor(FLOORS_V2, fk, 'E_L'), n);
    run({ part, case: `solo-L${lv}`, cls, level: lv }, E_STRONG(cls, lv), [], 'K', buildFloor(FLOORS_V2, fk, 'E_K', 'ohne_gefolge'), n);
    run({ part, case: `solo-L${lv}`, cls, level: lv }, E_STRONG(cls, lv), [], 'K', buildFloor(FLOORS_V2, fk, 'E_K'), n, { startBand: 'MEDIUM' });
    run({ part, case: `dev-L25`, cls, level: 25 }, E_DEV(cls, 25), [], 'K', buildFloor(FLOORS_V2, fk, 'E_K'), n);
  }
}
if (part === 'E_party') {
  for (const fk of FLOORS) for (const sp of ['E_K', 'E_H']) for (const [pk, p] of Object.entries(PARTIES_E)) run({ part, case: pk, cls: p.lead, level: 25 }, E_DEV(p.lead, 25), p.allies, 'K0', buildFloor(FLOORS_V2, fk, sp), n);
}
const meta = { tag, part, n, version: JSON.parse(fs.readFileSync(path.join(root, 'manifest.json'))).version, node: process.version, ms: Date.now() - t0 };
fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(path.join(out, `calib_${part}_${tag}.json`), JSON.stringify({ meta, rows }));
console.log(JSON.stringify(meta), rows.length, 'errors', rows.reduce((a, r) => a + (r.errors || 0), 0));
