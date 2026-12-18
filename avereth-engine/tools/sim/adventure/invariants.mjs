// Consistency of the shared state between the loop's steps (Etappe 6: "konsistenter Zustand, keine doppelte Buchung").
// Each check reads the state and the journal only; a violation is reported with the step it was found after, never
// repaired. The loop calls check() after every step; the tool test requires none.
import { deriveCharacter } from '../../../src/derived.js';
import { following } from '../../../src/party.js';

const company = (s) => following(s).map((m) => m.who);

/** Violations of the state after a step: [{step, rule, detail}]. gold0: his gold at the start of the run. */
export function check(adv, step, { gold0 } = {}) {
  const s = adv.s, c = adv.c, out = [];
  const bad = (rule, detail) => out.push({ step, rule, detail, minute: s.clock.minute });
  const pc = s.entities.pc.sheet;
  // coin: one booking path. His purse is his start gold plus what the journal booked for him, never below zero
  const booked = adv.journal.raw.filter((e) => e.t === 'coin.changed' && e.d.id === 'pc').reduce((n, e) => n + (e.d.delta || 0), 0);
  if (gold0 != null && pc.gold !== gold0 + booked) bad('gold', `purse ${pc.gold} ≠ start ${gold0} + booked ${booked}`);
  if (pc.gold < 0) bad('gold', `purse below zero: ${pc.gold}`);
  // a payout once: every contract completed at most once, and its turn-in booked once (journal ref)
  const done = adv.journal.raw.filter((e) => e.t === 'quest.status' && e.d.to === 'completed').map((e) => e.d.id);
  const twice = done.filter((id, i) => done.indexOf(id) !== i);
  if (twice.length) bad('payout', `completed twice: ${[...new Set(twice)].join(', ')}`);
  // one credit to him per booked reference (a turn-in pays him once; the companions' shares go out under the same ref)
  const credits = adv.journal.entries.filter((e, i) => e.ref && e.t === 'coin.changed' && adv.journal.raw[i]?.d?.id === 'pc' && (adv.journal.raw[i]?.d?.delta || 0) > 0).map((e) => e.ref);
  const dup = credits.filter((k, i) => credits.indexOf(k) !== i);
  if (dup.length) bad('payout', `paid twice for ${[...new Set(dup)].join(', ')}`);
  // resources within their bounds, for him and every companion
  for (const id of ['pc', ...company(s)]) {
    const e = s.entities[id], sh = e?.sheet;
    if (!sh) continue;
    const d = deriveCharacter(sh, c);
    for (const [k, max] of [['hp', d.maxHp], ['mp', d.maxMp], ['sta', d.maxSta]]) {
      if (!Number.isFinite(sh[k]) || sh[k] < 0 || sh[k] > max) bad('resource', `${id} ${k} ${sh[k]} outside 0–${max}`);
    }
    if (e.status === 'dead' && id === 'pc') bad('alive', 'he is dead outside a fight');
  }
  // level and XP: the XP inside the level's band (progression.js awardXp keeps it so)
  const per = c.rules.progression.xp_to_next_per_level;
  if (!(pc.xp >= 0) || pc.xp >= pc.level * per) bad('xp', `level ${pc.level} with ${pc.xp} XP (next at ${pc.level * per})`);
  if ((pc.free_points || 0) < 0) bad('points', `free points ${pc.free_points}`);
  // between the steps no fight is open
  if (s.encounter) bad('fight', 'an encounter is still open');
  if ((s.pending_combat || []).length) bad('fight', `${s.pending_combat.length} pending combat entries`);
  // things: whole, positive quantities held by someone who exists
  for (const o of Object.values(s.objects || {})) {
    if (o.qty != null && (!Number.isInteger(o.qty) || o.qty < 0)) bad('object', `${o.id} qty ${o.qty}`);
    if (o.holder?.entity && !s.entities[o.holder.entity]) bad('object', `${o.id} held by unknown ${o.holder.entity}`);
  }
  // the journal: one row per booked event
  if (adv.journal.raw.length !== adv.journal.entries.length) bad('journal', `${adv.journal.raw.length} events, ${adv.journal.entries.length} rows`);
  return out;
}
