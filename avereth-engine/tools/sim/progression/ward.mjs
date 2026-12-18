// The class research's first result (Klassen-Fachplan §1): an existing Ward against the legal direct attack, from the
// same start and the same seed, the foes acting before his first choice (opening 'foe'). Only his FIRST choice is set;
// everything after it is his profile's own policy (a second case lets that be a retreat: profile vorsichtig), or, as
// the class research's wolf probe (02_SPIELPRAXIS), always the attack on the first living foe (then: 'attack'). Reported
// apart: visible (in his menu), affordable (MP), chosen, refused by the engine, fallback, executed (booked), what the
// Ward absorbed, HP at his next own decision point and at the end. The fight is the shared gateway fight() on the play
// path; no combat computation of its own.
import { fight } from '../tactics/fight.mjs';
import { policyOf } from '../tactics/policies.mjs';
import { seedOf } from '../core/rng.mjs';
import { skillOf } from '../../../src/content.js';

const attackFirstLiving = (attack) => (v) => {
  const target = v.foes[0]?.id;
  return { kind: 'attack', skill: attack, target, move: 'closer', move_target: target, why: 'probe: attack the first living foe' };
};

/** first: 'ward' | 'attack'; ward / attack: skill ids; then: 'profile' (his profile's policy after the first choice) or
 * 'attack' (the class research's wolf probe: always the attack on the first living foe). */
export function wardProbe(adv, situation, { first = 'ward', ward = 'mage.arcane_ward', attack = 'mage.flame_lance', then = 'profile' } = {}) {
  const base = then === 'attack' ? attackFirstLiving(attack) : policyOf(adv.profile, { seed: seedOf(adv.seed, 'ward') });
  const seen = { decisions: 0, inFight: null };
  const cost = skillOf(adv.c, ward, adv.s)?.cost || null;
  const policy = (v, api) => {
    if (seen.first) {
      seen.decisions++;
      if (v.inFight && !seen.inFight) seen.inFight = { visible: v.skills.some((x) => x.id === ward), attack_visible: v.skills.some((x) => x.id === attack) };
      return base(v, api);
    }
    seen.first = {
      visible: v.skills.some((x) => x.id === ward), affordable: !cost || (v.me[cost.resource] ?? 0) >= cost.amount, in_fight: v.inFight, hp: v.me.hp, mp: v.me.mp,
      attack_visible: v.skills.some((x) => x.id === attack),
    };
    return first === 'ward' ? { kind: 'skill', skill: ward, why: 'probe: ward first' } : { ...attackFirstLiving(attack)(v), why: 'probe: attack first' };
  };
  const r = fight(adv, { ...situation, opening: situation.opening ?? 'foe' }, { path: 'play', policy, trace: 'all', keepRecords: true });
  const d0 = r.trace?.[0] || null, d1 = r.trace?.[1] || null;
  const mine = (r.records || []).filter((x) => x.actor === 'pc');
  const firstOwn = mine[0] || null;
  const absorbed = (r.records || []).flatMap((x) => (x.strikes || []).filter((k) => k.target === 'pc')).reduce((n, k) => n + (k.absorbed || 0), 0);
  const incoming = (r.records || []).filter((x) => x.actor !== 'pc').flatMap((x) => (x.strikes || []).filter((k) => k.target === 'pc'));
  const beforeFirst = (r.records || []).findIndex((x) => x.actor === 'pc');
  return {
    first, then, ward, attack, outcome: r.outcome, rounds: r.rounds,
    first_in_fight: seen.first?.in_fight ?? null, visible_first: seen.first?.visible ?? null, attack_visible_first: seen.first?.attack_visible ?? null,
    visible_in_fight: seen.inFight?.visible ?? null, attack_visible_in_fight: seen.inFight?.attack_visible ?? null,
    affordable: seen.first?.affordable ?? null, cost,
    chosen: d0?.chose || null, refused: d0?.rejected || [], fallback: !!d0?.fallback, booked: d0?.booked || null,
    executed: firstOwn ? (firstOwn.skill || firstOwn.kind || null) : null, ward_executed: mine.some((x) => x.skill === ward),
    foe_strikes_before_first: (r.records || []).slice(0, Math.max(0, beforeFirst)).filter((x) => x.actor !== 'pc').length,
    absorbed, incoming_hits: incoming.length, damage_taken: incoming.reduce((n, k) => n + Math.max(0, (k.final ?? 0) - (k.absorbed || 0)), 0),
    hp_first: seen.first?.hp ?? null, hp_next_decision: d1?.hp ?? null, next_choice: d1?.chose || null, hp_end: r.after.hp, hp_max: r.max.hp,
    mp_first: seen.first?.mp ?? null, mp_end: r.after.mp, potions: r.items_used, decisions: r.decisions, profile: r.profile,
  };
}
