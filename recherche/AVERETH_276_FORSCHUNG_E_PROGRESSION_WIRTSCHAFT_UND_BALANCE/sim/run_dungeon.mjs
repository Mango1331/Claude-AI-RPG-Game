// Forschung E · Experiment A/B/D: dungeon expeditions solo and in parties, current content and six balance models.
// Usage: node run_dungeon.mjs <avereth-engine of d2a4ba58> <outdir> [n]
import fs from 'node:fs';
import path from 'node:path';
import { lib } from './sim276lib.mjs';
const [root, out, nArg] = process.argv.slice(2);
const N = Number(nArg || 60);
const L = await lib(root);
fs.mkdirSync(out, { recursive: true });
const rows = [];
const log = (o) => { rows.push(o); };

// ---------------------------------------------------------------- character profiles
// "Rookie": starter kit, P1. "Developed F" (.262 B4 analogue): AoE kit, P2/P3, two learned pool techniques on P2,
// fine F gear. "Strong F": developed + superior weapon / fine armor, P3. E: E-fine gear, normal E class.
const F_PROFILE = (cls, level, kind) => {
  if (kind === 'rookie') return { cls, level, kit: 'aoe', prof: 1, gear: 'starter' };
  if (kind === 'developed') return { cls, level, kit: 'aoe', prof: level >= 9 ? 3 : 2, learned: true, learnedProf: 2, gear: 'fine' };
  if (kind === 'strong') return { cls, level, kit: 'aoe', prof: 3, learned: true, learnedProf: 3, gear: { weapon: 'superior', armor: 'fine' } };
  throw Error(kind);
};
const E_PROFILE = (cls, level) => ({ cls, level, kit: 'aoe', prof: 4, learned: true, learnedProf: 3, gear: { rank: 'E', weapon: 'fine', armor: 'fine' },
  evolution: ['normal', { warrior: 'offense', mage: 'arcane', rogue: 'precision' }[cls]] });
const ALLY_ORDER = { warrior: ['mage', 'rogue', 'warrior', 'mage'], mage: ['warrior', 'rogue', 'warrior', 'mage'], rogue: ['warrior', 'mage', 'warrior', 'mage'] };
const allies = (cls, k, level, gear = 'template') => ALLY_ORDER[cls].slice(0, k).map((a) => ({ cls: a, level, gear }));

const DUNGEONS_F = [['loc.glimmerdeep_grotto', 1], ['loc.mossback_warrens', 1], ['loc.old_crown_catacombs', 1]];
const DUNGEONS_E = [['loc.old_crown_catacombs', 2], ['loc.mossback_warrens', 2]];
const POL = { none: { rest: 'none' }, potions: { rest: 'none' }, rest: { rest: 'needed', restHp: 0.7, restRes: 0.5, maxRestH: 8 } };

// ---------------------------------------------------------------- balance models (analysis variants of a floor plan)
// Values only from the existing level spans/role types; no PC- or party-dependent scaling.
const MODELS = {
  M0_ist: {},
  // 1: more encounters spread over sections: every minion slot appears twice (other species of the same floor), same spans
  M1_verteilt: { slots: (sl) => { const m = sl.filter((x) => x.role === 'minion'); const rest = sl.filter((x) => x.role !== 'minion');
    return [...m, ...m.map((x) => ({ ...x, id: x.id + '_b' })), ...rest]; } },
  // 1b: more but smaller encounters (minion groups 1–2, four minion sections)
  M1b_klein_viele: { slots: (sl) => { const m = sl.filter((x) => x.role === 'minion'); const rest = sl.filter((x) => x.role !== 'minion');
    const small = (x, k) => ({ ...x, id: `${x.id}_${k}`, count: [1, 2] }); return [...m.map((x) => small(x, 1)), ...m.map((x) => small(x, 2)), ...rest]; } },
  // 2: stronger single foes: minions become elites, guard/boss at the top of their span +0 (span top) – no level outside the band
  M2_staerker: { slots: (sl, sp) => sl.map((x) => x.role === 'minion' ? { ...x, type: 'elite', count: [1, 2] } : { ...x, span: [sp[x.role][1], sp[x.role][1]] }) },
  // 3: roles/composition: each minion group gets one ranged magical member (goblin_shaman/spirit body plan) and the guard/boss a two-minion retinue
  M3_rollen: { slots: (sl, sp) => sl.map((x) => x.role === 'minion' ? { ...x, retinue: [{ anchor: 'goblin_shaman', count: 1 }] } : { ...x, retinue: [{ anchor: x.anchor === 'goblin_shaman' ? 'goblin' : x.anchor, count: 2 }] }) },
  // 4: resource pressure without PULSE change: M1 plus two roaming minion groups that are not tied to a section
  //    (modelled as additional minion slots; they reach him only through the existing dungeon wander in a rest window
  //    or as ordinary later sections) – the fight count rises, rest stays as cheap as today
  M4_ressource: { slots: (sl) => { const m = sl.filter((x) => x.role === 'minion'); const rest = sl.filter((x) => x.role !== 'minion');
    return [...m, ...m.map((x) => ({ ...x, id: x.id + '_b' })), ...m.map((x) => ({ ...x, id: x.id + '_roam', count: [1, 2] })), ...rest]; } },
  // 5: boss mechanics expressed with existing engine means: boss/guard with a retinue of two minions of the floor
  M5_boss_gefolge: { slots: (sl) => sl.map((x) => x.role === 'minion' ? x : { ...x, retinue: [{ anchor: sl.find((y) => y.role === 'minion').anchor, count: 2 }] }) },
  // 6: combination of moderate 1 + 5 (more distributed minions and a boss retinue)
  M6_kombi: { slots: (sl) => { const m = sl.filter((x) => x.role === 'minion'); const rest = sl.filter((x) => x.role !== 'minion');
    return [...m, ...m.map((x) => ({ ...x, id: x.id + '_b', count: [1, 2] })), ...rest.map((x) => ({ ...x, retinue: [{ anchor: m[0].anchor, count: 2 }] }))]; } },
};

const t0 = Date.now();
// ---------------------------------------------------------------- A: current content, solo by class/level/profile/policy
for (const [d, fl] of DUNGEONS_F) for (const cls of ['warrior', 'mage', 'rogue']) for (const level of [1, 3, 5, 7, 9, 12])
  for (const kind of ['rookie', 'developed', 'strong']) {
    if (kind !== 'rookie' && level < 5) continue;
    for (const [pn, pot] of [['none', 0], ['potions', 3], ['rest', 2]]) {
      const base = { ...F_PROFILE(cls, level, kind), potions: pot };
      const r = L.many(base, (k) => L.floorPlan(d, fl, `A|${d}|c${k}`), N, POL[pn]);
      log({ exp: 'A', dungeon: d, floor: fl, model: 'M0_ist', cls, level, kind, party: 1, policy: pn, ...r });
    }
  }
// ---------------------------------------------------------------- D: party size 1..5 (allies at the PC's level), F and E
for (const [d, fl] of DUNGEONS_F) for (const cls of ['warrior', 'mage', 'rogue']) for (const level of [3, 6]) for (const k of [0, 1, 2, 3, 4]) {
  const base = { ...F_PROFILE(cls, level, level >= 5 ? 'developed' : 'rookie'), allies: allies(cls, k, level) };
  const r = L.many(base, (j) => L.floorPlan(d, fl, `D|${d}|c${j}`), N, POL.none);
  log({ exp: 'D', dungeon: d, floor: fl, model: 'M0_ist', cls, level, kind: level >= 5 ? 'developed' : 'rookie', party: k + 1, policy: 'none', ...r });
}
for (const [d, fl] of DUNGEONS_E) for (const cls of ['warrior', 'mage', 'rogue']) for (const level of [18, 22, 26]) for (const k of [0, 1, 2, 3]) for (const pn of ['none', 'rest']) {
  const base = { ...E_PROFILE(cls, level), potions: pn === 'rest' ? 2 : 0, allies: allies(cls, k, level, { rank: 'E', weapon: 'common', armor: 'common' }) };
  const r = L.many(base, (j) => L.floorPlan(d, fl, `DE|${d}|c${j}`), Math.min(N, 40), POL[pn]);
  log({ exp: 'DE', dungeon: d, floor: fl, model: 'M0_ist', cls, level, kind: 'E-developed', party: k + 1, policy: pn, ...r });
}
// ---------------------------------------------------------------- B: balance models
for (const [mname, mod] of Object.entries(MODELS)) for (const [d, fl] of DUNGEONS_F) for (const cls of ['warrior', 'mage', 'rogue']) {
  // solo strong F at L7 with rest+potions, solo developed L5 with rest, rookie party of 4 at L3, developed party of 3 and 4 at L6
  const cases = [
    ['solo-strong-L7-rest', { ...F_PROFILE(cls, 7, 'strong'), potions: 2 }, POL.rest],
    ['solo-strong-L7-none', { ...F_PROFILE(cls, 7, 'strong') }, POL.none],
    ['solo-dev-L5-rest', { ...F_PROFILE(cls, 5, 'developed'), potions: 2 }, POL.rest],
    ['party3-dev-L6-none', { ...F_PROFILE(cls, 6, 'developed'), allies: allies(cls, 2, 6) }, POL.none],
    ['party4-dev-L6-none', { ...F_PROFILE(cls, 6, 'developed'), allies: allies(cls, 3, 6) }, POL.none],
    ['party4-rookie-L3-none', { ...F_PROFILE(cls, 3, 'rookie'), allies: allies(cls, 3, 3) }, POL.none],
    ['party4-rookie-L3-rest', { ...F_PROFILE(cls, 3, 'rookie'), potions: 1, allies: allies(cls, 3, 3) }, POL.rest],
  ];
  for (const [cname, base, pol] of cases) {
    const r = L.many(base, (k) => L.floorPlan(d, fl, `B|${d}|c${k}`, mod), N, pol);
    log({ exp: 'B', dungeon: d, floor: fl, model: mname, case: cname, cls, level: base.level, party: 1 + (base.allies?.length || 0), policy: pol.rest, ...r });
  }
}
// ---------------------------------------------------------------- B-E: two models on the E floors (direction check only)
for (const mname of ['M0_ist', 'M1_verteilt', 'M5_boss_gefolge', 'M6_kombi']) for (const [d, fl] of DUNGEONS_E) for (const cls of ['warrior', 'mage', 'rogue']) {
  const cases = [
    ['solo-E24-rest', { ...E_PROFILE(cls, 24), potions: 2 }, POL.rest],
    ['party4-E20-none', { ...E_PROFILE(cls, 20), allies: allies(cls, 3, 20, { rank: 'E', weapon: 'common', armor: 'common' }) }, POL.none],
  ];
  for (const [cname, base, pol] of cases) {
    const r = L.many(base, (k) => L.floorPlan(d, fl, `BE|${d}|c${k}`, MODELS[mname]), 40, pol);
    log({ exp: 'BE', dungeon: d, floor: fl, model: mname, case: cname, cls, level: base.level, party: 1 + (base.allies?.length || 0), policy: pol.rest, ...r });
  }
}
// ---------------------------------------------------------------- U21: the natural party replicated (PC Mage L1, four trained L3)
for (const [d, fl] of DUNGEONS_F) {
  const base = { cls: 'mage', level: 1, kit: 'aoe', prof: 1, gear: 'starter', allies: [{ cls: 'mage', level: 3 }, { cls: 'warrior', level: 3 }, { cls: 'rogue', level: 3 }, { cls: 'rogue', level: 3 }] };
  for (const [mname, mod] of Object.entries(MODELS)) {
    const r = L.many(base, (k) => L.floorPlan(d, fl, `U|${d}|c${k}`, mod), N, POL.none);
    log({ exp: 'U21', dungeon: d, floor: fl, model: mname, cls: 'mage', level: 1, party: 5, policy: 'none', ...r });
  }
}
const meta = { product: 'd2a4ba580d5c4f5113994746bf5f48b801e61443', version: JSON.parse(fs.readFileSync(path.join(root, 'manifest.json'))).version, node: process.version, n: N, ms: Date.now() - t0 };
fs.writeFileSync(path.join(out, 'dungeon_results.json'), JSON.stringify({ meta, rows }, null, 0));
console.log(JSON.stringify(meta), rows.length);
