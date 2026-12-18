// Tactical Simulation Lab · research prototype (experiment/tactical-simulation-lab, NOT product code).
// Engine gateway: everything a decision layer may do with a fight goes through the real product combat core
// (src/combat.js runCombat / attackAction / skillAction / itemAction / damagePreview and the productive NPC policy).
// No damage formula, initiative rule, reach rule or NPC behaviour is re-implemented here.
//
//   build(spec, seed)        a fight on the harness path (tools/sim/combat.mjs setup: creation, XP, stats, kit,
//                            scaleCreature, initEncounter) plus potions as real objects held by the PC
//   fork(ctx, seed)          a private copy (state + encounter); with `seed` the copy rolls NEW dice from (seed, 0),
//                            so a lookahead never sees the real future rolls of the counter-based Dice
//   candidates(ctx)          the PC's action space (attacks x targets x approach, area attacks, non-attack Skills,
//                            minor+major phases, potions, flee); legality is decided by the engine when executed
//   step(ctx, act, overlay)  one PC decision: runCombat until his next Turn or the end (all foe Turns in between)
//   view(ctx)                what the HUD shows (labels, HP, bands, own pools, potions, seen hits) — no hidden values
//
// Known gap of this core path (documented in the report): opening/group joiners/persistence of the playerTurn path
// (engine.js combatTurn, persistCombat) are not run; potion consumption is tracked here because persistCombat books it.
import { load, setup } from '../combat.mjs';
import { runCombat, terminal, alive, damagePreview, combatSlot } from '../../../src/combat.js';
import { applyEvent } from '../../../src/state.js';
import { skillOf } from '../../../src/content.js';
import { Dice } from '../../../src/rng.js';

export const content = await load();
const c = content;
const KITS = { warrior: ['warrior.cleave', 'warrior.guard'], mage: ['mage.flame_lance', 'mage.arcane_wave'], rogue: ['rogue.fan_of_blades', 'rogue.evasive_step'] };

/** spec: {cls, level, skills?, stats?, foes:[{anchor, level, count, type}], band, potions:{hp, res}} */
export function build(spec, seed) {
  const first = spec.foes[0];
  const ctx = setup(c, { id: spec.id || 'lab', pc: { class: spec.cls, level: spec.level, skills: spec.skills || KITS[spec.cls], ...(spec.stats ? { stats: spec.stats } : {}) },
    opponent: { anchor: first.anchor, level: first.level, count: first.count || 1, type: first.type || 'normal' }, band: spec.band || 'SHORT', tactic: 'skill' }, seed);
  if (spec.foes.length > 1) throw Error('prototype: one foe kind per fight (harness setup); mixed groups need the playerTurn path');
  const lvl = spec.level; const r = lvl >= 15 ? 'E-Rank ' : '';
  const pots = spec.potions || {};
  const ev = [];
  if (pots.hp) ev.push({ t: 'object.created', d: { object: { id: 'obj.lab.hp', name: `${r}Healing Potion`, kind: 'item', stack: pots.hp > 1, qty: pots.hp, holder: { entity: 'pc' } } } });
  if (pots.res) ev.push({ t: 'object.created', d: { object: { id: 'obj.lab.res', name: spec.cls === 'mage' ? `${r}Mana Potion` : `${r}Stamina Tonic`, kind: 'item', stack: pots.res > 1, qty: pots.res, holder: { entity: 'pc' } } } });
  for (const e of ev) applyEvent(ctx.state, e);
  ctx.lab = { potionsUsed: { hp: 0, res: 0 }, seen: { dealt: {}, maxHit: {}, maxHitTaken: 0, lastRound: [], areaMin: 0 }, decisions: 0, trace: [] };
  return ctx;
}

export function fork(ctx, seed = null) {
  return { state: structuredClone(ctx.state), enc: structuredClone(ctx.enc), content: c, c: true,
    dice: seed === null ? new Dice(ctx.dice.seed, ctx.dice.n) : new Dice(seed >>> 0, 0), lab: structuredClone(ctx.lab) };
}

export const hostiles = (ctx) => Object.values(ctx.enc.combatants).filter((x) => x.side === 'hostile' && alive(x) && !x.current.surrendered);
export const pcC = (ctx) => ctx.enc.combatants.pc;
export const potions = (ctx, k) => ctx.state.objects?.[`obj.lab.${k}`]?.qty || 0;

export function outcome(ctx) {
  const pc = pcC(ctx);
  if (pc.current.defeated) return 'death';
  if (pc.current.escaped) return 'fled';
  if (!hostiles(ctx).length) return 'win';
  return terminal(ctx.enc) ? 'other' : null;
}

/** what the HUD shows */
export function view(ctx) {
  const pc = pcC(ctx);
  return {
    round: ctx.enc.round, cls: ctx.state.entities.pc.sheet.class,
    me: { hp: pc.current.hp, maxHp: pc.fixed.max_hp, mp: pc.current.mp, maxMp: pc.fixed.max_mp, sta: pc.current.sta, maxSta: pc.fixed.max_sta },
    foes: hostiles(ctx).map((f) => ({ id: f.id, label: f.label || f.name, hp: f.current.hp, maxHp: f.fixed.max_hp, band: bandOf(ctx, f.id), type: f.fixed.type,
      dealt: ctx.lab.seen.dealt[f.id] || 0, maxHit: ctx.lab.seen.maxHit[f.id] || 0, struckLastRound: ctx.lab.seen.lastRound.includes(f.id) })),
    potions: { hp: potions(ctx, 'hp'), res: potions(ctx, 'res') }, maxHitTaken: ctx.lab.seen.maxHitTaken,
  };
}
const BANDS = ['ENGAGED', 'SHORT', 'MEDIUM', 'LONG'];
export function bandOf(ctx, id) {
  const e = ctx.enc; if (!e.line) return e.combatants[id].current.band;
  const d = Math.abs((e.line.x[id] ?? 0) - (e.line.x.pc ?? 0));
  return BANDS[Math.min(3, d)] || 'LONG';
}

/** the HUD's damage ranges of single-target attacks against a foe */
export const preview = (ctx, id) => damagePreview(ctx.enc, c, id, ctx.state);

/** action space of the PC (legality decided by the engine when stepped) */
export function candidates(ctx) {
  const pc = pcC(ctx); const out = []; const foes = hostiles(ctx);
  const known = Object.keys(pc.fixed.actions).map((id) => skillOf(c, id, ctx.state)).filter(Boolean);
  const attacks = known.filter((k) => k.attack); const others = known.filter((k) => !k.attack && !k.item);
  for (const k of attacks) for (const f of foes) {
    out.push({ kind: 'attack', skill: k.id, target: f.id });
    out.push({ kind: 'attack', skill: k.id, target: f.id, move: 'closer', move_target: f.id });
  }
  for (const k of others) {
    const minor = combatSlot({ kind: 'skill', skill: k.id }, c, ctx.state) === 'minor';
    if (k.effects?.some((e) => e.kind === 'reposition')) { out.push({ kind: 'skill', skill: k.id, dir: 'away' }); if (minor) for (const a of attacks) for (const f of foes) out.push({ kind: 'attack', skill: a.id, target: f.id, phase: [{ kind: 'attack', skill: a.id, target: f.id }, { kind: 'skill', skill: k.id, dir: 'away' }] }); }
    else out.push({ kind: 'skill', skill: k.id });
  }
  // a step away (minor) and then an attack that still reaches (ranged kiting)
  for (const a of attacks.filter((k) => k.range?.band !== 'ENGAGED')) for (const f of foes) { const near = foes.find((x) => bandOf(ctx, x.id) === 'ENGAGED'); if (near) out.push({ kind: 'attack', skill: a.id, target: f.id, phase: [{ kind: 'move', dir: 'away', target: near.id }, { kind: 'attack', skill: a.id, target: f.id }] }); }
  if (potions(ctx, 'hp')) out.push({ kind: 'item', item: 'obj.lab.hp' });
  if (potions(ctx, 'res')) out.push({ kind: 'item', item: 'obj.lab.res' });
  out.push({ kind: 'flee' });
  if (foes.length) out.push({ kind: 'move', dir: 'closer', target: foes[0].id });
  return out;
}

/**
 * Experimental foe-behaviour overlay (NOT the productive NPC AI): sets narrated-style intents the product already honours
 * (npcDecide: enc.intents flee/surrender/hold/attack) before the foes' Turns. Productive baseline = overlay null.
 */
export function applyOverlay(ctx, overlay) {
  if (!overlay) return;
  for (const f of hostiles(ctx)) { const i = overlay(ctx, f); if (i) ctx.enc.intents[f.id] = i; }
}

/** one PC decision through runCombat; returns {ok, records, stopped} */
export function step(ctx, act, overlay = null) {
  applyOverlay(ctx, overlay);
  const hpBefore = pcC(ctx).current.hp;
  const r = runCombat(ctx, act);
  if (r.stopped === 'illegal') return { ok: false, illegal: r.illegal, records: r.records };
  // persistCombat books item use; the core path tracks it here
  for (const rec of r.records) if (rec.actor === 'pc' && rec.kind === 'item') {
    const k = rec.item === 'obj.lab.hp' ? 'hp' : 'res'; ctx.lab.potionsUsed[k]++;
    const o = ctx.state.objects[rec.item]; if (o) { o.qty = (o.qty || 1) - 1; if (o.qty <= 0) delete ctx.state.objects[rec.item]; }
    if (rec.restore?.resource === 'hp') ctx.lab.seen.potionHeal = rec.restore.of;
  }
  // what the player saw: who struck him and how hard
  ctx.lab.seen.lastRound = [];
  // his own area attack: the smallest damage it did to one target (the HUD preview shows no area ranges)
  for (const rec of r.records) if (rec.actor === 'pc' && (rec.strikes || []).length > 1) {
    const d = Math.min(...rec.strikes.map((k) => k.final ?? Math.max(0, (k.hp_before ?? 0) - (k.hp_after ?? 0)))); // final = before overkill cap
    ctx.lab.seen.areaMin = ctx.lab.seen.areaMin ? Math.min(ctx.lab.seen.areaMin, d) : d;
  }
  for (const rec of r.records) for (const k of rec.strikes || []) if (k.target === 'pc' && rec.actor !== 'pc') {
    const d = Math.max(0, (k.hp_before ?? 0) - (k.hp_after ?? 0));
    ctx.lab.seen.dealt[rec.actor] = (ctx.lab.seen.dealt[rec.actor] || 0) + d; ctx.lab.seen.maxHit[rec.actor] = Math.max(ctx.lab.seen.maxHit[rec.actor] || 0, d);
    ctx.lab.seen.maxHitTaken = Math.max(ctx.lab.seen.maxHitTaken, d); if (!ctx.lab.seen.lastRound.includes(rec.actor)) ctx.lab.seen.lastRound.push(rec.actor);
  }
  ctx.lab.decisions++;
  return { ok: true, records: r.records, stopped: r.stopped, hpLoss: hpBefore - pcC(ctx).current.hp };
}

/** play a fight to its end with a policy (policy(ctx) -> action); illegal choice falls back to the next candidates */
export function play(ctx, policy, { overlay = null, maxDecisions = 80, trace = false } = {}) {
  let n = 0;
  while (!outcome(ctx) && n++ < maxDecisions) {
    const t0 = trace ? performance.now() : 0;
    const choice = policy(ctx);
    let r = step(ctx, choice, overlay);
    if (!r.ok) { // the HUD would not have offered it: the first legal fallback
      for (const alt of fallback(ctx)) { r = step(ctx, alt, overlay); if (r.ok) break; }
      ctx.lab.illegal = (ctx.lab.illegal || 0) + 1;
    }
    if (trace) ctx.lab.trace.push({ round: ctx.enc.round, act: summary(choice), ms: +(performance.now() - t0).toFixed(2), hp: pcC(ctx).current.hp, why: choice?.why || null });
    if (!r.ok) break;
  }
  return outcome(ctx) || 'unfinished';
}
export function fallback(ctx) {
  const f = hostiles(ctx)[0]; if (!f) return [{ kind: 'hold' }];
  const basic = Object.keys(pcC(ctx).fixed.actions).find((id) => skillOf(c, id, ctx.state)?.basic || id.endsWith('basic_attack'));
  return [{ kind: 'attack', skill: basic, target: f.id, move: 'closer', move_target: f.id }, { kind: 'move', dir: 'closer', target: f.id }, { kind: 'hold' }];
}
export const summary = (a) => !a ? 'none' : a.phase ? a.phase.map((p) => p.skill || `${p.kind}:${p.dir}`).join('+') + `→${a.target || ''}` : a.kind === 'attack' ? `${a.skill}→${a.target}${a.move ? '+closer' : ''}` : a.kind === 'skill' ? a.skill : a.kind === 'item' ? a.item : a.kind;
