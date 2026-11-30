// Forschung E · Experiment C (fights against weaker/equal/stronger foes), E (XP tempo) and F (D–S extrapolation of the
// existing formulas). Usage: node run_rank.mjs <avereth-engine of d2a4ba58> <outdir> [n]
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { lib } from './sim276lib.mjs';
const [root, out, nArg] = process.argv.slice(2);
const N = Number(nArg || 40);
const L = await lib(root);
const c = L.c;
const imp = (p) => import(pathToFileURL(path.join(root, p)).href);
const { scaleCreature } = await imp('src/npcgen.js');
const { rawPower } = await imp('src/derived.js');
const { questXp } = await imp('src/progression.js');
fs.mkdirSync(out, { recursive: true });

// ---------------------------------------------------------------- C: rank gap, solo and with one companion
const C_ROWS = []; const ONLY_F = process.argv[5] === 'F';
const prof = (cls, level) => level >= 15
  ? { cls, level, kit: 'aoe', prof: 4, learned: true, learnedProf: 3, gear: { rank: 'E', weapon: 'fine', armor: 'fine' }, evolution: ['normal', { warrior: 'offense', mage: 'arcane', rogue: 'precision' }[cls]], potions: 2 }
  : { cls, level, kit: 'aoe', prof: level >= 9 ? 3 : 2, learned: level >= 5, learnedProf: 2, gear: level >= 5 ? 'fine' : 'starter', potions: 2 };
if (!ONLY_F) for (const cls of ['warrior', 'mage', 'rogue']) for (const level of [5, 10, 14, 20, 25]) for (const gap of [-5, -2, 0, 2, 4]) for (const anchor of ['wolf', 'bear', 'goblin'])
  for (const [shape, count, type] of [['single', 1, 'normal'], ['group3', 3, 'normal'], ['elite', 1, 'elite']]) for (const k of [0, 1]) {
    const fl = Math.max(1, level + gap);
    const base = { ...prof(cls, level), allies: k ? [{ cls: cls === 'warrior' ? 'mage' : 'warrior', level, gear: level >= 15 ? { rank: 'E', weapon: 'common', armor: 'common' } : 'template' }] : [] };
    let w = 0, rounds = 0, hpLost = 0, deaths = 0, pots = 0;
    for (let sd = 1; sd <= N; sd++) {
      const r = L.fightOnce(base, [{ anchor, type, levels: Array(count).fill(fl) }], 7000 + sd, null, { target: 'weakest' }, sd);
      if (r.win) { w++; rounds += r.rounds; hpLost += r.pcTaken / r.max.hp; pots += r.potions; }
      if (r.pcDead) deaths++;
    }
    C_ROWS.push({ cls, level, gap, foeLevel: fl, anchor, shape, party: 1 + k, n: N, win: Math.round(100 * w / N), death: Math.round(100 * deaths / N), rounds: w ? +(rounds / w).toFixed(2) : null, hpLostPct: w ? Math.round(100 * hpLost / w) : null, potions: w ? +(pots / w).toFixed(2) : null });
  }

// ---------------------------------------------------------------- E: XP tempo in fights (product formulas)
const xpRows = [];
const need = (lv) => lv * c.rules.progression.xp_to_next_per_level;
for (const lv of [1, 3, 5, 8, 11, 14, 15, 18, 22, 26, 29]) {
  const r = L.rankOf(lv, c);
  const eq = L.defeatXp(lv, 'normal', r, c);
  const minus5 = L.defeatXp(Math.max(1, lv - 5), 'normal', r, c);
  const prevRank = L.defeatXp(Math.max(1, lv - 15), 'normal', r, c);
  const plus3 = L.defeatXp(lv + 3, 'normal', r, c);
  const nextRankFoe = L.defeatXp(Math.min(104, lv + 15), 'normal', r, c);
  xpRows.push({ level: lv, rank: r, need: need(lv), equalNormal: eq, equalElite: L.defeatXp(lv, 'elite', r, c), equalBoss: L.defeatXp(lv, 'boss', r, c),
    killsPerLevelEqual: +(need(lv) / eq).toFixed(2), killsPerLevelMinus5: +(need(lv) / minus5).toFixed(2), killsPerLevelPrevRank: +(need(lv) / prevRank).toFixed(2),
    killsPerLevelPlus3: +(need(lv) / plus3).toFixed(2), killsPerLevelNextRank: +(need(lv) / nextRankFoe).toFixed(2),
    questStandardSolo: questXp(lv, 'standard', c), questStandardShare4: Math.floor(questXp(lv, 'standard', c) / 4), questMinor: questXp(lv, 'minor', c), questDangerous: questXp(lv, 'dangerous', c) });
}
const cumulative = {}; let sum = 0;
for (const b of c.rules.ranks.bands) { for (let lv = b.min; lv <= b.max; lv++) sum += need(lv); cumulative[b.rank] = { toNext: sum, levels: b.max - b.min + 1 }; }

// ---------------------------------------------------------------- F: D–S extrapolation of the existing formulas
// Stats: base 5, +1 on both favored at creation, 5 free points per level by the balanced weights of the simulator builds.
// Skill: the content's C2 offensive of the class (Cleave/Arcane Wave are AoE; take Heavy Slash/Flame Lance/Piercing Thrust
// as single-target reference) with the product's rawPower. Weapons: W0 = E values frozen (fine 20), W1 = ×1.4 per rank on
// the fine value (14 F, 20 E, 27 D, 38 C, 53 B, 75 A, 105 S), W2 = F fine ×(1+0.75R) (armor's linear rule).
// Armor: fine heavy/light by the product's linear rank rule. Monsters: scaleCreature at the same level (no rank cap).
const weights = L.E.builds;
const fav = { warrior: ['STR', 'VIT'], mage: ['INT', 'WIL'], rogue: ['AGI', 'PER'] };
const ref = { warrior: 'warrior.heavy_slash', mage: 'mage.flame_lance', rogue: 'rogue.piercing_thrust' };
function statsAt(cls, lv) {
  const st = { STR: 5, VIT: 5, AGI: 5, INT: 5, PER: 5, WIL: 5 }; for (const f of fav[cls]) st[f] += 1;
  const w = weights[cls].balanced, tot = Object.values(w).reduce((a, b) => a + b, 0), free = 5 * (lv - 1);
  let left = free; const ks = Object.keys(w);
  ks.forEach((k, i) => { const n = i === ks.length - 1 ? left : Math.floor(free * w[k] / tot); st[k] += n; left -= n; });
  return st;
}
const RANKI = { F: 0, E: 1, D: 2, C: 3, B: 4, A: 5, S: 6 };
const fineF = { weapon: 14, heavyDef: 7, lightDef: 3 }; // F fine reference values (f_weapon_values.fine 14; armor range top quality approximations)
const weaponOf = (variant, R) => variant === 'W0' ? (R === 0 ? 14 : 20) : variant === 'W1' ? Math.round(14 * 1.4 ** R) : Math.round(14 * (1 + 0.75 * R));
const F_ROWS = [];
for (const lv of [7, 22, 37, 52, 67, 82, 97]) {
  const R = RANKI[L.rankOf(lv, c)];
  for (const cls of ['warrior', 'mage', 'rogue']) {
    const st = statsAt(cls, lv);
    const hp = 50 + 5 * lv + 5 * st.VIT; const armorDef = Math.round((cls === 'warrior' ? fineF.heavyDef : fineF.lightDef) * (1 + 0.75 * R));
    const def = Math.floor(st.VIT / 4) + armorDef; const mdef = Math.floor(st.WIL / 4) + Math.round((cls === 'warrior' ? 2 : 4) * (1 + 0.75 * R));
    const sk = c.skills.get(ref[cls]);
    for (const wv of ['W0', 'W1', 'W2']) {
      const wpn = weaponOf(wv, R);
      const derived = { atk: cls === 'mage' ? 0 : wpn, matk: cls === 'mage' ? wpn : 0 };
      const raw = rawPower(sk, st, derived) * 1.2; // P5 power
      const share = (cls === 'mage' ? derived.matk : derived.atk) * (sk.attack.share || 0) * 1.2 / raw;
      for (const [an, type] of [['wolf', 'normal'], ['bear', 'normal'], ['goblin', 'normal'], ['bear', 'boss']]) {
        const m = scaleCreature(c.anchors.get(an), lv, type, c);
        const md = sk.attack.damage_type === 'magical' ? m.mdef : m.def;
        const dmgPc = Math.max(raw - md, raw * 0.1);
        const dmgMon = Math.max(m.atk - def, m.atk * 0.1);
        const lower = scaleCreature(c.anchors.get(an), Math.max(1, lv - 15), type, c); // a foe one rank lower, same band position
        const lower2 = scaleCreature(c.anchors.get(an), Math.max(1, lv - 30), type, c);
        F_ROWS.push({ level: lv, rank: L.rankOf(lv, c), cls, weapon: wv, weaponValue: wpn, raw: Math.round(raw), weaponShare: Math.round(100 * share), pcHp: hp, pcDef: def,
          foe: `${an}${type === 'boss' ? '-boss' : ''}`, foeHp: m.max_hp, foeAtk: m.atk, foeDef: md,
          pcHitsToKill: Math.ceil(m.max_hp / dmgPc), foeHitsToKillPc: Math.ceil(hp / dmgMon), dmgTakenPctHp: +(100 * dmgMon / hp).toFixed(1), armorShareOfFoeAtk: Math.round(100 * Math.min(m.atk, def) / m.atk),
          lowerRankDmgPctHp: +(100 * Math.max(lower.atk - def, lower.atk * 0.1) / hp).toFixed(1), lowerRankHitsToKill: Math.ceil(lower.max_hp / Math.max(raw - (sk.attack.damage_type === 'magical' ? lower.mdef : lower.def), raw * 0.1)),
          twoRanksLowerDmgPctHp: +(100 * Math.max(lower2.atk - def, lower2.atk * 0.1) / hp).toFixed(1) });
      }
    }
  }
}
fs.writeFileSync(path.join(out, ONLY_F ? 'rank_F_only.json' : 'rank_results.json'), JSON.stringify({ meta: { product: 'd2a4ba58', n: N, node: process.version }, C: C_ROWS, E: { xpRows, cumulative }, F: F_ROWS }, null, 0));
console.log('C', C_ROWS.length, 'E', xpRows.length, 'F', F_ROWS.length);
