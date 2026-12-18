// Balancing I · analytic curves (no dice): the PC's derived values by class, build, level and gear, the foes' profiles by
// body plan, level and type, and the expected exchange (mean variance 1): hits he needs (HTK), hits he takes (HTD).
// node tools/sim/balance1/curves.mjs [--json out.json]
import fs from 'node:fs';
import { loadEngine } from '../core/engine.mjs';
import { createCharacter } from '../core/character.mjs';
import { deriveCharacter, rawPower } from '../../../src/derived.js';
import { effectiveStats } from '../../../src/passives.js';
import { scaleCreature, humanSheet } from '../../../src/npcgen.js';
import { npcTemplate } from '../../../src/content.js';

const { c } = await loadEngine(null);
const LEVELS = [1, 3, 5, 8, 11, 14, 15, 18, 22];
const MAIN = { warrior: ['warrior.basic_attack', 'warrior.heavy_slash', 'warrior.cleave'], mage: ['mage.basic_attack', 'mage.arcane_bolt', 'mage.flame_lance', 'mage.arcane_wave'], rogue: ['rogue.basic_attack', 'rogue.razor_cut', 'rogue.piercing_thrust', 'rogue.fan_of_blades'] };
const KIT = { single: { warrior: ['heavy_slash'], mage: ['flame_lance'], rogue: ['piercing_thrust'] }, aoe: { warrior: ['cleave'], mage: ['flame_lance', 'arcane_wave'], rogue: ['fan_of_blades'] } };
const dmg = (power, def) => Math.max(power - def, power * c.rules.damage.defense_floor_share);

export function pcProfile(cls, level, stats = 'balanced', gear = 'starter', kit = 'single') {
  const { state } = createCharacter(c, { cls, level, stats, gear, kit }, 1);
  const sh = state.entities.pc.sheet, d = deriveCharacter(sh, c), s = effectiveStats(sh, c);
  const attacks = {};
  for (const id of MAIN[cls]) { const k = c.skills.get(id); if (k?.attack) attacks[id.split('.')[1]] = { power: rawPower(k, s, d), cost: k.cost?.amount || 0, res: k.cost?.resource, magical: k.attack.damage_type === 'magical', area: !!(k.attack.range || k.range)?.area }; }
  return { cls, level, stats: s, hp: d.maxHp, mp: d.maxMp, sta: d.maxSta, atk: d.atk, matk: d.matk, def: d.def, mdef: d.mdef, init: d.init, attacks };
}
export function foeProfile(id, level, type = 'normal') {
  if (id === 'bandit') {
    const t = npcTemplate(c, 2, 'bandit'), sh = humanSheet(t, { level }, c), d = deriveCharacter(sh, c), s = effectiveStats(sh, c);
    const basic = c.skills.get(sh.generated?.basic_attack || Object.keys(sh.skills)[0]);
    return { id, level, type, hp: d.maxHp, atk: rawPower(basic, s, d), def: d.def, mdef: d.mdef, init: d.init, magical: false, range: (basic.attack?.range || basic.range)?.band || null, basic: basic.id, human: true };
  }
  const a = c.anchors.get(id), p = scaleCreature(a, level, type, c);
  return { id, level, type, hp: p.max_hp, atk: p.atk, def: p.def, mdef: p.mdef, init: p.init, magical: p.attack.damage_type === 'magical', range: p.attack.range };
}
/** The expected exchange of one PC attack against one foe, alone: hits to kill and hits to die (both rounded up). */
export function exchange(pc, foe, attack) {
  const a = pc.attacks[attack];
  const out = dmg(a.power, a.magical ? foe.mdef : foe.def), inc = dmg(foe.atk, foe.magical ? pc.mdef : pc.def);
  return { out: Math.round(out * 10) / 10, inc: Math.round(inc * 10) / 10, htk: Math.ceil(foe.hp / out), htd: Math.ceil(pc.hp / inc) };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const out = { pcs: [], foes: [], ex: [] };
  for (const cls of ['warrior', 'mage', 'rogue']) for (const stats of ['offensive', 'balanced', 'defensive']) for (const L of LEVELS) out.pcs.push(pcProfile(cls, L, stats));
  for (const id of ['wolf', 'boar', 'goblin', 'spirit', 'goblin_shaman', 'skeleton', 'ogre', 'armored_beast', 'bandit']) for (const L of LEVELS) for (const type of ['normal', 'elite', 'boss']) if (id !== 'bandit' || type === 'normal') out.foes.push(foeProfile(id, L, type));
  const arg = process.argv.indexOf('--json');
  if (arg > 0) fs.writeFileSync(process.argv[arg + 1], JSON.stringify(out));
  console.log('PC balanced: level hp mp atk matk def mdef init | main attack powers');
  for (const cls of ['warrior', 'mage', 'rogue']) for (const L of LEVELS) { const p = pcProfile(cls, L, 'balanced'); console.log(cls, L, p.hp, p.mp, p.atk, p.matk, p.def, p.mdef, p.init, JSON.stringify(Object.fromEntries(Object.entries(p.attacks).map(([k, v]) => [k, Math.round(v.power)])))); }
  console.log('\nfoes normal: id level hp atk def mdef init');
  for (const f of out.foes.filter((x) => x.type === 'normal')) console.log(f.id, f.level, f.hp, Math.round(f.atk), f.def, f.mdef, f.init, f.magical ? 'magic' : '', f.range);
}

/** Threat of n foes of one kind, alone, no area attack, focus fire: the HP share he loses while he kills them one after
 * the other (each foe strikes every round until it falls; he strikes once a round with his best single attack).
 * Lanchester for one against n: inc · htk · n(n+1)/2. Above 1 he dies before the last one falls (no potion, no flight). */
export function threat(pc, foe, n = 1) {
  const best = Object.entries(pc.attacks).filter(([, a]) => !a.area && (a.res !== 'mp' || pc.mp >= a.cost)).map(([k]) => [k, exchange(pc, foe, k)]).sort((a, b) => a[1].htk - b[1].htk || b[1].out - a[1].out)[0];
  const [k, e] = best;
  return { attack: k, htk: e.htk, inc: e.inc, share: Math.round((e.inc * e.htk * n * (n + 1) / 2 / pc.hp) * 100) / 100 };
}
if (import.meta.url === `file://${process.argv[1]}` && process.argv.includes('--threat')) {
  console.log('\nthreat (HP share lost, focus fire, no area, no potion): class kit level | foe n=1 n=2 n=3');
  for (const kit of ['single', 'aoe']) for (const L of [3, 12, 16]) for (const cls of ['warrior', 'mage', 'rogue']) {
    const p = pcProfile(cls, L, 'balanced', 'starter', kit);
    const kitOnly = { ...p, attacks: Object.fromEntries(Object.entries(p.attacks).filter(([k]) => k === 'basic_attack' || KIT[kit][cls].includes(k))) };
    console.log(kit, cls, L, ['wolf', 'boar', 'goblin', 'skeleton', 'spirit', 'goblin_shaman', 'bear', 'ogre', 'bandit'].map((f) => { const fo = foeProfile(f, L); return `${f} ${[1, 2, 3].map((n) => threat(kitOnly, fo, n).share).join('/')}`; }).join(' | '));
  }
}
