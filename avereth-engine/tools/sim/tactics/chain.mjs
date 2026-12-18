// Encounter chains (Tactical 05 §2.5): several fights in a row on ONE adventurer, on the play path (the path that books).
// Nothing is refilled between them: HP, MP, STA, potions and arrows go on as the last fight left them, the clock goes on
// by the fights' own minutes. A rest between fights is a decision of the profile (risk.restBelow) and is booked like any
// rest: time.advanced plus the engine's recoveryEvents, hour by hour (no formula of the lab's own).
// The chain ends at his death, at a flight (stopOnFlee) or after the last situation.
import { fight } from './fight.mjs';
import { recoveryEvents } from '../../../src/v4/commands.js';
import { deriveCharacter } from '../../../src/derived.js';

/** Rest hour by hour until HP reaches `to` of max (or maxHours). Returns the hours booked. */
export function restUntil(adv, { to = 0.9, maxHours = 8, why = 'rest' } = {}) {
  let hours = 0;
  const max = () => deriveCharacter(adv.pc, adv.c).maxHp;
  while (hours < maxHours && adv.pc.hp < max() * to) {
    adv.journal.book(recoveryEvents(adv.s, adv.c, 60, why).events, { module: 'tactics', cause: 'rest' });
    adv.journal.book([{ t: 'time.advanced', d: { minutes: 60, why } }], { module: 'tactics', cause: 'rest' });
    hours++;
  }
  return hours;
}

/**
 * situations: [situation, …] fought in order. opts: {rest: 'profile'|'none', restTo, maxRestHours, stopOnFlee, …fight opts}.
 * Returns {outcome: 'complete'|'death'|'fled'|'unfinished', fights: [fight result…], rests: [{after, hours}], minutes}.
 */
export function chain(adv, situations, { rest = 'profile', restTo = 0.9, maxRestHours = 8, stopOnFlee = true, ...opts } = {}) {
  const minute0 = adv.minute, fights = [], rests = [];
  let outcome = 'complete';
  for (const [i, sit] of situations.entries()) {
    const r = fight(adv, { ...sit, tag: sit.tag || `c${i}` }, { ...opts, path: 'play' });
    fights.push(r);
    if (r.outcome === 'death') { outcome = 'death'; break; }
    if (r.outcome === 'fled' && stopOnFlee) { outcome = 'fled'; break; }
    if (r.outcome === 'unfinished') { outcome = 'unfinished'; break; }
    if (i === situations.length - 1) break;
    const share = adv.pc.hp / deriveCharacter(adv.pc, adv.c).maxHp;
    if (rest === 'profile' && share < (adv.profile.risk.restBelow ?? 0)) {
      const hours = restUntil(adv, { to: restTo, maxHours: maxRestHours, why: 'rest between fights' });
      rests.push({ after: i, share: Math.round(share * 100) / 100, hours });
    }
  }
  return { outcome, fights, rests, minutes: adv.minute - minute0, end: { hp: adv.pc.hp, mp: adv.pc.mp, sta: adv.pc.sta } };
}
