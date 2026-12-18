// Characters of the lab, built only through engine steps (port of Simulator V2 newPc/addCompanion, .277, and the
// harness tools/sim/combat.mjs character()): startCampaign (ruleset 2, runtime v4, planner path c) → selectClass →
// selectSkills → awardXp to the level → assignStat by build weights → class evolution offer/acceptance → gear profiles
// of the content (itemProfile, rank check) → potions as objects (object.created). Companions as the extractor reports
// them (applyWorld person.new), their sheet by materialise, party.member follow/combat.
//
// A level above 1 at creation is a SYNTHETIC setup (xp booked at once, no played career); results say so (setup).
import { startCampaign, materialise } from '../../../src/engine.js';
import { fold, applyEvent } from '../../../src/state.js';
import { selectClass, selectSkills } from '../../../src/creation.js';
import { awardXp, assignStat } from '../../../src/progression.js';
import { deriveCharacter, rankOf } from '../../../src/derived.js';
import { applyWorld } from '../../../src/v4/world.js';
import { classDrafts, offerClass, acceptClass } from '../../../src/v4/class_growth.js';
import { itemProfile, rankRefusal, priceOf } from '../../../src/v4/items.js';
import { startClasses } from '../../../src/content.js';
import { Dice } from '../../../src/rng.js';
import { seedOf } from './rng.mjs';

const book = (s, events) => { for (const e of events || []) applyEvent(s, e); };

/** Starter kits of two pool skills per class (the tactical prototypes' "aoe" kit and V2's "single" kit). */
export const KITS = {
  aoe: { warrior: ['warrior.cleave', 'warrior.guard'], mage: ['mage.flame_lance', 'mage.arcane_wave'], rogue: ['rogue.fan_of_blades', 'rogue.evasive_step'] },
  single: { warrior: ['warrior.heavy_slash', 'warrior.guard'], mage: ['mage.flame_lance', 'mage.arcane_ward'], rogue: ['rogue.piercing_thrust', 'rogue.evasive_step'] },
};
/** Attribute weights of the balance matrix (tools/sim/balance/engine.mjs builds); "favored" = the class's favored stats. */
export const STYLES = {
  warrior: { offensive: { STR: 3, VIT: 1, AGI: 1 }, balanced: { STR: 2, VIT: 2, AGI: 1 }, defensive: { STR: 1, VIT: 3, WIL: 1 } },
  mage: { offensive: { INT: 3, WIL: 1, VIT: 1 }, balanced: { INT: 2, WIL: 1, VIT: 2 }, defensive: { INT: 1, WIL: 2, VIT: 2 } },
  rogue: { offensive: { AGI: 3, PER: 1, VIT: 1 }, balanced: { AGI: 2, PER: 1, VIT: 2 }, defensive: { AGI: 1, VIT: 3, WIL: 1 } },
};
export const startClassIds = (c) => startClasses(c, 2).map((k) => k.id);

/** Spend all of Alaric's free points by weights (progression.js assignStat, the player's #assign). Returns the events.
 * Companions get theirs from the engine at their level-up (awardXp, template priority). */
export function spendPoints(s, c, weights, shift = null) {
  const sh = s.entities.pc.sheet, free = sh.free_points || 0, events = [];
  if (!free) return events;
  const w = Object.entries(weights), total = w.reduce((a, [, x]) => a + x, 0);
  if (!w.length || w.some(([, x]) => !Number.isFinite(x) || x <= 0)) throw Error('positive stat weights required');
  // the points per stat by the weights (the last one takes the rest), then a budget-equal shift (BAL-I-05: n points
  // moved from one stat to another, the sum unchanged)
  const n = {};
  let left = free;
  for (const [i, [stat, x]] of w.entries()) { n[stat] = i === w.length - 1 ? left : Math.floor((free * x) / total); left -= n[stat]; }
  if (shift) {
    const sum = Object.values(shift).reduce((a, b) => a + b, 0);
    if (sum !== 0) throw Error(`a stat shift keeps the budget: ${JSON.stringify(shift)} sums to ${sum}`);
    for (const [stat, d] of Object.entries(shift)) n[stat] = (n[stat] || 0) + d;
    const neg = Object.entries(n).find(([, x]) => x < 0);
    if (neg) throw Error(`stat shift takes more ${neg[0]} than the build spends`);
  }
  for (const [stat, k] of Object.entries(n)) {
    if (!k) continue;
    const r = assignStat(sh, stat, k, c);
    if (r.errors) throw Error(r.errors.join(';'));
    book(s, r.events); events.push(...r.events);
  }
  return events;
}
export function weightsOf(c, cls, stats = 'balanced') {
  if (stats && typeof stats === 'object') return stats;
  if (stats === 'favored') return Object.fromEntries(c.classes.get(cls).favored.map((k) => [k, 1]));
  const w = STYLES[cls]?.[stats];
  if (!w) throw Error(`no build style ${stats} for ${cls}`);
  return w;
}

/** A gear piece of the content (itemProfile of "<quality> <rank>-Rank <base>"), legal for this level. */
export function gearPiece(c, { base, quality = 'fine', rank = 'F' }, level) {
  const p = itemProfile(c, { name: `${quality} ${rank}-Rank ${base}`, balance: true });
  if (!p || p.kind !== 'gear') throw Error(`no gear profile for ${quality} ${rank} ${base}`);
  const refused = rankRefusal(c, level, p);
  if (refused) throw Error(refused);
  return { ...p, id: `sim_${p.slot}_${quality}_${rank}`, name: `${quality} ${rank}-Rank ${base}` };
}
const defaultBase = (cls, slot, spec) => (slot === 'weapon' ? (spec.bow ? 'bow' : cls === 'mage' ? 'staff' : cls === 'rogue' ? 'dagger' : 'longsword')
  : slot === 'armor' ? (spec.armorBase || (cls === 'warrior' ? 'heavy armor' : 'robes')) : 'shield');
/** Equip gear on a sheet: 'starter' keeps the class kit; {weapon, armor, offhand: quality|'none', rank, bow} as the balance matrix;
 * <slot>Effect: an effect id of the content's pool on that piece (synthetic setup, priced by gearGold). */
export function equip(c, sh, gear = 'starter') {
  if (!gear || gear === 'starter') return;
  const spec = typeof gear === 'string' ? (gear === 'mixed' ? { weapon: 'superior', armor: 'fine' } : { weapon: gear, armor: gear }) : gear;
  for (const slot of ['weapon', 'armor', 'offhand']) {
    const q = spec[slot];
    if (!q || q === 'starter') continue;
    if (q === 'none') { delete sh.equipment[slot]; continue; }
    const piece = gearPiece(c, { base: spec[slot + 'Base'] || defaultBase(sh.class, slot, spec), quality: q, rank: spec[slot + 'Rank'] || spec.rank || 'F' }, sh.level);
    // an equipment effect of the content's pool (gear.json equipment_effects), as a minted piece carries it (profile.effects)
    const fx = spec[slot + 'Effect'];
    if (fx) {
      const def = c.equipment.definitions.get(fx);
      if (!def) throw Error(`no equipment effect ${fx}`);
      if (!c.equipment.pools.get(piece.base)?.includes(fx)) throw Error(`effect ${fx} does not exist on ${piece.base}`);
      piece.profile = { ...piece, gear_version: c.gear.equipment_effects.version, effects: [structuredClone(def)] };
    }
    sh.equipment[slot] = piece;
  }
  if (spec.bow) sh.inventory.standard_arrow = spec.arrows ?? 20;
}

/** The engine price (priceOf, effects included) of the gear a spec sets up, per slot and in total. With the state s, a
 * worn object ({object: id}, bought on the HUD path) is priced too; starter gear (a catalog id) counts 0. */
export function gearGold(c, sh, s = null) {
  const out = {};
  for (const slot of ['weapon', 'armor', 'offhand']) {
    const raw = sh.equipment?.[slot];
    const obj = raw?.object && s ? s.objects[raw.object] : null, p = obj ? obj.profile : raw;
    if (!p || typeof p === 'string' || p.object) { out[slot] = 0; continue; }
    out[slot] = priceOf(c, { ...p, effects: (obj ? p.effects : p.profile?.effects) || [] }) ?? 0;
  }
  out.total = Object.values(out).reduce((a, b) => a + b, 0);
  return out;
}

/** Potions and tonics as objects held by `who` (the domain event every acquisition books). */
export function potionEvents(c, who, { hp = 0, mp = 0, sta = 0 } = {}, level = 1, tag = 'sim') {
  const r = rankOf(level, c) === 'F' ? '' : `${rankOf(level, c)}-Rank `;
  const out = [];
  for (const [k, n, name] of [['hp', hp, 'Healing Potion'], ['mp', mp, 'Mana Potion'], ['sta', sta, 'Stamina Tonic']]) {
    if (n > 0) out.push({ t: 'object.created', d: { object: { id: `obj.${tag}.${k}.${who}`, name: `${r}${name}`, kind: 'item', stack: n > 1, qty: n, holder: { entity: who } } } });
  }
  return out;
}

/**
 * A new adventurer's engine state. spec: {cls, level=1, kit='aoe'|[ids], stats='balanced'|'favored'|{weights},
 * evolution: {quality:'normal'|'rare', direction}, gear, prof, potions: {hp, mp, sta}, companions: [{cls, level, gear}]}.
 * Returns {state, setup} – setup lists what was synthetic.
 */
/** The class evolution option of a direction. The E directions differ by class and by what he did (a fresh warrior
 * offense/defense, mage arcane/defense, rogue mobility/defense/precision; in a career the engine also offers e.g. the
 * mage an 'offense' line, Iron Mage): 'own' = the class's own line, the first option the engine ranks that is not
 * 'defense'; any other direction exactly, else (not 'defense') the own line. The row records what was taken. */
export function classOption(options, direction = 'own') {
  const o = options || [];
  const own = () => o.find((x) => x.direction !== 'defense') || null;
  if (direction === 'own') return own();
  return o.find((x) => x.direction === direction) || (direction !== 'defense' ? own() : null);
}

export function createCharacter(c, spec, seed) {
  const { cls, level = 1, kit = 'aoe', stats = 'balanced', evolution = null, gear = 'starter', prof = null, potions = null } = spec;
  if (!startClassIds(c).includes(cls)) throw Error(`start class ${cls}? (${startClassIds(c).join(', ')})`);
  if (!Number.isInteger(level) || level < 1 || level > 29) throw Error('supported F/E levels: 1–29');
  const s = fold(startCampaign(c, { seed: seed >>> 0, ruleset: 2, runtime: 'v4', planner: true }));
  const skills = Array.isArray(kit) ? kit : KITS[kit]?.[cls];
  for (const step of [() => selectClass(s, c, cls), () => selectSkills(s, c, skills)]) { const r = step(); if (r.errors) throw Error(r.errors.join(';')); book(s, r.events); }
  const setup = [];
  if (level > 1) {
    const xp = Array.from({ length: level - 1 }, (_, i) => (i + 1) * c.rules.progression.xp_to_next_per_level).reduce((a, b) => a + b, 0);
    book(s, awardXp(s.entities.pc.sheet, xp, c, 'synthetic simulation setup'));
    setup.push(`level ${level} by synthetic XP`);
  }
  const sh = s.entities.pc.sheet;
  spendPoints(s, c, weightsOf(c, cls, stats), spec.shift || null);
  if (spec.shift) setup.push(`stat shift ${JSON.stringify(spec.shift)}`);
  if (evolution) {
    if (level < 15) throw Error('class evolution needs rank E');
    if (evolution.quality === 'rare') { book(s, [{ t: 'career.recorded', d: { source: 'sim:synthetic', feats: [{ key: 'sim:giant', kind: 'giant', context: 'sim:synthetic', facts: { gap: 5 } }] } }]); setup.push('rare evolution by a synthetic feat'); }
    book(s, offerClass(s, c, classDrafts(s, c)).events);
    const option = classOption(s.decisions.find((d) => d.kind === 'class')?.options, evolution.direction || 'own');
    if (!option) throw Error(`class direction ${evolution.direction} not offered`);
    const r = acceptClass(s, c, option.id); if (r.refuse) throw Error(r.refuse); book(s, r.events);
  }
  if (prof != null) { for (const k of Object.values(sh.skills)) k.prof = prof; setup.push(`proficiency ${prof}`); }
  equip(c, sh, gear);
  if (gear && gear !== 'starter') setup.push('gear profiles of the content');
  if (potions) book(s, potionEvents(c, 'pc', potions, level));
  const d = deriveCharacter(sh, c); Object.assign(sh, { hp: d.maxHp, mp: d.maxMp, sta: d.maxSta });
  for (const [i, a] of (spec.companions || []).entries()) addCompanion(s, c, a, i, seed);
  return { state: s, setup };
}

const NAMES = ['Doran', 'Brenna', 'Sera', 'Tam', 'Ilse', 'Varn'];
/** A companion as V2 adds it: person.new (applyWorld), class/level/template, materialise, party.member follow+combat. */
export function addCompanion(s, c, a, i, seed) {
  const ref = `per.sim_companion_${i}`;
  const w = applyWorld(s, c, { deltas: [{ type: 'person.new', ref, name: NAMES[i], role: 'adventurer', desc: [`a trained ${a.cls}`], present: true }] }, { msg: 0, prose: `${NAMES[i]}, a trained ${a.cls}, is with Alaric.` });
  if (w.state) Object.assign(s, w.state); else book(s, w.events);
  const id = Object.keys(s.entities).find((k) => s.entities[k].kind === 'npc' && s.entities[k].name === NAMES[i]);
  if (!id) throw Error(`companion ${NAMES[i]} not created: ${JSON.stringify(w.rejected || []).slice(0, 200)}`);
  book(s, [{ t: 'entity.updated', d: { id, set: { class: a.cls, level: a.level ?? s.entities.pc.sheet.level, template: 'adventurer' } } }]);
  materialise(s, c, new Dice(seedOf(seed, id)), (e) => applyEvent(s, e), id);
  const sh = s.entities[id].sheet;
  if (a.gear && a.gear !== 'template') equip(c, sh, a.gear);
  const d = deriveCharacter(sh, c); Object.assign(sh, { hp: d.maxHp, mp: d.maxMp, sta: d.maxSta });
  book(s, [{ t: 'party.member', d: { who: id, mode: 'follow', combat: true, at: s.scene.at, previous: 0 } }]);
  return id;
}

/** The adventurer keys of a case (flat, so grids work), as every task builds him: createCharacter's spec. */
export const SPEC_KEYS = ['cls', 'level', 'kit', 'stats', 'shift', 'gear', 'potions', 'companions', 'evolution', 'prof'];
export const specOf = (cs) => Object.fromEntries(SPEC_KEYS.filter((k) => cs[k] !== undefined).map((k) => [k, cs[k]]));

/** What a result row says about the character (the shared keys: class, level, rank). */
export function describe(s, c) {
  const sh = s.entities.pc.sheet, d = deriveCharacter(sh, c);
  return { cls: sh.class, level: sh.level, rank: rankOf(sh.level, c), stats: { ...sh.stats }, maxHp: d.maxHp, maxMp: d.maxMp, maxSta: d.maxSta,
    gold: sh.gold, evolution: sh.evolution?.id || null, skills: Object.keys(sh.skills), gear: Object.fromEntries(Object.entries(sh.equipment || {}).map(([k, v]) => [k, typeof v === 'string' ? v : v?.name || v?.id])) };
}
