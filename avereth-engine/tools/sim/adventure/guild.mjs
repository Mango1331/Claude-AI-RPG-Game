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
import { postBoard, promotion, defeatTally, impossibleEvents, slipMarks } from '../../../src/v4/guild.js';
import { hallOfSettlement, settlementOf, membership, listingsOf, listedToday } from '../../../src/v4/domain.js';
import { following } from '../../../src/party.js';
import { watchWindows, latchEvents, windowEvents } from '../../../src/v4/objectives.js';
import { fieldOptions, occupation, resolved } from '../../../src/v4/field.js';
import { nativeAction } from '../../../src/v4/native_actions.js';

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

/**
 * What a contract asks, as the lab can play it: a world hunt (DEFEAT with its hunting ground), with kinds 'catch' also a
 * live capture (family capture: one BRING of an animal from its place to the hall, Gegenreview ASL-08), else not playable.
 */
export function playable(q, kinds = ['hunt']) {
  const objs = q.objectives || [], verbs = objs.map((o) => o.verb);
  if (q.hunt?.area && q.hunt.at && verbs.length && verbs.every((v) => v === 'DEFEAT')) return { kind: 'hunt', need: objs.reduce((n, o) => n + (o.qty || 0), 0), levels: q.hunt.levels || null };
  const o = objs[0];
  if (kinds.includes('catch') && objs.length === 1 && o.block === 'BRING' && o.animal && o.from && !o.outbound) return { kind: 'catch', act: 'catch', need: 1, site: o.from, levels: o.animal.levels || null, objective: o.id };
  // drive (family drive, block DRIVE): the occupying animals at the site driven off alive, judged at the window's end
  if (kinds.includes('drive') && objs.length === 1 && o.block === 'DRIVE' && o.animal && o.site) return { kind: 'drive', act: 'drive', need: o.count || 1, site: o.site, levels: o.animal.levels || null, objective: o.id };
  return null;
}

/** His progress on a contract as the engine has it: kills it credits (hunt) or the latched objective (catch). */
export function progressOf(adv, q, play) {
  if (play?.kind === 'catch' || play?.kind === 'drive') { const x = adv.s.quests[q.id] || q; return { done: x.latched?.[play.objective] ? play.need : 0, need: play.need }; }
  return huntCount(adv, q);
}

/**
 * The engine's watch over his active contract's objectives on every booked event, as the product's emit calls it
 * (objectives.js watchWindows; BRING: the animal comes into the scene when he arrives at its place, goes along in his
 * custody, is handed to the Guild at the latch). A new state (a fight adopted, a reload) gets a new watch.
 */
export function watchContracts(adv) {
  let s = null, watch = null;
  adv.journal.observer = (e) => {
    if (s !== adv.journal.s) { s = adv.journal.s; watch = watchWindows(s, adv.c, (x) => book(adv, [x], 'field')); }
    watch(e);
  };
  return () => { adv.journal.observer = null; };
}

/**
 * The end of a turn for a contract with a window or field work, as the product closes every turn (turn.js, field_action.js):
 * the windows judged, a goal no longer to be met booked impossible and the contract failed (no pay, no penalty), the slip
 * marked. Returns the contracts that failed here.
 */
export function endTurn(adv) {
  const open = () => Object.values(adv.s.quests || {}).filter((q) => q.status === 'active' && q.objectives?.some((o) => o.window || o.work));
  const before = open().map((q) => q.id);
  if (!before.length) return [];
  const emit = (e) => book(adv, [e], 'turn-end');
  windowEvents(adv.s, adv.c, emit);
  impossibleEvents(adv.s, adv.c, emit);
  slipMarks(adv.s, adv.c, emit);
  return before.filter((id) => adv.s.quests[id]?.status === 'failed');
}

/**
 * Field work at the contract's place: the field choice the stage and #field offer (field.js fieldOptions), resolved by
 * the product's #field command (native_actions.js nativeAction → field_action.js). catch: an easy AGI check, 10
 * minutes, success puts the animal in his custody; drive: an easy WIL check, 10 minutes, success sends one occupier off
 * alive. A failed check leaves the choice: he tries again, up to tries times in all (lab assumption field-tries). done(adv)
 * says when the work is complete. Its events come watched already (observe: false).
 */
export function fieldAt(adv, q, act, tries, done) {
  const out = { act, tries: 0, success: false, refused: null, checks: [] };
  for (let k = 0; k < tries && !done(adv); k++) {
    const a = fieldOptions(adv.s, adv.s.quests[q.id]).find((x) => x.act === act);
    if (!a) { out.refused = `no ${act} here: the animal is not present`; break; }
    const r = nativeAction(adv.s, adv.c, a.command);
    adv.count('inputs.field');
    if (!r?.events?.length) { out.refused = String(r?.command?.panels?.[0] || 'refused').slice(0, 160); break; }
    adv.journal.book(r.events, { module: 'guild', cause: 'field', observe: false });
    out.tries++;
    const check = r.events.find((e) => e.t === 'check.recorded');
    if (check) out.checks.push({ stat: check.d?.stat ?? null, chance: check.d?.chance ?? null, roll: check.d?.roll ?? null, success: !!check.d?.success });
  }
  out.success = done(adv);
  return out;
}
/** The catch: done when the animal is in his custody. */
export const catchAt = (adv, q, tries = 3) => fieldAt(adv, q, 'catch', tries, (a) => !!a.s.entities[wardOf(a, q)]?.custody);
/**
 * The drive as the product offers it at the site: "Vertreiben" for each occupier present (an easy WIL check), and with
 * none present "Wache halten" (stand) until the occupiers' return or the window's end; the engine judges the contract
 * at that end (windowEvents, inside the #field command). tries: failed WIL checks before he gives up and goes home.
 */
export function driveAt(adv, q, tries = 3) {
  const out = { act: 'drive', tries: 0, stands: 0, success: false, refused: null, checks: [], status: adv.s.quests[q.id]?.status ?? null };
  let failed = 0;
  const open = () => { const x = adv.s.quests[q.id]; return x?.status === 'active' && !x.latched?.[x.objectives[0].id] && !x.impossible?.[x.objectives[0].id]; };
  for (let guard = 0; guard < 24 && open(); guard++) {
    const opts = fieldOptions(adv.s, adv.s.quests[q.id]), a = opts.find((x) => x.act === 'drive') || opts.find((x) => x.act === 'stand');
    if (!a) { out.refused = 'no drive or watch here'; break; }
    if (a.act === 'drive' && failed >= tries) break;
    const r = nativeAction(adv.s, adv.c, a.command);
    adv.count('inputs.field');
    if (!r?.events?.length) { out.refused = String(r?.command?.panels?.[0] || 'refused').slice(0, 160); break; }
    adv.journal.book(r.events, { module: 'guild', cause: 'field', observe: false });
    if (a.act === 'stand') { out.stands++; continue; }
    out.tries++;
    const check = r.events.find((e) => e.t === 'check.recorded');
    if (check) out.checks.push({ stat: check.d?.stat ?? null, chance: check.d?.chance ?? null, roll: check.d?.roll ?? null, success: !!check.d?.success });
    if (!check?.d?.success) failed++;
  }
  const x = adv.s.quests[q.id];
  out.success = !!x?.latched?.[x.objectives[0].id];
  out.end_status = x?.status ?? null;
  return out;
}
/** The animal of a catch contract once the engine has made it (field.js ward: the bound ref of its anchor). */
export const wardOf = (adv, q) => { const x = adv.s.quests[q.id], o = x?.objectives?.[0]; return o ? adv.s.anchors?.[x.anchors?.[o.anchor]]?.bound?.self?.ref : null; };

/** The latch of his objectives on the events booked since k0 (objectives.js latchEvents, as the product runs it after a
 * turn's events: BRING is met when he arrives at the hall with the animal in his custody). Returns the events booked. */
export function latchSince(adv, k0) {
  const ev = latchEvents(adv.s, adv.journal.raw.slice(k0));
  if (ev.length) book(adv, ev, 'field');
  return ev;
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
