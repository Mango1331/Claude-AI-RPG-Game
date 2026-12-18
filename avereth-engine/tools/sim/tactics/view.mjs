// What the player may know (Tactical 05 §2.2, D4), shared by both backends:
//   L0  the HUD: his own values, foe HP and bands, his damage preview, the action menu
//   L1  L0 and what he saw in this fight: hits he took, his own area damage, a potion's effect
//   L2  L1 and bestiary knowledge: kind, type and level of the foes (hence their fixed values)
// Lookahead on engine copies (fork) needs L2: a copy carries the true foe profiles (assumption copies for L1 are a
// later step, Tactical E3). L3 (known future dice) is never offered to a profile.
import { skillOf } from '../../../src/content.js';
import { alive, combatSlot } from '../../../src/combat.js';
import { availableActions } from '../../../src/action_input.js';

export const BANDS = ['ENGAGED', 'SHORT', 'MEDIUM', 'LONG'];
export const bandIdx = (b) => Math.max(0, BANDS.indexOf(b));

export function newMemory() {
  return { dealt: {}, maxHit: {}, maxHitTaken: 0, lastRound: [], areaMin: 0, potionHeal: 0 };
}

/** Book what the records showed him (L1 memory). */
export function remember(memory, records) {
  memory.lastRound = [];
  for (const r of records || []) {
    if (r.actor === 'pc' && (r.strikes || []).length > 1) {
      const d = Math.min(...r.strikes.map((k) => k.final ?? Math.max(0, (k.hp_before ?? 0) - (k.hp_after ?? 0))));
      memory.areaMin = memory.areaMin ? Math.min(memory.areaMin, d) : d;
    }
    if (r.actor === 'pc' && r.kind === 'item' && r.restore?.resource === 'hp') memory.potionHeal = r.restore.of || r.restore.amount || memory.potionHeal;
    for (const k of r.strikes || []) if (k.target === 'pc' && r.actor !== 'pc') {
      const dmg = Math.max(0, (k.hp_before ?? 0) - (k.hp_after ?? 0));
      memory.dealt[r.actor] = (memory.dealt[r.actor] || 0) + dmg;
      memory.maxHit[r.actor] = Math.max(memory.maxHit[r.actor] || 0, dmg);
      memory.maxHitTaken = Math.max(memory.maxHitTaken, dmg);
      if (!memory.lastRound.includes(r.actor)) memory.lastRound.push(r.actor);
    }
  }
}

const DEFENSIVE = ['temp_def', 'temp_mdef', 'barrier', 'incoming_damage_reduction', 'damage_reduction_next'];
const potionKinds = { hp: /healing/i, mp: /mana/i, sta: /stamina/i };

/**
 * The view of one decision. state: the engine state with `encounter` (core path: a shallow copy carrying ctx.enc);
 * ids: the foes of the situation (before the fight starts). info: L0|L1|L2.
 */
export function viewOf(state, c, { memory, info = 'L1', ids = [] }) {
  const enc = state.encounter;
  const pc = state.entities.pc.sheet;
  const me = enc
    ? (({ current: x, fixed: f }) => ({ hp: x.hp, maxHp: f.max_hp, mp: x.mp, maxMp: f.max_mp, sta: x.sta, maxSta: f.max_sta }))(enc.combatants.pc)
    : { hp: pc.hp, maxHp: null, mp: pc.mp, maxMp: null, sta: pc.sta, maxSta: null };
  me.cls = pc.class; me.level = pc.level;
  const foes = [], allies = [];
  const list = enc ? Object.values(enc.combatants) : ids.map((id) => ({ id, side: 'hostile', current: { hp: state.entities[id]?.profile?.hp ?? state.entities[id]?.sheet?.hp, band: state.scene.positions[id]?.band }, fixed: { max_hp: state.entities[id]?.profile?.max_hp ?? null } }));
  for (const x of list) {
    if (x.id === 'pc') continue;
    const living = enc ? alive(x) && !x.current.surrendered && !x.current.escaped : state.entities[x.id]?.status !== 'dead';
    if (!living) continue;
    const row = { id: x.id, label: x.label || state.entities[x.id]?.name, hp: x.current.hp, maxHp: x.fixed?.max_hp ?? null, band: x.current.band || state.scene.positions[x.id]?.band || 'MEDIUM' };
    if (x.side === 'hostile') {
      if (info !== 'L0') Object.assign(row, { dealt: memory.dealt[x.id] || 0, maxHit: memory.maxHit[x.id] || 0, struckLastRound: memory.lastRound.includes(x.id) });
      else Object.assign(row, { dealt: 0, maxHit: 0, struckLastRound: false });
      if (info === 'L2') { const e = state.entities[x.id]; Object.assign(row, { anchor: e?.anchor || null, type: e?.type || 'normal', level: e?.profile?.level ?? e?.sheet?.level ?? e?.level ?? null }); }
      foes.push(row);
    } else allies.push(row);
  }
  const menu = availableActions(state, c);
  const skills = menu.actions.filter((a) => a.skill).map((a) => {
    const k = skillOf(c, a.skill, state);
    return { id: k.id, name: k.name, attack: !!k.attack, area: !!k.effects?.some((e) => e.kind === 'area'), defensive: !k.attack && !!k.effects?.some((e) => DEFENSIVE.includes(e.kind)),
      reposition: !!k.effects?.some((e) => e.kind === 'reposition'), basic: !!(k.basic || k.weapon_attack), cost: k.cost || null, slot: combatSlot({ kind: 'skill', skill: k.id }, c, state), range: k.range?.band || null };
  });
  const potions = { hp: 0, mp: 0, sta: 0 }, potionIds = {};
  for (const a of menu.actions.filter((x) => x.kind === 'use')) {
    const o = state.objects?.[a.object];
    for (const [k, re] of Object.entries(potionKinds)) if (re.test(o?.name || a.label)) { potions[k] += o?.qty ?? 1; potionIds[k] ||= a.object; }
  }
  return {
    info, round: enc?.round ?? 0, inFight: !!enc, me, foes, allies, skills, potions, potionIds,
    canFlee: menu.actions.some((a) => a.kind === 'flee' && !a.together), canFleeTogether: menu.actions.some((a) => a.kind === 'flee' && a.together),
    canSidestep: menu.actions.some((a) => a.kind === 'sidestep'),
    maxHitTaken: info === 'L0' ? 0 : memory.maxHitTaken, areaMin: info === 'L0' ? 0 : memory.areaMin, potionHeal: memory.potionHeal,
  };
}
