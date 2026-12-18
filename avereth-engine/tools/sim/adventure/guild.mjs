// The Guild on the shared state (Etappe 6): the product's own desk, board and contract path, as the player's commands
// and the HUD reach it. Nothing here decides an outcome; every step is an engine handler on a copy (previewOnCopy), its
// events go to the journal:
//   hall      the content's Guild hall of the settlement (domain.js seedPlaces: every city and capital has one); walk in
//             with arrivalEvents (the town walk as at the market)
//   register  guild.register opens the registration card, "#pay <card>" pays it (native_pay.js nativePay)
//   board     the day's board: boardFor (a board.read) → engineBoard (planBoard over the quest families, no model call)
//             → postBoard, as runtime.js posts it before the story; then the listings of today for his rank
//   accept    quest.accept · turn in: quest.turn_in (completeContract: payout, Quest XP, shares, credit) · abandon:
//             quest.abandon · promote: guild.promote when promotion() says he is eligible
import { previewOnCopy } from '../../../src/v4/commands.js';
import { nativePay } from '../../../src/v4/native_pay.js';
import { arrivalEvents } from '../../../src/v4/arrival.js';
import { boardFor, engineBoard } from '../../../src/v4/runtime.js';
import { postBoard, promotion, defeatTally } from '../../../src/v4/guild.js';
import { hallOfSettlement, settlementOf, membership, listingsOf, listedToday } from '../../../src/v4/domain.js';
import { following } from '../../../src/party.js';

export const HALL_WALK_MINUTES = 10; // lab assumption: from the gate or the market to the Guild hall
const company = (adv) => following(adv.s).map((m) => m.who);
const book = (adv, events, cause, ref = null) => adv.journal.book(events, { module: 'guild', cause, ref });
const townOf = (adv) => settlementOf(adv.s, adv.s.scene.at) || adv.s.scene.at;

/** A Guild command through its engine handler on a copy; a resolved (or pending) step books its events. */
export function command(adv, cmd, cause, ref = null) {
  const r = previewOnCopy(structuredClone(adv.s), adv.c, cmd);
  if (r.status !== 'refused' && r.events.length) book(adv, r.events, cause, ref);
  adv.count('inputs.contract');
  return r;
}

/** Into the Guild hall of his settlement. Returns the hall's place id (null: no branch here). */
export function enterHall(adv) {
  const hall = hallOfSettlement(adv.s, townOf(adv));
  if (!hall) return null;
  if (adv.s.scene.at !== hall) {
    book(adv, arrivalEvents(adv.s, adv.c, { to: hall, party: company(adv) }), 'town');
    book(adv, [{ t: 'time.advanced', d: { minutes: HALL_WALK_MINUTES, why: 'to the Guild hall' } }], 'town');
  }
  return hall;
}

/** Back out into the settlement. */
export function leaveHall(adv) {
  const town = townOf(adv);
  if (adv.s.scene.at !== town) book(adv, arrivalEvents(adv.s, adv.c, { to: town, party: company(adv) }), 'town');
}

/** Register at the desk: the card guild.register opens, paid by "#pay <card>". Returns {ok, fee, line}. */
export function register(adv) {
  if (membership(adv.s)) return { ok: true, fee: 0, line: 'already a member' };
  const r = command(adv, { type: 'guild.register' }, 'registration');
  const card = (adv.s.decisions || []).find((d) => d.kind === 'payment' && d.route === 'registration' && d.state === 'needs_confirmation');
  if (!card) return { ok: false, fee: 0, line: r.line };
  const p = nativePay(structuredClone(adv.s), adv.c, `#pay ${card.id}`);
  adv.count('inputs.contract');
  if (!p.paid) return { ok: false, fee: card.amount_gold, line: p.line };
  book(adv, p.events, 'registration');
  return { ok: true, fee: card.amount_gold, line: p.line };
}

/** Read the board: the day's board is posted at the first reading of a day. Returns today's listings for his rank. */
export function readBoard(adv) {
  const need = boardFor(adv.s, adv.c, [{ type: 'board.read', seq: 1 }], { c: true });
  let posted = 0;
  if (need) {
    const board = engineBoard(adv.s, adv.c, need);
    const events = [], copy = structuredClone(adv.s);
    postBoard(copy, adv.c, board, (e) => events.push(e));
    book(adv, events, 'board');
    posted = board.offers.length;
  }
  adv.count('inputs.contract');
  const m = membership(adv.s), branch = townOf(adv);
  const listed = m ? listingsOf(adv.s, branch, m.rank).filter((q) => listedToday(adv.s, q) && q.status === 'listed') : [];
  return { posted, listed };
}

/** What a contract asks, as the lab can play it: a world hunt (DEFEAT with its hunting ground) or not playable. */
export function playable(q) {
  const verbs = (q.objectives || []).map((o) => o.verb);
  if (q.hunt?.area && q.hunt.at && verbs.length && verbs.every((v) => v === 'DEFEAT')) return { kind: 'hunt', need: (q.objectives || []).reduce((n, o) => n + (o.qty || 0), 0) };
  return null;
}

/** The engine's count of his credited kills for a hunt (guild.js defeatTally): {done, need}. */
export function huntCount(adv, q) {
  const t = defeatTally(adv.s, adv.c, adv.s.quests[q.id] || q);
  return { done: t.reduce((n, x) => n + Math.min(x.done, x.qty), 0), need: t.reduce((n, x) => n + x.qty, 0) };
}

export const accept = (adv, q) => command(adv, { type: 'quest.accept', quest: q.id }, 'contract', null);
export const turnIn = (adv, q) => command(adv, { type: 'quest.turn_in', quest: q.id }, 'quest', `quest:${q.id}`);
export const abandon = (adv, q) => command(adv, { type: 'quest.abandon', quest: q.id }, 'contract');

/** Ask for promotion when the engine says he is eligible. Returns {promoted, rank, reason}. */
export function promote(adv) {
  const p = promotion(adv.s, adv.c);
  if (!p.eligible) return { promoted: false, rank: membership(adv.s)?.rank || null, reason: p.reason };
  const r = command(adv, { type: 'guild.promote' }, 'promotion');
  return { promoted: r.status === 'resolved', rank: membership(adv.s)?.rank || null, reason: r.status === 'resolved' ? null : r.line };
}
