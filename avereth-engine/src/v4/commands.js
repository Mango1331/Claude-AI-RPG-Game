import { coinMove } from './cash.js';
import { namedFor } from './quests/blocks.js';
import { chosenQuarry, findIndividual, quarryTrail } from './quarry.js';
import { knownRouteTarget } from './known_routes.js';
import { arrivalEvents, arrivalFloor, travelTimeEvents, travelManaEvent, nearbyNewPlace, onTheWay } from './arrival.js';
import { withUnlisted } from './unlisted.js';
import { resolvePersonRef } from './identity.js';

/**
 * .280 (Fable F2): a leg the road stopped short of its known target stays a journey he can take up again ("I continue"):
 * its target is his goal, also where an ordinary step would set none (a known Dungeon from the town). A quest's journey
 * keeps its own handling; he can choose anything else instead.
 */
const resumable = (s, ctx, known, to) => !!known && !ctx.auth.journey && !!s.places[to] && (goSetsGoal(s, to) || s.places[to].kind !== 'realm');
import { following, partyDecision, hasPartyTerms } from '../party.js';
import { applyEvent } from '../state.js';
import { tradeDraft, selectableLine } from '../trade_input.js';
import { campInspection, campLine, ordinarySupply, looksDownOnCamp } from './camp.js';
import { floorRefusal, namedLevel } from './dungeon.js';
import { privateQuestsOf, questVisible } from '../content.js';
// Runtime V4: the command handlers (docs/RUNTIME_V4_PLAN.md §4.1, §4.4). The interpreter translated the player's story
// message into typed commands (src/v4/interpret.js), the agency guard dropped what was no decision (src/v4/agency.js);
// here the engine checks each command against the state at its step and books it. Every command gets a status:
//
//   resolved     booked now (coin, quest status, objects, the clerk's knowledge)
//   authorized   the reply may show it happen (arrival, time, a new object from gathering); where it ends, the story says
//   conditional  computed now, booked if its condition happens in the reply (arrival at a Guild hall -> turn-in)
//   pending      needs a price or an agreement first: an OPEN DECISION the narrator stops at
//   refused      a guard says no; the reply shows why in the world
//   clarify      the reference is ambiguous: the System asks, no story turn
//
// and one PLAYER ACTIONS line for the narrator (the engine block, src/context.js), in the order of the message. What the
// reply may change because of a command (auth), what the extractor must answer (expectedKeys) and what waits for the
// reply (conditionals) go into the turn's outcome; the world applier (src/v4/world.js) reads them from there.
import { transferCargo, bookDelivery, cargoProvenance } from './delivery.js';
import { formatGold, goldEvidence, numbersIn, numberRuns } from '../economy.js';
import { payArgument, playerPrice, namedRecipient, orderPaidNow, agreesToAmount } from './finance_evidence.js';
import { spendsStatPoints, assignHint } from '../commands.js';
import { resolveCheck } from '../checks.js';
import { entityLabel, setFactEvents, truth } from '../knowledge.js';
import { normText, slug, formatClock, hash32, clone } from '../util.js';
import { settledShares } from '../party_rewards.js';
import { deriveCharacter, fullMana } from '../derived.js';
import {
    lineage, placeName, hallOf, hallOfSettlement, guildDestination, guildJourney, settlementOf, sameSettlement, heldBy, membership, today, sameDay, contracts, listingsOf, boardKey, isLooseCoin, listedToday,
    approachingHere, lodgedAt, OWN_ROOM, openOffers } from './domain.js';
import { sameGoods, sameWant, keyWords, wantedLines } from './world.js';
import { LOOT_WORDS, lootedHere } from './loot.js';
import { shopSearch, findTrades, headNoun } from './settlement.js';
import { journeyReady, peopleOf, peopleOfText, personLabel } from './catalog.js';
import { continueOptions, setIntentEvents, endIntentEvents, activeIntents, goSetsGoal } from './intents.js';
import { knownByName, boardPlaceEvents } from './known.js';
import { resolvePlaceRef } from './place_book.js';
import { stepFields, GATE_WORDS, settlementArea, scopeOf, marksOf, placeSide, exitOf, approachFront, covers } from './movement.js';
import { makeResolver } from '../delta.js';
import { sectionStep, positionOf, ENTER, sectionsOf, afterPreview } from './sections.js';
import { freeObjectId, useOf, usedUpByUse, spoiled, unitsOf, profileOf, rankRefusal, itemProfile, restoreOf, restoreEffect, namedSource, equipmentSlotKnown, offerCard, equipmentComparison, gearOf, gearProfile, wornPiece, pieceReturn } from './items.js';
import { itemEffectOf, rulesetOf } from '../content.js';
import { learningActivity, stoneActivation, openGoals, inFight } from './growth.js';
import { effectiveStats } from '../passives.js';
import { jobAction, jobOf } from './private_jobs.js';
import { acceptPassive, declinePassive } from './passive_growth.js';
import { acceptSkill, declineSkill, developmentOffers, skillOffers } from './skill_growth.js';
import { classOffer, classSelection, acceptClass } from './class_growth.js';
import { ankaufGold } from './counter.js';
import { foreignOwner, PRICE_QUESTION, PRICE_TOLD, toldContradiction, paidWorkLine, claimFor, claimText, heldTreatmentFor, redeemTreatment, treatmentText, askedAnew, wantedUnits, leadingCount, tradeObject as objectOf, pickLines, pricePositions, bookPurchase, picksText, saleUnits, unitsText, bookSale, bidSale, bidPart, bidText, acceptanceWhy, rateUnits, offerLocationWhy, tradeTermsWhy, purchaseLines, samePurchaseRequest, purchaseDecisionMatches, wareOnSale, shortfallText, closeLines, wordsChoose, offerAvailability, purchaseQuantityLimit, namesParty, heldUnits } from './trade.js';
import { sceneStep, sceneSprint, sceneHandle, tacticalHere } from './scene_handles.js';
import { fieldChoices, fieldChoice, fieldEvents, playerPanelLine } from './field_action.js';
import { pulseBegin, pulseFinish, pulseLeg, pulseClaimPause, pulseClaimLeg, pulseReleaseLeg, pulseSought, goSought, searchSought, searchGoesOn, huntSearch, besidesSought, aheadReserved, huntPrey, huntedBefore } from './pulse.js';
import { hintFinish } from './hint_slot.js';
import { bookStealth } from '../checks.js';
import { groundAccess, attemptEvents, wayTrap, searchedBefore, searchFinds, featureEvent, featureNamed, keyOf, placeState, featuresAt } from './features.js';
import { anchorsHere, bindableNow, bindAnchorEvents } from './anchors.js';
import { contractThings, namesThing } from './recovery.js';
import { isV2 } from './contract_terms.js';
import { dungeonOf, trueDungeonOf, isRoom, roomKnown, wayBetween, knownRoomNamed, hiddenWayFinds, linkEvent, otherEnd, linksAt, blockerOf, goesFrom, trapsOnWay } from './dungeon.js';
import { livingOf, establishEvents, gateCheck, entryGroup, entryCompany, gateOfferEvents, gateOfferId, gateCard, namesGate, aheadEvents, insideOf, returnStone, sealRefusal, floorAt, gatherEvents, openEncountersAt, encounterOnWay } from './living.js';
import {
    REGISTRATION_OFFER, feeOf, openRegistration, registerEvents, rankCanon, acceptContract, completeContract, abandonContract, contractReady, objectiveText, deskTakes,
    promotion, postBoard, isHunt, trophyText, proofTerms, handoverTerms, goalText, openGuildManuals, contractSettlement, settlementSplit, huntTermsText,
    guildSide,
} from './guild.js';
import { goalState } from './objectives.js';

const VERBS = { rest: 'RESTS', sleep: 'SLEEPS', wait: 'WAITS', work: 'WORKS', train: 'TRAINS', study: 'STUDIES', craft: 'CRAFTS', search: 'SEARCHES', gather: 'GATHERS', errand: 'RUNS ERRANDS' };
const UNTIL = { done: 'until it is done', noon: 'until noon', evening: 'until evening', end_of_day: 'until the end of the day', night: 'until nightfall', dawn: 'until dawn', morning: 'until morning' };
const YIELDING = new Set(['gather', 'search', 'craft']);
const ROAMING = new Set(['gather', 'search', 'errand']);
const RESTING = new Set(['rest', 'sleep']);
// User29 P30 (#54/#74/#84/#118): the player's line of a booked pause (a panel shows it; the narrator keeps `line`)
const PAUSE_DE = { rest: 'Rast', sleep: 'Schlaf', wait: 'Warten', work: 'Arbeit', train: 'Training', study: 'Studium', craft: 'Handwerk', gather: 'Sammeln', errand: 'Besorgungen' };
const UNTIL_DE = { done: 'bis es getan ist', noon: 'bis Mittag', evening: 'bis zum Abend', end_of_day: 'bis Tagesende', night: 'bis zur Nacht', dawn: 'bis Tagesanbruch', morning: 'bis zum Morgen' };
const CAUSE_DE = { danger: 'eine feindliche Gruppe kam heran', obstacle: 'Wetter oder Gelände wandten sich gegen ihn', strange: 'ein unerklärliches Licht oder Geräusch ganz nah', trouble: 'jemand an seinen Sachen oder ein Streit direkt neben ihm' };
const clockDe = (minute) => { const m = Math.max(0, Math.floor(minute)); return `Tag ${Math.floor(m / 1440) + 1}, ${String(Math.floor((m % 1440) / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`; };
const recoveredDe = (text) => (/^nothing to recover/.test(text) ? 'nichts zu erholen (HP, MP und STA voll)' : text);
function pauseDisplay(s, c, { booked, planned, cut, rec, companions }) {
    const what = `${PAUSE_DE[c.kind] || c.kind}${c.what ? ` (${String(c.what).slice(0, 60)})` : ''}`;
    const span = cut && !cut.at_end ? `unterbrochen nach ${booked} von ${planned} Minuten` : c.until && UNTIL_DE[c.until] ? `${UNTIL_DE[c.until]} (${booked} Minuten)` : `${booked} Minuten`;
    const parts = [`${what} ${span}`, `jetzt ${clockDe(s.clock.minute)}`];
    if (rec) parts.push(`erholt: ${recoveredDe(rec)}`);
    for (const m of companions) parts.push(`${m.name}: ${recoveredDe(m.text)}`);
    if (cut) parts.push(`${cut.at_end ? 'am Ende gestört' : 'Grund'}: ${CAUSE_DE[cut.cause] || 'siehe Erzählung'}`);
    return parts.join(' · ');
}
const PAUSE_KINDS = new Set(['rest', 'sleep', 'wait']); // PULSE: the pauses of a turn's window (src/v4/pulse.js)
// 4.3.0-c.6.6.51: the steps that pay for something, and the words of a room or bed he takes to sleep in
const PURCHASES = new Set(['offer.accept', 'buy', 'pay']);
const ROOM_WORDS = /\b(?:rooms?|beds?|bunks?|cots?|berths?|hammocks?|pallets?|lodgings?|quarters)\b/;
// review of .51: a place to sleep that is no room or bed he takes ("in the hayloft", "under the stars", "out to the stable")
const ELSEWHERE = /\b(?:stables?|hayloft|loft|barn|shed|byre|bench|floor|ground|grass|road|roadside|verge|camp|campfire|fire|hearth|trees?|stars|open|outside|outdoors|wagon|cart|alley|street|square|ditch|hedge|field|woods|forest|tent|bedroll|rough)\b/;
// Patch 9C-1: the activities that learn or practise (src/v4/growth.js)
const LEARNING = new Set(['train', 'study']);
// the slots of what he holds in his hands (wielded, not worn): "everything I wear" leaves them as they are
const HELD_SLOTS = new Set(['weapon', 'offhand']);

/** An empty resolution context for one player message. */
export function newTurnContext(content) {
    return {
        auth: { go: null, gos: [], local: [], roam: false, take: [], gather: false, rest: false, timeCap: content.rules.time.default_cap_min, journey: null },
        conditionals: [], expectedKeys: {}, actions: [], extra: [], resolutions: [],
        // NPC E2-A (docs/NPC_E2A_INTEGRITY.md): the people of PEOPLE OF (Arch-Paket 2; before: KNOWN AT) offered for a GO step, and the Guild desk steps whose
        // actual handler the extractor may name (expected.<seq>.handled_by); both only on the planner path
        knownAt: {}, desk: {},
        booked: { registration: false, grants: [], turnIns: [], accepted: [], sellers: [], goods: [] },
        searchChecks: [],
        boardShown: null,
    };
}

// ------------------------------------------------------------------------------------------------ helpers
// (someone the planner names as new, {new: "the Guild clerk"}, by those words)
const who = (s, id) => (id === 'guild' ? 'the Guild' : id && typeof id === 'object' ? String(id.new ?? 'someone') : entityLabel(s, id));
// Build .142: the present people by the words that may name them (finance_evidence.payArgument)
const presentNames = (s) => (s.scene.present || []).filter((id) => id !== 'pc' && s.entities[id])
    .map((id) => ({ id, names: [entityLabel(s, id), s.entities[id].name, s.entities[id].known_name].filter(Boolean) }));
// the steps in which his own words may name money (a price, a limit, a payment)
const MONEY_STEPS = new Set(['buy', 'sell', 'offer.accept', 'pay']);
/**
 * Build .142 (§4.1): a limit or agreed price of his command as far as his own words carry it (price_evidence).
 * .281 Etappe 5 (Wirtschaftsreview U4; ENT-361): three answers, never "no limit" for one he set: proven {gold} (his words
 * carry exactly this number; words standing twice in his message are read where his command's own quote holds them),
 * none {none} (the command sets no such number) or unproven {unproven} (it sets one his words do not carry, or not
 * unambiguously). An unproven limit gives no consent in advance: the caller asks him and books nothing.
 */
function provenNumber(c, field, content, ctx, units = 1, goods = []) {
    if (!Number.isInteger(c[field])) return { none: true };
    if (!c.price_evidence) return { unproven: true };
    const r = playerPrice(env(ctx).text || c.quote || '', c.price_evidence, { units, goods: [c.what, ...goods].filter(Boolean), anchor: c.quote });
    return r.state === 'verified' && r.gold === c[field] ? { gold: c[field] } : { unproven: true };
}
/**
 * .281 (U4): what an unproven limit tells him and the story: nothing is agreed in advance and nothing is booked (the
 * step waits, as a want with no price did before); he names his limit again or accepts a named price.
 */
const limitAsk = (verb, what, n) => ({ status: 'pending', reason: 'limit not proven', line: `NOT AGREED IN ADVANCE — ${what}: the limit of ${n} gold is not carried by his own words in this message (or not unambiguously), so he has agreed to no price yet. Nothing changes hands; he may name his limit or accept a named price. ${verb}` });
/**
 * Build .144 (S2, plan §7.3): a limit or agreed price his words give per unit for several units is no total. The booking
 * stops and the engine asks for his total limit or his acceptance of the stored offer – never null-and-buy, never a
 * multiplication of his words.
 */
function unitOnly(c, field, content, ctx, units = 1, goods = []) {
    if (!Number.isInteger(c[field]) || !c.price_evidence) return false;
    const r = playerPrice(env(ctx).text || c.quote || '', c.price_evidence, { units, goods: [c.what, ...goods].filter(Boolean), anchor: c.quote });
    return r.reason === 'total_required' || r.reason === 'unit_price_as_total';
}
// his words for all of a buyer's lot ("all", "the lot", "them"), read only when he names no number
const WHOLE_LOT = /\b(?:all|every\w*|the lot|the whole|them)\b/i;
/**
 * .281 Etappe 5 (Wirtschaftsreview S4, B4; ENT-354, ENT-360): the one assignment of a trade step to an open offer, read
 * by its handler and by the grouping of the message's trade steps (commandSequence), so both decide alike.
 *  - buy: the one open offer here (a seller's, or the Guild's stock of manuals) whose positions name exactly his want
 *    (purchaseLines); several such offers are a question.
 *  - sell: the one open bid of a present buyer for this thing. He sells the whole lot when the sell steps of his message
 *    cover it, or when his words say all of it and he names no number (a number he names goes first: "two of them" is
 *    two); else exactly a line the buyer priced, in its units. Anything else is no sale under the bid.
 * @returns {{offer: object, lines: string[]|null} | {several: true} | null}
 */
function tradeTarget(s, content, c, ordered = []) {
    if (c.type === 'buy') {
        // here and now (offerLocationWhy); an offer whose price does not bind yet is still the one he means, and its
        // acceptance says why it cannot be bought (until .281 only the grouping found it, the handler did not)
        const matches = Object.values(s.offers).filter((o) => o.status === 'open' && !o.bid && !offerLocationWhy(s, o)
            && (!o.canon || o.stock === 'manuals') && (!c.from || o.seller === c.from))
            .map((o) => ({ offer: o, lines: purchaseLines(c.what, o.lines).map((l) => l.id) })).filter((x) => x.lines.length);
        return matches.length > 1 ? { several: true } : matches[0] || null;
    }
    if (c.type !== 'sell' || c.inquiry) return null;
    const o = objectOf(s, content, c.object);
    if (!o) return null;
    const bids = Object.values(s.offers).filter((x) => x.status === 'open' && x.bid && present(s, x.seller) && (!c.to || x.seller === c.to) && x.lines.some((l) => l.object === o.id));
    if (bids.length !== 1) return null;
    const bid = bids[0], line = bid.lines.find((l) => l.object === o.id);
    // .282 K6 (GPT-281-E5-03): only his sell steps to this buyer before he moves on (a GO or the next leg of a journey is a
    // booking boundary) cover the bid; a later sale to someone else, or after leaving, is no part of this one
    const at = ordered.indexOf(c);
    const bound = (x) => x.type === 'go' || x.type === 'journey.continue';
    const from = at < 0 ? 0 : ordered.slice(0, at).findLastIndex(bound) + 1;
    const next = at < 0 ? -1 : ordered.slice(at + 1).findIndex(bound);
    const segment = at < 0 ? ordered : ordered.slice(from, next < 0 ? ordered.length : at + 1 + next);
    const sells = segment.filter((x) => x.type === 'sell' && (!x.to || x.to === bid.seller));
    const covered = bid.lines.every((l) => sells.some((x) => x.object === l.object && (!x.qty || x.qty === l.qty)));
    if (covered || (!c.qty && WHOLE_LOT.test(c.quote || ''))) return { offer: bid, lines: null };
    if (Number.isInteger(line.price_gold) && (!c.qty || c.qty === line.qty)) return { offer: bid, lines: [line.id] };
    return null;
}
/**
 * User30 .289 A3 (C30-A3 M193 "37 gold … deal" failed in the planner, M197 "deal … accept 39 gold to sell it all" was
 * "CANNOT SELL — he does not hold that"; GPT-Gegenreview A3): his consent that names no listed offer (an acceptance with
 * no or an unknown offer id, a sale of the lot that names no thing of his) is assigned by the engine: the open offers and
 * bids here of the counterparts present – the one his step or words name – of the side his step takes (a sale: bids),
 * and of those the one whose total is the price his own words name. One: that one. Several: a question that names them.
 * None: no assignment, the step's own answer stands. The price only picks among offers: the step is his consent, and
 * ownership, units, price, coin and the single booking are checked by the same booking as ever.
 * @returns {{offer: object, lines: string[]|null} | {several: object[]} | null}
 */
const offerTotal = (o) => (o.bid ? (Number.isInteger(o.price_gold) && !(o.settled || []).length ? o.price_gold : null)
    : (o.lines || []).length && o.lines.every((l) => Number.isInteger(l.price_gold)) ? o.lines.reduce((n, l) => n + l.price_gold, 0) : null);
function consentTarget(s, content, c, text) {
    const sale = c.type === 'sell';
    const price = [c.agreed_gold, c.min_gold].find(Number.isInteger) ?? null;
    const named = price !== null && numberRuns(String(text || c.quote || '')).includes(price) ? price : null;
    const options = Object.values(s.offers || {}).filter((o) => o.status === 'open' && !o.canon && !o.gate && o.at === s.scene.at && present(s, o.seller)
        && (!sale || o.bid) && (!sale || !c.to || o.seller === c.to)
        && (!c.party_words || namesParty(c.party_words, personLabel(s, content, o.seller)))
        && (!o.bid || (o.lines || []).every((l) => heldUnits(s, l.object) >= (l.qty ?? 1))));
    const fits = named === null ? options : options.filter((o) => offerTotal(o) === named);
    if (fits.length > 1) return { several: fits };
    if (!fits.length) return null;
    const o = fits[0];
    return { offer: o, lines: o.bid ? null : named !== null || o.lines.length === 1 ? o.lines.map((l) => l.id) : null };
}
const whichOffer = (s, list) => ({ status: 'clarify', reason: 'which offer?', line: `CLARIFY — which does he accept: ${list.map((o) => `${who(s, o.seller)}'s ${o.bid ? 'bid' : 'offer'}${Number.isInteger(offerTotal(o)) ? ` of ${formatGold(offerTotal(o))}` : ''} for ${o.bid ? bidText(o.lines) : o.lines.map((l) => unitsText(l.what, l.qty ?? 1)).join(', ')}`).join('; or ')}? Nothing changes hands.` });
/** User30 .289 A3: the thing of a sale step that names no thing of his – none, or words that name no goods he holds */
function noThingOfHis(s, content, c) {
    if (c.object == null) return true;
    if (typeof c.object?.new !== 'string') return false;
    const words = new Set(normText(c.object.new).replace(/[^a-z0-9 ]+/g, ' ').split(/\s+/).map((w) => w.replace(/s$/, '')));
    return !heldBy(s, 'pc').some((o) => { const h = normText(o.name).replace(/[^a-z0-9 ]+/g, ' ').trim().split(/\s+/).at(-1)?.replace(/s$/, ''); return !!h && words.has(h); });
}
const unitAsk = (verb, what, quote) => ({ status: 'clarify', reason: 'limit per unit', line: `NOT ${verb} — "${String(quote).slice(0, 60)}" is a price per unit, not his total for ${what}: name the total limit, or accept the other side's offer once it names its total. Nothing changed hands.` });
/**
 * Build .144 (finance simplification S1): a free payment (tip, gift, debt, compensation) is never paid from words. His
 * words make a payment card – payee, amount, purpose, wallet before and after, its id – and only his own message
 * "#pay <id>" pays it (src/v4/native_pay.js). The card lasts until his next acting message or a change of place
 * (resolveCommands); a new card for the same payee replaces the open one, cards for other people stay open.
 */
/**
 * Handel Stufe 1.8 (GPT-Korrektur 3, NSC-Autonomie): a step that opened a payment card asks the reply's extractor whether
 * the payee or seller refused (answer type "card", optional: an answer left out is no incomplete takeover). A refusal
 * closes the card in that reply: no button stays that could pay against the other side's will (world.js refusedCards).
 */
function cardAnswer(ctx, c) {
    if (c.seq !== undefined && c.seq !== null && !ctx.expectedKeys[String(c.seq)]) ctx.expectedKeys[String(c.seq)] = 'card';
}
function paymentProposal(s, content, c, ctx, emit, ev = null) {
    if (!present(s, c.to)) return { status: 'refused', reason: 'nobody to pay', line: 'CANNOT PAY — the one he means to pay is not here.' };
    // Build .144 (plan §6.2): a card needs the complete amount in his own words; a number of the model alone (no money
    // words, or other ones) is no card – the amount stays open and nothing can be confirmed
    const proven = Number.isInteger(c.amount_gold) && c.amount_gold > 0 && ev?.state === 'verified' && ev.gold === c.amount_gold;
    if (!proven) {
        emit({ t: 'decision.opened', d: { decision: { id: `dec.t${s.turn}.${c.seq}`, kind: 'payment', state: 'needs_amount', what: c.for || 'a payment', seller: c.to, at: s.scene.at, turn: s.turn } } });
        ctx.expectedKeys[String(c.seq)] = 'pay';
        const named = Number.isInteger(c.amount_gold) && c.amount_gold > 0;
        return {
            status: 'pending', reason: 'no_amount', line: `WANTS TO PAY — ${who(s, c.to)}${c.for ? ` for ${c.for}` : ''}; ${named ? 'his words name no complete amount he hands over, so no payment card was made' : 'the amount is not known'}.`,
            extra: [`OPEN DECISION — Alaric means to pay ${who(s, c.to)}${c.for ? ` for ${c.for}` : ''}; the amount is not known. Let ${who(s, c.to)} name it, then stop: he has not paid yet.`],
        };
    }
    // §6.2 B2: one card per payee and message. The same payment reported twice is that one card; different amounts or
    // purposes for the same person in one message are a question – no card, no sum, no "last one wins"
    const purpose = (x) => normText(x || '');
    const mine = (s.decisions || []).filter((d) => d.kind === 'payment' && d.state === 'needs_confirmation' && d.seller === c.to);
    const here = mine.find((d) => d.turn === s.turn);
    const conflicts = (ctx.payConflicts ||= new Set());
    const conflict = () => ({
        status: 'clarify', reason: 'payments in conflict',
        line: `NOT PAID — different payments to ${who(s, c.to)} in one message; no payment card was made. Name the one payment he makes, then pay its card with "#pay <id>". Nothing changed hands.`,
    });
    if (conflicts.has(c.to)) return conflict();
    if (here) {
        const same = here.amount_gold === c.amount_gold && (!c.for || here.what === 'a payment' || purpose(here.what) === purpose(c.for));
        if (same) return { status: 'pending', reason: 'payment_unconfirmed', line: `NOT PAID — the same payment as card ${here.id} (${formatGold(here.amount_gold)} to ${who(s, c.to)}); one card, paid only by "#pay ${here.id}".` };
        emit({ t: 'decision.closed', d: { id: here.id, status: 'conflict' } });
        conflicts.add(c.to);
        return conflict();
    }
    for (const old of mine) emit({ t: 'decision.closed', d: { id: old.id, status: 'replaced' } });
    const id = `dec.pay.t${s.turn}.${c.seq}`;
    const coin = s.entities.pc.sheet.gold;
    // §6.4: the card is bound to its source (message, its words' hash, the step); #pay keeps that snapshot and the fold
    // checks it before the coin (src/v4/domain.js)
    const source = { message: env(ctx).msg ?? null, seq: c.seq, input_hash: hash32(String(env(ctx).text ?? c.quote ?? '')) };
    emit({ t: 'decision.opened', d: { decision: { id, kind: 'payment', state: 'needs_confirmation', route: 'free', seller: c.to, at: s.scene.at, amount_gold: c.amount_gold, what: c.for || 'a payment', turn: s.turn, source } } });
    cardAnswer(ctx, c);
    const after = coin - c.amount_gold;
    return {
        status: 'pending', reason: 'payment_unconfirmed',
        line: `NOT PAID — payment card ${id}: pay ${who(s, c.to)} ${formatGold(c.amount_gold)}${c.for ? ` for ${c.for}` : ''}. Wallet ${coin} gold → ${after < 0 ? 'not enough coin' : `${after} gold`}.${settledNote(s, content, c.to)} Nothing changed hands. Only the player's own message "#pay ${id}", sent on its own, pays exactly this; words do not.`,
        extra: [`OPEN DECISION — Alaric has NOT paid ${who(s, c.to)}; he may offer or reach for the coin, but no coin changes hands in this reply. Narrate no handover of coin.`],
    };
}
const present = (s, id) => typeof id === 'string' && s.scene.present.includes(id) && s.entities[id]?.status !== 'dead';
/**
 * Mechanikrunde N9 B (ENT-425, Fachplan §12.6): the finance reader is frozen. Where his words carry the amount of a
 * payment for goods or services of the seller here ("I count out twelve gold and pay the barman") but the reader finds
 * no hand-over in them, his consent is the open question: a confirmation card, never a booking and no new phrase rule.
 * The card binds exactly the open, firm lines of this seller's offers here whose prices make that amount – the lines
 * his purpose names, else all of them – with seller, amount, place and turn; "#pay <id>" (or its HUD button) buys them
 * through bookPurchase, which checks offer, prices, coin and claims again (native_pay.js). No exact match: no card.
 */
/** The open, firm lines of this seller's offers here whose prices make exactly his amount: those his purpose names, else all. */
function exactPicks(s, c) {
    if (!c.for || !Number.isInteger(c.amount_gold) || c.amount_gold <= 0 || !present(s, c.to)) return null;
    const rows = Object.values(s.offers || {}).filter((o) => o.status === 'open' && !o.canon && !o.bid && !o.gate && o.seller === c.to && o.at === s.scene.at && !offerAvailability(s, o))
        .flatMap((o) => o.lines.filter((l) => selectableLine(o, l) && Number.isInteger(l.price_gold)).map((l) => {
            const units = Number(l.qty) || 1;
            const gold = purchaseQuantityLimit(s, o, l) >= units ? pricePositions(o, [{ id: l.id, units }]).gold : null;
            return Number.isInteger(gold) ? { offer: o.id, line: l.id, units, gold, what: l.what } : null;
        }).filter(Boolean));
    const named = rows.filter((r) => paymentFor(c, [{ what: r.what }]));
    const sum = (list) => list.reduce((n, r) => n + r.gold, 0);
    return [named, rows].find((list) => list.length && sum(list) === c.amount_gold) || null;
}
function purchaseCard(s, content, c, ctx, emit, ev) {
    if (ev.state !== 'verified' || ev.gold !== c.amount_gold || !['unclear', 'will', 'outgoing'].includes(ev.act)) return null;
    const picks = exactPicks(s, c);
    if (!picks) return null;
    const mine = (s.decisions || []).filter((d) => d.kind === 'payment' && d.state === 'needs_confirmation' && d.seller === c.to);
    for (const old of mine) emit({ t: 'decision.closed', d: { id: old.id, status: 'replaced' } });
    const id = `dec.pay.t${s.turn}.${c.seq}`;
    const coin = s.entities.pc.sheet.gold;
    // the lines apart by "; " (a line's own words can hold commas); the card's line names each line's price
    const what = picks.map((p) => unitsText(p.what, p.units)).join('; ');
    const priced = picks.map((p) => `${unitsText(p.what, p.units)} (${formatGold(p.gold)})`).join('; ');
    const source = { message: env(ctx).msg ?? null, seq: c.seq, input_hash: hash32(String(env(ctx).text ?? c.quote ?? '')) };
    emit({ t: 'decision.opened', d: { decision: { id, kind: 'payment', state: 'needs_confirmation', route: 'offer', seller: c.to, at: s.scene.at, amount_gold: c.amount_gold, what,
        picks: picks.map(({ offer, line, units, gold }) => ({ offer, line, units, gold })), turn: s.turn, source } } });
    cardAnswer(ctx, c);
    const after = coin - c.amount_gold;
    return {
        status: 'pending', reason: 'payment_unconfirmed',
        line: `NOT PAID — ${c.for}: his words name ${formatGold(c.amount_gold)} for it, but the engine reads no hand-over of the coin in them. Confirmation card ${id}: buy ${priced} from ${who(s, c.to)} for ${formatGold(c.amount_gold)}, the open offer's own prices. Wallet ${coin} gold → ${after < 0 ? 'not enough coin' : `${after} gold`}. Nothing changed hands. Only the player's own message "#pay ${id}", sent on its own (the card's button), buys exactly this; words do not.`,
        extra: [`OPEN DECISION — Alaric has NOT paid ${who(s, c.to)}; he may offer or reach for the coin, but no coin changes hands in this reply. Narrate no handover of coin.`],
    };
}
/**
 * Nutzertest N2-10 (D3 variant B, ENT-430; N1-TX-41004-T1 #6 "I'll take a flint and tinder kit and a day's road rations —
 * that's 6 gold, right?" I count out the coins.): his acceptance of these lines asked as a question (trade.js
 * PRICE_QUESTION), with the price his plan agrees to exactly their stored total, is unclear consent, not none: a
 * confirmation card for exactly those lines at that price ("#pay <id>" buys them, native_pay.js route "offer", which
 * prices them again). Until N2 a refusal, and the planner's repair for it lost his lines ("his words choose none of
 * them"). No lines of his, another price, a quantity to clarify, a bid, the Guild's or a gate's offer: no card.
 */
function questionCard(s, content, c, o, ctx, emit) {
    if (o.bid || o.canon || o.gate || !c.lines?.length || !Number.isInteger(c.agreed_gold) || c.agreed_gold <= 0) return null;
    if (o.at !== s.scene.at || !present(s, o.seller) || offerAvailability(s, o)) return null;
    const picked = pickLines(o, c.lines, c.qty ?? null);
    if (!picked.picks?.length || picked.gold !== c.agreed_gold) return null;
    const sel = pricePositions(o, picked.picks.map((p) => ({ id: p.line.id, units: p.units })));
    if (sel.error || sel.gold !== c.agreed_gold) return null;
    const mine = (s.decisions || []).filter((d) => d.kind === 'payment' && d.state === 'needs_confirmation' && d.seller === o.seller);
    for (const old of mine) emit({ t: 'decision.closed', d: { id: old.id, status: 'replaced' } });
    const id = `dec.pay.t${s.turn}.${c.seq}`;
    const coin = s.entities.pc.sheet.gold;
    const what = picked.picks.map((p) => unitsText(p.line.what, p.units)).join('; ');
    const priced = picked.picks.map((p) => `${unitsText(p.line.what, p.units)} (${formatGold(p.gold)})`).join('; ');
    const source = { message: env(ctx).msg ?? null, seq: c.seq, input_hash: hash32(String(env(ctx).text ?? c.quote ?? '')) };
    emit({ t: 'decision.opened', d: { decision: { id, kind: 'payment', state: 'needs_confirmation', route: 'offer', seller: o.seller, at: s.scene.at, amount_gold: c.agreed_gold, what,
        picks: picked.picks.map((p) => ({ offer: o.id, line: p.line.id, units: p.units, gold: p.gold })), turn: s.turn, source } } });
    cardAnswer(ctx, c);
    const after = coin - c.agreed_gold;
    return {
        status: 'pending', reason: 'payment_unconfirmed',
        line: `NOT PAID YET — his words ask whether ${what} come to ${formatGold(c.agreed_gold)}: yes, that is the open offer's price. Confirmation card ${id}: buy ${priced} from ${who(s, o.seller)} for ${formatGold(c.agreed_gold)}. Wallet ${coin} gold → ${after < 0 ? 'not enough coin' : `${after} gold`}. Nothing changed hands. Only the player's own message "#pay ${id}", sent on its own (the card's button), buys exactly this; words do not.`,
        extra: [`OPEN DECISION — the seller may confirm the price; Alaric has NOT paid ${who(s, o.seller)} yet, and no coin or goods change hands in this reply. Narrate no handover.`],
    };
}
/**
 * Handel Stufe 1.4/1.9 (Fachplan Handel 11 §3.2 Z3, §4; L14 F1): seine Zusage zu Zeilen, für die die letzte Antwort einen
 * anderen Betrag nannte, bucht nicht. Sie bekommt das Preisschild mit Knopf: eine Kaufkarte (Route "offer") genau dieser
 * Zeilen zum Engine-Preis; "#pay <id>" bzw. der Knopf bucht sie lokal (native_pay.js), sonst verfällt sie mit seiner
 * nächsten Eingabe. Ein zweiter Satz mit derselben Zusage im nächsten Zug bucht, denn dann gilt kein anderer Betrag mehr.
 */
function priceTagCard(s, content, c, o, ctx, emit, z3) {
    if (o.bid || o.canon || o.gate || o.at !== s.scene.at || !present(s, o.seller) || offerAvailability(s, o)) return null;
    const picked = pickLines(o, c.lines, c.qty ?? null);
    if (!picked.picks?.length || picked.clarify || picked.error) return null;
    const sel = pricePositions(o, picked.picks.map((p) => ({ id: p.line.id, units: p.units })));
    if (sel.error || !Number.isInteger(sel.gold) || sel.gold <= 0) return null;
    const mine = (s.decisions || []).filter((d) => d.kind === 'payment' && d.state === 'needs_confirmation' && d.seller === o.seller);
    for (const old of mine) emit({ t: 'decision.closed', d: { id: old.id, status: 'replaced' } });
    const id = `dec.pay.t${s.turn}.${c.seq}`;
    const coin = s.entities.pc.sheet.gold;
    const what = sel.picks.map((p) => unitsText(p.line.what, p.units)).join('; ');
    const source = { message: env(ctx).msg ?? null, seq: c.seq, input_hash: hash32(String(env(ctx).text ?? c.quote ?? '')) };
    emit({ t: 'decision.opened', d: { decision: { id, kind: 'payment', state: 'needs_confirmation', route: 'offer', seller: o.seller, at: s.scene.at, amount_gold: sel.gold, what,
        picks: sel.picks.map((p) => ({ offer: o.id, line: p.line.id, units: p.units, gold: p.gold })), turn: s.turn, source } } });
    cardAnswer(ctx, c);
    const after = coin - sel.gold;
    return {
        status: 'pending', reason: PRICE_TOLD,
        line: `NOT BOUGHT YET — the last reply named ${z3.told.told_gold} gold for ${z3.told.what}; the binding price is the engine's. Price tag card ${id}: buy ${what} from ${who(s, o.seller)} for ${formatGold(sel.gold)}. Wallet ${coin} gold → ${after < 0 ? 'not enough coin' : `${after} gold`}. Nothing changed hands.`,
        extra: [`OPEN DECISION — the price of ${what} is ${formatGold(sel.gold)}, the engine's fixed price, not the ${z3.told.told_gold} gold the story named; Alaric has NOT bought it yet. Narrate no handover of goods or coin.`],
    };
}
/**
 * Nutzertest D1 (variant C, ENT-428): the Guild's registration fee as a confirmation card. Where the registration stays
 * open at a Guild hall in this message – he asks to register without paying, his payment of the fee is unclear (a
 * question, a refusal, a condition, a later time, or a fee nobody named to him yet), or a contract waits for his
 * membership – one card per message binds exactly the canon fee (offer.registration, line l1) at this hall. "#pay <id>"
 * (the card's HUD button) registers him through the booking his own words use (native_pay.js route "registration").
 * The open card closes with the registration (offer.accept closes the decisions of its offer).
 */
function registrationCard(s, content, c, ctx, emit) {
    if (!hallOf(s, s.scene.at) || membership(s)) return null;
    const fee = openRegistration(s, content, emit);
    const open = (s.decisions || []).find((d) => d.kind === 'payment' && d.route === 'registration' && d.state === 'needs_confirmation' && d.turn === s.turn && d.at === s.scene.at);
    if (open) return open.id;
    const id = `dec.pay.t${s.turn}.${c.seq ?? 0}`;
    const source = { message: env(ctx).msg ?? null, seq: c.seq ?? null, input_hash: hash32(String(env(ctx).text ?? c.quote ?? '')) };
    emit({ t: 'decision.opened', d: { decision: { id, kind: 'payment', state: 'needs_confirmation', route: 'registration', seller: 'guild', offer: REGISTRATION_OFFER, at: s.scene.at, amount_gold: fee,
        what: 'Guild registration fee', picks: [{ offer: REGISTRATION_OFFER, line: 'l1', units: 1, gold: fee }], turn: s.turn, source } } });
    return id;
}
/** The narrator's lines while the registration stays open (Nutzertest D1): what is open, the fee, the card; never told as done. */
function registrationOpen(s, content, head, why, id) {
    const fee = feeOf(content);
    return {
        status: 'pending', reason: 'fee',
        line: `${head} — ${why}. The Guild's registration fee is ${formatGold(fee)}, one-time; ${rankCanon(content)}. The clerk may name the fee and wait for his yes; nothing is paid and he is not on the Guild's rolls in this reply.${id ? ` Registration card ${id}: his own clear words in a message of his, or the card's button ("#pay ${id}"), pay exactly this fee and register him.` : ''}`,
        extra: [`OPEN DECISION — Alaric has NOT paid the Guild's registration fee and is NOT registered. Narrate no coin handed over for it, no signing into the rolls, no crystal reading and no Guild plate.`],
    };
}
// Nutzertest D1 (ENT-428): his words for the Guild's fee choose to pay it unless they ask, refuse, set a condition or put it
// off. No list of payment phrases: the planner's payment of the fee is the act, these words only stop it. Read are the
// sentences of his step (its quote, widened to whole sentences) that carry the coin or a word of giving, paying or
// agreeing; one of them free of such a stop is his choice ("20 gold, was it?" I count out 20 gold and slide them across).
// What is unclear gets the registration card (registrationCard), never a booking
const FEE_UNCLEAR = /\?|\b(?:if|unless|whether|maybe|perhaps|might|could|should|not|never|no|nor|later|tomorrow|tonight|someday|eventually)\b|\bwould(?!\s+(?:like|love)\b)|n't\b|\b(?:next|another|some\s+other)\s+time\b|\b(?:when|once|after|until)\s+(?:i|we|he|she|they|you|it)\b|\bthink\s+(?:about|on|it\s+over)\b/i;
const FEE_ACT = /\b(?:pay\w*|paid|here(?:'s|\s+is|\s+are)|take|takes|count\w*|slide\w*|hand\w*|give\w*|gave|put\w*|place\w*|lay\w*|set|push\w*|toss\w*|drop\w*|done|deal|agreed?|yes|fine|settled?|register\w*|sign\w*|join\w*|fee|gold|coins?|silver)\b/i;
function feeWords(text, c) {
    const raw = String(text || '').replace(/[‘’]/g, "'"), q = String(c.quote || '').replace(/[‘’]/g, "'").trim();
    const at = q ? raw.toLowerCase().indexOf(q.toLowerCase()) : -1;
    if (at < 0) return q || raw;
    const start = Math.max(raw.lastIndexOf('.', at - 1), raw.lastIndexOf('!', at - 1), raw.lastIndexOf('?', at - 1)) + 1;
    const rest = raw.slice(at + q.length), end = /[.!?]/.exec(rest);
    return raw.slice(start, at + q.length + (end ? end.index + 1 : rest.length));
}
export function feeConsent(text, c) {
    const sentences = (feeWords(text, c).match(/[^.!?]+[.!?]*/g) || []).map((x) => x.trim()).filter(Boolean);
    const money = String(c.money?.quote || '').toLowerCase();
    const relevant = sentences.filter((x) => FEE_ACT.test(x) || (money && x.toLowerCase().includes(money)));
    return relevant.some((x) => !FEE_UNCLEAR.test(x));
}
// OR282-C03: a share of a recent payout the engine already paid to this payee (party_rewards.js settledShares): the card says
// so; a payment to them stays possible, as an additional one of his own
const settledNote = (s, content, to) => settledShares(s, { who: to }).map((x) => ` ${who(s, x.who)}'s share of "${x.title}" (${formatGold(x.paid)}) was already paid by the engine at its turn-in; this card would be an additional payment.`).join('');

/** Materialise outgoing sheet units once; a returned object keeps this physical identity. */
function transferTemplate(s, o, to, n, seq, ctx, emit, envx, { drop = false } = {}) {
    const base = `obj.t${env(ctx).msg}.${slug(o.name)}`;
    let id = base;
    const delivery = envx?.c && rulesetOf(s) >= 2;
    if (delivery) for (let i = 2; s.objects[id]; i++) id = `${base}_${i}`;
    const provenance = delivery ? cargoProvenance(s, o, { objectId: id, qty: n }) : {};
    emit({ t: 'item.changed', d: { id: 'pc', item: o.template, qty: -n, why: drop ? 'dropped' : `given to ${who(s, to.entity)}` } });
    emit({ t: 'object.created', d: { object: {
        id, name: o.name, kind: 'item', stack: n > 1, qty: n, unit: null, holder: to,
        ...provenance, marks: [], for_quests: [],
        source: { turn: s.turn, how: drop ? 'dropped' : 'given', item: o.template },
    } } });
    if (envx?.c) bookDelivery(s, emit, o, to, n, seq, { drop, objectId: id });
}

/** Minutes until a named time of day (next occurrence), or the fixed allowance for "done". */
export function untilMinutes(content, s, until) {
    const t = content.rules.time;
    if (until === 'done') return t.done_min;
    const target = t.until[until];
    if (target === undefined) return t.default_cap_min;
    const now = s.clock.minute % 1440;
    return target > now ? target - now : target + 1440 - now;
}

/**
 * Prototype C (setting 'planner', src/v4/planner.js): the minutes the engine books for an activity, or null when he
 * names neither a duration nor an end. A duration he names is the duration; an end he names runs to it (over
 * midnight). Without either, rest and sleep are a question (the activity handler), anything else is the story's as in A.
 */
/** The steps that wait for a confirmed arrival when a GO of the same message comes first (the "arrival pending" rule). */
export const AFTER_TRAVEL_TYPES = Object.freeze(['activity', 'attempt', 'take', 'use', 'buy', 'offer.accept', 'sell', 'pay', 'equip', 'unequip']);

export function engineMinutes(content, s, c) {
    const t = content.rules.time;
    if (Number.isInteger(c.minutes) && c.minutes > 0) return c.minutes;
    if (c.until && c.until !== 'done' && t.until[c.until] !== undefined) return untilMinutes(content, s, c.until);
    return null;
}

/** Recover whole MP from a confirmed travel segment; keep the unspent numerator. */
export { travelManaEvent };

/**
 * Prototype C: natural recovery for booked rest or sleep. Per hour, a share of each maximum (rules.recovery), rounded
 * down, never above the maximum; no minutes, no recovery. Returns the resource.changed events and their lines.
 */
export function recoveryEvents(s, content, minutes, why, id = 'pc') {
    const sheet = s.entities[id].sheet;
    const dv = deriveCharacter(sheet, content);
    const max = { hp: dv.maxHp, mp: dv.maxMp, sta: dv.maxSta };
    const pct = content.rules.recovery.per_hour_pct;
    const events = [];
    const parts = [];
    for (const r of ['hp', 'mp', 'sta']) {
        const now = Number(sheet[r] ?? 0);
        const gain = Math.min(Math.floor((max[r] * pct[r] * minutes) / 6000), Math.max(0, max[r] - now));
        if (gain > 0) {
            events.push({ t: 'resource.changed', d: { id, resource: r, value: now + gain, ...fullMana(sheet,r,now+gain,max.mp,max.sta), why } });
            parts.push(`${r.toUpperCase()} ${now}→${now + gain}/${max[r]}`);
        }
    }
    return { events, text: parts.length ? parts.join(', ') : 'nothing to recover (HP, MP and STA are full)' };
}

function questLine(q) {
    return `"${q.title}"`;
}

/**
 * The Guild hall a message means by "the guild" without naming a town: the hall of the settlement he is in; else the
 * branch of his active Guild contracts (one); else the branch he registered at.
 */
function guildHallMeant(s) {
    const here = settlementOf(s, s.scene.at);
    // 4.3.0-c.6.6.3: a village without a branch (Hollow Ford) means the hall of his contracts, not none
    if (here && hallOfSettlement(s, here)) return hallOfSettlement(s, here);
    const branches = [...new Set(contracts(s).filter((q) => q.status === 'active').map((q) => q.source?.branch).filter(Boolean))];
    const town = branches.length === 1 ? branches[0] : membership(s)?.branch || null;
    return town ? hallOfSettlement(s, town) : null;
}

/** The one contract a turn-in or acceptance without a name can mean, or a question. */
function pickQuest(s, ref, statuses, kind = null) {
    if (typeof ref === 'string') return { q: s.quests[ref] && questVisible(s, s.quests[ref]) ? s.quests[ref] : null };
    const pool = Object.values(s.quests).filter(q => questVisible(s, q)).filter((q) => statuses.includes(q.status) && (!kind || q.kind === kind));
    if (ref && typeof ref === 'object' && typeof ref.new === 'string') {
        const hit = pool.filter((q) => normText(q.title) === normText(ref.new));
        return hit.length === 1 ? { q: hit[0] } : { q: null, unknown: ref.new };
    }
    if (pool.length === 1) return { q: pool[0] };
    return { q: null, clarify: pool.map((q) => q.title) };
}

/**
 * The Guild hall an earlier GO of this message leads to. He is not there yet (the reply decides whether he arrives), so
 * what is done at its desk waits for the arrival: a conditional the world applier books there (src/v4/world.js).
 */
// Arch-P3/4 fix (§13.4.2, §13.4.3): a GO to a Guild hall not known yet is found nearby (go.nearby), yet still the way his
// hand-over waits for: a guild candidate counts here, so the turn-in stays a conditional the World settles (candidateHallReached)
const hallAhead = (ctx, c, candidate = false) => ctx.auth.gos.filter((g) => !g.booked && (!g.nearby || (candidate && g.guild_candidate))
    && (g.hall || (candidate && g.guild_candidate)) && g.seq < c.seq).at(-1) || null;

/** .281 Etappe 12 Teil C (D1a; Fachplan D §8.3): the desk's words for a reached partial tier he has not chosen to settle. */
const partialOption = (o, content) => `The clerk names his option: its partial tier "${o.name}" is reached; settled at his explicit choice it pays ${formatGold(o.pay_gold)} and ${o.xp} Quest XP and ends the contract as partially fulfilled (no full payout, no item, no promotion credit).`;
/**
 * AP-02 (.300, Ivo I348: "I hand Serra the three parcels … to complete Provisions for the road" gave them away before the
 * desk checked the contract, which then counted 0/3): at a Guild desk, a GIVE of a thing the desk's hand-over of a contract
 * turned in in this same message takes is that turn-in's hand-over. Nothing changes hands by the GIVE: the turn-in hands it
 * over once the Guild accepts the contract, and a refused turn-in leaves it his. Any other GIVE stays as it was (null).
 * Review of .300 (GPT): only a GIVE to the desk is that hand-over, by the rule of Guild fees: no recipient, the desk's
 * words ("the clerk", "the man at the desk") or a present person of the desk (deskStaff). A GIVE to anyone else, a gift
 * (independentPayment) and what the desk does not take stay ordinary GIVEs in their own order: one before the turn-in
 * leaves his hands first, and the desk counts what is left; one after it gives of what the turn-in left him.
 */
const toDesk = (s, c) => !c.to || (typeof c.to === 'string'
    ? present(s, c.to) && deskStaff(s, c.to)
    : DESK_TAKER.test(String(c.to?.new || '').toLowerCase().replace(/[‘’]/g, "'").trim()));
function deskHandover(s, content, c, ctx, o) {
    if (!o || !hallOf(s, s.scene.at) || !toDesk(s, c) || independentPayment(c)) return null;
    for (const k of (env(ctx).commands || []).filter((x) => x !== c && x.type === 'quest.turn_in')) {
        const q = pickQuest(s, k.quest, ['active', 'completed'], 'guild_contract').q;
        if (!q) continue;
        const earlier = (k.seq ?? 0) < (c.seq ?? 0);
        if (earlier && (ctx.booked.handed || []).some((x) => x.id === o.id && x.quest === q.id))
            return { status: 'resolved', line: `GIVES — ${o.name}: handed over to the Guild with the turn-in of ${questLine(q)} above; nothing more changes hands.` };
        if (o.holder?.entity !== 'pc') continue;
        // Handel Stufe 0.5 (Fachplan Handel 11 §3.3, B07 F1): Übergabe und Abgabe sind ein Akt, auch wenn der Schalter die
        // Sache für den Vertrag nicht zählt (ein Vertrag ohne Warenklasse, ein anderer Name): scheitert die Abgabe, bleibt
        // die Sache seine; vor der Abgabe wartet die Übergabe auf sie. Nach einer angenommenen Abgabe ist sie gewöhnlich
        if (!isV2(q) || !deskTakes(s, content, q, o.id)) {
            // nur was an diesen Vertrag gebunden ist (seine Sache, oder was sein Ziel nennt); anderes bleibt eine gewöhnliche
            // Übergabe in ihrer Reihenfolge (Review .300)
            if (!(o.for_quests || []).includes(q.id) && !(q.objectives || []).some((ob) => ['SUPPLY', 'DELIVER', 'GIVE', 'RECOVER'].includes(ob.block || ob.verb) && namedFor(content, ob, o))) continue;
            const done = earlier ? ctx.resolutions.find((r) => r.seq === k.seq) : null;
            if (earlier ? !done || done.status !== 'refused' || done.reason === 'already_completed' : q.status !== 'active') continue;
            if (!earlier) return { status: 'resolved', line: `GIVES — ${o.name}: laid on the Guild desk with the turn-in of ${questLine(q)} below; only what the Guild takes for the contract changes hands, and only if it accepts the turn-in. Anything else, and everything if the turn-in is refused, stays his.` };
            return { status: 'refused', reason: 'turn-in refused', line: `NOT GIVEN — ${o.name} went with the turn-in of ${questLine(q)}, which the desk refused above: he keeps it.` };
        }
        if (earlier) return { status: 'refused', reason: 'turn-in refused', line: `NOT GIVEN — ${o.name} was for ${questLine(q)}, whose turn-in the desk refused above: he keeps it.` };
        return { status: 'resolved', line: `GIVES — ${o.name}: laid on the Guild desk for ${questLine(q)}; the turn-in below makes the hand-over of what the contract takes, and anything more stays his. It changes hands only if the Guild accepts the contract; if the desk refuses it, he keeps it.` };
    }
    return null;
}

/** What he hands over at the settlement of a contract v2: the things of the tier it is settled by (Teil C: also its partial tier). */
function settledHandover(s, content, q, partial) {
    const st = contractSettlement(s, content, q, { partial });
    // AP-02 (.300): a SUPPLY of a goods class names the things the desk takes for it (their own names), not its word
    const goods = (q.objectives || []).filter((o) => o.block === 'SUPPLY' && o.goods);
    if (st.ok && st.mode === 'v2_full' && goods.length && st.consume.length)
        return ` He hands over ${st.consume.map((x) => `${s.objects[x.id]?.name}${(x.qty ?? 1) > 1 ? ` ×${x.qty}` : ''}`).join(', ')} as ${goods.map((o) => `${o.qty} × ${o.what}`).join(', ')}; the Guild takes it for its client.`;
    if (!st.ok || st.mode === 'v2_full') return handoverTerms(q, content);
    const names = st.consume.map((x) => s.objects[x.id]?.name).filter(Boolean);
    return names.length ? ` He hands over ${names.join(', ')}; the Guild takes it for its client.` : ' The slip shows the partial tier reached; nothing is handed over.';
}

/** Prototype C: giving up a Guild contract (quest.abandon on the planner path). No payout, Quest XP or completion. */
function abandonGuild(s, content, q, c, ctx, emit) {
    const slip = Object.values(s.objects).find((o) => (o.for_quests || []).includes(q.id) && o.holder?.entity === 'pc' && o.kind === 'document');
    const desk = !!hallOf(s, s.scene.at);
    // the slip of a contract no longer active goes back with give (src/v4/planner.js CONTRACT_RULES), never a quest command
    if (q.status !== 'active') return { status: 'refused', reason: `the contract is ${q.status}`, line: `NOTHING TO DO — ${questLine(q)} is ${q.status}.` };
    // .281 Etappe 12 Teil C (D1a; Fachplan D §8.3, ENT-120 O4-C): giving up settles nothing, also with a partial tier
    // reached; the line names that tier and its amount, which only his explicit choice to settle it would have paid
    const tier = isV2(q) && q.tiers?.partial && goalState(s, content, q).partial
        ? ` Its partial tier "${q.tiers.partial.name}" was reached but is not settled: giving up pays nothing (settling the tier, ${formatGold(q.settle?.partial?.pay_gold ?? 0)}, would have been his explicit choice at a Guild desk).` : '';
    // ENT-120 O4-C: a clearly stated combined wish in one message (settle the partial tier and be done with the contract):
    // the settlement he chose (quest.turn_in with its typed field partial) ends the contract; the giving up is part of it
    // and books nothing of its own, where the tier can be settled now (else he gives it up as asked, unpaid)
    // .281 Gegenreview 2: "now" is where that turn-in of this message can settle it: at the Guild desk he stands at, or on
    // arriving at the hall an earlier GO of the message leads to (the turn-in's own condition, quest.turn_in below); away
    // from both the turn-in is refused, and the giving up he asked for is booked as such, unpaid
    const settling = isV2(q) ? (ctx.env?.commands || []).find((k) => k !== c && k.type === 'quest.turn_in' && k.partial === true && k.quest === q.id) : null;
    // (the turn-in's own choice: at the desk at once, unless the message first takes him away and back to a hall)
    const waits = !settling ? false : desk ? openGos(ctx).some((g) => g.seq < settling.seq && !g.hall) && !!hallAhead(ctx, settling)
        : !!hallAhead(ctx, settling, rulesetOf(s) >= 2);
    if (settling && (desk || waits) && contractSettlement(s, content, q, { partial: true }).ok)
        return { status: 'resolved', line: `GIVES UP — ${questLine(q)}: part of settling its partial tier in this message; nothing is given up on its own.${waits ? ' Both wait for his arrival at the Guild hall: if the reply does not reach it, nothing is settled and nothing is given up.' : ''}` };
    if (desk) {
        abandonContract(s, q, emit, { step: c.seq, desk: true });
        return { status: 'resolved', line: `GIVES UP — ${questLine(q)} at the Guild desk: the clerk strikes it from the ledger${slip ? ' and takes back its contract slip' : ''}. No payout, no Quest XP, not completed.${tier}` };
    }
    const go = hallAhead(ctx, c);
    if (go) {
        ctx.conditionals.push({ seq: c.seq, kind: 'abandon', quest: q.id, condition: 'arrive_guild_hall', hall: go.to });
        return { status: 'conditional', condition: 'arrive_guild_hall', line: `GIVES UP, when he reaches the Guild hall — ${questLine(q)}: the clerk strikes it from the ledger${slip ? ' and takes back its contract slip' : ''}. No payout, no Quest XP, not completed.${tier} If the reply does not reach the hall, nothing is given up.` };
    }
    abandonContract(s, q, emit, { step: c.seq, desk: false });
    return { status: 'resolved', line: `GIVES UP — ${questLine(q)}. No payout, no Quest XP.${tier}${slip ? ' Its contract slip stays with him until he hands it back at a Guild hall.' : ''}` };
}

// ------------------------------------------------------------------------------------------------ the road (Patch 5)
/**
 * Patch 5: whom a quest journey under way takes along on a GO or a "continue": its charge, while he or she is with him
 * (an escort is not left at the roadside because the extractor did not list the charge again). Nobody else.
 */
const travelsAlone = c => /\b(?:alone|on my own|by myself)\b/i.test(c.quote || '');
// Fachplan Reise/Ort/Szene §7.2 (E3): whether he goes alone is the planner's field (go.alone); the words of his message stay
// the fallback until E4b (an adapter never wins back what the planner said: alone false is not alone)
const goesAlone = c => (typeof c?.alone === 'boolean' ? c.alone : travelsAlone(c));

function companionOf(s, envx, alone = false) {
    if (!envx?.c) return {};
    const ready = journeyReady(s, { c: !!envx?.c });
    // .281 (ENT-313): going alone, his followers stay (stepCompany); the journey's charge is no follower and still goes
    const ids = alone ? [] : following(s).map(m => m.who);
    if (ready?.companion && s.quests[ready.id]?.journey && present(s,ready.companion) && !['wait','left'].includes(s.party?.members[ready.companion]?.mode)) ids.push(ready.companion);
    return ids.length ? { with:[...new Set(ids)], along:true } : {};
}

/**
 * Patch 5: one leg of a journey beyond his settlement (a known place elsewhere, a goal, a quest's journey). The road is
 * no spawn table: the engine decides only whether this leg may bring one concrete interruption (rules.travel
 * leg_event_pct, drawn from the campaign seed and the turn, so a swipe or a replay draws the same, and no die of the
 * fight is used up), never what it is; the story makes it fit the land, its creatures and people as the world has them.
 * Those of an interruption still here are still here: nothing new meets him while they are (no interruption made again
 * with each message). auth.road: 'open' | 'quiet'; on a quiet leg nobody the reply introduces turns on him (world.js).
 */
function roadLine(s, content, c, ctx, go) {
    if (!ctx.auth.c) return;
    const goWith = new Set(go.with || []);
    const held = s.scene.present.filter((id) => id !== 'pc' && !goWith.has(id) && s.entities[id] && s.entities[id].status !== 'dead'
        && (s.entities[id].kind === 'creature' ? s.entities[id].threat !== false : (s.scene.threats || []).includes(id)));
    const pct = content.rules.travel?.leg_event_pct ?? 0;
    const roll = parseInt(hash32(`${s.meta?.seed ?? ''}|${s.turn}|${s.clock.minute}|${c.seq}|road`), 16) % 100;
    ctx.auth.road = !held.length && roll < pct ? 'open' : 'quiet';
    const toward = go.to ? placeName(s, go.to) : go.journey || go.name;
    (ctx.roadLines ||= new Map()).set(go, ctx.extra.length);
    if (held.length) ctx.extra.push(`THE ROAD — ${held.map((id) => sceneHandle(s, content, id)).join(', ')} ${held.length > 1 ? 'are' : 'is'} still here as he goes on toward ${toward}: the story shows how they take it; nothing new meets him on this leg.`);
    else if (ctx.auth.road === 'open') ctx.extra.push(`THE ROAD — this leg toward ${toward} may (not must) bring ONE concrete interruption that fits the land he crosses and the hour: people or creatures of this land, an obstacle on the way, a meeting. It stops the travel where it happens, short of where he is going; what he does about it (fight, pay, talk, flee, another way) is his decision, not the story's. Scenery, weather and far-off signs are atmosphere, not interruptions.`);
    else ctx.extra.push(`THE ROAD — this leg toward ${toward} is uneventful: no ambush, attack or obstacle meets him on it. Scenery, weather, far-off animals and harmless travellers are atmosphere; carry the travel forward until he arrives or the day's travel ends, and leave every choice about it to him.`);
}

/**
 * PULSE package A (src/v4/pulse.js): in a ruleset-2 planner campaign an authorized leg is an exposure of the turn's one
 * window (decided after all handlers, never per leg); older campaigns keep Patch 5's own roll (roadLine).
 */
function roadLeg(s, content, c, ctx, go, emit = null) {
    // .278 B1 (1A): the leg's window is decided now, before the later steps of the message (a halt refuses them)
    if (ctx.pulse) return emit ? pulseClaimLeg(s, content, ctx, emit, c, go, ctx.env?.commands || []) : (pulseLeg(ctx, c, go, s), null);
    roadLine(s, content, c, ctx, go);
    return null;
}
/**
 * .280 (Fable F7, ENT-313, W12) and .281 (GPT-280-01): one rule for every step he walks, the GO, its way back, a
 * continued journey and the walk to a Dungeon's gate: who follows him and is here goes with him, unless he goes alone;
 * who waits, left or is away is not following. Into a Dungeon past its gate, or on within it (.277 K1.4), the group its
 * gate counts (entryCompany: his companions here who follow him). The step stores it (go.followers, go.solo); the
 * World reads it at the arrival and at a halt or a passing event on the way (world.js arrive).
 */
function stepCompany(s, go, c, envx) {
    if (!envx?.c || rulesetOf(s) < 2) return;
    const followers = following(s).filter(m => m.standard || m.duty).map(m=>m.who);
    if ((['local','travel','continue'].includes(go.mode) || (go.mode==='dungeon' && go.enter?.gate)) && followers.length) {
        go.followers=followers;
        go.solo=goesAlone(c);
    }
    if (go.mode==='dungeon' && !go.enter?.gate) {
        const company = entryCompany(s, { c: !!envx?.c });
        if (company.length) { go.followers = company; go.solo = goesAlone(c); }
    }
}
// Arch-Paket 3 (§13.4.2): the steps of his message that need him at the place of the way before them (coupled travel)
export const COUPLED_STEPS = Object.freeze(['pay', 'buy', 'sell', 'offer.accept', 'take', 'give', 'quest.accept', 'quest.turn_in', 'quest.abandon', 'board.read', 'guild.register', 'guild.promote']);
/** The first step of his message after way `c` and before his next way that needs him at its place, or null. */
function coupledStep(ctx, c) {
    const later = (ctx.env?.commands || []).filter((x) => (x.seq ?? 0) > (c.seq ?? 0)).sort((a, b) => (a.seq ?? 0) - (b.seq ?? 0));
    for (const x of later) {
        if (['go', 'journey.continue'].includes(x.type)) return null;
        if (COUPLED_STEPS.includes(x.type)) return x;
    }
    return null;
}
/** Arch-Paket 3 (§13.4.2): the arrival of a coupled way, booked before the story: the move, its travel time, the way booked. */
function bookCoupledWay(s, content, ctx, go, emit) {
    const from = s.scene.at;
    const party = go.solo ? [] : [...new Set([...(go.followers || []), ...(go.with || [])])].filter((id) => present(s, id));
    // Arch-P5 fix (GPT-P34-02/-03): the booked arrival is his (and his party's); whom his steps there need is not
    // made present by where the record last saw them (entity.at) or where they belong: presence is the story's
    // (PEOPLE OF, the reply's person lines). Each step there keeps its own checks; a hand-over to one not yet in
    // sight waits for them (give: hand_over)
    const floor = arrivalFloor(s, content, from, go.to);
    for (const e of arrivalEvents(s, content, { to: go.to, party, from })) emit(e);
    for (const e of travelTimeEvents(s, content, floor, ['pc', ...party])) emit(e);
    ctx.auth.booked_min = (ctx.auth.booked_min || 0) + floor;
    ctx.auth.timeCap = Math.max(ctx.auth.timeCap, ctx.auth.booked_min);
    // Arch-P5 fix: the way's own share of booked_min (world.js wayUsed: an activity's answered minutes stand beside it)
    go.booked_min = floor;
    go.booked = true;
}
const coupledLine = (s, go, name, seq, only = '') => `GOES — to ${name}: he arrives at ${placeName(s, go.to)} (booked), then the steps there follow (step ${seq}). Tell the way briefly; do not stop him before ${placeName(s, go.to)}.${only}`;
/** Arch-P3/4 fix (§13.5): the one known person a step's {new: name} names by name (identity.js resolvePersonRef), or null. */
function knownPersonNamed(s, v) {
    if (typeof v?.new !== 'string' || !v.new.trim()) return null;
    const r = resolvePersonRef(s, v.new);
    return r.existing && s.entities[r.existing]?.kind === 'npc' ? r.existing : null;
}
/** Arch-Paket 3: the ways of the message the World still decides (not booked at command time, not a place found nearby). */
const openGos = (ctx) => ctx.auth.gos.filter((g) => !g.booked && !g.nearby);
/**
 * Korrekturrunde 1 (K1-01; Fachplan §13.4.2, last paragraph; §14 no. 2): a way of his message that goes only with someone of
 * no party of his leading him (guide), or only after something he waits for (after), is an open journey. Its arrival is the
 * story's (by default), but nothing at its end that builds on it is done in advance: every later step of the message that
 * needs him at that place (COUPLED_STEPS, AFTER_TRAVEL_TYPES, a further way or an invitation there) stays NOT DONE, his own
 * decision of the next turn – also when the reply shows the one he follows arrive with him. One path for every such step.
 */
const DEPENDENT_STEPS = new Set([...COUPLED_STEPS, ...AFTER_TRAVEL_TYPES, 'go', 'journey.continue']);
const conditionalWay = (s, g) => !g.booked && (!!g.after || (!!g.guide && !following(s).some((m) => m.who === g.guide)));
function waitingWay(s, ctx, c) {
    return ctx.auth.gos.find((g) => (g.seq ?? 0) < (c.seq ?? 0) && conditionalWay(s, g)) || null;
}
function wayConditionText(s, g) {
    const terms = [g.guide ? `only with ${entityLabel(s, g.guide)} leading him` : null, g.after ? `only after ${g.after}` : null].filter(Boolean);
    return terms.join(' and ');
}
const HALTED = (name) => ` On the way something stops him (THE ROAD below): ${name} is not reached in this reply, and nothing of his later steps happens.`;

// ------------------------------------------------------------------------------------------------ handlers
// Each handler: (s, content, c, ctx, emit, env) -> {status, reason?, line?, extra?, cap?, condition?}
const SELLING = /\b(?:sell\w*|sold)\b/i;
const PART_ONLY = /\b(?:only|just|except|but not|apart from|keep(?:ing)? (?:the|my|back))\b/i;
const BUYING = /\b(?:buy\w*|bought|purchas\w*|pay(?:s|ing)?|paid)\b/i;
const independentPayment = c => /\b(?:as an? |extra )(?:tip|donation|gift)\b/i.test(c.quote || '')
    || /^(?:an? )?(?:tip|donation|gift)(?: for .*)?$/i.test(c.for || '');
// Paket 1B (b): recipient words he chose for an institution's fee name its desk – a pronoun, its clerk, registrar or
// scribe, the one at its desk or counter, the Guild – or the payee by own name or label, and no other present person.
// Someone of the desk ("the clerk's assistant", "the assistant of the clerk") or another person ("the porter") is not it.
const DESK_TAKER = /^(?:him|her|them|you|(?:the\s+)?(?:[a-z-]+\s+){0,2}(?:clerk|registrar|scribe|desk|counter|guild)|.+\s(?:at|behind)\s+the\s+(?:desk|counter))$/;
function deskTaker(s, c, text) {
    const plain = (t) => String(t || '').toLowerCase().replace(/[‘’]/g, "'").replace(/^the\s+/, '').split(',')[0].trim();
    const own = String(text || '').toLowerCase().replace(/[‘’]/g, "'").replace(/\bguild's\b/g, 'guild');
    const norm = (t) => String(t || '').toLowerCase().replace(/[‘’]/g, "'").replace(/\bguild's\b/g, 'guild').trim();
    // words that are not his (the planner's own) name no recipient of his: who takes the fee stays a detail of the story.
    // Paket 2, GPT-P1-02: where the planner gave none (or none of his), the recipient his own payment words name binds
    // all the same (finance_evidence.namedRecipient; party_words of an acceptance are such words too)
    const given = [c.recipient_quote, c.party_words].map(norm).find((w) => w && own.includes(w));
    const words = given || norm(namedRecipient(text, c, presentNames(s)));
    if (!words) return true;
    const names = (id) => (s.entities[id] ? [entityLabel(s, id), s.entities[id].name, s.entities[id].known_name] : []).map(plain).filter(Boolean);
    const others = presentNames(s).filter((p) => p.id !== c.to).flatMap((p) => p.names.map(plain));
    if (others.includes(plain(words))) return false;
    // Paket 2, GPT-P1-02: a person he names (or points at) takes the fee for the Guild only when present and of its desk
    if (names(c.to).includes(plain(words)) || /^(?:him|her|them|you)$/.test(plain(words))) return !s.entities[c.to] || (present(s, c.to) && deskStaff(s, c.to));
    if (/'s\b|\bof\s+(?:the|his|her)\b/.test(words) || !DESK_TAKER.test(words)) return false;
    // GPT-P2-01/-02 (review of Paket 2): the desk's plain role ("the clerk", "the Guild clerk", "the man at the desk") is
    // the Guild; a role he narrows by his own words ("the senior clerk", "the head registrar") is a recipient condition
    // of his and binds as a name does: the one who takes the coin must be that one, here and of the desk
    const role = /^(?:the\s+)?((?:[a-z-]+\s+){0,2})(?:clerk|registrar|scribe|desk|counter|guild)$/.exec(plain(words));
    const narrowed = (role?.[1] || '').split(/\s+/).filter((w) => w && !/^(?:guild|desk|counter|registration|front|the)$/.test(w));
    if (!narrowed.length) return true;
    const told = deskText(s, c.to);
    return !!s.entities[c.to] && present(s, c.to) && deskStaff(s, c.to) && narrowed.every((w) => new RegExp(`\\b${w.replace(/[^a-z-]/g, '')}\\b`).test(told));
}
// Paket 2, GPT-P1-02: one who works the Guild's desk by what the story told of them (a clerk, registrar or scribe, one at
// its desk or counter, of the Guild): their label, name, look or traits. No resolution of other people
const DESK_STAFF = /\b(?:clerk|registrar|scribe|guild\w*|desk|counter|quartermaster|steward)\b/i;
const deskText = (s, id) => { const e = s.entities[id]; return e ? [entityLabel(s, id), e.name, e.known_name, e.template, ...(Array.isArray(e.descriptors) ? e.descriptors : []), e.traits].filter((x) => typeof x === 'string').join(' ').toLowerCase() : ''; };
const deskStaff = (s, id) => !!s.entities[id] && DESK_STAFF.test(deskText(s, id));
// A missing optional `for` must not erase an explicit purpose in the player's own payment clause.
function registrationPaymentWords(c, text = '') {
    let quote = String(c.quote || '').trim();
    const raw = String(text || ''), at = quote ? raw.toLowerCase().indexOf(quote.toLowerCase()) : -1;
    if (at >= 0) {
        const tail = raw.slice(at + quote.length);
        // Only the immediately following purpose belongs to a shortened quote; never scan another action's words.
        if (/^[\s,]*(?:for|towards?|to)\b/i.test(tail)) quote += tail.split(/[.;!?]|\bthen\b/i)[0];
    }
    quote = quote.split(/[.;!?]|\b(?:then|ask(?:s|ing)?)\b/i)[0];
    return /\b(?:for|towards?|to (?:finish|complete|finali[sz]e))\s+(?:(?:my|the|our|guild)\s+){0,3}(?:registration|membership)\b|\bto (?:register|join the guild)\b/i.test(quote);
}
function expirePurchaseRequest(s, c, emit, seller = null) {
    const request = {kind:'purchase', what:c.what, seller:c.from || null, at:s.scene.at, qty:c.qty || null};
    for (const d of s.decisions.filter(d => samePurchaseRequest(d, request, seller))) emit({t:'decision.closed', d:{id:d.id, status:'expired'}});
}
function paymentFor(c, lines) {
    if (independentPayment(c)) return false;
    const wanted = keyWords(c.for || '').filter(w => !numbersIn(w).size && !['fit', 'fitted', 'now', 'pair', 'payment'].includes(w));
    const goods = new Set(keyWords(lines.map(l => l.what).join(' ')));
    const overlap = wanted.filter(w => goods.has(w)).length;
    return !!overlap && (overlap === wanted.length || overlap >= 3);
}

/**
 * Prototype C (4.3.0-c.6.6.5): the bid an offer stored the wrong way round makes, when its lines name things Alaric
 * holds by every word of their names (species and material, "venom sacs" for "F-Rank Mudwyrm Venom Sac"), with the
 * number written before them or else all he holds of each; null when they name none of his things.
 */
function bidOfOffer(s, o) {
    const text = o.lines.map((l) => l.what).join(' ; ');
    const said = new Set(keyWords(text));
    const lines = [];
    for (const x of heldBy(s, 'pc').filter((h) => !h.id.startsWith('obj.slip.') && h.id !== 'obj.guild_plate' && !(h.for_quests || []).length)) {
        const words = keyWords(x.name);
        if (!words.length || !words.every((w) => said.has(w))) continue;
        const last = words.at(-1);
        const n = normText(text).match(new RegExp(`\\b(\\d+)\\s+(?:[a-z-]+\\s+){0,3}?${last}`));
        const qty = Math.min(n ? Number(n[1]) : (x.qty ?? 1), x.qty ?? 1);
        lines.push({ id: `l${lines.length + 1}`, what: x.name, kind: 'goods', service: null, object: x.id, qty, price_gold: null });
    }
    return lines.length ? { lines, price_gold: pickLines(o).gold ?? 0 } : null;
}

/**
 * Prototype C (4.3.0-c.6.6.5): Alaric accepts a buyer's bid for things he holds: one sale of exactly the things and
 * units of the bid (or the lines he names, when each has its own price), for exactly its price (src/v4/trade.js). A bid
 * whose things he no longer holds is void (nothing changes hands, never a negative stock); a part of a lot priced only
 * whole is a question for the buyer, not a sale.
 */
function acceptBid(s, content, c, ctx, emit, o) {
    if (!present(s, o.seller)) return { status: 'refused', reason: 'the buyer is not here', line: `CANNOT SELL — ${who(s, o.seller)} is not here.` };
    const terms = tradeTermsWhy(o);
    if (terms) return { status: 'refused', reason: 'not binding', line: `NOT SOLD — ${terms}. Nothing changes hands.` };
    // a bid priced only for the whole lot is accepted whole unless he holds part of it back in words ("only the
    // fangs", "but I keep the sacs"): the line ids a planner copies along are no choice of his (live: lines ["l1"])
    const priced = (o.lines || []).every((l) => Number.isInteger(l.price_gold));
    let ids = (priced || PART_ONLY.test(c.quote || '')) && Array.isArray(c.lines) && c.lines.length ? c.lines : null;
    // User30 .289 GPT-U30-01 ("Deal, but I keep the bones" to one price for the fangs, pelts and bones sold the bones with
    // them, wherever no positions came along): what his words keep back is never sold, the goods after "only" are his
    // choice, and fewer units than a line holds ("only five of the fangs", or the step's number for its one line) are a
    // part of the lot. A part of a lot priced only whole is a question for the buyer (bidSale), never a sale of all of it
    let positions = null;
    if (!c.hudTrade) {
        const words = bidPart(c.quote || '', o.lines || []);
        if (words.kept.length) ids = (ids ? o.lines.filter((l) => ids.includes(l.id)) : o.lines).filter((l) => !words.kept.includes(l)).map((l) => l.id);
        else if (!ids && words.only.length && words.only.length < o.lines.length) ids = words.only.map((l) => l.id);
        if (ids && !ids.length) return { status: 'refused', reason: 'nothing to sell', line: `NOT SOLD — his words keep back all of ${bidText(o.lines)}; nothing is sold under ${who(s, o.seller)}'s bid. Nothing changes hands.` };
        const sold = ids ? o.lines.filter((l) => ids.includes(l.id)) : o.lines;
        if (sold.length === 1 && Number.isInteger(c.qty) && c.qty > 0 && c.qty < (sold[0].qty ?? 1) && !words.units.has(sold[0].id)) words.units.set(sold[0].id, c.qty);
        if (sold.length && sold.length === (ids || sold.map((l) => l.id)).length && sold.some((l) => words.units.has(l.id)))
            positions = sold.map((l) => ({ id: l.id, units: words.units.get(l.id) ?? l.qty }));
    }
    const sale = bidSale(s, o, positions ? null : ids, c.hudTrade?.rows ?? positions);
    if (sale.error) {
        if (sale.stale) emit({ t: 'offer.closed', d: { id: o.id, status: 'expired' } });
        return { status: 'refused', reason: sale.stale ? 'no longer held' : 'part of a lot', line: `NOT SOLD — ${sale.error}. Nothing changes hands; the buyer may name a new price.` };
    }
    const what = bidText(sale.lines);
    const booked = bookSale(s, emit, { offer: o, items: sale.lines.map((l) => ({ ref: l.object, units: l.qty, splitId: `${l.object}_t${s.turn}` })), buyer: o.seller, gold: sale.gold, what,
        floor: Number.isInteger(c.min_gold) ? c.min_gold : null });
    if (booked.error) return { status: 'refused', reason: booked.error, line: `NOT SOLD — ${booked.error}.` };
    ctx.soldInBid = new Set([...(ctx.soldInBid || []), ...sale.lines.map((l) => l.object)]);
    // the buyer paid him exactly the price: coin from her in the reply is this coin, never a gift (world.js coin.gift)
    ctx.booked.sellers.push(o.seller);
    // .281 GR1 (ENT-354): the status belongs to each position of a bid as of an offer (trade.js closeLines): the lines he
    // sold are settled, a position priced on its own that he did not sell stays open; the whole lot closes the bid
    closeLines(s, emit, o.id, sale.lines.map((l) => l.id), 'accepted');
    for (const d of s.decisions.filter((x) => x.kind === 'sale' && sale.lines.some((l) => l.object === x.object))) emit({ t: 'decision.closed', d: { id: d.id, status: 'sold' } });
    return { status: 'resolved', line: `SELLS — ${what} to ${who(s, o.seller)} for ${formatGold(sale.gold)}: the coin is his now, the things are ${who(s, o.seller)}'s (the engine booked both).` };
}

/**
 * Patch 7: the line of a way barred by an obstacle he has not got past (src/v4/dungeon.js). Patch 8.3 (live
 * 22.10.2026: he went down the sound steps to the fallen flight): he may come up to it and see it; he does not get past
 * or over it, and nothing of an attempt on it happens.
 */
function barred(f, toward) {
    return { status: 'refused', reason: 'blocked', line: `BLOCKED — the way to ${toward} is barred by ${f.name} (${f.id}): going there does not get him past it. He may come up to it and see it, but he does not get past or over it and makes no attempt on it: he stays on this side, where he is; dealing with it (an attempt), another way or turning back is his choice.` };
}

/**
 * Patch 7: a GO in or into a place explored room by room (src/v4/dungeon.js). A known room, also named by its name or
 * by the way to it, is reached only by ways he knows and can take, through rooms he has stood in; a way barred by an
 * obstacle stays barred however he words it (the iron door he names, even when a shaft leads to the same room). A
 * part he has not seen yet he reaches by going on from where he is (the story shows it; the world applier keeps the
 * way he took), unless what he names lies behind an obstacle here. Review of a5035f0: a room he knows of (a map) with
 * no way to it known is something to look for a way to, not a place to arrive at; a walk through several rooms stops
 * where a hidden trap catches him (D9, UI-1: the GO handler's trap loop over trapsOnWay; one he avoids stops nothing).
 * @returns {{refuse?: object, to?: string, route?: object, explore?: string, stop?: string}}
 */
/**
 * Review of .190 (G3b): the active obstacle where he is that stands in the way to the place his words name, outside a
 * dungeon (the dungeon's own check is dungeonGo's): an obstacle that names a way (a door, a gate, a hatch) whose other
 * words all name that place ("locked office door" → the back office), or null. A way word alone never identifies it.
 */
const WAY_WORDS = new Set(['locked', 'barred', 'bolted', 'sealed', 'closed', 'shut', 'chained', 'heavy', 'iron', 'wooden', 'oak', 'stout', 'door', 'doors', 'gate', 'gates', 'hatch', 'grate', 'grille', 'portcullis', 'trapdoor', 'entrance', 'way']);
function blockingHere(s, name) {
    const place = keyOf(name);
    if (!place.length) return null;
    return featuresAt(s, s.scene.at).find((x) => {
        if (x.kind !== 'obstacle' || x.status !== 'active') return false;
        const words = keyOf(x.name);
        const core = words.filter((w) => !WAY_WORDS.has(w));
        return words.some((w) => WAY_WORDS.has(w)) && core.length > 0 && core.every((w) => place.includes(w));
    }) || null;
}

// Only a direct entry, in the player's own words, can disambiguate a spurious habitat scope.
function entersThisDungeon(quote, name) {
    if (/\b(?:if|unless|instead|but|before|without)\b|\?/i.test(quote)) return false;
    const destination = normText(quote).split(/\s+(?:through|via|by way of|down|using)\s+/)[0];
    const entry = destination.match(/^(?:i )?(?:enter|(?:go|step|walk|head|descend) (?:in|inside|into))(?: (?:the |this )?([\w '-]+?))?[.!]?$/);
    if (!entry) return false;
    const target = entry[1];
    const dungeon = normText(name);
    return !target || target === 'dungeon' || target === dungeon || dungeon.endsWith(' ' + target);
}

function dungeonGo(s, c) {
    const here = s.scene.at;
    let to = c.to;
    let via = null;
    if (to && typeof to === 'object') {
        if (!dungeonOf(s, here)) return {};
        const name = String(to.new || '');
        const meant = knownRoomNamed(s, here, name);
        if (meant?.ambiguous) return { refuse: { status: 'clarify', reason: 'which way?', line: `CLARIFY — which way does he take: to ${meant.ambiguous.map((id) => placeName(s, id)).join(' or to ')}?` } };
        if (!meant) {
            const invalid = floorRefusal(s, trueDungeonOf(s, here), namedLevel(name), name);
            if (invalid) return { refuse: { status: 'refused', reason: invalid, line: `CANNOT GO — ${invalid}.` } };
            const want = keyOf(name);
            const side = (words) => [['left', 'right'], ['north', 'south'], ['east', 'west']].map(pair => pair.find(w => words.includes(w)));
            const way = (words) => words.some(w => /^(?:passage|corridor|tunnel|path|route|way|door|gate|archway|stair|stairs)$/.test(w));
            const toward = side(want);
            const f = featuresAt(s, here).find((x) => {
                if (x.kind !== 'obstacle' || x.status !== 'active') return false;
                const have = keyOf(x.name);
                const atSide = side(have);
                // Before a passage has a canonical link, its direction can still identify the barred way.
                // Conflicting directions never match; a shared generic word alone does not identify it.
                if (toward.some((d, i) => d && atSide[i] && d !== atSide[i])) return false;
                if (way(want) && way(have) && toward.some((d, i) => d && d === atSide[i])) return true;
                return want.length > 0 && want.every(w => have.includes(w));
            });
            return f ? { refuse: barred(f, name) } : {};
        }
        to = meant.id;
        via = meant.link || null;
    }
    if (typeof to !== 'string' || !s.places[to] || to === here || (!dungeonOf(s, here) && !dungeonOf(s, to))) return {};
    const invalid = to !== trueDungeonOf(s, to) && floorRefusal(s, trueDungeonOf(s, to), s.places[to]?.level);
    if (invalid) return { refuse: { status: 'refused', reason: invalid, line: `CANNOT GO — ${invalid}.` } };
    if (isRoom(s, to) && !roomKnown(s, to)) return { refuse: { status: 'refused', reason: 'no known way', line: 'NO KNOWN WAY — he knows of no such place here; he stays where he is.' } };
    // the way he named: that way, barred or open
    if (via) {
        if (blockerOf(s, via)) return { refuse: barred(blockerOf(s, via), placeName(s, to)) };
        if (goesFrom(via, here)) return { to, route: { path: [here, to], ways: [via] } };
    }
    const w = wayBetween(s, here, to);
    if (w.blocked) return { refuse: barred(w.blocked.feature, placeName(s, to)) };
    if (w.danger) return { refuse: { status: 'clarify', reason: 'danger on the way', line: `CLARIFY — the way he knows to ${placeName(s, to)} leads back through ${placeName(s, w.danger.at)}, where he left ${w.danger.who.map((e) => who(s, e.id)).join(', ')}: does he go there?` } };
    if (w.none && isRoom(s, to) && !linksAt(s, to).length) return { explore: to };
    if (w.none) return { refuse: { status: 'refused', reason: 'no known way', line: `NO KNOWN WAY — he knows no open way from ${placeName(s, here)} to ${placeName(s, to)}: he stays where he is; another way has to be found first.` } };
    // D9 (UI-1): the hidden traps of this way are rolled by the GO handler in their order (trapsOnWay); a trap he
    // avoids no longer stops the walk, only one that catches him
    return { to, route: w };
}

/**
 * Patch 8: a GO at, into or inside a true Dungeon (src/v4/living.js): its establishment at first contact, the gate he
 * passes going from its gate (or from outside) into its parts, and a sealed level. Returns {refuse} when the gate turns
 * him back (or asks its fee first), else {dest} (the Dungeon he goes to) or null. .281 (ENT-349): the engine's
 * encounter ahead is placed after the way's order is known (livingAhead, after the traps of the way).
 */
function livingGo(s, content, c, ctx, emit, { known, envx, section = null }) {
    const here = trueDungeonOf(s, s.scene.at);
    const dest = known ? trueDungeonOf(s, c.to) : here;
    if (!dest) return null;
    for (const e of establishEvents(s, content, dest)) emit(e);
    const x = livingOf(s, dest);
    if (!x) return null;
    // past the gate: from the gate (or from outside) into a part of it
    const crossing = section?.from === dest && !insideOf(s, dest);
    const passing = !insideOf(s, dest) && (crossing || (known ? c.to !== dest : s.scene.at === dest));
    if (passing) {
        // he and whoever travels with him (an escort's charge) take places; .281 (Kanon R2-04, ENT-313): going in
        // explicitly alone, only he (who is counted goes in with him; until .280 his followers were counted all the same)
        const group = entryGroup(s, { c: !!envx?.c, alone: goesAlone(c) });
        const g = gateCheck(s, content, dest, { group });
        // Patch 8.1 (§4): the gate's System card whenever it turns him back or waits for its fee
        if (g?.refuse || g?.fee) ctx.engineLines.push(...gateCard(s, content, dest, { group }));
        if (g?.refuse) return { refuse: { status: 'refused', reason: 'gate', line: `CANNOT ENTER — ${g.refuse}. He stays at the gate of ${x.name}.` } };
        if (g?.fee) {
            // the gate's one offer (created when he came to the gate, else now): never a second price
            for (const e of gateOfferEvents(s, content, dest, g.fee)) emit(e);
            return { refuse: { status: 'pending', reason: 'fee', line: `ENTRY FEE — ${g.keeper} asks ${formatGold(g.fee)} to let him into ${x.name} (the gate's fixed fee, ${gateOfferId(dest)}); he has not agreed to pay: he is still at the gate. Let the keeper name this fee; stop there.` } };
        }
    }
    // a sealed level stays sealed however he words it
    const sealed = known ? sealRefusal(s, c.to) : null;
    if (sealed) return { refuse: { status: 'refused', reason: 'sealed', line: `SEALED — ${sealed}. He stays where he is.` } };
    return { dest };
}

/**
 * Patch 8 and .281 (ENT-349, Dungeonreview B3): the engine's encounter ahead of a GO in or into a true Dungeon, once the
 * way's order is known (living.js encounterOnWay; the trap loop of the GO). The walk halted short of where he goes
 * (halt: its index in the path): only the encounter of that section, when it is the section that holds one (met), and
 * nothing behind it; a trap that caught him before it: none. Else, as before, the part he goes to: a part he has not
 * stood in (one nobody showed yet, or one he has only seen: the stair down he knows of), on along the track into a
 * section he knows (a new cycle's encounter is met where it always is), where a met encounter stands (ENT-346), or a
 * known section whose encounter waits there on the way back.
 */
function livingAhead(s, content, c, ctx, emit, { dest, known, nav, section = null, path = [], met = -1, halt = -1 }) {
    const pure = (root, level) => !sectionsOf(s, root, level).some((id) => !Number.isInteger(s.places[id].section));
    const place = (root, opts) => {
        // PULSE package B: a turn holds one encounter reference; a wandering minion reserved earlier in it keeps it (in
        // the normal flow unreachable: the danger that reserves it cut the pause short and stops this GO first)
        if (aheadReserved(s, ctx, root)) { if (ctx.pulse) ctx.pulse.invariant = 'second encounter reference refused'; return; }
        const a = aheadEvents(s, content, { into: true, root, ...opts });
        if (!a) return;
        a.events.forEach(emit);
        ctx.extra.push(...a.lines);
        if (ctx.pulse) ctx.pulse.dungeonAhead = true; // DUNGEON AHEAD is this turn's encounter source: no PULSE window
    };
    if (halt > 0) {
        if (met !== halt) return;
        const id = path[met];
        const root = trueDungeonOf(s, id);
        const level = floorAt(s, id);
        place(root, { floor: level, section: Number.isInteger(s.places[id]?.section) && pure(root, level) ? s.places[id].section : null, at: id });
        return;
    }
    if (!dest) return;
    const crossing = section?.from === dest && !insideOf(s, dest);
    const fresh = known && c.to !== dest && !s.places[c.to]?.visited && trueDungeonOf(s, c.to) === dest;
    // .190 (B5): on along the track into a section he knows (a new cycle's encounter is met where it always is)
    const to = known ? positionOf(s, c.to) : null;
    const from = positionOf(s, s.scene.at);
    const forward = !!(to && from && to.root === dest && (to.level > from.level || (to.level === from.level && to.k > from.k)));
    const into = crossing || (s.scene.at === dest || insideOf(s, dest)) && (!known || !!nav?.explore || fresh || forward);
    // .281 (ENT-346, DQ-B1/V5): a walk to a part where a met encounter that is not resolved stands (where he left its
    // individuals, or where a wandering minion met him) goes to that encounter, forward or back, from inside or outside
    const meets = known && typeof c.to === 'string' && openEncountersAt(s, dest, c.to).length > 0;
    // .281 (ENT-349): the section he goes to is the first on his way that holds an encounter (also on the way back)
    const waits = known && met > 0 && met === path.length - 1 && path[met] === c.to;
    if (!into && !meets && !waits) return;
    // an older save's level of story-made rooms keeps placing the next waiting encounter in the next new part
    const at = section && pure(dest, section.level) ? { level: section.level, k: section.k } : (forward || waits) && pure(dest, to.level) ? to : null;
    place(dest, { floor: at ? at.level : section ? section.level : fresh || forward ? floorAt(s, c.to) : null, section: at ? at.k : null, at: known && typeof c.to === 'string' ? c.to : null });
}

/** Patch 8.1 (§11): the System card of a Guild board's official listings (canonical data only). */
function boardCard(s, content, rank, branch, listed) {
    return [
        `SYSTEM — GUILD BOARD · ${rank} · ${placeName(s, branch)}`,
        ...listed.map((q) => `${q.title}${goalText(s, content, q, { board: true, danger: true })} · ${q.rank || rank}${q.hunt?.area ? '' : ` · quest level ${q.level}`} · client: ${q.client || 'unspecified'} · reward: ${formatGold(q.payout_gold)} · ${String(q.task || q.desired_end_state || objectiveText(q)).replace(/\s+/g, ' ').slice(0, 120)}`),
    ];
}

// Fachplan Reise/Ort/Szene §3.1/§3.9 (E2): the relation a command chose itself – the HUD's (travel_options.js travelCommands) and
// the engine's own commands (the camp's way); E3: the planner's. Free text keeps the adapters of today's forms until E3
const RELATIONS = new Set(['approach', 'reach', 'enter', 'exit', 'search', 'continue']);
const chosenRelation = (c) => (RELATIONS.has(c?.relation) ? c.relation : null);
/**
 * Fachplan Reise/Ort/Szene §3.1/§3.4/§4.6 (E3): the planner's fields of a step. mark: an open anchor of the area he sets out
 * from (marksOf), else nothing (T7: an id that is none binds nothing; the area's one anchor rule stays). after, guide: what a
 * conditional step waits for – a prerequisite, the person who leads him – stored on the step; its arrival stands only with
 * that evidence (movement.js stepCondition). §4.6/1: before the reply its way is drawn as any (its PULSE leg, traps, the
 * encounter ahead, its goal); §4.6/6 gates only its arrival. The guide is the one the record knows by these words, resolved
 * as arrive.with is (guideOf): someone known who is not here stays a condition; words that name nobody known bind nothing,
 * as an unknown mark binds nothing (T7) – the step is then a plain way
 */
function plannerMark(s, content, mark, at) {
    return typeof mark === 'string' && marksOf(s, content, at).some((t) => t.id === mark) ? mark : null;
}
/** §4.6/6 (E3): the id of the one he follows, by the person resolver of arrive.with (delta.js makeResolver, as world.js idOf):
 * an id, a name, a label or a descriptor of someone known, a handle in the vocabulary's form; else null (never his own) */
function guideOf(s, content, ref) {
    if (typeof ref !== 'string' || !ref.trim()) return null;
    const resolve = makeResolver(s, new Map(), content);
    const id = resolve(ref.trim()) || resolve(ref.trim().replace(/^(?:person|npc|creature|mon)\./i, ''));
    return id && id !== 'pc' && s.entities?.[id] ? id : null;
}
function stepTerms(s, content, c) {
    const after = typeof c.after === 'string' && c.after.trim() ? c.after.trim().slice(0, 120) : null;
    const guide = guideOf(s, content, c.guide);
    return { ...(after ? { after } : {}), ...(guide ? { guide } : {}) };
}
/** §4.6/6, §7.2 (E3): what the planner's go with relation search hands on to its search (the go handler): the steps the search
 * makes carry its prerequisite, its guide (resolved) and whether he goes alone; the activity form keeps the steps of E2 */
const searchTerms = (c) => (c?.relation === 'search' ? { ...(c.after ? { after: c.after } : {}), ...(c.guide ? { guide: c.guide } : {}) } : {});
/**
 * §3.2 continue (E3): the known place his words for a destination name, by the identity a go reads them with (an id; the name
 * of a place he knows: known.js knownByName, place_book.js resolvePlaceRef) – no word list; null where they name none
 */
function namedPlace(s, to) {
    if (typeof to === 'string') return s.places[to] ? to : null;
    const words = String(to?.new ?? to?.scene ?? '').trim();
    if (!words) return null;
    return knownByName(s, words, s.places[s.scene.at]?.realm || s.scene.location, { reportedOnly: false })?.id
        || resolvePlaceRef(s, { new: words }, { from: s.scene.at }).existing || null;
}
/** §3.7 (V8): what the step line says of these fields, as World takes them over (stepCondition, bookArrival's solo). */
function termsLine(s, terms, here, alone) {
    const label = terms.guide ? entityLabel(s, terms.guide) : null;
    return `${label ? ` Only with ${label} leading him: if ${label} does not go with him in this reply, he stays at ${placeName(s, here)}.` : ''}`
        + `${terms.after ? ` Only after what he waits for (${terms.after}): unless the story shows it happen first, he stays at ${placeName(s, here)}.` : ''}`
        + `${alone ? ` He goes alone: whoever follows him stays at ${placeName(s, here)}.` : ''}`;
}

// A manner belongs to this authorized leg, never a separate hide at its departure point.
function travelManner(c, go, ctx) {
    if (!c.sneak && c.manner?.kind !== 'stealth') return;
    if (c.sneak) go.sneak = true; // linked .155 plans keep their recorded form
    if (c.manner) go.manner = { ...c.manner };
    ctx.extra.push(`SNEAKING TRAVEL — movement and its approach are one action. ${c.manner?.scope === 'destination' ? 'Travel normally until the actual established destination is reached; no hiding or Detection roll at the source or an earlier interruption.' : 'The quiet approach applies to this actual leg, not to future journeys.'} Detection is PENDING: the engine checks against actual occupants after confirmed arrival and Dungeon population. A blocked way stays blocked. Do not invent discovery, guaranteed concealment, Ambush, further movement or an attack before the check.`);
}

/**
 * NPC E2-A (R2): a Guild contract step at the desk, done now (resolved) or on arrival (conditional). Its quest is kept
 * for the reply, and the extractor names who handled it (expected.<seq>.handled_by); World gives that person the
 * engine's own fact of the step as witnessed, only once the step actually happened and the reply shows the handling.
 */
function deskStep(s, c, ctx, envx, q, kind) {
    if (!envx?.c || rulesetOf(s) < 2 || q?.kind !== 'guild_contract') return;
    ctx.desk[String(c.seq)] = { quest: q.id, kind };
    ctx.expectedKeys[String(c.seq)] = 'desk';
}

/**
 * .281 Etappe 5 (Wirtschaftsreview B1, S2; ENT-358): what using one thing he holds does and uses up, in one place for
 * both ways a USE reaches it: the planned USE of a thing he holds (HANDLERS.use) and the USE of what his own TAKE of
 * the same message got him, once the reply has him take it (src/v4/world.js, condition 'taken'; until .281 that path
 * only used the thing up: the potion was gone and healed nothing). Effect and consumption are booked together or not
 * at all: a restorative restores what its own profile says (never in a fight, never one that would do nothing), a tool
 * or a piece of gear stays his, a consumable or food is used up by the units he uses (at least one, at most what the
 * object holds). A Return Stone and a Skill Stone keep their own authority: in his message the Return Stone moves him
 * before the story is told and the stone's teaching is finalized with his turn (src/v4/runtime.js withGrowth). After a
 * reply (`after`) neither can happen any more, so there they stay his, whole and unused, for a message of his own.
 * @param {object} o the object he holds (an object of the world, or a sheet template as tradeObject builds it)
 * @returns {{status: string, reason?: string, line: string}}
 */
export function useItem(s, content, o, { qty = null, seq = null, ctx = null, emit, c = false, after = false } = {}) {
    const units = Number.isSafeInteger(qty) && qty >= 1 ? qty : 1;
    const later = 'it stays his, whole and unused: he can use it in a message of his own';
    // ENT-358: never a free action of a fight the reply brought (there it is his action on his Turn)
    if (after && (s.encounter || (s.pending_combat || []).length)) return { status: 'refused', reason: 'in a fight', line: `NOT USED — ${o.name}: the reply brought a fight, where using a thing is his own action on his Turn, never a free one; ${later}.` };
    // Patch 8: a Return Stone carries him to the gate of the Dungeon he is in, used up in the same step
    const back = c ? returnStone(s, content, o) : null;
    if (back && after) return { status: 'refused', reason: 'return stone after the reply', line: `NOT USED — ${o.name}: a Return Stone moves him before the story tells it, and only him; after the reply it cannot; ${later}.` };
    if (back?.refuse) return { status: 'refused', reason: back.refuse, line: `CANNOT USE — ${o.name}: ${back.refuse}; it stays his, unused.` };
    if (back) {
        // .281 (ENT-345, R7): it carries only him; who was with him stays in the room (the option said so before)
        const room = placeName(s, back.from);
        const behind = back.behind.map((id) => who(s, id));
        back.events.forEach(emit);
        return { status: 'resolved', line: `USES — ${o.name}: crushed in his hand, it carries him out to the gate of ${placeName(s, back.to)}; the stone is spent. He stands at the gate now (the engine moved him).${behind.length ? ` It carries only its holder: ${behind.join(', ')} ${behind.length > 1 ? 'stay' : 'stays'} behind in ${room}, as they are (his companions stay his companions there); nobody goes with him.` : ''}` };
    }
    // Patch 9C-2b: a Skill Stone he activates (ruleset 2, the planner path): checked here, booked by the shared
    // finalization after the turn (src/v4/growth.js finalizeGrowth) together with the one unit it spends; one that
    // fails there books nothing and stays his
    const stone = c ? stoneActivation(s, content, o) : null;
    if (stone && after) return { status: 'refused', reason: 'stone after the reply', line: `NOT USED — ${o.name}: what a Skill Stone teaches the engine books with his own turn, not after a reply; ${later}. He learns nothing from it yet.` };
    if (stone?.refuse) return { status: 'refused', reason: 'stone', line: `CANNOT USE — ${o.name}: ${stone.refuse}; it stays his, whole and unused, and he learns nothing from it.` };
    if (stone) {
        const key = `stone:${o.id}:t${s.turn}`;
        if ((ctx.booked.activations || []).some((a) => a.object === o.id)) return { status: 'refused', reason: 'stone', line: `CANNOT USE — ${o.name} is activated once in this message already.` };
        ctx.booked.activations = [...(ctx.booked.activations || []), { key, object: o.id, seq }];
        return { status: 'resolved', line: `ACTIVATES — ${o.name} (it holds ${stone.target.aspects.length ? `${stone.target.aspects.join('/')} ` : ''}${stone.target.fn}): he wakes the stone and takes in what it holds. The engine books what he learns from it below (NEW SKILL), and the stone is spent then; if no NEW SKILL is named, the stone stays whole and he learns nothing.` };
    }
    // Review of 9C-2b (R1): a thing called a Skill Stone whose teaching was never established is no source: refused,
    // never told as a tool that does something
    const called = c && rulesetOf(s) >= 2 && profileOf(content, o)?.kind !== 'skill_source' ? namedSource(content, o) : null;
    if (called === 'stone') return { status: 'refused', reason: 'stone', line: `CANNOT USE — ${o.name}: what it holds was never established, so it teaches nothing; it stays his, whole and unused, and he learns nothing from it.` };
    // Patch 9C-2c: a Passive Stone's power only the engine establishes; one the story or a trader called so gives nothing
    if (called === 'passive_stone') return { status: 'refused', reason: 'passive stone', line: `CANNOT USE — ${o.name}: no power of it was ever established by the engine, so it awakens nothing; it stays his, whole and unused, and nothing about him changes. Tell no new Passive or power.` };
    // Patch 9C-2b: reading a manual teaches nothing by itself; studying it for a time is (activity study)
    const manual = called === 'manual' || (c && rulesetOf(s) >= 2 && profileOf(content, o)?.kind === 'skill_source' && profileOf(content, o).source === 'manual');
    if (manual) return { status: 'resolved', line: `READS — ${o.name}: he looks it over; it stays his. Reading teaches him nothing by itself: no Skill and no Learning Progress unless he studies it for a time (the engine books study).` };
    // Hotfix c.6.6.18: an attack item (the scorchburst scroll) is resolved as an attack (src/v4/planner.js itemAttack),
    // never used up here with its effect left to the story; where no attack is made of it, it stays his
    if (itemEffectOf(content, o)?.attack) return { status: 'refused', reason: 'an attack item', line: `CANNOT USE — ${o.name} is an attack: thrown at a foe, the engine resolves it in a fight; nothing was used up, it stays his, nothing burns and nothing is struck.` };
    // Patch 7.2: a restorative (a healing potion, a mana potion, a stamina tonic) restores what its own profile says,
    // never more than his maximum and never what the story claims; outside a fight here, in one it is his main action
    // on his Turn (src/combat.js itemAction). One that would do nothing is refused and stays his
    const rp = restoreOf(content, o);
    if (rp) {
        if (s.encounter || (s.pending_combat || []).length) return { status: 'refused', reason: 'in a fight', line: `CANNOT USE — in a fight ${o.name} is his main action on his Turn; nothing was drunk or used up.` };
        const sheet = s.entities.pc.sheet;
        const dv = deriveCharacter(sheet, content);
        const max = { hp: dv.maxHp, mp: dv.maxMp, sta: dv.maxSta };
        const current = { hp: sheet.hp, mp: sheet.mp, sta: sheet.sta };
        const n = Math.min(units, o.qty ?? 1);
        const done = [];
        for (let i = 0; i < n; i++) {
            const x = restoreEffect(content, rp, { level: sheet.level, current, max });
            if (x.refused) { if (!done.length) return { status: 'refused', reason: 'no effect', line: `CANNOT USE — ${x.refused}; nothing was drunk or used up, it stays his.` }; break; }
            current[x.resource] = x.after;
            done.push(x);
        }
        const R = rp.resource.toUpperCase();
        emit({ t: 'resource.changed', d: { id: 'pc', resource: rp.resource, value: current[rp.resource], ...fullMana(sheet,rp.resource,current[rp.resource],max.mp,max.sta), why: `${o.name} (${done.length > 1 ? `${done.length} × ` : ''}${rp.amount} ${R})` } });
        const left = (o.qty ?? 1) - done.length;
        if (o.template) emit({ t: 'item.changed', d: { id: 'pc', item: o.template, qty: -done.length, why: 'used' } });
        else emit({ t: 'object.consumed', d: { id: o.id, by: 'pc', ...(left > 0 ? { qty: done.length } : {}) } });
        const gained = done.reduce((a, x) => a + x.amount, 0);
        const lost = done.length * rp.amount - gained;
        return { status: 'resolved', line: `USES — ${o.name}${done.length > 1 ? ` (${done.length})` : ''}: ${R} ${done[0].before} → ${current[rp.resource]} (+${gained}${lost ? `; ${lost} beyond his maximum of ${max[rp.resource]} is lost` : ''}); ${left > 0 ? `${left} left` : 'it is used up'}. The engine booked it; no other effect.` };
    }
    const use = useOf(content, o);
    // a tool, gear or a document is used, not used up (live 18.10.2026: the flint and steel). 4.3.0-c.6.6.48 (live
    // 23.10.2026: the unprofiled "Lesser Spark Stone" used three times, each told as a power waking in him): what it
    // achieves is the story's, in the world; a Skill, Learning Progress or a new ability only the engine books
    const growth = c && rulesetOf(s) >= 2 ? ' Using it gives him no Skill, no Learning Progress and no new ability or power: the engine books those, and it booked none here.' : '';
    if (use === 'tool' || use === 'equipment') return { status: 'resolved', line: `USES — ${o.name} (a tool: it stays with him, not used up; the story tells what it achieves).${growth}` };
    // T8 (Mechanikrunde, ENT-422): a resource or material he uses as he would a tool is not used up (crafting spends it)
    if (!usedUpByUse(content, o)) return { status: 'resolved', line: `USES — ${o.name} (it stays with him, not used up: a material is spent only by crafting; the story tells what it achieves).${growth}` };
    const n = Math.min(units, o.qty ?? 1);
    const left = (o.qty ?? 1) - n;
    if (o.template) emit({ t: 'item.changed', d: { id: 'pc', item: o.template, qty: -n, why: 'used' } });
    else emit({ t: 'object.consumed', d: { id: o.id, by: 'pc', ...(left > 0 ? { qty: n } : {}) } });
    if (use === 'food') {
        const off = spoiled(s, o) ? ' It has spoiled (kept too long): he eats it anyway, as he chose; the story tells how it sits.' : '';
        return { status: 'resolved', line: `EATS — ${unitsOf(n, o.unit || 'portion')} of ${o.name}; ${left > 0 ? `${unitsOf(left, o.unit || 'portion')} left, still his` : 'none left'}.${off} No other meal is eaten or used up.` };
    }
    return { status: 'resolved', line: `USES — ${o.name}${n > 1 ? ` (${n})` : ''}; ${left > 0 ? `used up: ${n}, ${left} left` : 'it is used up'}.` };
}

/** How a way of his is carried in the reply (the GO line of a way he chose). */
const WAY_PACE = ' Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.';

/** N6 A: a thing he can use where it is: lying at his place, or held by someone present (never one inside a closed room). */
function usableHere(s, o) {
    if (!o || o.holder?.consumed || (o.qty ?? 1) === 0) return false;
    if (o.holder?.loc) return o.holder.loc === s.scene.at;
    return !!o.holder?.entity && o.holder.entity !== 'pc' && (s.scene.present || []).includes(o.holder.entity);
}

/**
 * N6 A (Mechanikrunde nach dem Naturtest, ENT-422): his use of a thing where it is. No change of possession, nothing
 * used up; a consumable or food that is not his gives no effect of the engine (tried in K13/K14: the measuring stone, a
 * jug, a rope, a second dead snake ended in his pack for the rest of the run). Taking it along stays take; buying,
 * a gift, loot, crafting, handing over and reserved contract things keep their own paths.
 */
function useInPlace(s, content, o) {
    const keeper = o.holder?.entity ? who(s, o.holder.entity) : null;
    const where = keeper ? `it stays ${keeper}'s` : 'it stays where it lies';
    if (usedUpByUse(content, o) || restoreOf(content, o) || itemEffectOf(content, o)?.attack || o.return_stone || profileOf(content, o)?.kind === 'skill_source')
        return { status: 'resolved', reason: 'used where it is', line: `USES HERE — ${o.name}, where it is: it is not his; nothing of it is used up and the engine books no effect of it (no meal, no healing, no power), and ${where}. Using it does not make it his.` };
    return { status: 'resolved', reason: 'used where it is', line: `USES HERE — ${o.name}, where it is: using it does not make it his, and ${where}; the story tells what it achieves.` };
}

/**
 * .281 Etappe 12 Teil B (D1a): the things of his active contracts v2 that may be found at this place and are not found
 * yet (object anchors whose search area holds it), with the contract that names each: [{id, name, contract}].
 */
/**
 * N10-01 (ENT-443): the narrator's line for an ordinary hunt without a result the engine fixed here: what he hunts, found
 * as a concrete find (the animal or clear tracks straight to it); a hunt that goes on reaches the animal itself. With a
 * quarry held for his arrival, the engine sets the result there (world.js). Never a forced attack, never a defeat.
 */
/**
 * User30 .289 (B2, C30-05, C30-12/19): the narrator's line for the animals a hunt came upon – one, or its group (each by
 * its handle and id, how many together), those that fled him before named so, a bigger individual of its kind named so.
 */
function contactLine(s, content, quarry, found) {
    const ids = found.ids?.length ? found.ids : [found.ref];
    const one = (id) => `${sceneHandle(s, content, id)} (${id})${s.entities[id]?.variation === 'strong' ? ', a big one, clearly bigger and stronger than ordinary ones of its kind' : ''}`;
    const again = found.again ? (ids.length > 1 ? `, the ${quarry.species} that fled him before, as they were` : `, the one that fled him before, as it was`) : '';
    if (ids.length === 1) return `SUCCESS — the quarry is in sight here: ${one(ids[0])}, a ${quarry.species}${again}. Its position is fixed; tell where and how he comes upon it; what he does next is his choice`;
    return `SUCCESS — the quarry is in sight here, a group of ${ids.length} ${quarry.species} together${again}: ${ids.map(one).join('; ')}. These are all of them, no more and no fewer; their positions are fixed; tell where and how he comes upon them; what he does next is his choice`;
}

function huntLine(s, content, focus, place, goesOn, held) {
    const prey = huntPrey(s, content, focus, place) || 'what he hunts';
    if (goesOn) return `SUCCESS — his hunt for ${prey} goes on and reaches its quarry now: show the animal itself (or its group) in sight and in reach, a concrete situation he can act on, never another track, sound or teaser; whether it notices him, flees or turns on him follows from the world; what he does next is his choice`;
    // User30 .289 (C30-12/19: five messages to find one weak wolf): a successful hunt reaches the animal (or the group it
    // lives in) in this telling; the tracks that lead him there are part of it, never its end. A search for stronger prey
    // that named no kind seeks the strongest of his land (pulse.js searchSought)
    const strongest = searchSought(s, content, focus, place).some((x) => x.strongest) ? ', the strongest prey this land holds' : '';
    return `SUCCESS — he finds ${prey}${strongest} here${held ? ' once he is there' : ''}: show the animal itself (or its group, as such animals live here) in sight and in reach; the tracks or signs that lead him to it are part of this telling, never its end; a concrete situation he can act on, never an interchangeable hint; what he does next is his choice`;
}

/**
 * N10.1 (ENT-446): what an engine-hidden thing this search would find, should its PER check succeed – a hidden feature of
 * the place (a trap, a cache), a hidden way, the thing of a contract of his – or null: then nothing hidden is at stake and
 * the search rolls nothing. What the focus names first, else what is there (Patch 6/7, .281 D1a); a hunt (besides: the
 * words it names besides the beings it seeks) only what it names (.287 GPT-287-03).
 */
function hiddenAtStake(s, place, focus, besides) {
    const pick = searchFinds(s, place, focus, { only: besides });
    const way0 = hiddenWayFinds(s, place, besides || keyOf(focus));
    const hiddenWay = way0 && (!besides || way0.named) ? way0 : null;
    const things = searchAnchors(s, place);
    const named = (x) => keyOf(x).some((w) => (besides || keyOf(focus)).includes(w));
    const thing = things.find((x) => named(x.name)) && !(pick && named(`${pick.name} ${pick.kind}`)) && !(hiddenWay?.named)
        ? things.find((x) => named(x.name)) : !besides && !pick && !hiddenWay ? things[0] || null : null;
    // the thing of a contract of his that his search names, sought where it is not to be found by the engine: the roll still
    // decides whether the story may find it here (Nutzertest D4, ENT-431: a failed search is not bypassed)
    const afar = !besides && !pick && !hiddenWay && !thing ? contractThings(s).find((x) => namesThing(focus, x.a, true))?.a || null : null;
    return pick || hiddenWay || thing || afar ? { pick, hiddenWay, thing, afar } : null;
}

function searchAnchors(s, place) {
    return anchorsHere(s, place, { audience: 'engine' }).filter((a) => a.kind === 'object' && !a.bound && bindableNow(s, s.anchors[a.id]))
        .map((a) => ({ id: a.id, name: a.name, contract: Object.values(s.quests).find((q) => isV2(q) && q.status === 'active' && (q.taker || 'pc') === 'pc' && Object.values(q.anchors || {}).includes(a.id)) }))
        .filter((x) => x.contract);
}

const HANDLERS = {
    party(s, content, command, ctx, emit, env) {
        if (!env.c || rulesetOf(s) < 2) return {status:'refused',line:'Party requires the current campaign rules.'};
        const decision = partyDecision(s,content,command,env.text,'pc',emit,contractReady);
        if (!decision.done && (command.act === 'coordinate' || command.act === 'offer' && s.party?.members[command.who]?.mode === 'follow' && !hasPartyTerms(env.text,content,command))) {
            return {status:'refused',reason:decision.reason,line:'PARTY DISCUSSION — '+decision.reason+' No change to terms or tactics was booked. The companions can respond in conversation.'};
        }
        return decision;
    },
    'journey.continue'(s, content, c, ctx, emit, envx) {
        if (s.encounter) return { status: 'refused', reason: 'not during a fight', line: 'CANNOT DEPART — not while the fight runs.' };
        // Patch 2: his own goals and the quest journey; with more than one, "I continue" is a question, never a pick
        const options = continueOptions(s, { c: !!envx?.c });
        if (options.length > 1) return { status: 'clarify', reason: 'which journey?', line: `CLARIFY — continue which: ${options.map((o) => (o.kind === 'intent' ? `${o.label} (${o.place ? placeName(s, o.place) : `somewhere: ${o.seek}`})` : o.label)).join(' or ')}?` };
        // Fachplan Reise/Ort/Szene §4.6/6 (E3): the planner's go with relation continue that waits for a prerequisite or a guide
        // (its after, guide) is a conditional step as any: stored with them, its way drawn as any (§4.6/1), its arrival gated
        const cond = envx?.c && rulesetOf(s) >= 2 ? stepTerms(s, content, c) : {};
        const goal = options[0]?.kind === 'intent' ? options[0] : null;
        if (goal) {
            // Patch 5: a goal with no place yet (seek) goes on toward what he set off to find; his first words keep the
            // way he chose (a route is how he travels, never a destination)
            const name = goal.place ? placeName(s, goal.place) : goal.seek;
            const go = { seq: c.seq, to: goal.place || null, name, hall: !!goal.place && !!hallOf(s, goal.place), newName: goal.place ? null : name, intent: goal.id, ...companionOf(s, envx, goesAlone(c)), ...(chosenRelation(c) ? { relation: chosenRelation(c) } : {}), ...cond };
            if (envx?.c && rulesetOf(s) >= 2) Object.assign(go, stepFields(s, go));
            // .281 (GPT-280-01, ENT-313): taking his leg up again is a step he walks: his followers go, unless he goes alone
            stepCompany(s, go, c, envx);
            ctx.auth.go = go;
            ctx.auth.gos.push(go);
            travelManner(c, go, ctx);
            ctx.auth.roam = true;
            ctx.auth.timeCap = Math.max(ctx.auth.timeCap, goal.place ? content.rules.time.travel_cap_min : content.rules.time.unknown_place_cap_min);
            ctx.expectedKeys[String(c.seq)] = 'go';
            setIntentEvents(s, { goal: goal.label, place: goal.place }).events.forEach(emit);
            const first = s.intents[goal.id]?.quote;
            const way = first && first !== c.quote ? ` He set off saying "${String(first).slice(0, 120)}": that is still his way.` : '';
            const leg = roadLeg(s, content, c, ctx, go, emit);
            return { status: 'authorized', line: `CONTINUES — ${goal.place ? `toward ${name}` : `on his way to find ${name}`}, his own goal "${goal.label}" (${leg?.halt ? 'he does not get far' : 'the story decides how far he gets and whether he arrives; it does not move him further than this message does'}).${way}${leg?.halt ? HALTED(name) : ''}${termsLine(s, cond, s.scene.at, c.alone === true && !!go.followers?.length)}` };
        }
        const ready = journeyReady(s, { c: !!envx?.c });
        if (!ready) {
            // 4.3.0-c.6.6: "I start to make my way back to Ashbridge" after the delivery: the planner read a journey that
            // had ended, beside the go that is the actual travel (live 07.10.2026). The go stands, also where it was
            // marked as building on this step; nothing is told about a journey
            if (envx?.c && (ctx.env?.commands || []).some((x) => x.type === 'go' && (x.seq ?? 0) > (c.seq ?? 0))) {
                return { status: 'refused', reason: 'no established journey; the go of this message is the travel', done: true, line: null };
            }
            return { status: 'refused', reason: 'no established journey', line: 'NOTHING TO DEPART ON — no stored journey/departure is ready to continue here.' };
        }
        // his agreement to go on with this quest's journey is its start: from now on it is his to continue, whoever of
        // its people the scene still shows (review of 4.1.0: an accepted escort is no journey before he sets off)
        const q = s.quests[ready.id];
        if (q?.status === 'active' && !q.journey) emit({ t: 'quest.journey', d: { id: q.id, at: s.scene.at } });
        // 4.3.0-c.6.6.2: its companion travels with him, also where the road has not reached its end yet (world.js)
        const go = { seq: c.seq, to: null, name: `the established journey for "${ready.label}"`, hall: false, newName: 'the established journey', journey: ready.label, with: ready.companion ? [ready.companion] : [], ...(envx?.c ? { along: true } : {}), ...(chosenRelation(c) ? { relation: chosenRelation(c) } : {}), ...cond };
        if (envx?.c && rulesetOf(s) >= 2) Object.assign(go, stepFields(s, go));
        stepCompany(s, go, c, envx);
        ctx.auth.go = go;
        ctx.auth.gos.push(go);
        travelManner(c, go, ctx);
        ctx.auth.roam = true;
        ctx.auth.timeCap = Math.max(ctx.auth.timeCap, content.rules.time.travel_cap_min);
        const leg = roadLeg(s, content, c, ctx, go, emit);
        if (leg?.halt) return { status: 'authorized', line: `DEPARTS/CONTINUES — the already-established journey of "${ready.label}"${ready.companion ? ` with ${entityLabel(s, ready.companion)}` : ''}.${HALTED('its destination')}${termsLine(s, cond, s.scene.at, c.alone === true && !!go.followers?.length)}` };
        return { status: 'authorized', line: `DEPARTS/CONTINUES — the already-established journey of "${ready.label}"${ready.companion ? ` with ${entityLabel(s, ready.companion)}` : ''}; carry routine travel forward in THIS reply until they reach the destination or a concrete event creates a real decision/stop. Scenery, harmless conversation and uneventful road are not reasons to stop and ask the player to say "continue" again.${termsLine(s, cond, s.scene.at, c.alone === true && !!go.followers?.length)}` };
    },
    go(s, content, c, ctx, emit, envx) {
        if (s.encounter) return { status: 'refused', reason: 'not during a fight', line: 'CANNOT GO — not while the fight runs.' };
        // P1 (review round 2): this command of the message as planned – the search it hands on names it (via), so that the search
        // counts every other way of the message as his own way, as in E2 (never another command of the same seq)
        const self = c;
        // Fachplan Reise/Ort/Szene §3.9 (E2, B10): the relation the HUD or the engine chose for its step (reach, enter, continue;
        // approach = to a Dungeon's gate, below); the words of a free text keep their adapters until E3
        let chosen = chosenRelation(c);
        // .277 (User21 R2-08, M55 "*i walk towards the mound*"): a focus in this scene named "within" the place he is at (or
        // a place around it) says nothing more than the focus alone: the same local approach as without it. A focus
        // "within" another place stays refused below
        if (typeof c.to?.scene === 'string' && c.within && lineage(s, s.scene.at).includes(c.within)) c = { ...c, within: null };
        // Fachplan Reise/Ort/Szene §3.1/§3.2/§3.9 (E3): on the planner path the relation the planner chose decides the step, with
        // the authority of the HUD's: continue goes on along his stored way (the journey that stopped short of its destination,
        // the one the planner's catalog names, else his stored journey or goal), search is the search of the area he is in
        // (one search, the activity's: its check, its step, his search for a trade), exit goes out into the place around him.
        // The destination the planner wrote stays his choice (L10: a relation it misread ends in a safe partial success, never
        // in another destination or none): a continue or an exit to a place of its own is his way there (reach)
        const plan = !!envx?.c && rulesetOf(s) >= 2;
        const cond = plan ? stepTerms(s, content, c) : {};
        const origin = ctx.auth.gos.at(-1)?.to || s.scene.at;
        const asReach = () => { chosen = 'reach'; c = { ...c, relation: 'reach' }; };
        if (plan && chosen === 'continue') {
            // the stored way: only where `to` names no destination of its own or names that way's own destination
            const stored = s.places[s.scene.approaching] ? s.scene.approaching : null;
            const own = c.to == null ? null : namedPlace(s, c.to);
            const goal = stored ? null : continueOptions(s, { c: true });
            // review round 2: the place he is at names no destination of its own either (as exit reads it): the stored way
            if (c.to == null || own === origin || (stored && own === stored)) {
                if (!stored) return HANDLERS['journey.continue'](s, content, c, ctx, emit, envx);
                c = { ...c, to: stored, within: null };
            } else if (!stored && own && goal.length === 1 && goal[0].place === own) return HANDLERS['journey.continue'](s, content, c, ctx, emit, envx);
            else asReach();
        }
        if (plan && chosen === 'search' && (typeof c.to !== 'string' || lineage(s, origin).includes(c.to))) {
            const what = String(c.to?.scene ?? c.to?.new ?? '').trim() || null;
            // §4.6/6, §7.2 (E3): the planner's prerequisite, guide and "alone" go with the step his search makes (its arrival
            // gated, its followers left behind), and its line says so
            const mark = plannerMark(s, content, c.mark, origin);
            const r = HANDLERS.activity(s, content, { seq: c.seq, type: 'activity', kind: 'search', what, minutes: null, until: null, quote: c.quote, ...(c.needs != null ? { needs: c.needs } : {}),
                relation: 'search', ...cond, ...(typeof c.alone === 'boolean' ? { alone: c.alone } : {}), ...(mark ? { mark } : {}), via: self }, ctx, emit, envx);
            const step = ctx.auth.gos.find((x) => x.seq === c.seq);
            const terms = step ? termsLine(s, cond, origin, c.alone === true && !!step.followers?.length) : '';
            return terms && r.line && !r.line.includes(terms) ? { ...r, line: `${r.line}${terms}` } : r;
        }
        if (plan && chosen === 'exit') {
            // §3.3: out into a place around him (a place of his own chain, below the land) is his exit to it; another known place
            // is his way there; else the place around him he comes out into – where none is, the go as without a relation
            const to = typeof c.to === 'string' && s.places[c.to] ? c.to : null;
            const around = !!to && to !== origin && lineage(s, origin).includes(to) && !['realm', 'region'].includes(s.places[to].kind);
            if (around) c = { ...c, within: null };
            else if (to && to !== origin) asReach();
            else {
                const out = exitOf(s, content, origin);
                if (out) c = { ...c, to: out, within: null };
                else if (c.to == null || to === origin) return { status: 'refused', reason: 'nothing to go out of', done: true, line: `NOTHING TO DO — he is out in the open at ${placeName(s, origin)} already.` };
                else { chosen = null; c = { ...c, relation: null }; }
            }
        }
        // A known doorway on the exterior site is a waypoint. When the
        // player explicitly enters the named destination, keep its entry rules.
        const approaching = approachingHere(s);
        if (approaching && !chosen && !c.within && typeof c.to === 'string' && lineage(s,c.to).includes(s.scene.at)) {
            const entry = normText(c.quote).split(/\s+(?:via|through|down|using)\s+/i)[0];
            const name = placeName(s,approaching);
            if (entry.endsWith(normText(name)) && entersThisDungeon(entry,name)
                && !/\b(?:if|unless|instead|but|before|without)\b|\?/i.test(c.quote)) c = {...c,to:approaching};
        }
        const focus = c.to?.scene ?? c.to?.new;
        if (typeof focus === 'string' && envx?.c && rulesetOf(s)>=2 && !c.within) {
            const matches = knownRouteTarget(s,focus);
            if (matches.length > 1) return {status:'clarify',reason:'which place',
                line:`CLARIFY — which place does he mean: ${matches.map(id => placeName(s,id)).join(' or ')}?`};
            if (matches.length) c = {...c,to:matches[0]};
            else if (c.to.scene && s.services?.some(x=>x.service==='lodging' && x.at===s.scene.at && x.turn===s.turn)
                && OWN_ROOM.test(c.to.scene.trim()))
                c={...c,to:{new:c.to.scene}};

        }
        // §3.1 (E3): a step to something of the area he is in – a standpoint he goes up to (approach), something shown before (a
        // MARKS anchor, reach or enter) – is a local step, whatever words name it; a place he knows, or a new place named for
        // a way of his, stays a way (gos)
        const mark = plan ? plannerMark(s, content, c.mark, origin) : null;
        // §7.1 (review of E3): such a way without a relation is a reach, the default of a go that is no {scene} and no within
        // (planner.js parsePlan takes a go to null with a sign of MARKS)
        if (mark && !chosen && (c.to == null || c.to === origin)) asReach();
        // §7.1 (E3): a way to an anchor of the area names no destination of its own – `to` null, or the place he is at, is that
        // anchor (never "already here")
        if (mark && ['approach', 'reach', 'enter'].includes(chosen) && c.to === origin) c = { ...c, to: null };
        if (plan && typeof c.to !== 'string' && typeof c.to?.scene !== 'string' && !c.within && (chosen === 'approach' || (mark && ['reach', 'enter'].includes(chosen))))
            c = { ...c, to: { scene: String(c.to?.new || s.threads?.[mark]?.text || '').trim().slice(0, 200) } };
        if (typeof c.to?.scene === 'string') {
            const focus = c.to.scene.trim();
            if (!focus || focus.length > 200) return {status:'refused', reason:'no local focus', line:'CANNOT GO — a local approach needs a focus in this scene.'};
            if (c.within) return {status:'refused', reason:'focus in another place', line:`CANNOT GO — a local approach stays in this scene; "${focus.slice(0, 80)}" was placed in ${s.places[c.within] ? placeName(s, c.within) : 'another place'}, where he is not. Nothing moved.`};
            // Arch-Paket 3 (§13.4.3): a step within the place he is at (up to a thing, by the fire, up to his room) is no way of his:
            // nothing is booked for it but the time of what he does there, and he stays at the place he is at
            const stealth = c.manner?.kind === 'stealth' || !!c.sneak;
            // Arch-P5 fix (category A, a regression of Arch-Paket 3; §13.1 P: Würfe): his sneaking step within the place is
            // checked against the actual observers there (world.js: local stealth), as his local step was until Arch-Paket 3
            // (auth.local with stealth); it is still no way of his – nothing else of it is booked
            if (stealth && envx?.c && rulesetOf(s) >= 2) ctx.auth.sneak = { seq: c.seq, at: origin };
            // AP-01 (II-B L14, I288): from the open street of a town or the open land of an area, a site of it the story has him
            // step into (a shop, a landmark) is where he is (world.js entryLine); nothing beyond this place is reached
            const open = ['settlement', 'district', 'wilderness', 'region'].includes(s.places[origin]?.kind) && !dungeonOf(s, origin) && envx?.c && rulesetOf(s) >= 2;
            const reach = open ? `he stays in ${placeName(s, origin)}: where the story has him step into a place of it there (a shop, a landmark), he is there; no place beyond ${placeName(s, origin)} is reached by this step.` : `he stays at ${placeName(s, origin)}; no other place is reached by this step.`;
            return { status: 'resolved', reason: 'within the place', line: `MOVES — to ${focus.slice(0, 120)}, within ${placeName(s, origin)}: ${reach}${stealth ? ' Detection awaits actual observers. Do not decide concealment.' : ''}` };
        }
        // §7.1 (review of E3, L10): a go to null whose sign binds nothing where this step sets out from (a later step of his
        // message, away from that sign) names no destination at all: no way to "somewhere"; a reply that moves him is refused
        if (plan && c.to == null) return { status: 'refused', reason: 'no destination', line: 'CANNOT GO — this way names no destination here. Nothing moved.' };
        const wordsFor = typeof c.to?.new === 'string' ? c.to.new : ''; // his words for the place, before any resolution
        const guildTown = envx?.c && rulesetOf(s) >= 2 && guildJourney(s, c);
        if (guildTown) c = { ...c, to: { new: `Guild hall in ${s.places[guildTown].name}` } };
        let guildCandidate = false;
        let guildSettlement = null;
        // Reuse an established branch. In C/Ruleset 2 a new premises may be visited,
        // but only World evidence can grant its functional Guild status.
        if (typeof c.to?.new === 'string') {
            // A preceding destination qualifies this Hall even if that GO was refused as "already here".
            // It is reference context only: arrival and turn-in remain conditional on the actual route.
            const previous = (ctx.env?.commands || []).filter(x => x.type === 'go' && x.seq < c.seq).at(-1);
            const target = typeof previous?.to === 'string' ? previous.to : typeof previous?.to?.new === 'string'
                ? knownByName(s, previous.to.new, s.places[s.scene.at]?.realm || s.scene.location, { reportedOnly: false })?.id : null;
            const town = target && settlementOf(s, target)
                || (/^(?:i\s+)?(?:enter|step|walk)\b/i.test(String(c.quote || '').trim()) ? settlementOf(s, s.scene.at) : null);
            const destination = guildDestination(s, c.to.new, town || settlementOf(s, guildHallMeant(s)), { allowNew: !!envx?.c && rulesetOf(s) >= 2 });
            if (destination?.error) return { status: 'refused', reason: destination.error, line: `CANNOT GO — ${destination.error}.` };
            if (destination?.id) c = { ...c, to: destination.id };
            guildCandidate = !!destination?.candidate;
            guildSettlement = destination?.settlement || null;
        }
        if (envx?.c && rulesetOf(s) >= 2 && typeof c.to?.new === 'string') {
            const p = knownByName(s, c.to.new, s.places[s.scene.at]?.realm || s.scene.location, { reportedOnly: false });
            if (p) c = { ...c, to: p.id };
        }
        // .190 (place book): his words for a place he knows are that place – a closer name of it inside this settlement
        // ("the tannery rows" → the Tannery Rows behind the Ashbridge tanneries) or a known Dungeon's way in ("the Grotto
        // mouth" → its gate, not yet inside it); two such places are a question, never a new third one. Inside a
        // Dungeon {new} is the way on into a part not seen yet (dungeonGo), a habitat's own part stays its within step
        if (envx?.c && rulesetOf(s) >= 2 && typeof c.to?.new === 'string' && c.within == null && !dungeonOf(s, s.scene.at)) {
            const r = resolvePlaceRef(s, c.to, { from: s.scene.at });
            if (r.existing && r.existing !== s.scene.at) c = { ...c, to: r.existing };
            else if (r.ambiguous) return { status: 'clarify', reason: 'which place', line: `CLARIFY — which place does he mean: ${r.ambiguous.map((id) => placeName(s, id)).join(' or ')}?` };
        }
        // A room past a known gate cannot be the first reachable step from outside.
        // Start at its gate and let the player decide about entry and its terms.
        const roomRoot = typeof c.to === 'string' ? trueDungeonOf(s, c.to) : null;
        if (envx?.c && rulesetOf(s) >= 2 && roomRoot && c.to !== roomRoot && trueDungeonOf(s, s.scene.at) !== roomRoot) {
            ctx.extra.push(`NEXT REACHABLE STEP — the gate of ${placeName(s,roomRoot)}. ${placeName(s,c.to)} is inside; do not narrate entry yet.`);
            c = {...c,to:roomRoot,relation:'approach'};
        }
        // Patch 8: at a Dungeon's gate, going "in" (the Dungeon he stands at) is the step past the gate into its first part
        // (Fachplan Reise/Ort/Szene §7.2, E3: not where the relation chosen is approach – he stays on this side of the gate; review
        // round 2: the conversion is marked – this step is the way in, whatever relation reads it below)
        if (envx?.c && typeof c.to === 'string' && c.to === s.scene.at && s.places[c.to]?.dungeon?.real && chosen !== 'approach') c = { ...c, to: { new: `the way into ${placeName(s, c.to)}` }, wayIn: true };
        // .190 (B5, src/v4/sections.js): in a Living Dungeon a part he has not seen is the engine's next section of the
        // level's track (previewed now, made only by the confirmed arrival); a part he knows by his words for it first
        let section = null;
        // the HUD's gate of before .285 (travel_options.js set gateFirst; since E2 the HUD sets the relation itself): a reader of
        // stored HUD commands only – a regenerated old player turn keeps the gate it chose (no word rule; E4b, with GATE_WORDS)
        if (c.gateFirst) c = { ...c, relation: 'approach' };
        let crossing = false;
        // E3 (§3.9, §7.2): the relation chosen (planner, HUD) decides between gate and entry; the words of his message only where
        // none was chosen (entersThisDungeon, GATE_WORDS, ENTER: adapters until E4b)
        if (envx?.c && rulesetOf(s) >= 2 && roomRoot && c.to === roomRoot && c.relation !== 'approach'
            && trueDungeonOf(s, s.scene.at) !== roomRoot && (chosen === 'enter' || (!chosen && entersThisDungeon(c.quote, placeName(s, roomRoot))))) {
            // An explicit crossing from outside uses the same gate and first section as entry from the gate.
            for (const event of establishEvents(s, content, roomRoot)) emit(event);
            const terms = gateCheck(s,content,roomRoot,{group:entryGroup(s,{c:!!envx?.c,alone:goesAlone(c)})});
            // He can still travel to a closed or unpaid gate. Its own offer is
            // established there, once arrival is confirmed, never out on the road.
            if (terms) c = {...c,relation:'approach'};
            else crossing = true;
            const first = !terms && sectionStep({ ...s, scene: { ...s.scene, at: roomRoot } }, 'on');
            if (first?.to) c = { ...c, to: first.to };
            else if (first?.preview) section = first.preview;
        }
        // at its gate only going in is a step into it (the keeper's watch-house by the gate is the gate). Review round 2 and final
        // check (§7.2, §3.2, canon §1): the way in is his way to the Dungeon itself (wayIn, above: its reach or entry); a reach,
        // continue or entry to another new place (the watermill's door) keeps the words of today's adapter as without a relation
        // (ENTER, also the catalog's {new:"on"}) – a way to that place, never the step past the gate (an approach never is one)
        if (envx?.c && rulesetOf(s) >= 2 && typeof c.to?.new === 'string' && livingOf(s, trueDungeonOf(s, s.scene.at))
            && (s.scene.at !== trueDungeonOf(s, s.scene.at) || c.wayIn || (chosen !== 'approach' && ENTER.test(normText(`${c.to.new} ${c.quote || ''}`))))) {
            const named = dungeonGo(s, c);
            if (named.refuse) return named.refuse;
            if (!named.to) {
                // a second step of this message goes on from the part the step before it previews (nothing is booked
                // before the story: the preview only names which part comes next)
                const prior = ctx.auth.gos.map((g) => g.section).filter(Boolean).at(-1);
                const st = sectionStep(prior ? afterPreview(s, prior) : s, c.to.new);
                if (st?.refuse) return { status: 'refused', reason: st.refuse, line: `CANNOT GO — ${st.refuse}. He stays where he is.` };
                if (st?.clarify) return { status: 'clarify', reason: 'which way', line: `CLARIFY — ${st.clarify}` };
                // .285 (§3.9): from its gate into its parts is the crossing of the gate (enter)
                if ((st?.preview || (st?.to && st.to !== s.scene.at)) && s.scene.at === trueDungeonOf(s, s.scene.at)) crossing = true;
                if (st?.to && st.to !== s.scene.at) c = { ...c, to: st.to };
                else if (st?.to) return { status: 'refused', reason: 'already here', done: true, line: `NOTHING TO DO — he is already at ${placeName(s, st.to)}.` };
                else if (st?.preview) section = st.preview;
            }
        }
        // Patch 7: in a dungeon he goes by the ways he knows (src/v4/dungeon.js)
        const nav = envx?.c && !section ? dungeonGo(s, c) : {};
        if (nav.refuse) return nav.refuse;
        if (nav.to) c = { ...c, to: nav.to };
        // a room he knows of, no way to it: he goes on to find one (reached only by a way the story shows him)
        const sought = nav.explore ? placeName(s, nav.explore) : null;
        if (sought) c = { ...c, to: { new: sought } };
        const known = typeof c.to === 'string';
        if (known && !s.places[c.to]) return { status: 'refused', reason: 'unknown place', line: 'CANNOT GO — no such place is known.' };
        // review of .190 (G4): a place whose report proved false is no destination
        if (known && s.places[c.to].known === 'false') return { status: 'refused', reason: 'report proved false', line: `CANNOT GO — the report of ${placeName(s, c.to)} proved false; he knows no such place to go to.` };
        // review of .190 (G3b): outside a dungeon, an obstacle here that stands in the way to where he goes (a locked
        // office door) keeps him out until he gets past it, as in a dungeon (dungeonGo)
        // (where known ways into the place are recorded, they decide, with an open way round: world.js wayRefused)
        if (envx?.c && rulesetOf(s) >= 2 && !dungeonOf(s, s.scene.at) && !(known && linksAt(s, c.to).length)) {
            const f = blockingHere(s, known ? placeName(s, c.to) : String(c.to?.new || ''));
            if (f) return barred(f, known ? placeName(s, c.to) : String(c.to?.new || 'there'));
        }
        // .190 (A2): back to where he set out from, after a step of this message elsewhere, is a leg of its own (".. then
        // return to the inn"): its arrival is his step's, never one the story is free to tell
        if (known && c.to === s.scene.at && envx?.c && rulesetOf(s) >= 2 && ctx.auth.gos.some((g) => (g.seq ?? 0) < (c.seq ?? 0) && g.to !== c.to)) {
            const name = placeName(s, c.to);
            // E3 (§4.6/6): with what it waits for, as any step of his
            const back = { seq: c.seq, to: c.to, name, hall: !!hallOf(s, c.to), newName: null, back: true, ...cond };
            Object.assign(back, stepFields(s, back));
            // .281 (GPT-280-01, ENT-313): the way back is a step he walks too; whoever followed him there comes back with him
            stepCompany(s, back, c, envx);
            ctx.auth.gos.push(back);
            ctx.expectedKeys[String(c.seq)] = 'go';
            ctx.auth.timeCap = Math.max(ctx.auth.timeCap, ctx.auth.gos.some((g) => g.to && !sameSettlement(s, g.to, c.to)) ? content.rules.time.travel_cap_min : content.rules.time.default_cap_min);
            return { status: 'authorized', line: `RETURNS — to ${name} after the steps before (the story decides whether he gets back).${plan ? termsLine(s, cond, origin, c.alone === true && !!back.followers?.length) : ''}` };
        }
        // User30 .289 (A1): a point on the way in the area of the place (a halt left him there) is not the place: back to it is a way
        if (known && c.to === s.scene.at && !onTheWay(s)) return { status: 'refused', reason: 'already here', done: true, line: `NOTHING TO DO — he is already at ${placeName(s, c.to)}.` };
        if (envx?.c && rulesetOf(s) >= 2 && !ctx.auth.gos.length && c.within === s.scene.at && s.places[c.within]?.dungeon?.real) {
            const entry = section || (known && positionOf(s, c.to));
            if (entry?.root === c.within && entry.level === 1 && entry.k === 1 && (chosen === 'enter' || c.wayIn || (chosen !== 'approach' && entersThisDungeon(c.quote, placeName(s, c.within)))))
                c = { ...c, within: null };
        }
        // Arch-P3/4 fix (§13.1 Dungeon access, §13.8 Dungeon unchanged): at a Dungeon's gate its scope is no area of his: a new
        // place "within" it that the rule above did not take as the way in (other words, or a step after one elsewhere) is
        // refused, never an entry into its first part
        if (envx?.c && rulesetOf(s) >= 2 && c.within != null && !known && c.within === s.scene.at && s.places[c.within]?.dungeon?.real)
            return { status: 'refused', reason: 'invalid local habitat scope', line: `CANNOT GO — past the gate of ${placeName(s, c.within)} he goes only by entering it as the first step of his message; "${String(c.to?.new || 'there').slice(0, 80)}" is no part of it he can go to from here. Nothing moved.` };
        // Arch-Paket 3 (§13.4.3, §13.4.5): a new part of the area he is in is his step within it (go.within → go.nearby below,
        // nothing booked); a scope he is not in is no scope – the step is an ordinary one by its name (no refusal)
        // Korrekturrunde 1 (K1-03, nachgeführt in K1-10): a known area or town elsewhere that the plan names as the frame of a way
        // to a place not known yet (within: the orchard terraces, from the hall in town) is no scope of a step within, but where
        // his chosen way goes: its find stays bounded by that frame, not by the town he sets out from (go.frame, world.js)
        const frame = envx?.c && rulesetOf(s) >= 2 && c.within != null && !known && !!s.places[c.within] && !lineage(s, s.scene.at).includes(c.within)
            && !dungeonOf(s, c.within) ? c.within : null;
        if (c.within != null && (!envx?.c || rulesetOf(s) < 2 || known || !lineage(s, s.scene.at).includes(c.within))) c = { ...c, within: null };
        const name = known ? placeName(s, c.to) : section ? section.name : String(c.to?.new || 'somewhere');
        const t = content.rules.time;
        const inside = known && !!dungeonOf(s, s.scene.at) && dungeonOf(s, s.scene.at) === dungeonOf(s, c.to);
        const cap = !known ? t.unknown_place_cap_min : inside || sameSettlement(s, c.to, s.scene.at) ? t.default_cap_min : t.travel_cap_min;
        const go = { seq: c.seq, to: known ? c.to : null, name, hall: known && !!hallOf(s, c.to), newName: known ? null : name, ...(chosen ? { relation: chosen } : {}), ...cond,
            ...((guildCandidate || (envx?.c && rulesetOf(s) >= 2 && known && guildDestination(s, name, settlementOf(s, c.to), { allowNew: true })?.candidate))
                ? { guild_candidate: true, guild_settlement: guildSettlement || (known ? settlementOf(s, c.to) : null) } : {}) };
        // Arch-Paket 3 (§13.4.3): a new part of the habitat he is in is no way of his: no movement is booked (go.nearby, below)
        if (c.within) go.within = c.within;
        else if (frame) go.frame = frame;
        // he sets off while a quest's journey is ready with its people here: an arrival out of the settlement starts it
        const ready = journeyReady(s, { c: !!envx?.c });
        const startsJourney = !!(ready?.contact && s.quests[ready.id]?.status === 'active' && !s.quests[ready.id].journey);
        // Patch 5: a leg beyond his settlement (a known place elsewhere, a place known by report, a quest's journey): the
        // charge of a journey under way goes with him; a step to a place nearby (up the scree above the ford) is his alone.
        // PULSE (plan §5.2): setting out from a settlement to a place outside it (a Dungeon's gate, a habitat) is a leg too,
        // so the way there is never told as the town's scene; no companion rule of a journey with it. .278 B1 (1B): a step
        // from outside into a Dungeon's part is the leg to that Dungeon (its gate lies out in the land), also when he has
        // been inside before (until .277 only a part he had not seen yet made a leg of the way there)
        const dungeonAway = known && trueDungeonOf(s, c.to) && trueDungeonOf(s, c.to) !== trueDungeonOf(s, s.scene.at) ? trueDungeonOf(s, c.to) : null;
        const legTo = dungeonAway || c.to;
        const roadKind = (ctx.auth.journey || startsJourney || (known && (goSetsGoal(s, c.to) || (!sameSettlement(s, c.to, s.scene.at) && s.places[c.to]?.kind !== 'realm' && !!settlementOf(s, c.to))))) ? 'road'
            : ctx.pulse && known && settlementOf(s, s.scene.at) && !sameSettlement(s, legTo, s.scene.at)
                && !(trueDungeonOf(s, legTo) && trueDungeonOf(s, legTo) !== legTo) ? 'leg' : null;
        if (startsJourney && ready.companion) go.with = [ready.companion];
        if (roadKind === 'road' && !ctx.auth.journey && !startsJourney) Object.assign(go, companionOf(s, envx, goesAlone(c)));
        // .278 B1 (1A/1B, Fachplan B V-a): the window of a leg is decided before anything that depends on the way: on the
        // way out from a town before the Dungeon is entered, its gate checked, its fee asked and its encounter reserved
        // (and before the traps of its way); a leg out of a Dungeon only after the traps of the way out (below)
        const outOfDungeon = !!trueDungeonOf(s, s.scene.at) && trueDungeonOf(s, s.scene.at) !== s.scene.at;
        const claim = ctx.pulse && roadKind && !outOfDungeon ? pulseClaimLeg(s, content, ctx, emit, c, go, ctx.env.commands) : null;
        // Patch 8 (src/v4/living.js): a true Dungeon is established at its first contact; passing its gate is checked
        // (who may enter, its fee only with his consent, how many are inside); and going on into a part he has not seen,
        // the engine places what that part holds before the story tells it. .278 B1: never past a halt on the road
        const lived = envx?.c && !claim?.halt ? livingGo(s, content, c, ctx, emit, { known, envx, section }) : null;
        if (lived?.refuse) { if (claim) pulseReleaseLeg(ctx, go); return lived.refuse; }
        // .190 (A2): the step as decided once: its kind, the Dungeon it goes into, the scope of a new place of it; a
        // step whose words name a Dungeon's way in ends at its gate
        if (envx?.c && rulesetOf(s) >= 2) {
            // .285 (Fachplan Reise/Ort/Szene §3.9, E2): the relation of a step to a true Dungeon – to its gate (approach: it ends
            // there), in through it (enter: the crossing), else to it by its name (reach: its gate, or its first part, canon §1)
            if (known && s.places[c.to]?.dungeon?.real) go.relation = c.relation === 'approach' || (!chosen && GATE_WORDS.test(`${wordsFor} ${c.quote || ''}`) && !entersThisDungeon(c.quote,placeName(s,c.to))) ? 'approach' : crossing ? 'enter' : 'reach';
            else if (crossing) go.relation = 'enter';
            if (section) go.section = section;
            Object.assign(go, stepFields(s, go));
            // .280 (Fable F7, ENT-313, W12): one rule for every step he walks (stepCompany); .277 (K1.4, User21 R2-04): into
            // a Dungeon past its gate, or on within it, the group its gate counts, as on the card and in the entry check.
            // .281 (GPT-280-01): the walk to its gate is a step out on the land like any other (until .280 nobody followed)
            stepCompany(s, go, c, envx);
        }
        // Arch-Paket 3 (§13.4.3): a place not known yet inside his settlement, his area or the Dungeon he is in is no way the
        // engine books: the story may show him get there (the report's place.reported alaric_here); later steps do not wait
        // Korrekturrunde 1 (K1-03): the hall of a settlement he names that is not his own ("the Guild hall in Marsh Hollow" from
        // the reed flats) is a way there, no search where he is
        const otherTown = s.places[go.guild_settlement]?.kind === 'settlement' && go.guild_settlement !== settlementOf(s, s.scene.at);
        if (envx?.c && rulesetOf(s) >= 2 && !known && !section && !sought && !startsJourney && !otherTown && nearbyNewPlace(s, go)) go.nearby = true;
        // §13.4.3: up to a building he knows is his way to the place out in the open before it (its front), where he arrives by
        // default; standing at its door where he already is books nothing
        if (plan && go.relation === 'approach' && known && !go.enter?.root && placeSide(s, content, c.to) !== 'outside' && !lineage(s, s.scene.at).includes(c.to)) {
            const front = approachFront(s, content, c.to);
            if (!front || front === s.scene.at) {
                if (claim) pulseReleaseLeg(ctx, go);
                return { status: 'resolved', reason: 'within the place', line: `MOVES — up to ${name}: he stands at its door, at ${placeName(s, s.scene.at)}; going in is not this step, and no other place is reached.` };
            }
            Object.assign(go, { to: front, hall: !!hallOf(s, front), front: c.to });
        }
        // §3.7 (E3): what the planner's fields add to every line of this step, as World takes them over (§4.6/6: its way is
        // drawn as any, its arrival waits for what it waits for)
        const only = plan ? termsLine(s, cond, origin, c.alone === true && !!go.followers?.length) : '';
        ctx.auth.go = go;
        ctx.auth.gos.push(go);
        travelManner(c, go, ctx);
        ctx.auth.timeCap = Math.max(ctx.auth.timeCap, cap);
        ctx.expectedKeys[String(c.seq)] = 'go';
        if (startsJourney) {
            ctx.auth.journey = ready.id;
            ctx.extra.push(`JOURNEY PACING — this GO starts the established journey of "${ready.label}". Carry routine travel forward in this same reply until destination or a concrete complication/open decision actually interrupts it; do not stop merely for scenery, harmless conversation or to make Alaric say "continue" again.`);
        }
        // older campaigns (no PULSE): Patch 5's own roll of the road, here as before
        if (roadKind === 'road' && !ctx.pulse) roadLine(s, content, c, ctx, go);
        // .278 B1 (1A, GPT-B-02): a halt on the road ends this step short of its target; nothing of the way past it is
        // booked (no gate, fee, reservation or trap), and every later step of the message is refused ('road halted')
        if (claim?.halt) {
            if (resumable(s, ctx, known, c.to)) setIntentEvents(s, { goal: `reach ${name}`, place: c.to, quote: c.quote, why: 'he set off for it' }).events.forEach(emit);
            return { status: 'authorized', line: `GOES — toward ${name}: on the way something stops him (THE ROAD below); ${name} is not reached in this reply, and nothing of his later steps happens. Leave the next movement to Alaric.${only}` };
        }
        // §5.8: what this authorized GO seeks (a local hunt exploration, a habitat, a hunt's place)
        if (ctx.pulse) for (const x of goSought(s, go, c)) pulseSought(ctx, x);
        // Mechanikrunde N7 A (ENT-423): in Ruleset 2 such a way arrives by default (world.js madeDestination): where the story
        // puts him at a place, that place is it; told "here in <the town>" and "nothing is booked" until then (K14 FP-07)
        if (go.nearby && plan && !go.within) return { status: 'resolved', reason: 'place not known yet', line: `GOES — to ${name}, a place not known yet: he arrives there unless the story shows something stop him on the way; where the story has him arrive at a place, that place is it.${WAY_PACE}${only}` };
        if (go.nearby) return { status: 'resolved', reason: 'place not known yet', line: `GOES — to find ${name}${go.within ? ` within ${placeName(s, go.within)}` : ''}, here in ${placeName(s, settlementOf(s, s.scene.at) || dungeonOf(s, s.scene.at) || s.scene.at)}: where the story shows him get there, he is there; nothing else is booked for the way.${only}` };
        // Patch 6: a hidden hazard at the place he goes into springs as he enters it (src/v4/features.js), the engine's roll;
        // review of 32c7d2c: booked only where the reply's arrival there is confirmed (a conditional of the arrival)
        // Patch 7: and one across the way he takes there (the tripwire on that doorway); review of a5035f0: a walk
        // through several rooms that stops at a hidden trap on the way: the trap is the one at the stop, and the walk
        // ends there (world.js viaStop)
        // D9 (UI-1, GPR1): every hidden trap of the way he takes, in the order he meets it (dungeon.js trapsOnWay), rolls now
        // with this turn's dice; one he avoids does not stop him (the walk goes on to the next or to the end), the first
        // that catches him is where the walk stops (go.stop), and the traps behind it are not rolled in this turn. A trap
        // an earlier GO of this message rolled is not rolled again. Each is booked only once the reply confirms he got
        // into its room (world.js): the authorization of a destination is no passage
        // .281 (ENT-349, Dungeonreview B3/V2): the way in its order, one section after the other (living.js encounterOnWay):
        // the first section of a Living Dungeon on it that holds an encounter (one that waits in its own section of the
        // track, or a met one that stands there) is a real halt as a trap that catches him is: the walk ends there (go.stop,
        // world.js viaStop), no trap behind it is rolled, no encounter behind it is placed (livingAhead), no later step of
        // the message is done (ctx.halt). Until .280 only the destination counted: the encounter of an earlier section was
        // placed in the one he went to, and the traps behind it were rolled first.
        const walk = envx?.c && known ? (nav.route?.path ? { path: nav.route.path, ways: nav.route.ways || [] } : { path: [s.scene.at, c.to], ways: [] }) : null;
        const met = walk ? encounterOnWay(s, walk.path) : -1;
        let stopAt = null, passedTraps = 0, halt = -1;
        if (walk && envx.dice) {
            const rolled = (ctx.trapsRolled ||= new Set());
            for (const t of trapsOnWay(s, walk.path, walk.ways)) {
                // D9: a trap behind the first real halt is not rolled in this turn
                if (met > 0 && t.index > met) break;
                if (rolled.has(t.feature)) continue;
                const passing = t.index < walk.path.length - 1;
                const trap = wayTrap(s, content, envx.dice, { feature: t.feature, at: t.at, seq: c.seq, passing, room: placeName(s, t.at), path: walk.path, index: t.index });
                if (!trap) continue;
                rolled.add(t.feature);
                ctx.conditionals.push(trap.conditional);
                ctx.extra.push(trap.line);
                if (trap.success) { if (passing) passedTraps++; continue; }
                // GPR2: a trap that catches him is a fixed stop of this message; its later steps are not done
                ctx.halt = { seq: c.seq, at: t.at };
                if (passing) { stopAt = t.at; halt = t.index; }
                break;
            }
        }
        // no trap caught him before it: the section of the encounter short of where he goes ends the walk
        if (met > 0 && met < walk.path.length - 1 && !(ctx.halt?.seq === c.seq)) {
            ctx.halt = { seq: c.seq, at: walk.path[met], by: 'encounter' };
            stopAt = walk.path[met];
            halt = met;
        }
        // Patch 8: the engine's encounter ahead, in the way's order (nothing behind the halt)
        if (envx?.c && (lived?.dest || halt > 0)) livingAhead(s, content, c, ctx, emit, { dest: lived?.dest || null, known, nav, section, path: walk?.path || [], met, halt });
        if (stopAt) {
            go.stop = stopAt;
            // R3a: no line of this step drives on to the destination (THE ROAD of an older campaign included)
            const road = ctx.roadLines?.get(go);
            if (road != null && ctx.extra[road]?.startsWith('THE ROAD')) ctx.extra.splice(road, 1);
        }
        // .278 B1 (1B, U2, AE-4): the leg out of a Dungeon: first the way out and its traps (D9), then the road outside.
        // A trap that catches him ends the walk inside (no window: 'halt'); else the road's window is decided now, before
        // every later step; a halt stops him out on the land beyond the gate, never inside
        if (ctx.pulse && roadKind && outOfDungeon) {
            const out = ctx.halt ? (pulseLeg(ctx, c, go, s), null) : pulseClaimLeg(s, content, ctx, emit, c, go, ctx.env.commands);
            if (out?.halt) {
                if (resumable(s, ctx, known, c.to)) setIntentEvents(s, { goal: `reach ${name}`, place: c.to, quote: c.quote, why: 'he set off for it' }).events.forEach(emit);
                return { status: 'authorized', line: `GOES — toward ${name}: he leaves ${placeName(s, trueDungeonOf(s, s.scene.at))} by the way he knows${passedTraps ? ' (the hidden danger told below springs on it)' : ''}; out on the land beyond its gate something stops him (THE ROAD below); ${name} is not reached in this reply, and nothing of his later steps happens. Leave the next movement to Alaric.${only}` };
            }
        }
        // Patch 7: back through rooms he knows, every way open: told in passing, no new decision on the way
        if (stopAt) ctx.extra.push(`THE WAY — toward ${name}${nav.route.path.indexOf(stopAt) > 1 ? ` through ${nav.route.path.slice(1, nav.route.path.indexOf(stopAt)).map((id) => placeName(s, id)).join(', ')}` : ''}: the walk stops in ${placeName(s, stopAt)}, where what is said below happens; he is in ${placeName(s, stopAt)} after it, and goes on only by his next decision.`);
        else if (nav.route?.path?.length > 2) ctx.extra.push(`THE WAY — through ${nav.route.path.slice(1, -1).map((id) => placeName(s, id)).join(', ')}: rooms he knows, every way on it open; tell the walk briefly, ${passedTraps ? 'only the hidden danger told here springs on it, and the walk goes on' : 'nothing new on the way unless the story has its own reason'}.`);
        // Patch 2: a destination beyond his settlement, or a place he knows by report, is his goal until he reaches it
        // (src/v4/intents.js); a quest's journey is that quest's own
        if (known && !ctx.auth.journey && goSetsGoal(s, c.to)) setIntentEvents(s, { goal: `reach ${name}`, place: c.to, quote: c.quote, why: 'he set off for it' }).events.forEach(emit);
        // Prototype C (4.3.0-c.6): the people he met there before are that place's people, not new ones. Arch-Paket 2
        // (§13.5): PEOPLE OF <place> (catalog.js peopleOf) in place of KNOWN AT and the arrival cards; known_at keeps
        // the ids offered (record field unchanged), the narrator and the extractor read the same lines
        const there = envx?.c && known && !ctx.extra.some((x) => x.startsWith(`PEOPLE OF ${name} (`)) ? peopleOf(s, content, c.to, { input: ctx.env?.text || '' }) : [];
        if (there.length && rulesetOf(s) >= 2) ctx.knownAt[String(c.seq)] = there.map((p) => p.id);
        if (there.length) ctx.extra.push(peopleOfText(name, there));
        // Patch 8 (pacing): a way he chose is carried to its end, never stopped for what changes nothing
        if (section) return { status: 'authorized', line: `GOES — on into ${section.down ? `level ${section.level} of ${placeName(s, section.root)}, down the way at the end of level ${section.level - 1}` : `part ${section.k} of level ${section.level} of ${placeName(s, section.root)}`} (the engine's next part: the story names and shapes it; it tells no other room, passage, stair or level). ${section.from === section.root ? 'Respect a stated stop outside. If he crosses, end the walk in this section.' : 'Stop in this section.'} Leave the next movement and any answer to Alaric.${only}` };
        // R3a (UI-1): once the stop of this step is fixed, no line of it has him reach the destination in this reply
        if (stopAt) return { status: 'authorized', line: `GOES — toward ${name}: the walk ends in ${placeName(s, stopAt)} (THE WAY below); ${name} is not reached in this reply. Leave the next movement to Alaric.${only}` };
        const knownDungeonWay = envx?.c && inside && trueDungeonOf(s, c.to);
        const pace = knownDungeonWay ? ' Follow the established way to the chosen place or its actual obstruction. Leave any further movement to Alaric.' :
            envx?.c ? WAY_PACE : '';
        // §3.7 (E3): an exit says where it goes out into (out of a Dungeon's part it is the way back to its gate, the topology's:
        // the line of any way there); an approach to a building he knows goes up to it and stops before it, where World's cut
        // books him (movement.js stepsAllow, approachFront): the line promises no more (V8)
        // Arch-Paket 3 (§13.4.2): coupled travel – a way to a place he knows outside any Dungeon, with a step of his message at
        // its end that moves money, goods, a quest or the Guild (COUPLED_STEPS), arrives now: the steps there run at the place
        // with their own checks; nothing is left for the story to decide about the arrival (a later halt is a contradiction)
        const couplable = envx?.c && rulesetOf(s) >= 2 && known && !sought && !section && !stopAt && !ctx.halt && go.to !== s.scene.at
            && !dungeonOf(s, go.to) && !trueDungeonOf(s, go.to) && !go.enter && !go.after && !startsJourney && !go.journey && !go.intent && !go.guild_candidate
            && !(go.guide && !following(s).some((m) => m.who === go.guide));
        // Arch-P5 fix (§13.4.2, §13.8): a later step of his that needs him at this place and is no COUPLED_STEP (a rest, a
        // search there, a wait) books the arrival when it comes (commands step below, coupledWayFor)
        if (couplable) go.couple = { seq: c.seq, name };
        const dependent = couplable && ctx.auth.gos.every((g) => g === go || g.booked) ? coupledStep(ctx, c) : null;
        if (dependent) {
            bookCoupledWay(s, content, ctx, go, emit);
            return { status: 'authorized', line: coupledLine(s, go, name, dependent.seq, only) };
        }
        if (sought) return { status: 'authorized', line: `GOES — on to find a way to ${sought}: he knows of it, not of a way there; he gets there only by a way the story shows him find (a stair, a door, a passage), never straight.${pace}${only}` };
        if (plan && go.relation === 'exit') return { status: 'authorized', line: `GOES — out into ${name}: show where he actually gets – out of where he is, into ${name} or a place of it out in the open; he goes into no other building in this reply.${pace}${only}` };
        if (go.front) return { status: 'authorized', line: `GOES — up to ${name}: he arrives at its door, out in ${placeName(s, go.to)}; going in is not this step, and no other place is reached in this reply.${pace}${only}` };
        return { status: 'authorized', line: `GOES — to ${name}: he arrives there unless the story shows something stop him on the way.${pace}${only}` };
    },
    // Patch 2: his goals are his own decisions (src/v4/intents.js); setting one changes nothing in the world
    'intent.set'(s, content, c, ctx, emit) {
        // a destination the record knows (by id, or by its name in this realm); a name the record does not know stays
        // the goal's words: his goal makes no place
        const named = c.to && typeof c.to === 'object' ? knownByName(s, c.to.new, s.places[s.scene.at]?.realm ?? null) : null;
        const place = typeof c.to === 'string' && s.places[c.to] ? c.to : named?.id || null;
        const goal = String(c.goal || (place ? `reach ${placeName(s, place)}` : '')).trim();
        if (!goal) return { status: 'refused', reason: 'no goal', line: 'NOTHING TO NOTE — no goal named.' };
        const r = setIntentEvents(s, { goal, place, quote: c.quote, why: 'his decision' });
        r.events.forEach(emit);
        return { status: 'resolved', done: true, line: `GOAL NOTED — "${goal}"${place ? ` (${placeName(s, place)})` : ''}: his own decision, remembered; nothing happens until he acts on it.` };
    },
    'intent.drop'(s, content, c, ctx, emit) {
        const pool = activeIntents(s).concat(Object.values(s.intents || {}).filter((i) => i.status === 'paused'));
        const named = typeof c.intent === 'string' && s.intents?.[c.intent] ? s.intents[c.intent] : null;
        const target = named || (pool.length === 1 ? pool[0] : null);
        if (!target) return pool.length ? { status: 'clarify', reason: 'which goal?', line: `CLARIFY — which goal does he give up: ${pool.map((i) => i.goal).join(' or ')}?` } : { status: 'refused', reason: 'no goal', done: true, line: 'NOTHING TO DO — he has no goal to give up.' };
        const status = c.achieved ? 'done' : 'dropped';
        endIntentEvents(s, target.id, status, c.achieved ? 'he says it is done' : 'he gave it up').forEach(emit);
        return { status: 'resolved', done: true, line: `GOAL ${status === 'done' ? 'DONE' : 'DROPPED'} — "${target.goal}".` };
    },
    activity(s, content, c, ctx, emit, envx) {
        if (s.encounter) return { status: 'refused', reason: 'not during a fight', line: 'CANNOT — not while the fight runs.' };
        // Patch 8.1 (§4): looking over a Living Dungeon's gate shows its System card (the act itself goes on as ever)
        if (envx?.c && livingOf(s, s.scene.at) && namesGate(s, s.scene.at, `${c.what || ''} ${c.quote || ''}`)) ctx.engineLines.push(...gateCard(s, content, s.scene.at, { group: entryGroup(s, { c: !!envx?.c }) }));
        // Prototype C (4.3.0-c.6.6.4): looting the foes of a fight he won is no search: the engine credited their loot at
        // the fight's end (src/v4/loot.js); no check, no time, nothing more on them (live 15.10.2026: a failed SEARCH)
        const credited = envx?.c && c.kind === 'search' ? lootedHere(s) : [];
        if (credited.length) {
            const parts = String(c.what || c.quote || '').split(/\s*(?:,|\band\b)\s*/i).map(x => x.trim()).filter(Boolean);
            const remains = parts.filter(what => remainsSearch(s, { what })), surroundings = parts.filter(what => !remainsSearch(s, { what }));
            if (remains.length && surroundings.length) {
                c = { ...c, what: surroundings.join(' and ') };
                ctx.extra.push('REMAINS ALREADY LOOTED — no additional corpse loot. The SEARCH applies only to the separately requested surroundings.');
            }
        }
        const looted = credited.length && remainsSearch(s, c) ? credited : [];
        if (looted.length) return { status: 'resolved', reason: 'looted already', done: true, line: `LOOTED ALREADY — what ${looted.map((id) => who(s, id)).join(', ')} left was credited at the fight's end (the engine's automatic loot, in his pack); there is nothing more on the remains. No check, no time.` };
        const view = envx?.c && c.kind === 'search' && campInspection(s, ctx.env.commands.length === 1 ? ctx.env.text || c.quote : c.quote || c.what);
        if (view) {
            ctx.camp = view;
            const line = campLine(s, view);
            if (view.far) return { status: 'resolved', done: true, line };
            if (view.approach) {
                if (ctx.env.commands.some(cmd => cmd.type === 'go' && cmd !== c.via)) {
                    ctx.camp = {...view, approach:false, far:true, free:false};
                    return {status:'resolved', line:'The separate travel step decides the route. No camp items are established from this viewpoint.'};
                }
                const go = HANDLERS.go(s, content, {seq:c.seq, type:'go', to:{new:view.name}, relation:'reach', quote:c.quote, ...searchTerms(c), ...(c.relation === 'search' && typeof c.alone === 'boolean' ? { alone: c.alone } : {})}, ctx, emit, envx);
                // Arch-P5 (Korrektur einer Regression aus Arch-Paket 3, §13.4.3): the way to the camp below, not known yet, is no way
                // the engine books ('place not known yet'): where the story shows him get there, he is there; it stays his approach
                if ((go.status !== 'authorized' && go.reason !== 'place not known yet') || !ctx.auth.gos.length) {
                    ctx.camp = {...view, approach:false, far:true, free:false};
                    return go;
                }
                ctx.extra.push(line);
                const scope = view.origin;
                return {...go, line: go.line + ` Approach only the nearby ${view.name}, a site at ${scope}, if the way is clear. Confirm the arrival before showing items there. Stop for any real obstacle.`};
            }
            if (!view.hidden) return { status:'resolved', done:true, line };
            ctx.extra.push(line);
        }
        // Prototype C (4.3.0-c.6.6.5): an ordinary shop or service of the settlement he is in is found, not searched for
        // (live 15.10.2026: "look for a store to sell the monster parts to" in Ashbridge by day was a failed PER check
        // and an hour): which trades the place has, the shops the story established first, no check; he chooses where
        // to go. A secret, a hidden way or an illegal dealer stays a SEARCH
        const wants = `${c.what || ''} ${c.quote || ''}`;
        const found = envx?.c && c.kind === 'search' && shopSearch(content, wants) ? findTrades(s, content, wants) : null;
        if (found) {
            // User24: the trades found, for the way out to them of this message (tradeWalk)
            ctx.tradeSearch = { seq: c.seq, what: String(c.what || c.quote || 'a trade'), line: found.line, town: found.town, trades: found.trades, open: found.open };
            emit({ t: 'time.advanced', d: { minutes: found.minutes, why: 'asking around' } });
            ctx.auth.booked_min = (ctx.auth.booked_min || 0) + found.minutes;
            ctx.auth.timeCap = Math.max(ctx.auth.timeCap, ctx.auth.booked_min);
            ctx.engineLines.push(`FOUND — the trades here, no check: ${found.minutes} min (now ${formatClock(s.clock.minute)})`);
            // Arch-Paket 3 (§13.4.3): his search for a trade is no way of his: what it finds are places he may go; a new one the
            // story shows him go into is his place by the report (place.reported alaric_here), a known one is a way of his own
            const own = (ctx.env?.commands || []).some((x) => x !== c && x !== c.via && ['go', 'journey.continue'].includes(x.type)) || ctx.auth.gos.length;
            if (!own) return { status: 'resolved', reason: 'ordinary trade', line: `FINDS — ${found.line} Show the trades he can see or is pointed to as places he may go; ${FINDS_STEP}` };
            return { status: 'resolved', reason: 'ordinary trade', done: true, line: `FINDS — ${found.line} Show the trades he can see or is pointed to as places he may go; he decides where to go, nothing is entered, bought or sold yet.` };
        }
        // §4.6/6 (E3, review round 2): his go with relation search that waits for a prerequisite (after) is no search yet – its check,
        // its find and its record would come before the story shows the prerequisite, which the story may never reach (E2's rule 1:
        // a condition for later is no action now). It is held, and said in this turn: nothing rolled, found, recorded or stepped.
        // His search for a trade keeps its way, which waits for the condition (above); with only a guide it runs (its arrival waits)
        if (c.relation === 'search' && c.after && c.kind === 'search')
            return { status: 'refused', reason: 'waits for its prerequisite', line: `SEARCHES ${c.what ? String(c.what).slice(0, 80) : 'here'} only once ${c.after}: not in this reply; nothing of it is found yet.` };
        // Prototype C: rest or sleep without a duration or an end is a question; nothing passes, nothing is recovered
        if (envx?.c && RESTING.has(c.kind) && !engineMinutes(content, s, c)) {
            return { status: 'clarify', reason: 'how long?', line: `CLARIFY — How long does he want to ${c.kind}? Name a duration ("for 2 hours") or an end ("until ${c.kind === 'sleep' ? 'morning' : 'evening'}").` };
        }
        // Patch 6: the same search at the same place, nothing changed there and nothing new in his hands: no second roll
        // and nothing more to find (src/v4/features.js); another focus or method is a new search
        // Arch-P5 fix (category A, a regression of Arch-Paket 3; Fachplan §12.6 "keine Vorabbuchung", §13.1 P): after a way of
        // this message to a place not known yet (go.nearby, §13.4.3: the story's place line puts him there) his search is rolled
        // now and told there, but it is no search of the place he leaves – nothing hidden there is found by it, no search of
        // that place is remembered, and an earlier search there does not answer for it (r286_continuity D2 protections: "go to
        // the old tannery and search the gatehouse wall there" found the Guild hall's hidden stone, arrival or not). A hunt
        // (pulse.js huntSearch) stays his search of the place, and so does every search out in an area or the land and in a
        // Dungeon (§12.6: a move within an area is nothing – the walkway's end, the far bank are the area he is in), after a
        // way to a part of the place he is in (go.within), after a way to a known place (ctx.searchAt) and without a way: only
        // in a settlement is a place not known yet another place than the one he stands in (a street, a shop, a hall)
        const awayFrom = !!envx?.c && c.kind === 'search' && !ctx.searchAt && !!settlementOf(s, s.scene.at) && !dungeonOf(s, s.scene.at)
            && ctx.auth.gos.some((g) => g.nearby && !g.booked && !g.within && (g.seq ?? 0) < (c.seq ?? 0))
            && !huntSearch(s, content, s.scene.at, String(c.what || c.quote || 'the area'));
        const before = envx?.c && envx.dice && c.kind === 'search' && !awayFrom ? searchedBefore(s, ctx.searchAt || s.scene.at, String(c.what || c.quote || 'the area')) : null;
        // .287 (GPT-U26-06): a hunt goes on – the same search for living beings, some time later (pulse.js searchGoesOn)
        const huntOn = !!before && searchGoesOn(s, content, before, ctx.searchAt || s.scene.at, String(c.what || c.quote || 'the area'));
        // K1 (GPT-K-02, ported in Arch-Paket 3): his successful search of the turn just before, whose reply the world never
        // received (its report failed: turn.js unreceived), is taken up by this same search – its roll, no new one, once
        // (below); otherwise the line tells what the earlier search actually turned up, never a find nobody booked
        // N10.1 (ENT-446): .success is the search itself; a missed roll for what is hidden (.missed, hidden_success false) is no
        // success to take up – it is found nothing, never rolled again for free
        const unreceivedOf = before && !huntOn && before.success && !before.missed && !before.found && !before.result && before.turn === s.turn - 1
            ? (envx?.unreceived || []).find((x) => x.at === before.at && x.success && x.hidden_success !== false && !x.found && !x.result
                && x.focus?.length === before.focus.length && x.focus.every((w) => before.focus.includes(w))) || null : null;
        // N10.1 (ENT-446): an ordinary search the world never received rolled nothing: the next same search is simply done again
        const resumed = unreceivedOf && !before.free ? unreceivedOf : null;
        const retried = !!unreceivedOf && !!before.free;
        // N10.1 (ENT-446): this lock stays although an ordinary search rolls nothing now – it is no reroll guard alone: the same
        // search at the same unchanged place yields nothing new (no second find, no second take; patch 6 (32)), rolled or not
        if (before && !huntOn && !resumed && !retried) {
            const label = before.found ? featuresAt(s, before.at, { hidden: true }).find((f) => f.id === before.found)?.name || s.links?.[before.found]?.name || s.objects?.[before.found]?.name || null : null;
            const result = !before.success || before.missed ? 'found nothing' : before.found ? `found ${label || 'what the engine booked then'}`
                : before.result ? (before.result.kind === 'contact' ? 'came upon what it sought' : 'found its trail')
                : 'it succeeded; what it turned up was told then';
            return { status: 'resolved', reason: 'searched already', done: true, line: `SEARCHED ALREADY — he searched ${c.what || 'here'} here before (turn ${before.turn}: ${result}), and nothing here has changed since: the same search yields nothing new, no roll, nothing more to take. Looking elsewhere, another way or with a tool is a new search; say plainly that this one is done.` };
        }
        // Patch 9C-1 (ruleset 2, the planner path): training or study with a learning target. The engine decides what
        // it is (a Skill he knows, a learning goal, a new technique), checks its teacher and books time, the session and
        // its progress, or nothing at all (a question, a refusal)
        // .281 Etappe 7 (Wirtschaftsreview B11, ENT-356): a train or study that names no target while learning goals are
        // open goes the same way: the one open goal goes on (growth.js learningActivity), several are a question before
        // any time passes; with none open it stays the ordinary activity below. .281 GR1: only a bare "I keep training"
        // goes on (typed fields: no learn, teacher, material and no thing of its own, what); an activity with a thing of
        // its own ("I study the old map") is the ordinary activity, never progress of a goal it does not name
        if (envx?.c && LEARNING.has(c.kind) && rulesetOf(s) >= 2 && (c.learn || c.teacher || c.material || (!c.what && openGoals(s).length))) {
            const minutes = engineMinutes(content, s, c);
            const r = learningActivity(s, content, c, minutes, s.clock.minute);
            if (r.status !== 'resolved') return { status: r.status, reason: r.reason, line: r.line };
            emit({ t: 'time.advanced', d: { minutes, why: c.kind } });
            ctx.auth.booked_min = (ctx.auth.booked_min || 0) + minutes;
            ctx.auth.timeCap = Math.max(ctx.auth.timeCap, ctx.auth.booked_min);
            ctx.expectedKeys[String(c.seq)] = 'activity';
            ctx.engineLines.push(`TIME — ${c.kind}: ${minutes} min (now ${formatClock(s.clock.minute)})`);
            r.events.forEach(emit);
            ctx.engineLines.push(r.engine);
            return { status: 'resolved', cap: minutes, line: `${r.line} ${minutes} minutes pass; it is now ${formatClock(s.clock.minute)}. Narrate it at that length.` };
        }
        if (envx?.c && rulesetOf(s) >= 2 && c.kind === 'craft' && c.material) {
            const material = s.objects[c.material];
            const qty = c.qty;
            if (!material || material.holder?.entity !== 'pc' || material.kind !== 'resource' || material.for_quests?.length ||
                useOf(content, material) !== 'consumable' || material.effect || !Number.isSafeInteger(qty) || qty < 1 || qty > material.qty) {
                return { status:'refused', reason:'unavailable craft material', line:'CANNOT SPEND MATERIAL — identify held raw stock and its exact available quantity. Tools and reserved items stay with their holders.' };
            }
            ctx.conditionals.push({seq:c.seq,kind:'craft',material:material.id,qty,at:s.scene.at});
            ctx.extra.push(`MATERIAL — ${qty} of ${material.name} will be used up if the craft is completed here. Its tools stay with their holders.`);
        }
        const t = content.rules.time;
        // PULSE package C (src/v4/pulse.js pulseClaimPause, plan §6 C): a pause the engine books is decided before its
        // time and recovery: an open window that cuts it short books only the minutes he rested (and their recovery)
        const pause = envx?.c && PAUSE_KINDS.has(c.kind) ? engineMinutes(content, s, c) : null;
        const cut = pause && ctx.pulse ? pulseClaimPause(s, content, ctx, emit, c, pause, ctx.env.commands, envx?.dice || null) : null;
        const cap = cut && !cut.at_end ? Math.ceil(cut.after_min * t.minutes_factor)
            : c.until ? untilMinutes(content, s, c.until) : c.minutes ? Math.ceil(c.minutes * t.minutes_factor) : t.default_cap_min;
        ctx.auth.timeCap = Math.max(ctx.auth.timeCap, cap);
        if (!view && YIELDING.has(c.kind)) ctx.auth.gather = true;
        if (!view && ROAMING.has(c.kind)) ctx.auth.roam = true;
        // Fachplan Reise/Ort/Szene §3.2/§3.9 (E1): a search, a gathering or an errand without a way of its own in this message
        // is a local step: it may find a place of the area he is in (the habitat, the settlement, the land around him),
        // never take him into another settlement, a Dungeon or a known place elsewhere (movement.js localEnd)
        // (E3: a go whose relation is this search is the search itself, not another way of the message – that one command, c.via)
        if (!view && ROAMING.has(c.kind) && envx?.c && rulesetOf(s) >= 2 && !(ctx.env?.commands || []).some((x) => x !== c.via && ['go', 'journey.continue'].includes(x.type))) {
            const at = s.scene.at;
            const scope = scopeOf(s, content, at);
            // §3.7: where his search may lead him, as the world takes it over
            if (scope.kind !== 'dungeon' && scope.kind !== 'building') ctx.extra.push(`SEARCHES — ${String(c.what || 'around').slice(0, 80).replace(/[\s,;:.]+$/, '')} around ${placeName(s, scope.id)}: it may lead him to one place of it out in the open; no other settlement, Dungeon or known place elsewhere.`);
        }
        if (RESTING.has(c.kind)) ctx.auth.rest = true;
        ctx.expectedKeys[String(c.seq)] = 'activity';
        const span = c.until ? UNTIL[c.until] || `until ${c.until}` : c.minutes ? `for ${c.minutes} minutes` : 'for a while';
        // Prototype C: the engine books a duration it can name, and the recovery of rest and sleep, in this turn's
        // record (a swipe or a regeneration reuses it); the extractor's time for the same span is not counted again
        // Patch 8: a find of a Living Dungeon's level (the crystal vein): its yield of this cycle, booked now (src/v4/living.js)
        const find = envx?.c && c.kind === 'gather' ? gatherEvents(s, trueDungeonOf(s, s.scene.at), `${c.what || ''} ${c.quote || ''}`) : null;
        if (find) {
            find.events.forEach(emit);
            ctx.auth.gather = false;
            if (find.item) ctx.booked.grants.push(find.item);
        }
        const planned = envx?.c && c.kind !== 'search' ? engineMinutes(content, s, c) : null;
        // package C: a pause cut short in the middle books the minutes before the cut, never more and never less than 15
        const booked = cut && !cut.at_end ? cut.after_min : planned;
        if (find && !booked) return { status: 'resolved', cap, line: find.line };
        if (booked) {
            emit({ t: 'time.advanced', d: { minutes: booked, why: c.kind } });
            ctx.auth.booked_min = (ctx.auth.booked_min || 0) + booked;
            ctx.auth.timeCap = Math.max(ctx.auth.timeCap, ctx.auth.booked_min);
            ctx.engineLines.push(cut && !cut.at_end ? `TIME — ${c.kind} ${span}: cut short after ${booked} of ${planned} min (now ${formatClock(s.clock.minute)})` : `TIME — ${c.kind} ${span}: ${booked} min (now ${formatClock(s.clock.minute)})`);
            let rec = '', recText = '';
            const companions = [];
            if (RESTING.has(c.kind)) {
                const r = recoveryEvents(s, content, booked, c.kind);
                r.events.forEach(emit);
                for (const m of following(s).filter(m=>!m.watch && s.entities[m.who]?.sheet)) {
                    const own = recoveryEvents(s,content,booked,c.kind,m.who);
                    own.events.forEach(emit);
                    ctx.engineLines.push('RECOVERY — '+s.entities[m.who].name+' · '+own.text);
                    companions.push({ name: s.entities[m.who].name, text: own.text });
                }
                recText = r.text;
                ctx.auth.recovered = true;
                ctx.engineLines.push(`RECOVERY — ${r.text}`);
                // Patch 8.4.3 (live 22.10.2026 09:00: MP 8→29 booked, the story said the mana stayed spent): what came back
                rec = ` Recovery booked: ${r.text}; tell what came back as it came back, never that it did not.`;
            }
            const display = pauseDisplay(s, c, { booked, planned, cut, rec: recText, companions });
            if (find) return { status: 'resolved', cap, line: `${find.line} ${booked} minutes pass; it is now ${formatClock(s.clock.minute)}.` };
            if (cut && !cut.at_end) return { status: 'resolved', cap, display, line: `${VERBS[c.kind] || String(c.kind).toUpperCase()} ${c.what ? `${c.what} ` : ''}${span} — CUT SHORT by the engine after ${booked} of the ${planned} minutes (REST INTERRUPTED below): it is now ${formatClock(s.clock.minute)}.${rec} Narrate the ${c.kind} up to that moment and what ends it; he does not get the rest of it.` };
            if (cut) return { status: 'resolved', cap, display, line: `${VERBS[c.kind] || String(c.kind).toUpperCase()} ${c.what ? `${c.what} ` : ''}${span} — resolved by the engine: ${booked} minutes pass; it is now ${formatClock(s.clock.minute)}.${rec} Narrate it as done, at that length; as it ends comes what REST INTERRUPTED below names.` };
            return { status: 'resolved', cap, display, line: `${VERBS[c.kind] || String(c.kind).toUpperCase()} ${c.what ? `${c.what} ` : ''}${span} — resolved by the engine: ${booked} minutes pass; it is now ${formatClock(s.clock.minute)}.${rec} Narrate it as done, at that length; do not cut it short or add time.` };
        }
        if (c.kind === 'search' && envx?.dice) {
            // Patch 6: the same search at the same place, nothing changed there and nothing new in his hands: no second
            // roll (src/v4/features.js); another focus or method is a new search
            // .286 (OPT D2): after his ways to a known place nearby, his search is the search of that place (commandSequence
            // ctx.searchAt) – rolled now, so the story tells it, but what it finds and records there is held as a conditional and
            // booked only on his arrival there (world.js bookArrival); without it, it expires with nothing found or recorded
            const there = ctx.searchAt && ctx.searchAt !== s.scene.at ? ctx.searchAt : null;
            const place = there || s.scene.at;
            const held = there ? [] : null;
            const out = held ? (e) => held.push(e) : emit;
            const focus = String(c.what || c.quote || 'the area');
            // .287 (GPT-287-03): a hunt (pulse.js huntSearch) is one from its first try: besides the beings it seeks it finds
            // only what its own other words name (besides: a combined search, "the serpents and the old snare"), never the
            // first hidden thing of the place; a hunt that goes on (huntOn) finds none of them, the place being unchanged
            const hunting = !!envx.c && huntSearch(s, content, place, focus);
            const besides = hunting ? besidesSought(s, content, focus, place) : null;
            // N10.1 (ENT-446, Core #7 Check Gate): a search rolls nothing by default – an ordinary search, a hunt, a look round,
            // following tracks are the narrator's, whatever population, contract or words. Only an engine-hidden thing it would
            // find (hiddenAtStake: a hidden feature, way or contract thing) is a PER check, and that roll decides only it
            const stake = envx.c && !awayFrom && !huntOn ? hiddenAtStake(s, place, focus, besides) : null;
            // the camp's hidden stash he searches for (camp.js stash): what the story may uncover there only on its success
            // (world.js campGroundAllowed) – a hidden thing at stake too, its roll as before
            const stash = !!envx.c && !stake && !!ctx.camp?.stash && !ctx.camp.far;
            const rolls = !envx.c || !!stake || stash;
            const actor = s.entities.pc?.sheet ? effectiveStats(s.entities.pc.sheet, content).PER ?? 5 : 5;
            const opposition = content.rules.checks?.difficulty_scores?.moderate ?? 6;
            const check = resumed ? { actor_score: resumed.actor, opposition: resumed.opposition, chance: resumed.chance, roll: resumed.roll, success: true }
                : rolls ? resolveCheck(envx.dice, { label: `Search: ${hunting && besides.length ? besides.join(' ') : c.what || 'the area'}`, actor, opposition })
                : { actor_score: null, opposition: null, chance: null, roll: null, success: true, free: true };
            // the search itself always goes on (the narrator's); only the old engine path (no world contract) decides it by its roll
            const sought = envx.c ? true : check.success;
            // what is hidden here is found by the engine only with the check's success (what it is, not a hint)
            const hit = envx.c && check.success && !awayFrom && (rolls || resumed) ? (stake || (resumed ? hiddenAtStake(s, place, focus, besides) : null)) : null;
            const pick = hit?.pick || null;
            const hiddenWay = hit?.hiddenWay || null;
            const wayFirst = !!hiddenWay && (!pick || (hiddenWay.named && !keyOf(`${pick.name} ${pick.kind}`).some((w) => keyOf(focus).includes(w))));
            const thing = hit?.thing || null;
            const bound = thing ? bindAnchorEvents(s, thing.id, { how: 'search', at: place, turn: s.turn, seq: c.seq ?? null, evidence: focus, contract: thing.contract,
                halted: ctx.pulse?.haltedAt != null && ctx.pulse.haltedAt <= (c.seq ?? 0) }) : null;
            const anchored = bound && !bound.error && bound.events.length ? { ...thing, ref: bound.ref } : null;
            if (anchored) bound.events.forEach(out);
            const found = anchored ? null : wayFirst ? null : pick;
            const way = anchored ? null : wayFirst ? hiddenWay.link : null;
            if (way) out(linkEvent({ ...way, hidden: false, found: { turn: s.turn, minute: s.clock.minute, how: 'search' } }));
            // what it found is found before the search is remembered: the place as this search left it (placeState)
            if (found) out(featureEvent({ ...found, hidden: false, found: { turn: s.turn, minute: s.clock.minute, how: 'search' }, history: [...(found.history || []), { turn: s.turn, minute: s.clock.minute, what: 'found by his search' }] }));
            // Arch-Paket 3 (§13.4.5, K0 quarry simplified): a world hunt's search decides its result before the reply: one
            // animal of the sought population with an id here, or a fresh trail of it (quarry.js). A search held for an
            // arrival (there) or beside a way of this message is resolved on his arrival, from what the reply admitted (world.js)
            const quarry = !anchored && !found && !way && envx.c ? chosenQuarry(s, content, c, ctx, place) : null;
            const stationary = !there && !ctx.env.commands.some((a) => a.type === 'go' || a.type === 'journey.continue')
                && ctx.env.commands.filter((a) => a.type === 'activity').length === 1;
            const resultHere = quarry && stationary && sought
                ? (quarry.goal === 'individual' ? findIndividual(s, content, quarry, envx.dice, emit) : quarryTrail(s, quarry, emit)) : null;
            const record = {
                what: String(c.what || 'search the area').slice(0, 80), stat: rolls || resumed ? 'PER' : null, actor: check.actor_score,
                opposition: check.opposition, chance: check.chance, roll: check.roll, success: sought,
                claimed: sought, by: 'engine', seq: c.seq, ...(resumed ? { resumed: resumed.seq } : {}),
                // N10.1 (ENT-446): success is the search's (always, with the world contract); a roll is that of the hidden thing
                // at stake (hidden_success); a hunt is marked for its own lines
                ...(hunting ? { hunt: true } : {}), ...(envx.c && (rolls || resumed) ? { hidden_success: check.success } : {}),
                ...(quarry ? { quarry, ...(resultHere ? { result: resultHere } : {}) } : {}),
                ...(envx.c ? { search: !awayFrom, at: place, focus: keyOf(focus), found: found?.id || way?.id || anchored?.ref || null, sig: placeState(s, place) } : {}),
            };
            out({ t: 'check.recorded', d: record });
            ctx.searchChecks.push(record);
            if (held) ctx.conditionals.push({ seq: c.seq, kind: 'search', condition: 'arrive', at: place, events: held });
            // §5.8: only a search the engine resolved with success seeks a population or a contract's target
            if (sought && ctx.pulse) for (const x of searchSought(s, content, focus)) if (!(resultHere && x.population === quarry.population)) pulseSought(ctx, x);
            // N10.1: a check that failed finds nothing hidden (said plainly); the rest of the search is the narrator's regardless
            const missed = envx.c && rolls && !check.success ? `NOT FOUND — ${hunting ? `${besides.join(' ')}: nothing hidden of that is found` : stake?.afar ? `${stake.afar.spec.name} is not found here` : 'nothing hidden is found'} this way (say so plainly; what is hidden here stays hidden, another place, method or tool may still find it). ` : '';
            const engineOnly = 'hidden caches and treasure, traps and secret ways are the engine\'s alone: never invent one';
            const result = missed + (anchored
                ? `SUCCESS — he finds ${anchored.name} (${anchored.ref}), the thing of the contract "${anchored.contract.title}": tell plainly what it is and where it lies here; he knows it now (taking it is his own decision)`
                : way
                ? `SUCCESS — he finds ${way.name || 'a hidden way'} (${way.id}), leading to ${placeName(s, otherEnd(way, place))}: tell plainly where it is and where it leads as far as he can see; he knows it now (going through it is his own decision)`
                : found
                ? `SUCCESS — he finds ${found.name} (${found.id}, a ${found.kind}${found.trigger ? ` that springs on ${found.trigger}` : ''}): tell plainly what it is and where; he knows it now`
                : resultHere?.kind === 'contact' ? contactLine(s, content, quarry, resultHere)
                : resultHere ? `SUCCESS — he finds a fresh trail of the ${quarry.species} (${resultHere.ref}) leading on from here: tell plainly what he finds and where it leads; following it brings him to the animal, without another search (following it is his own decision)`
                : hunting ? huntLine(s, content, focus, place, huntOn || huntedBefore(s, content, place, focus), !!quarry && !stationary)
                // Patch 8.4.1 (live 22.10.2026 05:43, turn 16): in a Living Dungeon a found foe would be the story's, not
                // the engine's; there the search finds a thing, a way or a lead, never a foe
                : envx.c && livingOf(s, trueDungeonOf(s, place)) && insideOf(s, trueDungeonOf(s, place))
                    ? `OPEN — tell a concrete discovery or an actionable lead of what is there to be found (a thing in plain view, a mark, tracks or a sound that lead on into the level); it brings no foe: the foes of this level come only as the engine adds them (the LEVEL line); ${engineOnly}; a teaser-only answer is not a resolved search`
                : envx.c
                    // N10.1 (ENT-446): the ordinary search is the narrator's
                    ? `OPEN — tell concretely what he finds that is there to be found (what lies in plain view, signs or tracks and where they lead, a lead, a creature the place holds); ${engineOnly}; a teaser-only answer is not a resolved search`
                : check.success
                    ? 'SUCCESS — reveal a concrete discovery, encounter or actionable lead; a teaser-only answer is not a resolved search'
                    : 'FAILURE — resolve it concretely as no relevant find, a false lead, danger/complication, or this avenue being exhausted; do not repeat an interchangeable hint');
            const where = there ? ` at ${placeName(s, there)}, once he is there (his way of this message): if the reply does not take him there, he does not search there and finds nothing of it` : '';
            const rolled = resumed ? `SEARCH CHECK — his successful search of the last turn, which the world never received, taken up (no new roll)`
                : !rolls ? (hunting ? 'HUNT — an ordinary hunt, no roll' : 'SEARCH — an ordinary search, no roll')
                : `SEARCH CHECK${hunting && besides.length ? ` for ${besides.join(' ')}` : stake?.afar ? ` for ${stake.afar.spec.name}` : envx.c ? ' for what is hidden here' : ''} (PER ${check.actor_score} vs ${check.opposition}): ${check.chance}% (d100 ${check.roll})`;
            return { status: 'authorized', success: sought, cap, line: `SEARCHES ${c.what ? `${c.what} ` : ''}${span}${where}. ${rolled} → ${result}.` };
        }
        return { status: 'authorized', cap, line: `${VERBS[c.kind] || String(c.kind).toUpperCase()} ${c.what ? `${c.what} ` : ''}${span} (at most ${cap} minutes; the story decides how long it takes and what it yields).` };
    },
    take(s, content, c, ctx, emit, envx) {
        // Prototype C (4.3.0-c.6.6.4): the pelts and fangs of foes looted at the fight's end are in his pack already
        const looted = envx?.c && c.object && typeof c.object === 'object' && LOOT_WORDS.test(String(c.object.new || '')) ? lootedHere(s) : [];
        if (looted.length) return { status: 'resolved', reason: 'looted already', done: true, line: `NOTHING MORE — what ${looted.map((id) => who(s, id)).join(', ')} left was credited at the fight's end (the engine's automatic loot, in his pack).` };
        if (envx?.c && rulesetOf(s) >= 2 && c.object?.new && looksDownOnCamp(s) &&
            (ordinarySupply(c.object.new) || /\bcamp\b/i.test(c.quote || ''))) {
            const here = Object.values(s.objects).filter(o => o.holder?.loc === s.scene.at && sameGoods(o.name, c.object.new));
            if (here.length === 1) c = {...c, object:here[0].id};
            else return {status:'refused', reason:'camp not reached', line:'CANNOT TAKE — he is at the observation point. No such accessible object is identified here.'};
        }
        // Once inventoried, taking a camp object resolves its existing ID, even after it was moved or consumed.
        if (envx?.c && c.object?.new && s.places[s.scene.at]?.camp_stock) {
            const stock = s.places[s.scene.at].camp_stock.map(id => s.objects[id]).filter(Boolean);
            const candidates = new Set([...stock, ...Object.values(s.objects).filter(o => o.holder?.loc === s.scene.at ||
                (o.holder?.entity && s.scene.present.includes(o.holder.entity)))]);
            const matches = [...candidates].filter(o => sameGoods(o.name, c.object.new));
            if (matches.length === 1) c = {...c, object:matches[0].id};
            else return {status:'refused', reason:'no identified camp object', line:'CANNOT TAKE — identify an existing object here; the camp inspection establishes no further supply.'};
        }
        // Nutzertest D3 (ENT-430): goods a seller here has on open offer are bought, never taken by a TAKE of a new thing
        // ("A torch, 2 gold." – "I take the torch and walk out" put a free torch in his pack). Exactly one such line: his
        // confirmation card for it at the offer's own price (purchaseCard); several: the question which. Nothing is taken
        if (envx?.c && rulesetOf(s) >= 2 && c.object && typeof c.object === 'object' && !isLooseCoin(c.object.new)) {
            const rows = Object.values(s.offers || {}).filter((o) => o.status === 'open' && !o.canon && !o.bid && !o.gate && o.at === s.scene.at && present(s, o.seller))
                .flatMap((o) => wantedLines(String(c.object.new), o.lines.filter((l) => (l.kind || 'goods') === 'goods' && selectableLine(o, l) && Number.isInteger(l.price_gold))).map((l) => ({ o, l })));
            if (rows.length === 1) {
                const { o, l } = rows[0];
                const gold = pricePositions(o, [{ id: l.id, units: Number(l.qty) || 1 }]).gold;
                const card = Number.isInteger(gold) && gold > 0 ? purchaseCard(s, content, { ...c, type: 'pay', to: o.seller, amount_gold: gold, for: l.what }, ctx, emit, { state: 'verified', gold, act: 'unclear' }) : null;
                const id = card ? `dec.pay.t${s.turn}.${c.seq}` : null;
                return { status: 'pending', reason: 'for sale', line: `NOT TAKEN — ${l.what} is ${who(s, o.seller)}'s ware for sale (${formatGold(l.price_gold)}); it becomes his by buying it, not by taking it.${id ? ` Confirmation card ${id}: buy it for ${formatGold(gold)}; only "#pay ${id}" (the card's button) or his clear words to buy it pay.` : ''} Nothing changed hands.`,
                    extra: [`OPEN DECISION — Alaric has NOT bought ${l.what}: it stays ${who(s, o.seller)}'s, and he does not take it in this reply.`] };
            }
            if (rows.length > 1) return { status: 'clarify', reason: 'which ware?', line: `CLARIFY — which of the wares for sale does he mean: ${rows.map(({ l }) => `${l.what} (${formatGold(l.price_gold)})`).join(' or ')}? They are bought, not taken.` };
        }
        if (c.object && typeof c.object === 'object') {
            ctx.auth.take.push(c.seq);
            ctx.auth.takeNames = { ...(ctx.auth.takeNames || {}), [String(c.seq)]: String(c.object.new).slice(0, 80) };
            // .281 Etappe 5 (B15, ENT-358): the units this step takes go with it (the world applier's fallback object of a
            // bare confirmation is that many, never one of "three horseshoe nails"); a record without them is one
            if (Number.isSafeInteger(c.qty) && c.qty > 1) ctx.auth.takeQty = { ...(ctx.auth.takeQty || {}), [String(c.seq)]: c.qty };
            ctx.expectedKeys[String(c.seq)] = 'take';
            // loose coin is his purse's number, never an item: what the engine booked already (a Guild payout) is his,
            // coin the story newly lets him take (loot, a found purse's contents) the extractor books as coin
            if (isLooseCoin(c.object.new)) return { status: 'authorized', line: `TAKES — ${c.object.new}, if it is there; coin counts in his purse (coin the engine already paid him is not counted again).` };
            return { status: 'authorized', line: `TAKES — ${c.object.new}, if it is there (the story decides whether he gets it).` };
        }
        const o = objectOf(s, content, c.object);
        if (!o) return { status: 'refused', reason: 'unknown object', line: 'CANNOT TAKE — there is no such thing here.' };
        if (o.holder?.entity === 'pc') return { status: 'refused', reason: 'he holds it already', done: true, line: `NOTHING TO DO — he holds ${o.name} already.` };
        // User29 P33 (#136, §16.3): a thing the story laid out in the turn the engine granted a reward of its kind and number,
        // without saying which (world.js engineDuplicate): it may be that reward, already his. A take books no second one on
        // that claim; it stays where it lies (a real further find of another number or kind is taken as usual)
        const dupOf = (o.source?.possible_duplicate_of || []).filter((id) => s.objects?.[id]);
        if (dupOf.length) {
            const g = s.objects[dupOf[0]];
            return { status: 'refused', reason: 'possible engine duplicate', done: true, line: `NOT TAKEN — ${o.name}: the story laid ${o.qty > 1 ? 'them' : 'it'} out in the turn the engine granted ${dupOf.length > 1 ? `${dupOf.length}× ` : ''}${g.name} (${dupOf.join(', ')}), already ${g.holder?.entity === 'pc' ? 'in his pack' : `with ${who(s, g.holder?.entity)}`}; ${o.qty > 1 ? 'they may be' : 'it may be'} that very reward. The engine books no second one on that claim: nothing changed hands.` };
        }
        // Nutzertest N3 (TAKE-01, N2-M-42003 #27/#28, D3: the engine protects possession and double bookings): "*i put a coin
        // down beside the pot*" with the ground's "Take" became buy of the salve pot (no price known: WANTS) and take of the
        // clerk's displayed pot, which went into his pack for nothing; his purchase at #28 then made a second pot. A thing a
        // buy or an accepted offer of this very message names becomes his by that purchase only, never by a take beside it
        const buying = envx?.c && rulesetOf(s) >= 2 ? (env(ctx).commands || []).find((x) => x !== c && buysThing(s, x, o)) : null;
        if (buying) return { status: 'refused', reason: 'he is buying it', done: true, line: `NOT TAKEN — ${o.name}: he is buying it in this message; it becomes his by that purchase (as the engine books it), not by taking it as well. Nothing changed hands by the take.` };
        // Prototype C (4.3.0-c.6.6.3): the thing someone here keeps ready for his contract (the crate the chirurgeon set out,
        // the basket on the chandler's counter) is his to take, unless they hold it back for a reason of their own: the
        // story decides, and their hand-over books it. Anything else of theirs stays theirs (live 11.10.2026)
        const keeper = o.holder?.entity;
        if (keeper && envx?.c && present(s, keeper) && (o.for_quests || []).some((id) => s.quests[id]?.status === 'active' && s.quests[id]?.taker === 'pc')) {
            return { status: 'authorized', uncertain: true, line: `TAKES — ${o.name} from ${who(s, keeper)}, who keeps it for his contract: he takes it along unless ${who(s, keeper)} holds it back for a reason of their own (the story decides; if it stays with them, nothing that was to follow it happens).` };
        }
        if (keeper && envx?.c && rulesetOf(s) >= 2 && s.entities[keeper]?.kind === 'npc' &&
            present(s, keeper) && !wareOnSale(s, o)) {
            // A request can be accepted in the story. No possession or dependent action is authorised in advance.
            ctx.expectedKeys[String(c.seq)] = 'take';
            ctx.conditionals.push({seq:c.seq,kind:'receive',object:o.id,from:keeper,qty:c.qty ?? o.qty ?? 1});
            return { status: 'pending', reason: 'awaiting handover', line: `REQUESTS — ${who(s, keeper)} holds ${o.name} (${o.id}). They may hand it to Alaric as a gift or loan, or retain it. Continue their actual offer and his response. It changes hands only if they complete the handover.` };
        }
        // .281 Etappe 5 (Wirtschaftsreview B8, ENT-363): a dead holder holds nothing back. What a body lying here still
        // has is within his reach like a thing on the ground of this place (a shut container, a ware on sale and the
        // units as there): the same object, moved once, its quest binding with it; the engine's loot of the body is no
        // part of it and is not credited again. A body elsewhere is out of reach; the living keep what they hold
        const dead = keeper && envx?.c && s.entities[keeper]?.status === 'dead';
        const body = dead && s.scene.present.includes(keeper);
        if (dead && !body) return { status: 'refused', reason: 'it is not here', line: `CANNOT TAKE — ${o.name} is with ${who(s, keeper)}'s body, which is not here.` };
        if (keeper && !body) return { status: 'refused', reason: 'someone holds it', line: `CANNOT TAKE — ${who(s, keeper)} holds ${o.name}; ${who(s, keeper)} would have to give it.` };
        const box = body && o.in ? s.features?.[o.in] : null;
        const access = body ? (box?.status === 'active' && box.kind === 'obstacle' ? { ok: false, shut: box } : { ok: true }) : groundAccess(s, o);
        if (!access.ok && !access.shut) return { status: 'refused', reason: 'it is not here', line: `CANNOT TAKE — ${o.name} is not here.` };
        // Patch 7: a thing in a container that is still shut (the locked chest): opened first, by his attempt
        const shut = access.shut;
        if (shut) return { status: 'refused', reason: 'shut in', line: `CANNOT TAKE — ${o.name} is in ${shut.name} (${shut.id}), which is not open yet: he has to get it open first (an attempt).` };
        // D5 (.175): ware on sale (the Primer in the case) is bought, not taken; a deliberate theft is no part of TAKE. .178:
        // also after its offer closed (the other quill on display), then by a new offer of the seller
        const sale = wareOnSale(s, o);
        if (sale) return { status: 'refused', reason: 'for sale', line: `CANNOT TAKE — ${o.name} is ${who(s, sale.offer.seller)}'s ware for sale${Number.isInteger(sale.line.price_gold) ? ` (${formatGold(sale.line.price_gold)})` : ''}; it becomes his by buying it (${sale.open ? 'accepting the offer' : `a new offer from ${who(s, sale.offer.seller)}`}), not by taking it.` };
        // Handel Stufe 0 (Fachplan Handel 11 §3.3, B03): what he sold or handed in belongs to its buyer; he gets it back by
        // buying it back or when its owner gives it to him, never by taking it where it lies
        const owner = !body ? foreignOwner(s, o) : null;
        if (owner) return { status: 'refused', reason: 'owned', line: `CANNOT TAKE — ${o.name} belongs to ${who(s, owner)} now (he sold it); he gets it back only by buying it back or when ${who(s, owner)} gives it to him, not by taking it.` };
        if (Number.isSafeInteger(o.source?.surrender_gold) && o.source.surrender_gold>0) {
            const units=c.qty ?? o.qty ?? 1;
            if (!Number.isSafeInteger(units) || units<1 || units>(o.qty ?? 1)) return {status:'refused',reason:'invalid coin quantity',line:'CANNOT TAKE — choose available loose coin.'};
            const gold=o.source.surrender_gold*units;
            emit({t:'object.consumed',d:{id:o.id,qty:units,by:'returned to purse'}});
            emit(coinMove(s,{id:'pc',delta:gold,why:'recovered loose coin',base:s.entities.pc.sheet.gold}));
            return {status:'resolved',line:`TAKES — ${gold} gold returned to his purse.`};
        }
        // Arch-P5 fix (GPT-P34-01; Fachplan §13.1 P Besitz, §13.2.1 rule 1): using a thing where it lies is no acquisition.
        // A thing lying here that a later rest or sleep of this very message only uses (its shelter, or the thing its words
        // name) stays where it lies, and he does not hold it: the story tells the use. Original A0-24042 #60: "I take the
        // folded blanket by the fire, wrap up in it, and sleep until morning" booked Harn's blanket into his pack for good.
        // He takes it along by a take of its own (or a later step of this message that gives, sells, drops, uses or
        // equips it); a gift is the giver's hand-over (world.js objectMove), as before
        if (envx?.c && rulesetOf(s) >= 2 && !body && o.holder?.loc === s.scene.at && !(o.for_quests || []).length && usedInPlace(o, c, env(ctx).commands)) {
            return { status: 'resolved', reason: 'used where it lies', line: `USES HERE — ${o.name}, where it lies, for this ${usedInPlace(o, c, env(ctx).commands)}: using it does not make it his, and it stays here.` };
        }
        const part = c.qty && c.qty < (o.qty ?? 1) ? c.qty : null;
        if (s.places[s.scene.at]?.camp_stock?.includes(o.id)) (ctx.booked.campTakes ||= []).push({at:s.scene.at, id:o.id});
        emit({ t: 'object.moved', d: { id: o.id, to: { entity: 'pc' }, ...(part ? { qty: part, split: freeObjectId(s, `${o.id}_${s.turn}`) } : {}) } });
        return { status: 'resolved', line: `TAKES — ${o.name}${(part || o.qty) && (o.stack || (o.qty ?? 1) > 1 || o.unit) ? ` (${part || o.qty}${o.unit ? ` ${o.unit}` : ''})` : ''}${body ? ` from ${who(s, keeper)}'s body` : ' along'}.` };
    },
    drop(s, content, c, ctx, emit, envx) {
        // Patch 3 (live 18.10.2026: "he leaves the staff with them" while the staff stayed equipped): gear he wears or
        // wields comes off first, then it lies here; it gives him nothing while it lies here
        const object = objectOf(s, content, c.object);
        const worn = typeof c.object === 'string' && c.object.startsWith('item.') && (!object || object.holder?.consumed === 'equipped') && Object.values(s.entities.pc.sheet.equipment || {}).some((r) => r === c.object.slice(5) || r?.object === c.object.slice(5));
        const off = worn ? HANDLERS.unequip(s, content, { ...c, object: c.object }, ctx, emit) : null;
        // Patch 7.1: a piece of his own, taken off, is that object again
        const o = objectOf(s, content, worn && s.objects[c.object.slice(5)] ? c.object.slice(5) : c.object);
        if (!o || o.holder?.entity !== 'pc') return { status: 'refused', reason: 'he does not hold it', line: `CANNOT DROP — he does not hold ${o ? o.name : 'that'}.` };
        const qty = c.qty && c.qty < (o.qty ?? 1) ? c.qty : null;
        if (o.template) {
            const n = qty || o.qty;
            transferTemplate(s, o, { loc: s.scene.at }, n, c.seq, ctx, emit, envx, { drop: true });
        } else if (envx?.c) transferCargo(s, content, emit, o, { loc: s.scene.at }, qty, c.seq, { drop: true });
        else emit({ t: 'object.moved', d: { id: o.id, to: { loc: s.scene.at }, ...(qty ? { qty, split: `${o.id}_${s.turn}` } : {}) } });
        return { status: 'resolved', line: `DROPS — ${o.name}${qty ? ` (${qty})` : ''}${off ? ' (taken off first: no longer equipped)' : ''}; it stays here, not his gear until he takes it again.` };
    },
    give(s, content, c, ctx, emit, envx) {
        // Arch-P3/4 fix (§13.5): the recipient he names by name is that known person (Marta at the Weary Ox), never "no such
        // person"; custody, presence and the hand-over checks below stay
        if (envx?.c && knownPersonNamed(s, c.to)) c = { ...c, to: knownPersonNamed(s, c.to) };
        const text = envx?.text || (env(ctx).commands || []).map(x => x.quote || '').join(' ');
        const commerce = /\b(?:pay me|sell\w*|what (?:it|they)(?:'s| is| are) worth)\b/i;
        const bid = Object.values(s.offers).some(o => o.status === 'open' && o.bid && o.seller === c.to && o.lines.some(l => l.object === c.object));
        if (envx?.c && rulesetOf(s) >= 2 && (commerce.test(c.quote || '') || (bid && commerce.test(text)))
            && !/\b(?:as a gift|for free|no payment|do not pay|don't pay)\b/i.test(c.quote || text)) {
            return { status: 'pending', reason: 'commercial handover needs a sale', line: 'NOT GIVEN AWAY — this handover is for a sale or appraisal. The goods stay Alaric’s until a price is agreed and the sale books both goods and coin.' };
        }
        const o = objectOf(s, content, c.object);
        const withTurnIn = envx?.c ? deskHandover(s, content, c, ctx, o) : null;
        if (withTurnIn) return withTurnIn;
        if (!o || o.holder?.entity !== 'pc') return { status: 'refused', reason: 'he does not hold it', line: `CANNOT GIVE — he does not hold ${o ? o.name : 'that'}.` };
        // Prototype C (4.3.0-c.6.6.3): "I'll follow you up to hand it over myself": he goes to the one he hands it to, in this
        // message. The hand-over waits for them: booked when the story has it change hands there (src/v4/world.js); if the
        // reply does not bring him to them, or they will not take it, he keeps it (live 11.10.2026, Sister Maren)
        // Arch-P5 fix (GPT-P34-03): after a coupled way (booked at its command) as after an open one: the one not in sight
        // there takes it only as the story brings them to him
        const coupledTo = ctx.auth.gos.find((g) => g.booked && (g.seq ?? 0) < (c.seq ?? 0) && g.to === s.scene.at && !present(s, c.to));
        if (envx?.c && c.to !== 'pc' && (!present(s, c.to) || (rulesetOf(s) >= 2 && ctx.auth.gos.at(-1)?.to !== s.scene.at)) && (!o.template || rulesetOf(s) >= 2) && (openGos(ctx).some((g) => (g.seq ?? 0) < (c.seq ?? 0)) || coupledTo)) {
            const toName = typeof c.to === 'string' && s.entities[c.to] ? who(s, c.to) : String(c.to?.new || c.to || 'the one he goes to').slice(0, 60);
            ctx.conditionals.push({ seq: c.seq, kind: 'give', object: o.id, template: o.template || null, qty: c.qty ?? null, to: typeof c.to === 'string' && s.entities[c.to] ? c.to : null, toName: c.to?.new || null, at: ctx.auth.gos.at(-1)?.to || null, condition: 'hand_over' });
            return { status: 'conditional', condition: 'hand_over', line: `GIVES, when he reaches ${toName} — ${o.name}, into their own hands. If the reply does not bring him to them, or they will not take it, he keeps it.` };
        }
        if (!present(s, c.to) || c.to === 'pc') return { status: 'refused', reason: 'nobody to give it to', line: `CANNOT GIVE — ${typeof c.to === 'string' && s.entities[c.to] ? `${who(s, c.to)} is not here` : 'there is no such person here'}.` };
        const qty = c.qty && c.qty < (o.qty ?? 1) ? c.qty : null;
        if (o.template) {
            const n = qty || o.qty;
            transferTemplate(s, o, { entity: c.to }, n, c.seq, ctx, emit, envx);
        } else if (envx?.c) transferCargo(s, content, emit, o, { entity: c.to }, qty, c.seq);
        else emit({ t: 'object.moved', d: { id: o.id, to: { entity: c.to }, ...(qty ? { qty, split: `${o.id}_${s.turn}` } : {}) } });
        return { status: 'resolved', line: `GIVES — ${o.name}${qty ? ` (${qty})` : ''} to ${who(s, c.to)}.` };
    },
    use(s, content, c, ctx, emit, envx) {
        if (envx?.c && typeof c.object?.new === 'string') {
            const words = text => normText(text).replace(/[^a-z0-9]+/g, ' ').trim();
            const asked = words(c.object.new);
            const bought = asked ? (ctx.boughtObjects || []).map(id => s.objects[id])
                .filter(o => o?.holder?.entity === 'pc' && o.qty > 0 && ` ${words(o.name)} `.includes(` ${asked} `)) : [];
            if (bought.length > 1) return { status: 'clarify', reason: 'which bought item?', line: 'CANNOT USE — more than one bought item matches; name which. None is consumed.' };
            if (bought.length === 1) c = { ...c, object: bought[0].id };
        }
        // Patch 3: a thing he takes in this very message ("cut some meat out ... cook it and eat it") is used once the
        // story has him take it (the world applier books it then); never before it is his
        if (c.object && typeof c.object === 'object' && typeof c.object.new === 'string') {
            // .281 Etappe 5 (B1, ENT-358): bound to exactly one earlier TAKE step of this message (its own goods where
            // the words fit several); the world applier then uses what that very step got him, never a namesake
            const earlier = Object.entries(ctx.auth.takeNames || {}).filter(([seq]) => Number(seq) < (c.seq ?? 0));
            const near = earlier.filter(([, name]) => sameWant(c.object.new, name));
            const exact = near.filter(([, name]) => sameGoods(c.object.new, name));
            const steps = exact.length ? exact : near;
            if (steps.length > 1) return { status: 'clarify', reason: 'which taken thing?', line: `CANNOT USE — ${String(c.object.new).slice(0, 60)} fits more than one thing he takes in this message (steps ${steps.map(([seq]) => seq).join(', ')}); name which. Nothing is used.` };
            const take = steps[0];
            if (!take) return { status: 'refused', reason: 'he does not hold it', line: `CANNOT USE — he does not hold ${String(c.object.new).slice(0, 60)}.` };
            ctx.conditionals.push({ seq: c.seq, kind: 'use', name: take[1], take: Number(take[0]), qty: c.qty ?? null, condition: 'taken' });
            // the stones' own authority (useItem): what the words of the content call a Skill or Passive Stone is said
            // to stay whole now, so the story tells no learning the engine cannot book after the reply
            const stone = envx?.c && ['stone', 'passive_stone'].includes(namedSource(content, { name: take[1] })) ? ' A stone that teaches is not woken in this message: it stays whole, and he wakes it in a message of his own once he holds it.' : '';
            return { status: 'conditional', condition: 'taken', line: `USES, once he has it — ${take[1]}${c.qty ? ` (${c.qty})` : ''}: only what the story lets him take (step ${take[0]}); if he gets none, he uses none.${stone}` };
        }
        // gear he wears or wields is used, never used up (a staff, a cloak)
        const tpl = typeof c.object === 'string' && c.object.startsWith('item.') ? c.object.slice(5) : null;
        if (tpl && Object.values(s.entities.pc.sheet.equipment || {}).includes(tpl)) {
            return { status: 'resolved', line: `USES — ${content.items.get(tpl)?.name || tpl} (his gear: it stays equipped and is not used up; the story tells what it does).` };
        }
        const o = objectOf(s, content, c.object);
        // N6 A (Mechanikrunde nach dem Naturtest, ENT-422): a thing here he only uses where it is (touches, drinks from,
        // pulls a little way, holds a moment) does not become his: no change of possession. What is not his is not used
        // up and gives no effect the engine books (no meal, no healing, no stone woken); a thing of his own is used as before
        if (o && o.holder?.entity !== 'pc' && envx?.c && rulesetOf(s) >= 2 && usableHere(s, o)) return useInPlace(s, content, o);
        if (!o || o.holder?.entity !== 'pc') return { status: 'refused', reason: 'he does not hold it', line: `CANNOT USE — he does not hold ${o ? o.name : 'that'}.` };
        return useItem(s, content, o, { qty: c.qty, seq: c.seq, ctx, emit, c: !!envx?.c });
    },
    pay(s, content, c, ctx, emit) {
        // Resolve canonical purposes before considering any free-payment proposal.
        const reg = s.offers[REGISTRATION_OFFER];
        const fee = feeOf(content);
        const theFee = c.amount_gold === null || c.amount_gold === undefined || c.amount_gold === fee;
        // Registration-purpose money belongs to the canonical service, never the ordinary cash fallback.
        const explicitPurpose = !c.for && registrationPaymentWords(c, env(ctx).text);
        const asksRegistration = explicitPurpose || (env(ctx).commands || []).some(x => x.type === 'guild.register');
        // Build .144 (B15): an open registration alone makes only the fee's own amount (or a payment without one) the fee;
        // an independent tip of another amount beside it stays an ordinary payment card
        const feePurpose = !c.for || /^(?:the )?fee$/i.test(c.for);
        const registrationFee = !independentPayment(c) && (/\b(?:regist\w*|membership|guild fee)\b/i.test(c.for || '')
            || (asksRegistration && feePurpose) || (reg?.status === 'open' && theFee && feePurpose));
        // Paket 1B (b; K0-24042 E4: "I pay the clerk two silver to register" – the engine knew the clerk as "the guard", the
        // payment read as one to someone else, registration and fee refused each other): the Guild's fee is paid to the
        // Guild. Who at its desk takes the coin is a detail of the story and no condition of the payment; only recipient
        // words he chose himself bind it (deskTaker). Personal payments keep their payee check.
        const desk = registrationFee && !!hallOf(s, s.scene.at);
        // Build .142 (finance consolidation §5): what his words prove of this payment – the coin of the act, its amount,
        // the payee – read once by the pure check; the type pay alone is no proof of outgoing coin.
        const ev = payArgument(env(ctx).text || c.quote || '', desk ? { ...c, recipient_quote: null } : c, { content, present: presentNames(s) });
        if (c.money && ['incomplete', 'contradicted'].includes(ev.state)) return { status: 'clarify', line: 'NOT PAID — the full money argument is incomplete or contradictory; nothing changed hands.' };
        if (ev.act === 'claim') return { status: 'refused', reason: 'asks for his own money', line: `NOT PAID — his words ask for money owed to Alaric; asking for or taking his own money pays nobody. His coin stays ${formatGold(s.entities.pc.sheet.gold)}.` };
        // a known obligation (the Guild fee, an offer, a purchase) gives the amount, never the will to pay: that is his
        // own act of paying, proven or at least a plain "I pay …" of his
        // Nutzertest D3 (ENT-430, variant B; M3-W-32063 #31 "I book the cot for the night at five gold, pay the innkeeper":
        // "NOT PAID — … the engine finds no hand-over of it"): on the planner's path his own "pay" in the words of this step is
        // his will to pay where they ask, doubt, refuse, set a condition or put off nothing (feeConsent) and name no other
        // amount; the hand-over of the coin need not stand in the same clause. Words that give something else for the money
        // ("I give Tam two plates for the 50 gold") are no payment. A free payment without an offer stays a card
        const plainPay = !!ctx.auth.c && rulesetOf(s) >= 2 && ev.act !== 'claim' && ev.act !== 'other'
            && !['incomplete', 'contradicted'].includes(ev.state) && (ev.state !== 'verified' || !Number.isInteger(c.amount_gold) || ev.gold === c.amount_gold)
            && feeConsent(env(ctx).text || c.quote, c)
            && payArgument(env(ctx).text || c.quote || '', { ...c, money: null }, { content, present: presentNames(s) }).act === 'will';
        const will = ev.act === 'outgoing' || ev.act === 'will' || plainPay;
        // Naturtest KR2-02 (§13.2.2 b; P1-A-31001 #16 "Twenty gold the once — done. I'll register, sign your rolls": refused
        // as "no free payment was proposed", told as registered, then explained away): the Guild's fee is an institutional
        // service; his own agreement to exactly that fee in his words chooses its payment as "I pay" does. The amount his
        // words name must be the fee; registration alone, a question or a refusal still pays nothing
        const feeAgreed = !will && registrationFee && theFee && ev.state === 'verified' && ev.gold === fee
            && agreesToAmount(env(ctx).text || c.quote || '', c.money?.quote);
        // Mechanik-Naturtest P1-HAN-02 (M1-C-31006 #33 "Twenty gold it is — I pay the fee and ask the clerk to register me":
        // "NOT REGISTERED — no free payment was proposed", told as paid and registered): his plain "I pay" in the words of
        // this very step is his will to pay the fee whose exact amount his words name in another clause of them; the same
        // reading as a payment without coin words (payArgument). A question or a refusal stays none
        const feeStated = !will && !feeAgreed && registrationFee && theFee && ev.state === 'verified' && ev.gold === fee && ev.act === 'unclear'
            && !/\?|\b(?:not|never|no)\b|n't\b/i.test(c.quote || '')
            && payArgument(env(ctx).text || c.quote || '', { ...c, money: null }, { content, present: presentNames(s) }).act === 'will';
        const willing = will || feeAgreed || feeStated;
        if (ctx.auth.c && rulesetOf(s) >= 2 && registrationFee) {
            if (membership(s)) return { status: 'refused', reason: 'already a member', line: 'NOT PAID — already registered; no second registration fee.' };
            if (!hallOf(s, s.scene.at)) return { status: 'refused', reason: 'not at a Guild hall', line: 'NOT PAID — registration requires arrival inside a Guild hall; the registration fee stays with Alaric.' };
        }
        if (desk && !deskTaker(s, c, env(ctx).text || c.quote)) return { status: 'clarify', reason: 'fee to someone else', line: `NOT PAID — the Guild's registration fee is paid at its desk; his words hand it to "${String(c.recipient_quote).slice(0, 60)}", who does not take it for the Guild. Nothing changed hands and he is not registered.` };
        // Nutzertest D1 (ENT-428, variant C; M4-G-31027 #6 "Here's twenty gold — I'd like to register", M4-E-31025-T1 #5 "Yes,
        // register me — twenty gold for the Guild registration": "NOT REGISTERED — … no free payment was proposed", told as
        // paid, contracts refused for turns): the planner's payment of the Guild's fee at its hall is his choice to pay it,
        // where the fee is known to him (his words name it, or it was named to him before this message) and his words ask,
        // refuse, set a condition or put off nothing (feeConsent). Anything else at the desk is the registration card. This
        // replaces the reader's proof of a hand-over (payArgument will, KR2-02 agreesToAmount, P1-HAN-02 feeStated) on the
        // planner's path; membership, the one fee, its amount, the desk and his coin are checked as before
        if (ctx.auth.c && rulesetOf(s) >= 2 && registrationFee && theFee && !independentPayment(c) && hallOf(s, s.scene.at) && !membership(s)) {
            const known = (ev.state === 'verified' && ev.gold === fee) || (reg?.status === 'open' && reg.turn < s.turn);
            if (known && ev.act !== 'other' && feeConsent(env(ctx).text || c.quote, c)) {
                openRegistration(s, content, emit);
                return HANDLERS['offer.accept'](s, content, { ...c, type: 'offer.accept', offer: REGISTRATION_OFFER, lines: null }, ctx, emit);
            }
            const id = registrationCard(s, content, c, ctx, emit);
            return registrationOpen(s, content, 'NOT YET REGISTERED', known ? 'his words for the fee ask, doubt, set a condition or put it off, so the engine does not take them as his yes' : 'the fee was not named to him before and his words name no amount, so he has not chosen to pay it yet', id);
        }
        if (willing && reg?.status === 'open' && hallOf(s, s.scene.at) && theFee && !independentPayment(c) && (!c.for || registrationFee)) {
            return HANDLERS['offer.accept'](s, content, { ...c, type: 'offer.accept', offer: REGISTRATION_OFFER, lines: null }, ctx, emit);
        }
        // "Here are the 2 silver, register me": the fee of a registration this message asks for (or names) is the Guild's
        // canon fee, paid at the desk; never an ordinary payment to the clerk
        const asks = asksRegistration || /\b(?:regist\w*|membership|guild)\b/i.test(c.for || '');
        if (willing && asks && registrationFee && theFee && hallOf(s, s.scene.at) && !membership(s)) {
            openRegistration(s, content, emit);
            return HANDLERS['offer.accept'](s, content, { ...c, type: 'offer.accept', offer: REGISTRATION_OFFER, lines: null }, ctx, emit);
        }
        // Patch 8.4.2 (live 22.10.2026 07:49: "I put one silver on the counter" for the 2 silver fee was booked as a payment
        // to the clerk, then the fee again: 30 cp): another amount for a registration is no payment; the registration
        // stays open at its fee. A payment that names something else (a tip for her help) stays an ordinary one
        const other = !!c.for && !/\b(?:regist\w*|membership|guild|fee)\b/i.test(c.for);
        if (asks && !other && !theFee && hallOf(s, s.scene.at) && !membership(s)) {
            openRegistration(s, content, emit);
            const offered = formatGold(c.amount_gold);
            return {
                status: 'refused', reason: `the Guild's registration fee is ${formatGold(fee)}, not ${offered}; nothing was paid`,
                line: `NOT PAID — ${offered} is not the Guild's registration fee (${formatGold(fee)}, one-time): nothing is paid, his coin stays ${formatGold(s.entities.pc.sheet.gold)}. Let the clerk name the fee; he has not paid it.`,
            };
        }
        if (registrationFee && !independentPayment(c)) {
            if (!will) return { status: 'pending', line: 'NOT REGISTERED — confirm registration at the Guild desk; no free payment was proposed.' };
        }
        // A purchase-purpose payment must buy its goods/service, never fall through to a free cash transfer.
        // Reuse existing offers and purchase decisions; a room is already an engine-booked service.
        const settlingDebt = /\b(?:debt|repay|repayment|reimburse)\b/i.test(`${c.for || ''} ${c.quote || ''}`);
        const purchase = ctx.auth.c && rulesetOf(s) >= 2 && !independentPayment(c) && !settlingDebt && (
            ROOM_WORDS.test(c.for || c.quote || '') || /\b(?:buy|purchase|offered|quoted)\b/i.test(c.quote || '')
            || (c.for && (s.decisions.some(d => d.kind === 'purchase' && d.at === s.scene.at && (!d.seller || d.seller === c.to) && paymentFor(c, [{what:d.what}]))
                || Object.values(s.offers).some(o => !o.canon && !o.bid && o.seller === c.to && o.at === s.scene.at && paymentFor(c, o.lines))
                // Arch-Paket 2 (GPT-P1-03): paying for a service he is still owed is a purchase of it, booked by the buy rule
                || claimFor(s, c.to, c.for))));
        if (purchase) {
            // .185 (Z1.3; natural batch 13.11.2026, Rogue T42/T43: "I count seven copper into her palm" read "confirm the
            // purchase with the seller" after an explicit payment): say what his words lack; the rule itself is unchanged
            if (!will) {
                // Mechanikrunde N9 B: his words carry the amount but no hand-over the reader knows: a confirmation card where
                // it binds exactly the seller's offer lines here (purchaseCard); otherwise the reason as before
                const card = purchaseCard(s, content, c, ctx, emit, ev);
                if (card) return card;
                const lack = ev.state !== 'verified' ? 'his own words do not carry this amount of money'
                    : ev.act === 'other' ? 'his words give this money to someone else or name another amount'
                        : 'his words name the money but the engine finds no hand-over of it to the seller now ("I pay her", "I give him", "I count it out onto the counter")';
                return { status: 'pending', reason: 'payment not recognised', line: `NOT PAID — ${c.for || 'the purchase'}: ${lack}. Nothing changed hands and no payment card was made. A purchase is booked when the seller names one total in coin for exactly it and he agrees, or when he accepts an open offer.` };
            }
            if (!present(s, c.to)) return { status: 'refused', reason: 'nobody to pay', line: 'CANNOT BUY — the seller is not here; nothing was paid.' };
            if (!c.for) return { status: 'clarify', reason: 'purchase purpose missing', line: 'NOT PAID — which offered goods or service is this payment for? Nothing changes hands.' };
            // Nutzertest D3 (ENT-430, variant B; K14-R #68 "Ten gold all told — the small room at six, supper at four. I count
            // out ten gold and pay the barman": a confirmation card, and with D3's plain pay a CLARIFY "his words choose none of
            // them"): his clear payment of exactly the amount the open lines of this seller's offer here make (the lines his
            // purpose names, else all of them) chooses those lines and buys them now; bookPurchase checks offer, prices, coin
            // and claims as always. Lines of several offers, or no exact sum: as before
            // A count his purpose names must be the count the lines sell ("3 gold for two fish stews" against one stew at three
            // buys nothing: GPT-P34-02 counter-case)
            const exact = ev.state === 'verified' && ev.gold === c.amount_gold ? exactPicks(s, c) : null;
            const counted = (picks) => { const n = leadingCount(c.for).count; return !n || (picks.length === 1 ? !wantedUnits(c.for, [{ what: picks[0].what, qty: picks[0].units }]) : picks.reduce((a, p) => a + p.units, 0) === n); };
            if (exact && new Set(exact.map((p) => p.offer)).size === 1 && counted(exact))
                return HANDLERS['offer.accept'](s, content, { ...c, type: 'offer.accept', offer: exact[0].offer, lines: exact.map((p) => p.line), qty: null, quote: [c.quote, c.for, env(ctx).text].filter(Boolean).join(' ') }, ctx, emit);
            // Build .142: the coin his own words hand over for it is his limit; an amount they do not carry is none
            const proven = ev.state === 'verified' && ev.gold === c.amount_gold && (['outgoing', 'will'].includes(ev.act) || plainPay) && c.money?.quote;
            // Arch-P5 fix (GPT-P34-02): qty stays open; the buy reads the count his purpose names ("for two fish stews")
            // from what (trade.js wantedUnits)
            const buy = {...c, type:'buy', what:c.for, from:c.to, qty:null, max_gold:c.amount_gold ?? null, any_price:false,
                price_evidence: proven ? { basis: 'total', quote: c.money.quote } : null};
            expirePurchaseRequest(s, buy, emit);
            return HANDLERS.buy(s, content, buy, ctx, emit);
        }
        // an open offer of the one he pays: paying it is accepting it
        const offer = Object.values(s.offers).find((o) => o.status === 'open' && !o.canon && !o.bid && o.seller === c.to
            && (!ctx.auth.c || rulesetOf(s) < 2 || (!independentPayment(c) && (!c.for || paymentFor(c, o.lines))))
            && (c.amount_gold === null || c.amount_gold === undefined || pickLines(o).gold === c.amount_gold));
        if (will && offer) return HANDLERS['offer.accept'](s, content, { ...c, type: 'offer.accept', offer: offer.id, lines: null }, ctx, emit);
        if (!present(s, c.to)) return { status: 'refused', reason: 'nobody to pay', line: 'CANNOT PAY — the one he means to pay is not here.' };
        // Build .144 (S1): a free payment is only ever a card; his own "#pay <id>" pays it. Words naming someone else as
        // the payee make no card for this one.
        if (ev.act === 'other') return { status: 'clarify', reason: 'payee unclear', line: `NOT PAID — his words hand this coin to someone else or another amount than ${who(s, c.to)}; nothing changed hands and no payment card was made.` };
        return paymentProposal(s, content, c, ctx, emit, ev);
    },
    buy(s, content, c, ctx, emit) {
        const redeemedLine = (s, x, r) => r.treated ? `${treatmentText(s, r.treated)} It was paid already (${x.line.what}): nothing is paid again and no coin changes hands.`
            : `PAID ALREADY — ${claimText(s, x, who(s, x.by))}; nothing is paid again and no coin changes hands. ${treatmentText(s, r.held)}`;
        if (ctx.auth.c && unitOnly(c, 'max_gold', content, ctx, c.qty || 1)) return unitAsk('BOUGHT', c.qty > 1 ? `${c.qty} ${c.what}` : c.what, c.price_evidence.quote);
        // User29 P11 (Fachplan §6 P11 point 3, §16.4): a treatment he paid for and is still owed is given when his words
        // ask for it, the provider and the patient here: the engine books it as in the purchase (no new payment, no model);
        // before any open offer of the same service: that is no new purchase while it is owed (claimAgainWhy)
        const care = heldTreatmentFor(s, c.from, c.what);
        if (care && !askedAnew(`${c.what}. ${c.quote || ''}`, care.line.what)) {
            const r = redeemTreatment(s, content, care, emit);
            return { status: 'resolved', done: true, reason: r.treated ? 'paid treatment given' : 'paid already', line: redeemedLine(s, care, r) };
        }
        // .281 Etappe 5 (S4): the one assignment of a purchase to an open offer (tradeTarget), as the grouping reads it
        const match = tradeTarget(s, content, c);
        if (match?.several) return { status: 'clarify', reason: 'which offer?', line: 'CLARIFY — several sellers or offers match; select the seller and offer before buying.' };
        // an offer lists it: buying is accepting that line, in the number he names and within the limit he set
        if (match) return HANDLERS['offer.accept'](s, content, { ...c, type: 'offer.accept', offer: match.offer.id, lines: match.lines, qty: c.qty ?? wantedUnits(c.what, match.offer.lines.filter((l) => match.lines?.includes(l.id))), paid: orderPaidNow(env(ctx).text || '', c.quote) }, ctx, emit);
        // Paket 1D (Fachplan §13.2.3, ENT-417): a service he paid this seller for and is still owed is his claim (trade.js
        // paidServices); buying or paying it again books nothing. A different service buys anew. Arch-Paket 2 (GPT-P1-03):
        // the claim lasts past the encounter; the same service again is bought only when his words ask for another
        // User29 P11: where no open offer is meant, words of a treatment redeem the one held treatment of a provider here
        const loose = heldTreatmentFor(s, c.from, c.what, { loose: true });
        if (loose && !askedAnew(`${c.what}. ${c.quote || ''}`, loose.line.what)) {
            const r = redeemTreatment(s, content, loose, emit);
            return { status: 'resolved', done: true, reason: r.treated ? 'paid treatment given' : 'paid already', line: redeemedLine(s, loose, r) };
        }
        const claim = claimFor(s, c.from, c.what);
        if (claim && !askedAnew(`${c.what}. ${c.quote || ''}`, claim.line.what)) return { status: 'resolved', done: true, reason: 'paid already', line: `PAID ALREADY — ${claimText(s, claim, who(s, c.from))}; nothing is paid again and no coin changes hands. What he is owed is the service itself; a new one is bought when he asks for another.` };
        // Build .142 (§4.1, §6.3): his limit authorises a purchase in advance only as far as his own words carry it.
        // .281 (U4; ENT-361): a limit he set that his words do not carry is no consent in advance and never "any price"
        const proven = provenNumber(c, 'max_gold', content, ctx, c.qty || 1);
        const limit = Number.isInteger(proven.gold);
        const max = limit ? proven.gold : null;
        // Paket 1B: "at any price" never stands beside a price of his own words ("for a half-copper"): that price is what
        // he offers, not consent to any other
        const anyPrice = !!c.any_price && !proven.unproven && !c.price_evidence;
        emit({ t: 'decision.opened', d: { decision: { id: `dec.t${s.turn}.${c.seq}`, kind: 'purchase', what: c.what, seller: c.from || null, at: s.scene.at, turn: s.turn, max_gold: max, any_price: anyPrice, qty: c.qty || null, priced: false, seq: c.seq } } });
        ctx.expectedKeys[String(c.seq)] = 'buy';
        if (proven.unproven) return { ...limitAsk('Let the seller name the price, then stop.', c.what, c.max_gold),
            extra: [`OPEN DECISION — Alaric wants ${c.what}; he has NOT agreed to a price: the limit his plan named is not in his own words. Let the seller name the price, then stop.`] };
        if (limit || anyPrice) {
            const rule = limit ? `if the price is at most ${max} gold` : 'at any price';
            return {
                // .185 (Z2, E-1; natural batch 13.11.2026, Rogue T39 and Mage T24: "he pays it and takes it" had the coin
                // change hands before anything was booked, and nothing was): the seller names one total, the engine
                // books it after the reply (src/v4/world.js offerLines) and the next reply shows the hand-over
                status: 'conditional', condition: 'priced_within', line: `BUYS — ${c.what} ${rule}: the seller may name ONE total for exactly it, with its coin word ("four gold", never a bare "four"); no coin and nothing of it changes hands in this reply. The engine books the purchase after the reply when that total is ${limit ? 'within his limit' : 'named'}; the next reply shows the hand-over${limit ? '; above the limit he declines' : ''}.`,
                extra: [`OPEN DECISION — Alaric has agreed in advance to buy ${c.what} ${rule}, but has NOT paid: let the seller say the one total with its coin word, then stop; in this reply no coin changes hands and nothing of it is handed over.`],
            };
        }
        return {
            status: 'pending', reason: 'no_price', line: `WANTS — ${c.what}; no price is known.`,
            extra: [`OPEN DECISION — Alaric wants ${c.what}; no price is known. Let the seller name the prices, then stop: he has not agreed to pay.`],
        };
    },
    sell(s, content, c, ctx, emit) {
        const o = objectOf(s, content, c.object);
        // User30 .289 A3 (M197): a sale of the lot that names no thing of his is his consent to the one bid here it means
        if (!o && !c.inquiry && noThingOfHis(s, content, c)) {
            const t = consentTarget(s, content, c, env(ctx).text);
            if (t?.several) return whichOffer(s, t.several);
            // GPT-U30-01: the number his step names stays his (acceptBid reads it with his words)
            if (t) return HANDLERS['offer.accept'](s, content, { ...c, type: 'offer.accept', offer: t.offer.id, lines: null, qty: Number.isInteger(c.qty) ? c.qty : null }, ctx, emit);
        }
        if (!o || o.holder?.entity !== 'pc') return { status: 'refused', reason: 'he does not hold it', line: `CANNOT SELL — he does not hold ${o ? o.name : 'that'}.` };
        if (c.to && !present(s, c.to)) return { status: 'refused', reason: 'nobody to sell to', line: `CANNOT SELL — ${who(s, c.to)} is not here.` };
        // Prototype C (4.3.0-c.6.6.5): what a buyer here has bid for is sold by accepting that bid ("i accept and sell all
        // parts to her"). .281 Etappe 5 (S4, B4): the one assignment (tradeTarget): a number he names goes first
        const bid = tradeTarget(s, content, c, env(ctx).commands || []);
        if (bid) return HANDLERS['offer.accept'](s, content, { ...c, type: 'offer.accept', offer: bid.offer.id, lines: bid.lines, qty: null }, ctx, emit);
        if (ctx.soldInBid?.has(o.id)) return { status: 'resolved', done: true, line: `SOLD — ${o.name} went with the lot above.` };
        // exactly the units he offers, never more than he holds (review of 4.1.0: ten herbs offered while he held one)
        const n = saleUnits(s, o.id, c.qty ?? null);
        if (n.error) return { status: 'refused', reason: 'he holds fewer', line: `CANNOT SELL — ${c.qty} ${o.name}: ${n.error}.` };
        const what = (o.qty ?? 1) > 1 ? unitsText(o.name, n.units) : o.name;
        // Build .142 (§4.1, §6.3): his lowest price authorises a sale in advance only as far as his own words carry it
        if (ctx.auth.c && unitOnly(c, 'min_gold', content, ctx, n.units, [o.name])) return unitAsk('SOLD', what, c.price_evidence.quote);
        // .281 (U4; ENT-361): a lowest price he set that his words do not carry is no consent in advance
        const proven = provenNumber(c, 'min_gold', content, ctx, n.units, [o.name]);
        const min = Number.isInteger(proven.gold) ? proven.gold : null;
        // Handel Stufe 1.5 (Fachplan Handel 11 §7.2; L61, T88): kauft ein Käufer hier zur Engine-Zeile (ankaufGold), gilt
        // sie im Freitext wie am Tresen. Sie steht als Gebot im Buch (Preisschild); seine Untergrenze bis zu diesem Preis
        // ist Zustimmung (Z6) und verkauft sofort, sonst entscheidet seine Annahme. Der Erzähler nennt keinen Preis mehr
        const buyers = ctx.auth.c && !proven.unproven ? (c.to ? [c.to] : (s.scene.present || []).filter((id) => id !== 'pc'))
            .filter((id) => Number.isSafeInteger(ankaufGold(s, content, id, o.id, n.units))) : [];
        if (buyers.length === 1) {
            const buyer = buyers[0], gold = ankaufGold(s, content, buyer, o.id, n.units);
            const id = `offer.ankauf.t${s.turn}.${c.seq}`;
            for (const old of openOffers(s).filter((x) => x.bid && x.seller === buyer && x.lines.some((l) => l.object === o.id))) emit({ t: 'offer.closed', d: { id: old.id, status: 'expired' } });
            emit({ t: 'offer.created', d: { offer: { id, seller: buyer, bid: true, at: s.scene.at, status: 'open', canon: false, turn: s.turn, price_gold: gold, src: 'engine',
                terms: 'firm', condition: null, lines: [{ id: 'l1', what: o.name, kind: 'goods', service: null, object: o.id, qty: n.units, price_gold: null }] } } });
            if (min !== null && min <= gold) return HANDLERS['offer.accept'](s, content, { ...c, type: 'offer.accept', offer: id, lines: ['l1'], qty: null, agreed_gold: null, price_evidence: null }, ctx, emit);
            const tag = `PREISSCHILD — ${who(s, buyer)} kauft ${what} · ${gold} Gold (Ankauf der Engine)`;
            return { status: 'pending', reason: min !== null ? 'below his lowest price' : 'no_consent',
                line: min !== null ? `NOT SOLD — ${who(s, buyer)} buys ${what} at the engine's ${formatGold(gold)}, below his lowest price of ${formatGold(min)}. ${tag}. Nothing changed hands.`
                    : `NOT SOLD YET — ${who(s, buyer)} buys ${what} at the engine's ${formatGold(gold)}. ${tag}. His acceptance of that price sells; nothing changed hands.`,
                extra: [`OPEN DECISION — ${who(s, buyer)} pays ${formatGold(gold)} for ${what}, the engine's fixed buying price; Alaric has NOT sold yet. Narrate no handover of goods or coin and no other price.`] };
        }
        emit({ t: 'decision.opened', d: { decision: { id: `dec.t${s.turn}.${c.seq}`, kind: 'sale', what: o.name, object: o.id, seller: c.to || null, at: s.scene.at, turn: s.turn, min_gold: min, qty: n.units, seq: c.seq } } });
        ctx.expectedKeys[String(c.seq)] = 'sell';
        if (proven.unproven) return { ...limitAsk('Let the buyer name a price, then stop: he has not agreed to sell.', what, c.min_gold),
            extra: [`OPEN DECISION — Alaric offers ${what} for sale; no price is agreed (the lowest price his plan named is not in his own words). Let the buyer name a price, then stop.`] };
        if (min !== null) {
            return { status: 'conditional', condition: 'buyer_agrees', line: `SELLS — ${what}${c.to ? ` to ${who(s, c.to)}` : ''} if the buyer pays at least ${min} gold (the story decides whether the buyer agrees).` };
        }
        return {
            status: 'pending', reason: 'no_price', line: `WANTS TO SELL — ${what}; no price is agreed.`,
            extra: [`OPEN DECISION — Alaric offers ${what} for sale; no price is agreed. Let the buyer name a price, then stop: he has not agreed to sell.`],
        };
    },
    'offer.accept'(s, content, c, ctx, emit) {
        // One turn and one PULSE. Keep each original receipt and discard the entire
        // private fold (including consent bookkeeping) if any later part fails.
        if (c.hudTrade?.basket) {
            const draft = tradeDraft(s,content,c.hudTrade);
            const reject = {status:'refused',reason:'basket changed',line:'NOT TRADED — review the basket again. Nothing changed hands.'};
            if (!draft.routine || !draft.selection.basket || draft.selection.total_gold !== c.hudTrade.total_gold
                || JSON.stringify(draft.selection.basket) !== JSON.stringify(c.hudTrade.basket)) return reject;
            const copy = structuredClone(s), staged = [], lines = [];
            const shadow = {...ctx,booked:structuredClone(ctx.booked),soldInBid:new Set(ctx.soldInBid)};
            const record = e => { applyEvent(copy,e); staged.push(e); };
            for (const offer of draft.issues) record({t:'offer.created',d:{offer}});
            for (const part of draft.selection.basket) {
                const child = {...c,offer:part.offer,lines:part.rows.map(r=>r.id),hudTrade:part};
                const result = HANDLERS['offer.accept'](copy,content,child,shadow,record);
                if (result.status !== 'resolved') return reject;
                lines.push(result.line);
            }
            const receipts = staged.filter(e=>e.t === 'transaction.completed');
            if (receipts.length !== lines.length || receipts.some((e,i)=>e.d.offer !== draft.selection.basket[i].offer
                || e.d.gold !== draft.selection.basket[i].total_gold)) return reject;
            Object.assign(ctx.booked,shadow.booked);
            ctx.soldInBid = shadow.soldInBid;
            staged.forEach(emit);
            return {status:'resolved',line:lines.join('\n')};
        }
        // Projected stock becomes a real offer only together with a successful booking.
        // Resolve on a private fold first, using the normal consent, ownership and price checks.
        if (c.hudTrade && !s.offers[c.offer] && c.offer === c.hudTrade.offer) {
            const draft = tradeDraft(s, content, c.hudTrade);
            if (draft.issued) {
                const copy = structuredClone(s), staged = [];
                const record = e => { applyEvent(copy, e); staged.push(e); };
                record({ t:'offer.created', d:{ offer:draft.issued } });
                const result = HANDLERS['offer.accept'](copy, content, c, ctx, record);
                if (result.status === 'resolved' && staged.some(e => e.t === 'transaction.completed')) staged.forEach(emit);
                return result;
            }
        }
        // User30 .289 A3 (M193): his acceptance with no or an unknown offer id is assigned by the engine (consentTarget)
        if (!c.hudTrade && c.offer !== REGISTRATION_OFFER && !s.offers?.[c.offer]) {
            const t = consentTarget(s, content, c, env(ctx).text);
            if (t?.several) return whichOffer(s, t.several);
            // GPT-U30-01: the positions his step chose stay his choice; the assignment adds only what the step left open. Of a
            // bid priced only whole they are his choice as acceptBid reads them (his words hold part back), not ids copied along
            const own = (o) => Array.isArray(c.lines) && c.lines.length && (!o.bid || PART_ONLY.test(c.quote || '')
                || (o.lines || []).every((l) => Number.isInteger(l.price_gold)));
            if (t) c = { ...c, offer: t.offer.id, lines: own(t.offer) ? c.lines : t.lines };
        }
        const o = s.offers[c.offer];
        if (!o || o.status !== 'open') {
            // .281 GR1 (ENT-354): only positions this message's sale actually booked went "with the lot above"
            const rows = [...(o?.lines || []), ...(o?.settled || [])];
            const asked = Array.isArray(c.lines) && c.lines.length ? c.lines : rows.map((l) => l.id);
            if (o?.bid && o.status === 'accepted' && ctx.soldInBid?.size && asked.every((id) => ctx.soldInBid.has(rows.find((l) => l.id === id)?.object)))
                return { status: 'resolved', done: true, line: 'SOLD — with the lot above.' };
            return { status: 'refused', reason: 'no open offer', line: 'CANNOT ACCEPT — there is no such open offer.' };
        }
        // Paket 2, GPT-P1-02 (§13.2.2 b, ENT-413): the Guild's fee accepted as its offer binds the recipient his words chose
        // as the payment of it does (deskTaker); words that are the desk are no other counterparty than the Guild
        if (o.id === REGISTRATION_OFFER && !c.hudTrade) {
            if (!deskTaker(s, c, env(ctx).text || c.quote)) return { status: 'clarify', reason: 'fee to someone else', line: `NOT PAID — the Guild's registration fee is paid at its desk; his words hand it to someone who does not take it for the Guild (not here, not of its desk, or not one person). Nothing changed hands and he is not registered.` };
            if (c.party_words) c = { ...c, party_words: null };
        }
        if (c.hudTrade) {
            const current = tradeDraft(s, content, c.hudTrade);
            const agreed = c.hudTrade;
            if (!current.ok || current.selection.direction !== agreed.direction || current.selection.at !== agreed.at
                || current.selection.total_gold !== agreed.total_gold || current.selection.terms.some((p,i) => {
                    const old = agreed.terms[i];
                    return !old || p.name !== old.name || p.object !== old.object || p.service !== old.service || p.units !== old.units || p.gold !== old.gold;
                })) return { status:'refused', reason:'selection or price changed', line:'NOT TRADED — the goods or terms changed. Review the offer again.' };
        }
        // Build .142 (§6.2): an open or unconfirmed price is not accepted, on every path that leads here
        const terms = tradeTermsWhy(o, c.lines);
        if (terms) return { status: 'refused', reason: 'not binding', line: `NOT AGREED — ${terms}. Nothing changes hands; the other side has to name a binding price first.` };
        if (ctx.auth.c && rulesetOf(s) >= 2) {
            const units = o.bid ? rateUnits(o.lines, (id) => s.objects[id]) : (pickLines(o, c.lines, c.qty ?? null).picks || []).reduce((n, p) => n + p.units, 0) || 1;
            if (unitOnly(c, 'agreed_gold', content, ctx, units)) return unitAsk('AGREED', o.lines.map((l) => unitsText(l.what, l.qty ?? 1)).join(', '), c.price_evidence.quote);
            // GELD-02: a Guild offer is sold through the people at its desk (guild.js guildSide)
            // Nutzertest N2-10: one the guard kept as asked (agency.js) is never booked by its words, whatever its quote
            const why = acceptanceWhy(c, o, personLabel(s, content, o.seller), o.bid ? rateUnits(o.lines, (id) => objectOf(s, content, id)) : null, { side: o.canon ? guildSide(s) : null })
                ?? (c.asked ? PRICE_QUESTION : null);
            // Nutzertest N2-10 (D3): his order asked as a question at exactly the price of the lines he chose is a card
            const card = why === PRICE_QUESTION ? questionCard(s, content, c, o, ctx, emit) : null;
            if (card) return card;
            if (why) return { status: 'refused', reason: why, line: `NOT AGREED — ${why}. Nothing changes hands; clarify the party or price.` };
            // Handel Stufe 1.9 (Z3): die letzte Antwort nannte für diese Zeile einen anderen Betrag – Preisschild mit Knopf.
            // Nennt er selbst den Preis (agreed_gold, oben gegen die Summe geprüft: Z6) oder kauft er über HUD/Tresen, wo
            // der Preis gezeigt ist (Z2), widerspricht nichts
            const z3 = !c.hudTrade && !Number.isSafeInteger(c.agreed_gold) ? toldContradiction(s, o, c.lines) : null;
            // ein Verkauf hat keine Zahlungskarte: das Preisschild steht als Systemzeile, die Engine-Zeile bleibt offen
            if (z3 && o.bid) return { status: 'pending', reason: PRICE_TOLD, line: `NOT SOLD YET — the last reply named ${z3.told.told_gold} gold for ${z3.told.what}; ${who(s, o.seller)} buys at the engine's ${formatGold(z3.told.price_gold)}. His acceptance of that price sells; nothing changed hands.`,
                extra: [`OPEN DECISION — ${who(s, o.seller)} pays ${formatGold(z3.told.price_gold)} for ${z3.told.what}, the engine's fixed price, not the ${z3.told.told_gold} gold the story named; Alaric has NOT sold yet. Narrate no handover of goods or coin.`] };
            if (z3) return priceTagCard(s, content, c, o, ctx, emit, z3) || { status: 'refused', reason: PRICE_TOLD, line: `NOT BOUGHT — ${PRICE_TOLD} (${z3.told.told_gold} gold); its price is the engine's ${formatGold(z3.told.price_gold)}. Nothing changes hands.` };
        }
        if (o.bid) return acceptBid(s, content, c, ctx, emit, o);
        const employeeQuote = /\b(?:I(?:'ll| will)? (?:work|guard|watch|keep)|my (?:wage|pay)|hire me)\b/i.test(c.quote || '');
        // .187 (P1, Rogue #117 on .186: "I accept the fourteen coppers" paid the cooper for Alaric's own hunt): a line
        // that is work Alaric does for the seller's side is never bought; a task alone (no direction) is asked about
        // unless his own words buy or hire it
        const chosen = (c.lines?.length ? o.lines.filter((l) => c.lines.includes(l.id)) : o.lines);
        const paidWork = chosen.filter((l) => paidWorkLine(l) === 'work');
        if (!o.canon && !o.bid && paidWork.length) {
            return { status: 'refused', reason: 'work is not a purchase', line: `NOT BOUGHT — ${paidWork.map((l) => l.what).join('; ')}: this is work Alaric would do for ${who(s, o.seller)}, who would pay him; accepting it pays nobody and no coin changes hands now. His pay is booked when it is handed over to him.` };
        }
        // Paket 1D: a service chosen in the trade panel is bought by that choice; the question is for his words alone
        const ambiguousWork = !c.hudTrade && o.lines.some(l => l.kind === 'service' && l.service === 'other'
            && (/\b(?:keeping|guarding|watching|working|shift)\b/i.test(l.what) || paidWorkLine(l) === 'unclear'))
            && !/\b(?:buy|purchase|hire|pay|rent)\b/i.test(c.quote || '');
        if (!o.canon && (employeeQuote || ambiguousWork) && o.lines.some(l => l.kind === 'service')) {
            return { status: 'clarify', reason: 'work is not a purchase', line: `CLARIFY — is the NPC hiring Alaric, or is Alaric buying the NPC’s service? ${privateQuestsOf(s) ? 'Record employer-paid work as a private job.' : 'Record the NPC request and terms as ordinary world facts.'} No money was charged.` };
        }

        // Prototype C (4.3.0-c.6.6.5): an offer is the other side SELLING to Alaric; agreeing to sell his own things is
        // never paying for them (live 15.10.2026: "i accept and sell all parts to her" paid 80 cp for his own parts)
        if (!o.canon && SELLING.test(c.quote || '') && !BUYING.test(c.quote || '')) {
            // an offer stored the wrong way round whose lines name exactly his own things ("mudwyrm parts: 2 skins, 2
            // fangs … the lot") is the buyer's price for them; anything else is a question, never a purchase
            const lot = bidOfOffer(s, o);
            if (lot) {
                // Build .142: a lot read from the offer's lines binds only as far as every one of those lines did
                const bid = { ...o, bid: true, lines: lot.lines, price_gold: lot.price_gold, terms: o.lines.every((l) => (l.terms ?? 'firm') === 'firm') ? 'firm' : 'unverified' };
                emit({ t: 'offer.created', d: { offer: bid } });
                return acceptBid(s, content, { ...c, lines: null }, ctx, emit, bid);
            }
            return { status: 'clarify', reason: 'buy or sell?', line: `CLARIFY — ${who(s, o.seller)}'s open offer sells ${picksText(pickLines(o).picks || [])} to Alaric; he speaks of selling. Does he buy that, or sell his own things (which, and for what price)?` };
        }
        // .281 Etappe 5 (Wirtschaftsreview B3; ENT-354, Kanon §2 Handel und Zustimmung): his consent to a price list that
        // chooses none of its positions ("I pay the smith.", "Deal, I'll take it.") is a question, never a purchase of
        // all of them. Bought are the positions he chose (lines, the HUD's rows) or the one position there is (what the
        // seller priced as one total for one lot is one line); a buyer's bid is one lot at one price (acceptBid, above).
        // .282 K6 (GPT-281-E5-08): several positions the planner picked count only where his words choose them (wordsChoose)
        if (!c.hudTrade && (o.lines || []).length > 1 && (!(Array.isArray(c.lines) && c.lines.length)
            || !wordsChoose(c.quote, o, o.lines.filter((l) => c.lines.includes(l.id)))))
            return { status: 'clarify', reason: 'which positions?', line: `CLARIFY — ${who(s, o.seller)}'s offer lists ${o.lines.length} positions (${o.lines.map((l) => `${unitsText(l.what, l.qty ?? 1)}${Number.isInteger(l.price_gold) ? ` for ${formatGold(l.price_gold)}` : ''}`).join('; ')}); his words choose none of them. Which does he take? Nothing was bought and nothing changes hands.` };
        // the lines he takes, in the number he names (review of 4.1.0: "three flasks" became one flask for one price)
        const pick = c.hudTrade ? pricePositions(o, c.hudTrade.rows) : pickLines(o, c.lines, c.qty ?? null);
        if (pick.clarify) return { status: 'clarify', reason: 'which line?', line: `CLARIFY — ${c.qty} of which: ${pick.clarify.join(' or ')}?` };
        if (pick.error === 'the offer has no such item') return { status: 'refused', reason: 'no such line', line: `CANNOT ACCEPT — the offer has no such item. Available positions: ${o.lines.map(l => `${l.id}: ${l.what}`).join('; ')}. Nothing was bought.` };
        if (pick.error) return { status: 'refused', reason: 'not in that amount', line: `CANNOT BUY ${c.qty} — ${pick.error}.` };
        const price = pick.gold;
        const booked = bookPurchase(s, emit, { offer: o, picks: pick.picks, gold: price, objectId: (what) => `obj.t${env(ctx).msg}.${slug(what)}`, content, consent: c });
        if (booked.error) {
            const why = booked.error === 'above his price limit' ? `${picksText(pick.picks)} costs ${formatGold(price)}, more than the ${c.max_gold} gold he allows`
                : booked.error === 'not enough coin' ? `${picksText(pick.picks)}: ${shortfallText(price, s.entities.pc.sheet.gold)}` : booked.error;
            if (booked.clarify) return { status: 'clarify', reason: 'paid already', line: `CLARIFY — NOT BOUGHT: ${why}. Nothing changes hands.` };
            return { status: 'refused', reason: booked.error, line: `NOT BOUGHT — ${why}. Nothing changes hands.` };
        }
        const reg = pick.picks.some((p) => p.line.service === 'guild_registration');
        // Patch 8: the gate's fee paid: he may pass the gate (src/v4/living.js), until he is out again
        if (o.gate) emit({ t: 'dungeon.pass', d: { id: o.gate, pass: { turn: s.turn, gold: price } } });
        let power = null;
        if (reg) {
            power = registerEvents(s, content, emit, c.hudClerk).power;
            ctx.booked.registration = true;
            ctx.booked.grants.push('Guild plate');
        }
        // the goods are the engine's: on the planner's path the story's hand-over of exactly these, by this seller, is
        // this purchase (world.js, 4.3.0-c.6.6.48), anything else it tells stands; without the planner, by their name
        for (const p of pick.picks.filter((x) => x.line.kind === 'goods')) {
            if (ctx.auth.c) (ctx.booked.goods ||= []).push({ what: p.line.what, units: p.units, seller: o.seller });
            else ctx.booked.grants.push(p.line.what);
        }
        // the seller was paid exactly the price: coin from the seller in the reply (change) is not a gift
        if (!o.canon) ctx.booked.sellers.push(o.seller);
        for (const d of s.decisions.filter((x) => x.offer === o.id || (reg && x.kind === 'registration') || purchaseDecisionMatches(x, o, pick.picks))) emit({ t: 'decision.closed', d: { id: d.id, status: 'accepted' } });
        if (o.gate) return { status: 'resolved', line: `PAYS — the entry fee of ${placeName(s, o.gate)}, ${formatGold(price)}: he may pass the gate (until he comes out again).` };
        if (reg) return { status: 'resolved', line: `PAYS — the Guild registration fee, ${price} gold: registered at Guild Rank ${content.rules.guild.ranks[0]}; the crystal reads his Power Rank: ${power} (his measured strength, a separate scale from the Guild's ranks); he receives his Guild plate. Paid: ${formatGold(price)}. Desk, crystal measurement and handover are one service inside the Guild hall. Describe the routine in place; only actual witnesses know it.` };
        // User29 P11: a treatment the engine gave with the purchase, or holds, is told as the engine booked it
        const care = [...(booked.treated || []), ...(booked.held || [])].map((x) => treatmentText(s, x));
        return { status: 'resolved', line: `ACCEPTS the offer — ${picksText(pick.picks)} for ${formatGold(price)}; he pays ${who(s, o.seller)}.${care.length ? ' ' + care.join(' ') : ''}` };
    },
    // Patch 9C-2c (src/v4/passive_growth.js): his answer to a development the engine offers him (a POSSIBLE PASSIVE);
    // 9C completion: the older names of development.accept/decline, for a Passive (an offered Skill's id goes there too)
    'passive.accept'(s, content, c, ctx, emit, envx) {
        if (skillOffers(s).some((d) => d.id === c.offer)) return HANDLERS['development.accept'](s, content, c, ctx, emit, envx);
        if (!envx?.c) return { status: 'refused', reason: 'not here', line: 'NO NEW PASSIVE — no development is offered to him.' };
        const r = acceptPassive(s, content, c.offer ?? null, c.replace ?? null);
        if (r.refuse) return { status: 'refused', reason: r.refuse, line: r.line };
        for (const e of r.events) emit(e);
        (ctx.booked.passives ||= []).push(r.gained);
        return { status: 'resolved', line: r.line, display: r.display };
    },
    'passive.decline'(s, content, c, ctx, emit, envx) {
        if (skillOffers(s).some((d) => d.id === c.offer)) return HANDLERS['development.decline'](s, content, c, ctx, emit, envx);
        if (!envx?.c) return { status: 'refused', reason: 'not here', line: 'NOTHING TO DECLINE — no development is offered to him.' };
        if (classSelection(s, c.offer) || (!c.offer && classOffer(s) && !developmentOffers(s).length)) return { status: 'resolved', line: 'CLASS CHOICE POSTPONED — the same options stay available in #class; nothing about him changes.' };
        const r = declinePassive(s, content, c.offer ?? null);
        if (r.refuse) return { status: 'refused', reason: r.refuse, line: r.line };
        for (const e of r.events) emit(e);
        return { status: 'resolved', line: r.line, display: r.display };
    },
    // 9C completion (src/v4/skill_growth.js): his answer to any development the engine offers him, a Passive or a Skill:
    // the offer he names, else the one offered when there is exactly one
    'development.accept'(s, content, c, ctx, emit, envx) {
        if (!envx?.c) return { status: 'refused', reason: 'not here', line: 'NOTHING TO ACCEPT — no development is offered to him.' };
        if (classSelection(s, c.offer) || (!c.offer && classOffer(s) && !developmentOffers(s).length)) {
            const r = acceptClass(s, content, c.offer || classOffer(s).id);
            if (r.refuse) return { status: 'refused', reason: r.refuse, line: r.line };
            r.events.forEach(emit); (ctx.booked.classes ||= []).push(r.booked);
            return { status: 'resolved', line: r.line };
        }
        const all = [...developmentOffers(s), ...(classOffer(s) ? [classOffer(s)] : [])];
        const d = typeof c.offer === 'string' ? all.find((x) => x.id === c.offer) : all.length === 1 ? all[0] : null;
        if (!d) return { status: 'refused', reason: all.length ? 'which offer?' : 'no offer', line: `NOTHING TO ACCEPT — ${all.length ? `which of the offered developments: ${all.map((x) => `${x.kind === 'class' ? 'E class choice' : x.kind === 'skill' ? x.skill.name : x.passive.name} (${x.id})`).join(' or ')}` : 'no development is offered to him'}. Nothing changes.` };
        if (d.kind === 'passive') return HANDLERS['passive.accept'](s, content, { ...c, offer: d.id }, ctx, emit, envx);
        const r = acceptSkill(s, content, d.id);
        if (r.refuse) return { status: 'refused', reason: r.refuse, line: r.line };
        for (const e of r.events) emit(e);
        (ctx.booked.skills ||= []).push(r.booked);
        return { status: 'resolved', line: r.line };
    },
    'development.decline'(s, content, c, ctx, emit, envx) {
        if (!envx?.c) return { status: 'refused', reason: 'not here', line: 'NOTHING TO DECLINE — no development is offered to him.' };
        if (classSelection(s, c.offer) || (!c.offer && classOffer(s) && !developmentOffers(s).length)) return { status: 'resolved', line: 'CLASS CHOICE POSTPONED — the same options stay available in #class; nothing about him changes.' };
        const all = [...developmentOffers(s), ...(classOffer(s) ? [classOffer(s)] : [])];
        const d = typeof c.offer === 'string' ? all.find((x) => x.id === c.offer) : all.length === 1 ? all[0] : null;
        if (!d) return { status: 'refused', reason: all.length ? 'which offer?' : 'no offer', line: `NOTHING TO DECLINE — ${all.length ? `which of ${all.map((x) => (x.kind === 'class' ? 'E class choice' : x.kind === 'skill' ? x.skill.name : x.passive.name)).join(' or ')}?` : 'no development is offered to him'}` };
        if (d.kind === 'passive') return HANDLERS['passive.decline'](s, content, { ...c, offer: d.id }, ctx, emit, envx);
        const r = declineSkill(s, content, d.id);
        if (r.refuse) return { status: 'refused', reason: r.refuse, line: r.line };
        for (const e of r.events) emit(e);
        return { status: 'resolved', line: r.line };
    },
    'offer.decline'(s, content, c, ctx, emit) {
        const o = s.offers[c.offer];
        if (!o || o.status !== 'open') return { status: 'refused', reason: 'no open offer', line: 'NOTHING TO DO — there is no such open offer.' };
        emit({ t: 'offer.closed', d: { id: o.id, status: 'declined' } });
        for (const d of s.decisions.filter((x) => x.offer === o.id)) emit({ t: 'decision.closed', d: { id: d.id, status: 'declined' } });
        return { status: 'resolved', line: `DECLINES — ${o.canon ? 'the Guild registration' : `${who(s, o.seller)}'s offer`}.` };
    },
    'quest.accept'(s, content, c, ctx, emit, envx) {
        const pick = pickQuest(s, c.quest, ['listed', 'offered']);
        if (pick.clarify) return pick.clarify.length ? { status: 'clarify', reason: 'which contract?', line: `CLARIFY — which one does he take: ${pick.clarify.join(' or ')}?` } : { status: 'refused', reason: 'nothing to accept', line: 'CANNOT ACCEPT — nothing is on offer.' };
        const q = pick.q;
        if (!q) return { status: 'refused', reason: 'no such contract', line: `CANNOT ACCEPT — no such contract${pick.unknown ? ` ("${pick.unknown}")` : ''} is on offer.` };
        if (q.kind === 'guild_contract') {
            if (q.status === 'active' || q.status === 'completed') return { status: 'refused', reason: `already ${q.status}`, done: q.status === 'active', line: `NOTHING TO DO — ${questLine(q)} is already ${q.status === 'active' ? 'his' : 'turned in'}.` };
            if (q.status !== 'listed') return { status: 'refused', reason: `the listing is ${q.status}`, line: `CANNOT ACCEPT — ${questLine(q)} is no longer on the board.` };
            // Prototype C (4.3.0-c.6): the board is the day's; a notice of an earlier day came down with its day
            if (envx?.c && !listedToday(s, q)) return { status: 'refused', reason: 'the listing expired', line: `CANNOT ACCEPT — ${questLine(q)} is no longer on the board: the Guild renews its board every day, and that notice came down with its day.` };
            // Nutzertest D1 (ENT-428; M4-A-31029 #7 "I take the adder cull — I'll pay the twenty gold registration if I need it",
            // M4-G-31027 #5, M4-E-31025-T1 #4): at a Guild hall the contract waits for his registration, whose fee is named
            // now and open as the canon offer and its card; nothing is paid for him
            if (!membership(s) && envx?.c && rulesetOf(s) >= 2 && hallOf(s, s.scene.at)) {
                const r = registrationOpen(s, content, 'CANNOT ACCEPT YET', `${questLine(q)}: contracts are taken by Guild members and he is not registered yet`, registrationCard(s, content, c, ctx, emit));
                return { ...r, status: 'refused', reason: 'not a Guild member' };
            }
            if (!membership(s)) return { status: 'refused', reason: 'not a Guild member', line: `CANNOT ACCEPT — ${questLine(q)}: he is not a Guild member.` };
            const ranks = content.rules.guild.ranks;
            if (ranks.indexOf(q.rank) > ranks.indexOf(membership(s).rank)) return { status: 'refused', reason: 'rank too high', line: `CANNOT ACCEPT — ${questLine(q)} is ${q.rank} work; he is ${membership(s).rank}.` };
            const hall = hallOf(s, s.scene.at);
            // Prototype C (4.3.0-c.5): at the Guild hall of that board an earlier GO of this message leads to
            const ahead = envx?.c && (!hall || settlementOf(s, hall) !== q.source?.branch) ? hallAhead(ctx, c) : null;
            const there = ahead && settlementOf(s, ahead.to) === q.source?.branch ? hallOf(s, ahead.to) : null;
            if (!there && (!hall || settlementOf(s, hall) !== q.source?.branch)) {
                return { status: 'refused', reason: 'not at the Guild hall of that board', line: `CANNOT ACCEPT — ${questLine(q)} is taken at the Guild hall of ${s.places[q.source?.branch]?.name || 'its branch'}.` };
            }
            if (!there) {
                const accepted = acceptContract(s, content, q, emit, { step: c.seq });
                if (!accepted.ok) return { status: 'refused', reason: accepted.reason, line: `CANNOT ACCEPT — ${questLine(q)}: ${accepted.reason}.` };
            } else ctx.conditionals.push({ seq: c.seq, kind: 'accept', quest: q.id, condition: 'arrive_guild_hall', hall: there });
            deskStep(s, c, ctx, envx, q, 'accept');
            ctx.booked.accepted.push(q.id);
            ctx.booked.grants.push('contract slip');
            // a hunt is proven by trophies of the kills at a Guild hall (live 30.09.2026 14:56: the clerk made a local
            // steward's inspection and signature a condition of the payout)
            // Prototype C (4.3.0-c.6): a hunt by its slip, goods by the goods (src/v4/guild.js proofTerms)
            const proof = envx?.c ? proofTerms(q, content) : isHunt(q, content) ? ` Proof: ${trophyText(q)} brought to a Guild hall; no local inspection, witness or signature is required.` : '';
            // Mechanik-Naturtest MECH-01: a world hunt's terms are its count rule; the notice's beast or farm is only its report
            const terms = `Contract memory: ${huntTermsText(s, q) || q.desired_end_state || objectiveText(q)}.${proof} The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (${q.payout_gold} gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in.`;
            if (there) return { status: 'conditional', condition: 'arrive_guild_hall', line: `ACCEPTS, when he reaches the Guild hall — ${questLine(q)}: the clerk logs it and hands him its contract slip. ${terms} If the reply does not reach the hall, nothing is accepted.` };
            return { status: 'resolved', line: `ACCEPTS — ${questLine(q)} at the Guild desk; the clerk logs it and hands him its contract slip. ${terms}` };
        }
        // private work: its giver must be here
        if (q.status !== 'offered') return { status: 'refused', reason: `the job is ${q.status}`, line: `NOTHING TO DO — ${questLine(q)} is ${q.status}.` };
        if (q.giver && !present(s, q.giver)) return { status: 'refused', reason: 'the giver is not here', line: `CANNOT ACCEPT — ${who(s, q.giver)}, who offered ${questLine(q)}, is not here.` };
        emit({ t: 'quest.status', d: { id: q.id, from: 'offered', to: 'active', taker: 'pc', at: s.scene.at, step: c.seq } });
        ctx.booked.accepted.push(q.id);
        return { status: 'resolved', line: `ACCEPTS — ${questLine(q)}${q.giver ? ` from ${who(s, q.giver)}` : ''}. Acceptance alone performs no work or journey and earns no wages. Tell only the agreement unless PLAYER ACTIONS also contains his actual work.` };
    },
    'quest.turn_in'(s, content, c, ctx, emit, envx) {
        const pick = pickQuest(s, c.quest, ['active'], 'guild_contract');
        if (pick.clarify) {
            // the one that was just turned in, named again ("I turn the quest in"): nothing to do, not a question
            const done = Object.values(s.quests).filter((q) => q.kind === 'guild_contract' && q.status === 'completed' && (q.history || []).some((h) => h.status === 'completed' && Math.floor((h.minute ?? 0) / 1440) + 1 === today(s)));
            if (!pick.clarify.length && done.length) return { status: 'refused', reason: 'already_completed', done: true, line: `NOTHING TO DO — ${questLine(done.at(-1))} is already turned in.` };
            return pick.clarify.length ? { status: 'clarify', reason: 'which contract?', line: `CLARIFY — which contract does he turn in: ${pick.clarify.join(' or ')}?` } : { status: 'refused', reason: 'no active contract', line: 'CANNOT TURN IN — he has no active Guild contract.' };
        }
        const q = pick.q;
        if (!q) return { status: 'refused', reason: 'unknown contract', line: `CANNOT TURN IN — no such contract${pick.unknown ? ` ("${pick.unknown}")` : ''}.` };
        if (q.status === 'completed') return { status: 'refused', reason: 'already_completed', done: true, line: `NOTHING TO DO — ${questLine(q)} is already turned in.` };
        if (q.kind !== 'guild_contract') return { status: 'refused', reason: 'private work', line: `NOTHING TO TURN IN — ${questLine(q)} is private work; its giver settles it.` };
        if (q.status !== 'active') return { status: 'refused', reason: `the contract is ${q.status}`, line: `CANNOT TURN IN — ${questLine(q)} is ${q.status}.` };
        const cc = !!envx?.c;
        // .281 Etappe 12 Teil C (D1a; Fachplan D §7.1, §8.3; ENT-120 O4-C): his explicit choice to settle a contract v2's
        // partial tier is the typed field partial of quest.turn_in (cmd-1.10), never a reading of his words here
        const partial = cc && isV2(q) && c.partial === true;
        const hands = cc ? (isV2(q) ? settledHandover(s, content, q, partial) : handoverTerms(q, content)) : '';
        // .281 Etappe 12 Teil B (D1a; GPT-D-01): a contract v2 whose message first takes him away from this hall and back
        // to a hall is turned in where he gets back, after what the way showed (its arrivals latch in event order, no
        // extra turn); a turn-in at the desk he stands at stays immediate
        const roundTrip = cc && isV2(q) && openGos(ctx).some((g) => g.seq < c.seq && !g.hall) && !!hallAhead(ctx, c);
        if (hallOf(s, s.scene.at) && !roundTrip) {
            const r = completeContract(s, content, q, emit, { step: c.seq, c: cc, partial });
            // Teil C (§8.3): the partial tier reached while the full goal is still open: nothing is settled without his
            // choice; the desk names the tier and its amount as his option
            if (!r.ok && r.option) return { status: 'refused', reason: r.reason, line: `TURNS IN — ${questLine(q)}: the desk does not settle it, ${r.reason}. ${partialOption(r.option, content)} Nothing is settled now; the contract stays his and active.` };
            if (!r.ok) return { status: 'refused', reason: r.reason, line: `TURNS IN — ${questLine(q)}: the desk refuses it, ${r.reason}.` };
            ctx.booked.turnIns.push(q.id);
            (ctx.booked.handed ||= []).push(...(r.handed || []).map((id) => ({ id, quest: q.id })));
            deskStep(s, c, ctx, envx, q, 'turn_in');
            const split = settlementSplit(s, content, q, r);
            if (r.result === 'partial') return { status: 'resolved', line: `TURNS IN — ${questLine(q)}: the Guild settles its partial tier "${r.tier}" (${partial ? 'his explicit choice' : 'the full goal can no longer be met; his turn-in hands in what was reached'}) and pays ${formatGold(r.pay)}, the amount fixed on its notice; the contract ends here as partially fulfilled: no full payout, no item, no promotion credit.${split}${hands}` };
            return { status: 'resolved', line: `TURNS IN — ${questLine(q)}: the world has established the contract outcome; the Guild accepts the turn-in and pays ${formatGold(r.pay)}.${split}${hands}` };
        }
        const go = hallAhead(ctx, c, !!envx?.c && rulesetOf(s) >= 2);
        if (go) {
            // the same check the desk makes on arrival (guild.js contractReady; a contract v2 by contractSettlement, Teil C)
            const ready = isV2(q) && cc ? contractSettlement(s, content, q, { partial }) : contractReady(s, content, q, { c: cc });
            // OR282-C03: the shares the desk pays out of it on his arrival, told now from the same settlement run on a copy
            // (the engine pays them; nobody splits the coin by hand afterwards)
            const shares = ready.ok && s.party ? (() => {
                const t = clone(s);
                const dry = completeContract(t, content, t.quests[q.id], (e) => applyEvent(t, e), { step: c.seq, c: cc, partial });
                // User29 P12: a share kept for an absent companion is told as held by the Guild, not as paid to it
                const paid = (dry.transfers || []).map((x) => x.custody ? `${who(s, t.party?.claims?.[x.claim]?.who || 'guild')} ${formatGold(x.gold)} (held by the Guild for them)` : `${who(s, x.to)} ${formatGold(x.gold)}`);
                return dry.ok && paid.length ? ` From it the engine pays the shares at once on his arrival: ${paid.join(', ')}; Alaric keeps ${formatGold(dry.pay - dry.transfers.reduce((n, x) => n + x.gold, 0))}. Nobody splits the coin by hand afterwards.` : '';
            })() : '';
            ctx.conditionals.push({ seq: c.seq, kind: 'turn_in', quest: q.id, condition: 'arrive_guild_hall', hall: go.guild_candidate ? null : go.to, ...(go.guild_candidate ? { guild_candidate: true, go_seq: go.seq } : {}), ...(partial ? { partial: true } : {}) });
            ctx.booked.turnIns.push(q.id);
            deskStep(s, c, ctx, envx, q, 'turn_in');
            return {
                status: 'conditional', condition: 'arrive_guild_hall',
                line: `TURNS IN, when he reaches the Guild hall — ${questLine(q)}: ${ready.ok && ready.mode === 'v2_partial' ? `its partial tier "${ready.tier}" is ready for settlement (${partial ? 'his explicit choice' : 'the full goal can no longer be met'}); on actual arrival the Guild pays ${formatGold(ready.amounts.pay_gold)} and the contract ends as partially fulfilled` : ready.ok ? `the achieved outcome is ready for desk acceptance; on actual arrival the Guild pays ${formatGold(q.payout_gold)}${shares ? '.' + shares.replace(/\.$/, '') : ''}` : roundTrip && ready.mode === 'v2_open' ? `the desk checks it on his arrival there (now: ${ready.reason}); what this message's way shows before that counts, and the Guild pays ${formatGold(q.payout_gold)} only if the goal is met then${partial ? ` (or its partial tier "${q.tiers?.partial?.name}" for ${formatGold(q.settle?.partial?.pay_gold ?? 0)}, his choice, if only that is reached then)` : ''}` : ready.option ? `the desk will not settle it: ${ready.reason}. ${partialOption(ready.option, content)}` : ready.mode === 'count_short' || (cc && ready.mode !== 'not_ready') ? `the desk will refuse it: ${ready.reason}` : 'the story has not yet established the contract outcome as achieved'}.${ready.ok ? hands : ''} If the reply does not reach the hall, nothing is turned in.${go.guild_candidate ? " This destination is not yet a recognized branch: only a narrated operating, staffed Guild desk can establish it. A sign or rumor cannot. Do not add further proof or payment requirements." : ""}`,
            };
        }
        return { status: 'refused', reason: 'not at a Guild hall', line: `CANNOT TURN IN — ${questLine(q)}: contracts are turned in at a Guild hall.` };
    },
    'quest.abandon'(s, content, c, ctx, emit, envx) {
        const pick = pickQuest(s, c.quest, ['active']);
        if (pick.clarify) return pick.clarify.length ? { status: 'clarify', reason: 'which one?', line: `CLARIFY — which does he give up: ${pick.clarify.join(' or ')}?` } : { status: 'refused', reason: 'nothing active', line: 'NOTHING TO DO — he has nothing to give up.' };
        const q = pick.q;
        // Prototype C: a Guild contract is given up at the desk (its slip goes back to the Guild), or on arrival at the
        // hall he sets off for earlier in the message; never a payout, Quest XP or completion
        if (envx?.c && q?.kind === 'guild_contract') return abandonGuild(s, content, q, c, ctx, emit);
        if (!q || q.status !== 'active') return { status: 'refused', reason: 'not active', line: 'NOTHING TO DO — that is not his to give up.' };
        emit({ t: 'quest.status', d: { id: q.id, from: 'active', to: 'abandoned', at: s.scene.at, step: c.seq } });
        return { status: 'resolved', line: `GIVES UP — ${questLine(q)}.` };
    },
    'guild.register'(s, content, c, ctx, emit, envx) {
        // Prototype C (4.3.0-c.5): at the Guild hall an earlier GO of this message leads to; the clerk names the fee there
        const ahead = envx?.c && !hallOf(s, s.scene.at) ? hallAhead(ctx, c) : null;
        if (!hallOf(s, s.scene.at) && !ahead) return { status: 'refused', reason: 'not at a Guild hall', line: 'CANNOT REGISTER — only at a Guild hall.' };
        if (membership(s) && ctx.booked.registration) return { status: 'resolved', line: 'REGISTERS — done: the fee he paid above registered him.' };
        if (membership(s)) return { status: 'refused', reason: 'already a member', done: true, line: 'NOTHING TO DO — he is already a member.' };
        const fee = openRegistration(s, content, emit, ahead ? hallOf(s, ahead.to) : s.scene.at);
        // Nutzertest D1 (ENT-428): at the hall itself the fee named now is also the registration card
        const id = envx?.c && rulesetOf(s) >= 2 && !ahead ? registrationCard(s, content, c, ctx, emit) : null;
        return { status: 'pending', reason: 'fee', line: `REGISTERS${ahead ? ', when he reaches the Guild hall' : ''} — pending: the Guild's registration fee is ${formatGold(fee)}, one-time; ${rankCanon(content)}. Let the clerk name the fee and explain; stop there: he has not agreed to pay.${id ? ` Registration card ${id}: his own clear words in a message of his, or the card's button ("#pay ${id}"), pay exactly this fee and register him.` : ''}` };
    },
    'guild.promote'(s, content, c, ctx, emit) {
        if (!hallOf(s, s.scene.at)) return { status: 'refused', reason: 'not at a Guild hall', line: 'CANNOT ASK FOR PROMOTION — only at a Guild hall.' };
        const p = promotion(s, content);
        if (!p.eligible) return { status: 'refused', reason: p.reason, line: `NOT ELIGIBLE — ${p.text || p.reason}.` };
        emit({ t: 'guild.promoted', d: { rank: p.next, from: membership(s).rank, need: content.rules.guild.promotion_contracts ?? 5 } });
        setFactEvents(s, { s: 'pc', p: 'guild_rank', o: p.next, source: { kind: 'engine' }, importance: 0.7 }).forEach(emit);
        return { status: 'resolved', line: `PROMOTION — the desk confirms: ${p.text}; he is examined and rises to ${p.next}.` };
    },
    'board.read'(s, content, c, ctx, emit, envx) {
        // Prototype C (4.3.0-c.5): the board of the Guild hall an earlier GO of this message leads to (host.js generated
        // it for that hall already); he sees it when he gets there, booked on his arrival (src/v4/world.js)
        const ahead = envx.c && !hallOf(s, s.scene.at) ? hallAhead(ctx, c) : null;
        const hall = hallOf(s, s.scene.at) || (ahead && hallOf(s, ahead.to));
        if (!hall) return { status: 'refused', reason: 'no Guild board here', line: envx.c ? 'NO BOARD HERE — the Guild\'s contract board hangs inside a Guild hall and he is not in one; he sees no listing this turn.' : 'CANNOT READ — the Guild board is in the Guild hall.' };
        const branch = settlementOf(s, hall);
        const rank = c.rank || membership(s)?.rank || 'Novice';
        if (!ahead && envx.c) {
            openGuildManuals(s, content, emit, hall);
            const stock = Object.values(s.offers).find(o => o.stock === 'manuals' && o.status === 'open' && o.at === hall);
            // User30 .289 (B7, C30-23): the primers are shown when this reading opens their stock; a stock open since
            // before was shown then, or on his arrival at the hall (display.js), not again at every reading
            if (stock && stock.turn === s.turn) ctx.engineLines.push(...offerCard(s, content, stock));
        }
        // Prototype C (4.3.0-c.6): Alaric's five offers are his slice of the Guild's work: other adventurers have their
        // own and take none of his; the board turns over with the day instead (below)
        // the engine's new notices for this board (runtime.js engineBoard, made before this turn; research 09)
        const gen = envx.board && envx.board.branch === branch && envx.board.rank === rank ? envx.board : null;
        // .287 (GPT-287-01): on a way that may pass midnight the notices he would read there are those of the day he gets
        // there, unknown before his arrival is confirmed (runtime.js boardFor asks the generator for none): no notice of the
        // day he set out, no empty board; that day's board goes up at his first turn in the hall (runtime.js arrivalBoard)
        if (ahead && !sameDay(s, ctx.auth.timeCap)) {
            if (gen) postBoard(s, content, gen, emit); // today's, world stock only
            return { status: 'refused', reason: 'arrival day unconfirmed', line: 'READS the board, when he reaches the Guild hall — NOT CONFIRMED: his way may end on a later day, and the notices of the day he gets there are not confirmed before his arrival is. Tell no notice, title, client, goal, reward or number of notices, and do not describe the board as empty, thin, cleared or closed; he can read it once he is there.' };
        }
        // the first reading of a day posts the day's board: the notices whose time is over come down (expired), new ones
        // fill the gaps (guild.js postBoard; research 09 §4.4)
        if (gen) postBoard(s, content, gen, emit);
        const listed = listingsOf(s, branch, rank).filter((q) => listedToday(s, q));
        const when = ahead ? ', when he reaches the Guild hall' : '';
        if (!listed.length && s.guild.boards[boardKey(branch, rank)]?.day !== today(s)) {
            // no board of this day is posted for this reading (a way in this message whose arrival day the engine has not
            // confirmed, runtime.js boardFor): not an empty board; the firewall keeps the reply from inventing one
            ctx.boardShown = { branch, rank, failed: true };
            return { status: 'refused', reason: 'board not posted', line: `READS the board${when} — UNCONFIRMED: no board of the day is posted for this reading (his arrival or its day is not confirmed yet). Tell no notice, title, client, goal, reward or number of notices, and do not describe the board as empty, thin, cleared or closed; he can read it once he is there.` };
        }
        if (!listed.length) {
            // the world holds no work of his rank in the hall's reach today (the engine's pool was empty): a thin board
            ctx.boardShown = { branch, rank, listings: [] };
            return { status: 'resolved', reason: 'board_empty', line: `READS the ${rank} board${when} — no notice of his rank hangs on it today (the engine's board: no work of this rank in the hall's reach is open). Tell a thin board; invent no contract, client or reward.` };
        }
        // .281 Etappe 12 (R1, ENT-351): notices he has not read yet (a board posted for this hall while a reply never reached
        // it) are new to him at this reading, whether the generator ran now or earlier today
        const unread = listed.some((q) => !q.shown);
        if (!ahead) {
            emit({ t: 'board.shown', d: { branch, rank, listings: listed.map((q) => q.id) } });
            for (const e of boardPlaceEvents(s, listed.map((q) => q.id))) emit(e); // .277 (E1-B): its places are known now
        }
        else ctx.conditionals.push({ seq: c.seq, kind: 'board', condition: 'arrive_guild_hall', hall, branch, rank, listings: listed.map((q) => q.id) });
        ctx.boardShown = { branch, rank, listings: listed.map((q) => q.id) };
        // Patch 8: a cull's number and a Dungeon level to clear show on the board (src/v4/guild.js goalText)
        const rows = listed.map((q) => `**${q.title}**${envx?.c ? goalText(s, content, q, { board: true, danger: true }) : ''} — client: ${q.client || 'unspecified'} · reward: ${q.payout_gold} gold · ${q.task || q.desired_end_state || objectiveText(q)}`).join('\n');
        // Prototype C (4.3.0-c.6.2): only the first reading of the day's notices shows them as new to him; a later reading
        // that day shows the same ones again, not as new. .287 (QUEST-06, GPT-U26-03): new to him, not to the world – the
        // notices hang on the board from the day's posting (its arrival generation or the reading's own), reading shows them
        const fresh = !!gen?.offers?.length || unread;
        const presentation = envx.c
            ? 'System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed. Invent no other official contract; '
            : 'show exactly these, invent no other official contract; present the notices in the existing title-first readable format; ';
        const line = `READS the ${rank} board${when} — BOARD (${presentation}${fresh ? 'these notices already hang on today\'s board, posted before this reading; reading makes them known to Alaric, it does not put them up: do not tell them being pinned up, arriving or appearing while he reads, and do not claim, withdraw or retroactively remove any of them during this first display' : 'these are the notices he read before, the same as then, nothing new: do not call them new, fresh or just posted, and do not claim, withdraw or remove any of them during this display'}):\n${envx.c ? 'REFERENCE ONLY — authoritative contract data, not a prose catalogue:\n' : ''}${rows}\nStored objectives and any verification examples are continuity memory only.`;
        if (ahead) return { status: 'conditional', condition: 'arrive_guild_hall', line: `${line}\nIf the reply does not reach the hall, he sees none of it.` };
        // Patch 8.1 (§11): the official listings as the engine has them, in the System card (the story may word the
        // notices; their number, client, reward, Rank and goal are these)
        if (envx.c) ctx.engineLines.push(...boardCard(s, content, rank, settlementOf(s, hall), listed));
        return { status: 'resolved', line };
    },
    equip(s, content, c, ctx, emit) {
        const eq = s.entities.pc.sheet.equipment || {};
        const asked = typeof c.object === 'object' && c.object?.new ? normText(c.object.new) : null;
        const already = Object.entries(eq).find(([, ref]) => {
            const it = typeof ref === 'string' ? content.items.get(ref) : ref;
            const n = normText(it?.name || ref?.name || ref || '');
            return asked && (n.includes(asked) || asked.includes(n));
        });
        if (already) {
            const it = typeof already[1] === 'string' ? content.items.get(already[1]) : already[1];
            return { status: 'resolved', reason: 'already equipped', line: `READIES — ${it?.name || c.object.new} is already equipped; drawing/readying it is not an equipment swap.` };
        }
        const bought = asked ? (ctx.boughtObjects || []).map(id => s.objects[id]).filter(o => o && normText(o.name) === asked) : [];
        const o = asked ? (bought.length === 1 ? bought[0] : null) : objectOf(s, content, c.object);
        if (!o || o.holder?.entity !== 'pc') return { status: 'refused', reason: 'he does not hold it', line: 'CANNOT EQUIP — he does not hold that.' };
        if (o.profile === null) return { status: 'refused', reason: 'ordinary merchandise', line: `CANNOT EQUIP — ${o.name} has no combat equipment values.` };
        // Patch 7.1: a piece of his own (bought, looted, found) is worn with its own values, never those of a template of
        // the same name; a template item of the sheet as before
        // .281 Etappe 6 (S3, I3, I5; ENT-364): the one profile path (src/v4/items.js): the piece worn carries the thing's
        // whole snapshot; a template by its id (source.item), by a name only as items.js gearOf resolves it explicitly
        let own = !o.template ? profileOf(content, o) : null;
        // .282 K7 (GPT-281-E6-05): a thing typed as no equipment (use tool, food …) is never worn by the words of its name
        const typed = !o.use || o.use === 'equipment';
        const tpl = own ? null : o.template || (content.items.has(o.source?.item) ? o.source.item : null) || (typed ? gearOf(content, o.name)?.id : null);
        // a thing established before snapshots (an "iron sword" of the story): its values as its name gives them now,
        // unless it is typed as no equipment (I3: its use decides before a word of its name)
        if (!own && !tpl && typed) own = itemProfile(content, o);
        // .282 K7 (GPT-281-E6-02): a concrete thing made from a template (its own id, source, delivery) is worn as itself
        // with the template's values; only a template entry of the sheet is worn as the template
        if (!own && !o.template && tpl && typed) { own = gearProfile(content, tpl); }
        const item = own?.kind === 'gear' ? wornPiece(own, { id: o.id, object: o.id, name: o.name }) : !typed ? null : tpl && content.items.get(tpl);
        if (!item?.slot || ['ammo', 'container'].includes(item.slot)) return { status: 'refused', reason: 'no gear values', line: `CANNOT EQUIP — the engine knows no gear values for ${o.name}.` };
        // Patch 7.1: ranked gear only up to his own Power-Rank (or the Rank the piece itself names)
        const compare = equipmentComparison(s, content, own || item);
        const ranked = rankRefusal(content, s.entities.pc.sheet.level, { kind: 'gear', title: o.name, rank: item.rank, requires_rank: item.requires_rank });
        if (ranked) return { status: 'refused', reason: 'rank', line: `CANNOT EQUIP — ${ranked}. It stays in his pack.` };
        const slot = c.slot || item.slot;
        if (!equipmentSlotKnown(content, slot) || slot !== item.slot) return { status: 'refused', reason: 'wrong equipment slot', line: `CANNOT EQUIP — ${o.name} fits the ${item.slot} slot only. It stays in his pack.` };
        const current = s.entities.pc.sheet.equipment[slot];
        if (o.template) emit({ t: 'item.changed', d: { id: 'pc', item: tpl, qty: -1, why: 'equipped' } });
        else if ((o.qty ?? 1) > 1) {
            // Wear one physical unit; its separate identity lets unequip return it without touching the spare units.
            const base = `${o.id}_equipped`;
            let id = base;
            for (let n = 2; s.objects[id]; n++) id = `${base}_${n}`;
            emit({ t: 'object.moved', d: { id: o.id, qty: 1, split: id, to: { consumed: 'equipped' } } });
            if (own) Object.assign(item, { id, object: id });
        }
        else emit({ t: 'object.consumed', d: { id: o.id, by: 'equipped' } });
        for (const e of pieceReturn(s, content, 'pc', slot, current)) emit(e);
        emit({ t: 'item.equipped', d: { id: 'pc', slot, item: own ? item : tpl } });
        const vals = ['atk', 'matk', 'def', 'mdef'].filter((k) => item[k]).map((k) => `${k.toUpperCase()} ${item[k]}`).join(', ');
        return { status: 'resolved', line: `EQUIPS — ${item.name} (${slot}${vals ? `; ${vals}` : ''}). ${compare}` };
    },
    unequip(s, content, c, ctx, emit) {
        const eq = s.entities.pc.sheet.equipment;
        // Patch 3: "I take off everything I'm wearing" (object null): all he wears, not the weapon or shield in his hands
        if (c.object === null || c.object === undefined) {
            const worn = Object.keys(eq).filter((k) => eq[k] && !HELD_SLOTS.has(k));
            if (!worn.length) return { status: 'refused', reason: 'not equipped', done: true, line: 'NOTHING TO DO — he wears nothing he could take off.' };
            const names = worn.map((k) => HANDLERS.unequip(s, content, { ...c, object: typeof eq[k] === 'string' ? `item.${eq[k]}` : eq[k]?.id ? `item.${eq[k].id}` : eq[k] }, ctx, emit))
                .filter((r) => r.status === 'resolved').map((r) => r.line.replace(/^UNEQUIPS — |\.$/g, ''));
            return { status: 'resolved', line: `UNEQUIPS — ${names.join(', ')}: all he wore; in his pack now, no longer worn.` };
        }
        const ref = typeof c.object === 'string' ? c.object.replace(/^item\./, '') : null;
        // Patch 7.1: a piece of his own is named by its object id (the catalog's "item.<id>")
        const slot = Object.keys(eq).find((k) => eq[k] === ref || (typeof eq[k] === 'object' && (eq[k]?.object === ref || eq[k]?.id === ref || normText(eq[k]?.name) === normText(content.items.get(ref)?.name || ref))));
        if (!slot) return { status: 'refused', reason: 'not equipped', line: 'NOTHING TO DO — he has nothing like that equipped.' };
        const cur = eq[slot];
        emit({ t: 'item.equipped', d: { id: 'pc', slot, item: null } });
        // Patch 7.1: a piece of his own goes back to his pack with its own values (.281 Etappe 6: the one return path)
        for (const e of pieceReturn(s, content, 'pc', slot, cur)) emit(e);
        return { status: 'resolved', line: `UNEQUIPS — ${typeof cur === 'string' ? content.items.get(cur)?.name || cur : cur.name}.` };
    },
};

// the message index of the player message (ids of what a command creates)
const env = (ctx) => ctx.env || {};

// A typed quest button previews the SAME handler on an isolated snapshot, without a turn/PULSE/RNG.
export function previewQuestAcceptance(state, content, quest) {
    const s=structuredClone(state),ctx=newTurnContext(content);
    ctx.env={commands:[],text:''};
    return HANDLERS['quest.accept'](s,content,{seq:1,type:'quest.accept',quest},ctx,e=>applyEvent(s,e),{c:true});
}

/**
 * UI masterplan §5.3 (E6): the handler of one command on a private copy, as previewQuestAcceptance does: its result and
 * the events it would book, for a preview in the UI. Nothing of the state, the dice or the record changes.
 */
export function previewCommand(state, content, command) {
    return previewOnCopy(structuredClone(state), content, command);
}

// Caller owns a disposable copy. Consecutive steps see the earlier events.
export function previewOnCopy(s, content, command) {
    const ctx = newTurnContext(content), events = [];
    // the context commandSequence gives a planner-path handler (no PULSE window, no dice: a preview rolls nothing)
    ctx.auth.c = true;
    ctx.engineLines = [];
    const c = { seq: 1, ...command };
    ctx.env = { msg: s.turn, commands: [c], text: '' };
    ctx.pulse = null;
    const r = HANDLERS[command.type](s, content, c, ctx, (e) => { events.push(e); applyEvent(s, e); }, { c: true });
    return { ...r, events };
}

/** The command types the engine resolves (the vocabulary's commands must all be here: tests/unit/v4_turn.test.js). */
export const COMMAND_TYPES = Object.keys(HANDLERS);

/**
 * Prototype C (4.3.0-c.6): the planner's "other", his own deed that no command fits ("use some cloth to stop my
 * bleeding"): a step of the message in its place (live 04.10.2026 16:35: it was lost between "cut the tusk" and "walk
 * into the den"). It books nothing: HP, MP, STA, coin and possessions change only by the engine's own commands.
 */
/**
 * Prototype C (4.3.0-c.6.6.6, live 18.10.2026: "I walk into the middle of them" before a fight was only told; the hounds'
 * distances were whatever the story said next): his step outside a fight, one band nearer to (or farther from) the one
 * he names or those he moves among (src/v4/scene_handles.js approachedBy). The engine sets the new distances; the story
 * tells the step and how they answer it.
 */
function moveStep(s, content, c, ctx, emit, envx) {
    // User29 P04: his sprint before a fight (no fight runs or begins: those keep the fight's sprint, src/combat.js)
    if (c.sprint === true && !s.encounter && !(s.pending_combat || []).length) return sceneSprintStep(s, content, c, ctx, emit);
    // T3 / N5 B (Mechanikrunde): the scene's step (sceneStep: one he names without a band stands at MEDIUM)
    const moved = c.target === null || typeof c.target === 'string' ? sceneStep(s, { move: c.dir, moveTarget: c.target }) : [];
    if (!moved.length) return { status: 'resolved', line: `MOVES — ${c.dir === 'away' ? 'back' : 'closer'}: nobody here is nearer or farther for it; tell the step as it happens.` };
    for (const x of moved) emit({ t: 'scene.position', d: { id: x.id, band: x.to, cover: s.scene.positions[x.id]?.cover || 'none' } });
    const label = (id) => sceneHandle(s, content, id);
    ctx.engineLines?.push(`MOVED — ${moved.map((x) => `${label(x.id)} ${x.from} → ${x.to}`).join(' · ')}`);
    if (c.manner?.kind === 'stealth' && !s.encounter && !s.pending_combat.length) {
        const r = bookStealth(s, content, envx.dice, emit, { what: 'movement stealth', at: s.scene.at, turn: s.turn, seq: c.seq });
        ctx.engineLines.push(`STEALTH — ${r.check.success ? 'SUCCESS' : 'FAILURE'}${r.check.automatic ? ' (no observers, automatic)' : ` · d100 ${r.check.roll} / ${r.check.chance}%`}; use the engine observer awareness. No attack or further step was chosen.`);
        ctx.extra.push('LOCAL STEALTH — the existing one-band step and its Detection result are booked. Do not replace it with hiding in place, another movement or a guaranteed Ambush. Detection alone is not an attack.');
    }
    return { status: 'resolved', line: `MOVES — one step ${c.dir === 'away' ? 'back from' : 'closer to'} ${moved.map((x) => `${label(x.id)} (${x.from} → ${x.to})`).join(', ')}: the engine's distances now; tell the step and how they answer it, and put no one nearer or farther than this.` };
}

/**
 * User29 P04 (Fachplan §6 P04): his sprint before a fight: two scene steps as his whole action (sceneSprint), booked
 * before the story as any step is (scene.position); those he runs at become aware of him (scene.awareness). It opens no
 * fight; one who answers with an attack opens it as ever, from the bands after the sprint. No tactical foe or no legal
 * step: nothing is booked and the story tells the running.
 */
function sceneSprintStep(s, content, c, ctx, emit) {
    const r = sceneSprint(s, { dir: c.dir, target: typeof c.target === 'string' ? c.target : null });
    if (r.none) {
        // the player's note (engine lines): why nothing was booked
        ctx.engineLines?.push(r.none.startsWith('no tactical target') ? 'SPRINT — Kein taktisches Ziel: Laufen wird erzählt, nichts gebucht' : `SPRINT — nicht gebucht: ${r.none}`);
        return { status: 'resolved', line: `SPRINT — not booked: ${r.none}; tell him running as it happens, and put no one nearer or farther for it.` };
    }
    for (const x of r.moved) emit({ t: 'scene.position', d: { id: x.id, band: x.to, cover: 'none' } });
    for (const id of r.aware) emit({ t: 'scene.awareness', d: { id, level: 'aware' } });
    const label = (id) => sceneHandle(s, content, id);
    const now = r.moved.map((x) => `${label(x.id)} ${x.from} → ${x.to}`).join(' · ');
    ctx.engineLines?.push(`SPRINT — ${now}${r.note === 'one step already reaches' ? ' (Ein Schritt reicht bereits)' : r.note ? ' (nur ein Schritt zurück möglich: LONG)' : ''}`);
    return { status: 'resolved',
        line: `SPRINT — resolved: he runs ${c.dir === 'away' ? 'back' : 'in'} as fast as he can, his whole action (no attack with it): ${r.moved.map((x) => `${label(x.id)} now ${x.to}`).join(', ')}${r.note ? ` (${r.note})` : ''}. It is not quiet: ${r.aware.length ? `${r.aware.map(label).join(', ')} ${r.aware.length > 1 ? 'are' : 'is'} aware of him now` : 'whoever he runs at sees him come'}. Tell the run and how they answer it; put no one nearer or farther than this.` };
}

// Patch 6: his attempt on an obstacle or hazard of this place (src/v4/features.js): the engine's check, before the story
function attemptStep(s, content, c, ctx, emit, envx) {
    if (s.encounter) return { status: 'refused', reason: 'not during a fight', line: 'CANNOT — not while the fight runs.' };
    const losses = [];
    const r = attemptEvents(s, content, envx?.dice, event => {
        const d = event.d;
        if (event.t === 'resource.changed' && d.id === 'pc' && ['hp','sta'].includes(d.resource)) {
            const before = s.entities.pc.sheet[d.resource];
            if (d.value < before) losses.push(`HINDERNIS — −${before-d.value} ${d.resource.toUpperCase()} · ${before} → ${d.value}`);
        }
        emit(event);
    }, c);
    const rec = s.last?.check;
    if (rec?.feature && rec.seq === c.seq) ctx.engineLines?.push(`CHECK — ${rec.what}: ${rec.chance}% · d100 ${rec.roll} → ${rec.success ? 'SUCCESS' : 'FAILURE'}`);
    ctx.engineLines?.push(...losses);
    return r;
}

// .300 AP-08: the field work of a Guild contract his words name (planner field {act, target}): the same choices and the
// same judge as #field and the stage (field_action.js), as a step of his message; the story turn then runs the watches,
// windows and impossibility checks after all his steps (turn.js). Only work FIELD WORK listed, never a second way.
const FIELD_DONE = { guide: 'goes with him now, at his side as the contract asks', catch: 'is caught alive and in his hands now', drive: 'is driven off and gone from here', clear: 'is dealt with' };
const FIELD_FAILED = { catch: 'gets away from his hands this time; it is still here', drive: 'does not give way this time; it is still here' };
function fieldStep(s, content, c, ctx, emit, envx) {
    if (s.encounter || !envx?.dice) return { status: 'refused', reason: 'not during a fight', line: 'CANNOT — not while the fight runs.' };
    const options = fieldChoices(s);
    const action = fieldChoice(options, c.act, c.target);
    const said = String(c.quote || c.target || c.act || 'that').replace(/[<>`]/g, '').slice(0, 100);
    if (!action) return { status: 'refused', reason: 'no such field work here',
        line: `NOT DONE — "${said}": none of his contracts has this work here now${options.length ? ` (here: ${options.map((a) => a.command.replace(/^#field /, '')).join('; ')})` : ''}; nothing was caught, taken along, driven off, cleared or watched for a contract. Tell no such result.` };
    const foes = tacticalHere(s, { friendly: false });
    if (foes.some((id) => !options.some((a) => a.id === id && a.o.work === action.o.work)))
        return { status: 'refused', reason: 'a threat first', line: `NOT DONE — "${said}": a threat here comes first; nothing of the contract's work was done.` };
    const { text, success } = fieldEvents(s, content, envx.dice, emit, action);
    const shown = playerPanelLine(text);
    ctx.engineLines?.push(`FELDARBEIT — ${shown}`);
    const what = action.o.what || 'it';
    // review of .300 (GPT): success false (a failed catch, drive or clear) is a failed step for what needs it (resolveCommands)
    if (action.act === 'clear') return { status: 'resolved', success, line: `FIELD WORK (the contract's) — ${text}` };
    if (action.act === 'stand') return { status: 'resolved', line: `FIELD WORK (the contract's) — he keeps the watch: ${/Alarm!/.test(text) ? `the alarm comes, ${action.o.animal?.species || 'something'} is here now; tell it arriving, nothing more` : 'the relief time is reached, nothing came'}. Tell exactly this.` };
    const roll = /→ (SUCCESS|FAILURE)/.exec(text)?.[0] || '';
    return { status: 'resolved', success, line: `FIELD WORK (the contract's) — ${what} ${success ? FIELD_DONE[action.act] : FIELD_FAILED[action.act]}${roll ? ` (${roll.replace('→ ', 'check: ')})` : ''}. Tell exactly this result, no other.` };
}

function otherStep(s, content, c) {
    const what = c.quote ? `"${String(c.quote).replace(/[<>`]/g, '').slice(0, 100)}"` : String(c.what || 'something').replace(/[<>`]/g, '').slice(0, 100);
    // Patch 8.4.1 (live 22.10.2026 05:43, turn 19): words that spend his Stat Points change nothing; #assign does
    if (spendsStatPoints(`${c.what || ''} ${c.quote || ''}`, content)) {
        const free = s.entities.pc?.sheet?.free_points ?? 0;
        // .281 Etappe 7 (ENT-357): in a fight not even by #assign; the player is told it comes after the fight
        const fight = inFight(s);
        return { status: 'refused', reason: assignHint(free, fight), line: `NOT DONE — ${what}: his Free Stat Points are spent only by the System command #assign, never by words${fight ? ', and not during a fight (after it, as usual)' : ''}; nothing is assigned, his stats and his ${free} Free Stat Point${free === 1 ? '' : 's'} stay as they are. Tell no change in him from it (no new strength, mana, toughness or focus).` };
    }
    return { status: 'resolved', line: `DOES — ${what}: his own action; tell it as it happens. It books nothing: no HP, MP, STA, stats or Stat Points, Skills, coin or possessions change by it.` };
}

/** 4.3.0-c.6.6.51: why the room of a step (its resolution) is not his yet. */
function roomWhy(res) {
    if (res?.status === 'pending') return 'no price is agreed and nothing is paid for it';
    if (res?.status === 'conditional') return 'its price is still to be named, nothing is paid for it yet';
    if (res?.status === 'resolved') return 'what it paid books no room or bed for him (a payment, not a booking)';
    return 'that step did not happen';
}

/** Review of .51: a go of the message that takes him somewhere to sleep other than a room or bed of this place. */
function goesElsewhere(s, x) {
    if (x.type !== 'go') return false;
    if (typeof x.to === 'string') {
        const p = s.places[x.to];
        return !!p && x.to !== s.scene.at && p.parent !== s.scene.at && !ROOM_WORDS.test(normText(p.name || ''));
    }
    const name = normText(String(x.to?.new?.name ?? x.to?.new ?? ''));
    return ELSEWHERE.test(name) && !ROOM_WORDS.test(name);
}

/** 4.3.0-c.6.6.51: does this step of the message take a room or a bed (a lodging line of an offer, or one in its words)? */
/**
 * Arch-P5 (GPT-P34-01): the kind of the later rest or sleep of this message that only uses the thing he takes (its shelter,
 * or its head noun in that step's own words), when no later step of the message gives, sells, drops, uses or equips it;
 * else null. Reads the plan's own steps, never his words otherwise.
 */
/** TAKE-01: does step x of his message buy thing o (by its id, its name or its head noun; a buy, or an accepted offer's lines)? */
function buysThing(s, x, o) {
    const head = headNoun(o.name);
    const same = (what) => typeof what === 'string' && (normText(what) === normText(o.name) || (!!head && headNoun(what) === head));
    if (x.type === 'buy') return x.object === o.id || same(x.what) || same(x.object?.new);
    if (x.type === 'offer.accept') return (s.offers?.[x.offer]?.lines || []).some((l) => (!Array.isArray(x.lines) || !x.lines.length || x.lines.includes(l.id))
        && (l.kind || 'goods') === 'goods' && (l.object === o.id || same(l.what)));
    return false;
}

function usedInPlace(o, c, commands = []) {
    const later = (commands || []).filter((x) => (x.seq ?? 0) > (c.seq ?? 0));
    const head = headNoun(o.name);
    const names = (x) => !!head && new RegExp(`\\b${head.replace(/[^\p{L}\p{N}-]/gu, '')}s?\\b`, 'iu').test(`${x.what || ''} ${x.quote || ''}`);
    const rest = later.find((x) => x.type === 'activity' && ['sleep', 'rest'].includes(x.kind) && (x.shelter === o.id || names(x)));
    if (!rest) return null;
    const own = (x) => x.object === o.id || (typeof x.object?.new === 'string' && headNoun(x.object.new) === head);
    return later.some((x) => ['give', 'sell', 'drop', 'use', 'equip'].includes(x.type) && own(x)) ? null : rest.kind;
}

function takesRoom(s, x) {
    if (x.type === 'offer.accept') {
        const lines = (s.offers?.[x.offer]?.lines || []).filter((l) => !Array.isArray(x.lines) || !x.lines.length || x.lines.includes(l.id));
        return lines.some((l) => l.service === 'lodging' || ROOM_WORDS.test(normText(l.what || '')));
    }
    return (x.type === 'buy' || x.type === 'pay') && ROOM_WORDS.test(normText(String((x.type === 'buy' ? x.what : x.for) || '')));
}

/**
 * 4.3.0-c.6.6.51: the steps of the message that take the room or bed a rest or sleep (c) is in: the room its "needs"
 * names, else every earlier step that takes one. Review of .51: none when his sleep names another place for itself ("in
 * the hayloft") or he goes elsewhere after them ("out to the stable"): that sleep stands on its own.
 */
function roomSteps(s, ordered, c) {
    const own = normText(`${c.what || ''} ${c.quote || ''}`);
    if (ELSEWHERE.test(own) && !ROOM_WORDS.test(own)) return [];
    // Arch-Paket 4: the steps taken before it (roomFirst may have put a room step of a higher number before it)
    const earlier = ordered.slice(0, Math.max(0, ordered.indexOf(c)));
    const away = Math.max(-1, ...earlier.map((x, i) => (goesElsewhere(s, x) ? i : -1)));
    const named = Number.isInteger(c.needs) ? earlier.find((x) => x.seq === c.needs) : null;
    if (named && PURCHASES.has(named.type) && takesRoom(s, named)) return earlier.indexOf(named) > away ? [named] : [];
    return earlier.filter((x, i) => i > away && takesRoom(s, x));
}

/**
 * Arch-Paket 4 (Fachplan §13.2.3; corpus P1-zahlung-vorzeitig, W-zeit-schlaf-zimmer): "I sleep in the room, here are 3
 * gold for it" – a rest or sleep his message names before the step that takes the room or bed (no going elsewhere
 * between, no other place named for the rest) runs after that step, as in the other order: in the room once it is
 * booked, else refused once (roomSteps, 'room not booked'); never before it and paid for the next morning.
 */
function roomFirst(s, ordered) {
    if (lodgedAt(s, s.scene.at)) return ordered; // a room he holds here already: his rest waits for nothing
    const out = [...ordered];
    for (const c of ordered.filter((x) => x.type === 'activity' && RESTING.has(x.kind))) {
        const own = normText(`${c.what || ''} ${c.quote || ''}`);
        if (ELSEWHERE.test(own) && !ROOM_WORDS.test(own)) continue;
        const i = out.indexOf(c);
        const later = out.slice(i + 1);
        const away = later.findIndex((x) => goesElsewhere(s, x));
        const room = (away < 0 ? later : later.slice(0, away)).filter((x) => PURCHASES.has(x.type) && takesRoom(s, x)).at(-1);
        if (!room) continue;
        out.splice(i, 1);
        out.splice(out.indexOf(room) + 1, 0, c);
    }
    return out;
}

/**
 * Nutzertest Phase 1 (N1-G-41001-T1 #12/#13, Stand N1 a4f346c6): the way back was booked to Alderwatch, the story told
 * him to the Guild counter; "*i walk up to the counter and put the ring on the boards*" planned the turn-in without a way
 * into the hall: "CANNOT TURN IN — contracts are turned in at a Guild hall", and the story invented a clerk's lunch.
 * A desk step (turn-in, registration, promotion) of his message in a town whose Guild hall the world knows, with no way
 * of his before it, goes to that hall first: a plain go there, which the go handler books as a coupled way (Arch-Paket 3:
 * a known place, a step there after it) with its time, and the step runs at the desk with its own checks. D4 (no
 * micro-geography): the town is where its hall is. Outside a town, in a Dungeon, in a fight or after a way of his own: as
 * before. The steps after it move one number on.
 */
// Nutzertest N5 DESK-03 (N4-R-42008 #31 "thanks garvin *i take the slip and have a look at the board*" at the clerk's counter:
// "NO BOARD HERE … he is not in one", the story walked him out of the hall): reading the board is a desk step too
const DESK_STEPS = new Set(['quest.turn_in', 'guild.register', 'guild.promote', 'board.read']);
export function deskWay(s, ordered) {
    if (rulesetOf(s) < 2 || s.encounter) return ordered;
    const i = ordered.findIndex((c) => DESK_STEPS.has(c.type));
    if (i < 0) return ordered;
    // Nutzertest N5 DESK-03 (N4-R-42008 #30 "*i wander back to garvins counter …* garvin. the seal for my forty"): a step within
    // the scene ({scene: …}: he stays at the place) is no way to another place; the desk step goes to the town's hall as without it
    const ways = ordered.slice(0, i).filter((c) => ['go', 'journey.continue'].includes(c.type) && !(c.type === 'go' && c.to && typeof c.to === 'object' && 'scene' in c.to));
    const elsewhere = (id) => hallOf(s, id) || dungeonOf(s, id) || trueDungeonOf(s, id);
    // Nutzertest N3 (DESK-02, N2-W-42001-T1 #67: "*i … start walking back to ashbridge to turn in the quest*", go to
    // loc.ashbridge and the turn-in: he arrived in the town and "CANNOT TURN IN — contracts are turned in at a Guild hall",
    // while the story paid him out): after his own way to a town itself whose Guild hall the world knows (D4: the town
    // is where its hall is), the desk step goes on to that hall in the same way. A way to a place in the town (a stall,
    // the inn) or anywhere else before it: as before
    const last = ways.at(-1);
    if (ways.length && (last.type !== 'go' || typeof last.to !== 'string' || !s.places[last.to] || elsewhere(last.to) || settlementOf(s, last.to) !== last.to)) return ordered;
    if (!ways.length && elsewhere(s.scene.at)) return ordered;
    const town = settlementOf(s, ways.length ? last.to : s.scene.at);
    const hall = town && hallOfSettlement(s, town);
    if (!hall) return ordered;
    const desk = ordered[i];
    const go = { seq: desk.seq, type: 'go', to: hall, quote: typeof desk.quote === 'string' ? desk.quote : null, desk_way: true };
    return [...ordered.slice(0, i), go, ...ordered.slice(i).map((c) => ({ ...c, seq: (c.seq ?? 0) + 1 }))];
}

// A series of explicit dispositions cannot spend the same counted unit twice. A TAKE or other
// operation on that object breaks the calculation; orders that depend on earlier outcomes settle normally.
function overdrawnDispositions(s, content, commands) {
    const byItem = new Map();
    const refused = new Set();
    for (const command of commands) {
        if (typeof command.object !== 'string') continue;
        const item = s.objects[command.object];
        if (item?.holder?.entity !== 'pc') continue;
        if (!['give', 'drop', 'use'].includes(command.type) || command.needs != null ||
            (command.type === 'give' && !present(s, command.to))) {
            byItem.delete(item.id);
            continue;
        }
        if (command.type === 'use' && !['food','consumable'].includes(useOf(content,item))) continue;
        const lot = byItem.get(item.id) || { requested:0, steps:[] };
        const available = item.qty ?? 1;
        lot.requested += command.qty ?? (command.type === 'use' ? 1 : available);
        lot.steps.push(command);
        byItem.set(item.id,lot);
        if (lot.requested > available) {
            // Consumption already chosen first still happens (drink the broth, then return the bowl).
            // A proposed handover must not pre-empt units the same disposition still needs to use.
            const firstTransfer = lot.steps.findIndex(step => step.type !== 'use');
            if (firstTransfer >= 0 && firstTransfer < lot.steps.length - 1) {
                for (const step of lot.steps.slice(firstTransfer)) refused.add(step);
            }
        }
    }
    return refused;
}

/**
 * Resolve the commands of one message in order. emit applies each event to s at once, so every command is checked
 * against the state after the ones before it ("pay the fee, then read the board").
 * @param {{msg?: number, dice?: object, board?: object, c?: boolean, dropped?: object[]}} envx msg: the player message's
 *   index; dice: the engine's dice (the board's taken-by-others draw); board: the Board generator's validated listings
 *   for this turn; c: the planner path (Prototype C); dropped: the commands its agency guard dropped
 */
export function resolveCommands(...args) {
    return commandSequence(...args).next().value;
}

function* resolveInvitation(state,command,emit,dice) {
    const receipt = yield {state,command};
    for (const event of receipt.events) {
        if (event.rng_to != null) dice.n = event.rng_to;
        emit(event);
    }
    const joined = receipt.events.some(e=>e.t==='party.member' && e.d.mode==='follow');
    return {status:joined?'resolved':'refused',done:joined,line:receipt.command.panels[0].replace('[SYSTEM // PARTY]\n','PARTY — ')};
}

// Only the live runner supplies invitation decisions. Each one sees the folded
// state at its own sequence position, after the ordinary dependency checks.
export function* commandSequence(s, content, commands, emit, envx = {}) {
    const ctx = newTurnContext(content);
    // Prototype C (the planner path): engine-owned time, recovery and contract abandonment
    if (envx.c) ctx.auth.c = true;
    ctx.engineLines = [];
    const sorted = [...commands].sort((a, b) => (a.seq ?? 0) - (b.seq ?? 0));
    const ordered = envx.c ? deskWay(s, roomFirst(s, sorted)) : sorted;
    ctx.env = { msg: envx.msg ?? s.turn, commands: ordered, text: envx.text || '' };
    // PULSE package A: this turn's one event window (src/v4/pulse.js); null outside a ruleset-2 planner campaign
    ctx.pulse = envx.skipPulse ? null : pulseBegin(s, content, ordered, envx);
    // Related commands are alternate descriptions of one trade, not independent coin/goods transfers.
    // Links exist for this invocation only. Each handler still checks presence, custody, price and funds.
    const overdrawn = envx.c && !s.encounter && rulesetOf(s) >= 2 ? overdrawnDispositions(s, content, ordered) : new Set();
    const trades = new Map();
    const selections = new Map();
    if (envx.c && rulesetOf(s) >= 2) for (const c of ordered.filter(c => ['offer.accept', 'buy', 'sell'].includes(c.type))) {
        if (c.inquiry) continue;
        let a = c;
        // .281 Etappe 5 (S4): the same assignment as the buy and sell handlers (tradeTarget)
        if (c.type === 'buy' || c.type === 'sell') {
            const t = tradeTarget(s, content, c, ordered);
            if (!t || t.several) continue;
            a = { ...c, type: 'offer.accept', offer: t.offer.id, lines: t.lines, ...(c.type === 'sell' ? { qty: null } : { qty: c.qty ?? wantedUnits(c.what, t.offer.lines.filter((l) => t.lines?.includes(l.id))), paid: orderPaidNow(envx.text || '', c.quote) }) };
        }
        const o = s.offers[a.offer];
        if (!o || o.status !== 'open') continue;
        const selected = (o.lines || []).filter(l => !a.lines?.length || a.lines.includes(l.id));
        const key = JSON.stringify([o.id, selected.map(l => l.id).sort(), o.bid ? null : a.qty ?? null]);
        const group = selections.get(key) || { command: a, offer: o, bought: false, refused: null, sale: !!o.bid };
        selections.set(key, group); trades.set(c, group);
        for (const part of ordered) {
            if (part.type === 'pay' && !o.bid && part.to === o.seller && part.amount_gold === pickLines(o, a.lines, a.qty ?? null).gold
                && !independentPayment(part)) {
                if (!part.for) trades.set(part, null); // matching amount/payee alone is not a purpose
                else if (paymentFor(part, selected)) {
                    if (trades.has(part) && trades.get(part) !== group) trades.set(part, null);
                    else trades.set(part, group);
                }
            }
            if (part.type === 'give' && o.bid && part.to === o.seller && selected.some(l => l.object === part.object && (!part.qty || part.qty === l.qty))
                && !/\b(?:gift|free|no payment)\b/i.test(part.quote || '')) trades.set(part, group);
        }
    }
    // 4.3.0-c.6.6.5: what he only laid out or showed (the planner guard took it for no give) stays his; the story may let
    // the other look, weigh and name a price (a bid), nothing more
    const shown = (envx.dropped || []).filter((x) => x.rule === 'shows').map((x) => x.command || {});
    if (shown.length) {
        const things = [...new Set(shown.map((c) => objectOf(s, content, c.object)?.name).filter(Boolean))];
        const to = typeof shown[0].to === 'string' && present(s, shown[0].to) ? who(s, shown[0].to) : null;
        ctx.extra.push(`SHOWS — he lays out${things.length ? ` ${things.join(', ')}` : ' his things'} for ${to || 'them'} to look at: they stay his. ${to ? `${to[0].toUpperCase()}${to.slice(1)}` : 'They'} may handle, weigh and price them; nothing changes hands until he himself sells or gives them in a later message.`);
    }
    // .185 (natural batch 13.11.2026, Mage T22/T27: the dropped acceptance was told as stamped, logged and ACTIVE): a
    // contract acceptance the agency guard dropped is no acceptance, and the narrator is told so before he writes
    for (const x of (envx.dropped || []).filter((d) => d.command?.type === 'quest.accept')) {
        const q = pickQuest(s, x.command.quest, ['listed']).q;
        if (!q || q.kind !== 'guild_contract') continue;
        const why = { question: 'it reads as a question', plan: 'it plans it for later', negation: 'he declines it', retrospective: 'it recalls an earlier deed' }[x.rule] || 'it is no acceptance now';
        ctx.extra.push(`NOT ACCEPTED — "${String(x.command.quote || q.title).slice(0, 80)}": ${why}. "${q.title}" stays LISTED on the Guild board: nothing is stamped, logged or handed to him, it is not his and not active. Answer what he asks; he takes the contract only by plainly saying he accepts it.`);
    }
    const lines = new Map();
    const happened = new Set();
    const failed = new Set(); // V7: attempts of the message that failed (what builds on them did not happen)
    const uncertain = new Set();
    const lodged = new Set();
    for (const c of ordered) {
        const trade = trades.get(c);
        // Arch-Paket 4 (§13.6): an unlisted target (the planner's reading of the last reply) is restored before the handler's
        // own checks (src/v4/unlisted.js); its events are this step's, of this turn
        const h = withUnlisted(HANDLERS[c.type] || (envx.c && c.type === 'other' ? otherStep : null) || (envx.c && c.type === 'move' ? moveStep : null) || (envx.c && c.type === 'attempt' ? attemptStep : null) || (envx.c && rulesetOf(s) >= 2 && c.type === 'field' ? fieldStep : null), envx);
        // Prototype C (4.3.0-c.5): a step the planner marked as building on an earlier one of the message (needs) is not
        // taken when that one did not happen (refused, an open decision, a question, dropped by the agency guard); one
        // that found its goal true already (done: "already his", "already here") did, and so did a registration that
        // made him a member (the fee paid in a step between; the guard drops such a registration as redundant)
        const tradeNeed = trade?.command.needs;
        const internalNeed = Number.isInteger(tradeNeed) && ordered.some(x => x.seq === tradeNeed && trades.get(x) === trade);
        const required = c.needs ?? (!internalNeed ? tradeNeed : null);
        // Korrekturrunde 1 (K1-02, R02): a rest or sleep that builds on a step of his (needs) is booked only once that step is
        // settled – a purchase still to be priced, agreed or reached (conditional, pending) is no bed of his yet; one path for
        // every such step, whatever it is called (a hammock in a loft as a bed)
        const restsOnOpen = envx.c && c.type === 'activity' && RESTING.has(c.kind) && Number.isInteger(required) && happened.has(required)
            && !['resolved', 'authorized'].includes(ctx.resolutions.find((r) => r.seq === required)?.status);
        const need = envx.c && Number.isInteger(required) && (!happened.has(required) || restsOnOpen) ? required : null;
        const redundantRegistration = (envx.dropped || []).some((x) => x.rule === 'redundant'
            && x.command?.seq === need && x.command.type === 'guild.register');
        // The registration waits for its fee; the payment of that fee does not wait for the registration (Paket 1B,
        // K3-24042 E4: "I register with the Guild and pay the two silver" blocked each other), nor for a registration the
        // guard dropped as redundant. The pay and offer handlers still check place, amount, purpose, funds and membership.
        const feeStep = (c.type === 'offer.accept' && c.offer === REGISTRATION_OFFER)
            || (c.type === 'pay' && !independentPayment(c) && (c.amount_gold == null || c.amount_gold === feeOf(content)));
        const registrationPayment = feeStep && (redundantRegistration
            || ctx.resolutions.some((x) => x.seq === need && x.type === 'guild.register' && x.status === 'pending' && x.reason === 'fee'));
        const alreadyRegistered = membership(s) && (redundantRegistration
            || ctx.resolutions.some((x) => x.seq === need && x.type === 'guild.register' && x.status === 'resolved'));
        const unmet = need !== null && !registrationPayment && !alreadyRegistered;
        // 4.3.0-c.6.6.51 (live 23.10.2026 11:07: "take the room and sleep until morning" with no price known yet booked the
        // night, told in the room and paid for the next morning): he rests or sleeps in a room he takes in this message
        // only once it is booked, marked by the planner or not. Review of .51: booked is a room or bed the engine granted
        // him in this message (service.granted); a price still to be named, a payment that books none or a part of the
        // price is no booking. A training of the same message needs nothing of it
        const rooms = envx.c && c.type === 'activity' && RESTING.has(c.kind) ? roomSteps(s, ordered, c) : [];
        // Arch-Paket 4 (§13.2.3; corpus W-zeit-schlaf-zimmer): a room he holds here already (Arch-Paket 2: the lodging
        // status, booked by an earlier turn's payment or its reply) is his: his rest there waits for no step of this
        // message that takes a room again (a payment told again, another night); it never waits from turn to turn
        const room = rooms.length && !rooms.some((x) => lodged.has(x.seq)) && !lodgedAt(s, s.scene.at) ? rooms.at(-1) : null;
        const quoted = c.quote ? `"${String(c.quote).slice(0, 80)}"` : c.type;
        // Paket 1B: money is counted in whole coins; a price, limit or amount of a fraction (a half-copper) is no consent
        // and no payment, never rounded and never read as any price
        const fraction = ['max_gold', 'min_gold', 'agreed_gold', 'amount_gold'].map((k) => c[k]).find((v) => typeof v === 'number' && !(Number.isInteger(v) && v >= 0)) ?? null;
        // Paket 1C (GPT-W-03): a price, limit or payment his words of this step name in silver, copper or another coin is no gold; it is
        // never converted or booked as the same number of gold: he is asked to name it in gold
        const otherCoin = MONEY_STEPS.has(c.type) ? [c.quote, c.price_evidence?.quote, c.money?.quote].filter((q) => typeof q === 'string')
            .flatMap((q) => goldEvidence(q).sums).find((x) => x.other) ?? null : null;
        const booking = (e) => {
            if (e.t === 'object.created' && e.d.object?.source?.how === 'bought' && e.d.object.holder?.entity === 'pc') (ctx.boughtObjects ||= []).push(e.d.object.id);
            if (trade && e.t === 'transaction.completed' && (e.d.offer === trade.offer.id || (trade.sale && e.d.from === trade.offer.seller && e.d.to === 'pc'))) trade.bought = true;
            if (e.t === 'service.granted' && (e.d?.service === 'lodging' || ROOM_WORDS.test(normText(e.d?.what || '')))) {
                lodged.add(c.seq);
                if (trade) lodged.add(trade.command.seq);
            }
            emit(e);
        };
        const waitingGive = envx.c && rulesetOf(s) >= 2 && c.type === 'go' && ctx.conditionals.some(k => k.kind === 'give' && k.seq < c.seq);
        const saleQuote = trade?.sale ? ordered.filter(x => trades.get(x) === trade).map(x => x.quote || '').join(' ') : '';
        const appraise = trade?.sale && /\b(?:check|apprais\w*|inspect|worth)\b/i.test(saleQuote)
            && !/\b(?:deal|accept|agreed|sold)\b/i.test(saleQuote) && !Number.isInteger(trade.command.min_gold) && !Number.isInteger(trade.command.agreed_gold);
        const invitation = envx.invitations && c.type === 'party' && (c.act === 'invite' ||
            c.act === 'offer' && !c.agreement && (!s.party?.members[c.who] || s.party.members[c.who].mode === 'left'));
        // User24 (Fachplan §1.1, ENT-400): out of the building into the settlement he stands in, his ordinary search for a
        // trade there goes with that way out (FINDS now, tradeWalk below); every other step after a way still waits for the
        // arrival, and on a real journey so does this one
        // Arch-Paket 3 (§13.4.2): only a way the World still decides keeps the steps after it waiting (a coupled way arrived)
        const gos = openGos(ctx);
        const outInto = (g) => !!g.to && g.to !== s.scene.at && g.to === settlementArea(s, content, s.scene.at);
        const tradeSearch = envx.c && c.type === 'activity' && c.kind === 'search' && shopSearch(content, `${c.what || ''} ${c.quote || ''}`);
        // .286 (OPT D1; CM-s285 T101, C2-s285b T120): a rest or sleep after his ways within the settlement he stands in (a room, an
        // inn, a loft of the town), each one granted, none of them a journey, a goal of his, a walk that waits for a prerequisite
        // or a guide, or into a Dungeon, is booked now as it is told – the time passes and he recovers wherever the short way ends
        // in the town (the same PULSE ground); a room of this message he does not hold yet still keeps him from sleeping in it
        // (room, below). On a way out of the settlement it waits for the arrival, as every other step
        // (a way to a place by words only is one of the town where its words mean a place of it – the step's own mode local – or
        // where it goes up to the room or bed this message booked; another new name may lie leagues away: review K4, finding 1)
        const town = settlementOf(s, s.scene.at);
        const inTown = (g) => !g.journey && !g.intent && !g.along && !g.after && !g.guide
            && (typeof g.to === 'string' ? !!s.places[g.to] && settlementOf(s, g.to) === town && !dungeonOf(s, g.to) && !trueDungeonOf(s, g.to)
                : !!g.newName && (g.mode === 'local' || lodged.size > 0));
        // (a step it builds on that is not settled yet keeps it waiting too – a bed bought only on arrival, its price still to be
        // named, as the hammock in Marrow's drying loft of b18-rogue#267; a room he only asks about does not hold up a sleep he
        // places elsewhere himself, .51 review 7)
        const settled = !Number.isInteger(c.needs) || ['resolved', 'authorized'].includes(ctx.resolutions.find((r) => r.seq === c.needs)?.status);
        const restInTown = envx.c && rulesetOf(s) >= 2 && c.type === 'activity' && RESTING.has(c.kind) && !!town && gos.length > 0 && gos.every(inTown) && settled;
        // .286 (OPT D2; K1-s287 T29–T40): his search after his ways to known places of the settlement he stands in (or, out of one,
        // to a known place next to where he stands: a part of it, the place it is part of, a sibling) is the search of the place
        // the last way goes to – rolled now, booked only on his arrival there (activity, world.js bookArrival); a way to a new or
        // a far place, into a whole town or a Dungeon, and a search for a trade, still wait for the arrival
        // (out on the open road or in a region nothing is near by kinship: a sibling under the realm may lie across it – review K4,
        // finding 7)
        const here = s.scene.at;
        const wide = (id) => ['realm', 'region'].includes(s.places[id]?.kind);
        const nearby = (id) => !!s.places[id] && (town ? settlementOf(s, id) === town
            : !settlementOf(s, id) && !wide(here) && (lineage(s, id).includes(here) || lineage(s, here).includes(id)
                || (!!s.places[here] && s.places[id].parent === s.places[here].parent && !wide(s.places[here].parent))));
        const lastTo = gos.at(-1)?.to;
        const searchThere = envx.c && rulesetOf(s) >= 2 && c.type === 'activity' && c.kind === 'search' && !tradeSearch && gos.length > 0
            && gos.every((g) => !g.journey && !g.intent && typeof g.to === 'string' && nearby(g.to))
            && typeof lastTo === 'string' && !dungeonOf(s, lastTo) && !trueDungeonOf(s, lastTo) && !['settlement', 'region', 'realm'].includes(s.places[lastTo]?.kind);
        // Korrekturrunde 1 (K1-02, R05): a rest or sleep – or a wait until a time of day – after his way of this message to a
        // place not known yet (a find nearby: go.nearby) is at that place, whose arrival only the story books: it waits like a
        // step after any open way – no night before an arrival nobody booked, and no way time after it that moves the hour he
        // wakes or ends at (W-rueckkehr-npc-identitaet: the wait till first light, then the way); a room this message gave him,
        // or one he holds here, is his to go up to. A find whose words name the place he stands at ("inside the eel keeper's
        // steading" there: movement.js covers, as a focus names a place) is no way elsewhere: nothing of it can move the hour
        const clockBound = RESTING.has(c.kind) || (typeof c.until === 'string' && c.until !== 'done');
        const findsHere = (g) => covers(placeName(s, s.scene.at), g.newName || g.name || '');
        const afterFind = envx.c && rulesetOf(s) >= 2 && c.type === 'activity' && clockBound && !lodged.size && !lodgedAt(s, s.scene.at) && !room
            && ctx.auth.gos.some((g) => g.nearby && !g.booked && (g.seq ?? 0) < (c.seq ?? 0) && !findsHere(g));
        // Nutzertest N5 FORD-01 (N4-M-42009 #45: halted on his way to Coldford mill yard at the flooded ford where he stands,
        // "right then, the broad shallows it is *i wade in*" continued the journey and was refused as "arrival pending"):
        // getting past an obstacle that stands here is the way itself, not a step at its end; it is rolled here
        const wayHere = c.type === 'attempt' && c.aim === 'pass' && typeof c.feature === 'string'
            && featuresAt(s, s.scene.at).some((f) => f.id === c.feature && !f.hidden);
        let afterTravel = (envx.c && rulesetOf(s) >= 2 && gos.length > 0 && !restInTown && !searchThere && !wayHere
            && (invitation || AFTER_TRAVEL_TYPES.includes(c.type)) && !(tradeSearch && gos.every(outInto))) || afterFind;
        ctx.searchAt = searchThere ? lastTo : null;
        // PULSE package C (plan §5.3, §12.4 a, §14.2): what cut his pause short came before every later step of the
        // message; none of them is booked (nothing to roll back), the steps that build on them fall with them
        // .278 B1 (1A, GPT-B-02): what halted him on the road came before every later step of the message, the same way
        const cutShort = (ctx.pulse?.interruptedAt != null && (c.seq ?? 0) > ctx.pulse.interruptedAt)
            || (ctx.pulse?.haltedAt != null && (c.seq ?? 0) > ctx.pulse.haltedAt);
        const roadHalted = cutShort && ctx.pulse?.haltedAt != null && (c.seq ?? 0) > ctx.pulse.haltedAt;
        // Arch-P5 fix (category A, a remnant of the arrival chronology, §13.4.2, §13.8): his step at the end of his open ways
        // to known places (each in its order) – a rest or sleep there, a search or hunt in the area he goes to, a wait, a use – needs him there:
        // that way arrives now, as a coupled way does (bookCoupledWay), and the step runs at the place with its own checks. Until
        // now it was refused as "arrival pending" and booked nothing he chose (b17-mage#109: camp at the eel-fisher's hut and
        // sleep until morning; b17-mage#25: to the reed banks and search for fen adders). A way to a place not known yet, a
        // journey, a goal, a guide or a Dungeon, and a way PULSE or a trap stopped, still leave it waiting
        // (Korrekturrunde 1, K1-02/R02: only for a step whose own prerequisite of this message is settled and met – a sleep in a
        // bed still to be priced or bought books neither the night nor the way for it)
        // (Korrekturrunde 1, K1-02/R05: so does his rest or sleep after his ways to known places of his town – the way arrives
        // first, the night after it, and no way time of the reply comes after his waking)
        if ((afterTravel || restInTown) && !afterFind && !invitation && !cutShort && ctx.halt == null && !unmet && !room && settled && gos.length > 0 && gos.every((g) => g.couple && (g.couple.seq ?? 0) < (c.seq ?? 0))) {
            for (const go of gos) {
                bookCoupledWay(s, content, ctx, go, emit);
                if (lines.has(go.couple.seq)) lines.set(go.couple.seq, coupledLine(s, go, go.couple.name, c.seq));
            }
            afterTravel = false;
        }
        // GPR2 (UI-1): a hidden trap that caught him in an earlier step is a fixed stop of this message; no later step is
        // done or booked (a payment, a handover, a turn-in, a further leg), as after a cut-short pause; .281 (ENT-349): so
        // is the section of a Dungeon's encounter that ended his walk short of where he went (ctx.halt.by 'encounter')
        const halted = !cutShort && ctx.halt != null && (c.seq ?? 0) > ctx.halt.seq;
        // Korrekturrunde 1 (K1-01): a step at the end of his way that waits for someone or something (waitingWay) is not done now
        const condWay = envx.c && rulesetOf(s) >= 2 && !cutShort && !halted && (DEPENDENT_STEPS.has(c.type) || invitation) ? waitingWay(s, ctx, c) : null;
        if (!cutShort && !halted && !afterTravel && !unmet && c.type === 'buy') expirePurchaseRequest(s, c, emit, trade?.offer.seller);
        let destinationBuy = null;
        if (!cutShort && !halted && !condWay && afterTravel && !unmet && c.type === 'buy' && !c.unclear) {
            const go = gos.at(-1);
            // .281 GR1 (ENT-360/361): his limit binds his consent in advance at the destination as in the buy handler: a
            // price per unit is no total (unitOnly), and a limit his own words do not carry (provenNumber) is no consent
            // and never "any price"; nothing is agreed in advance and no decision is opened
            const proven = provenNumber(c, 'max_gold', content, ctx, c.qty || 1);
            if (unitOnly(c, 'max_gold', content, ctx, c.qty || 1)) destinationBuy = unitAsk('BOUGHT', c.qty > 1 ? `${c.qty} ${c.what}` : c.what, c.price_evidence.quote);
            else if (proven.unproven) destinationBuy = limitAsk('After a confirmed arrival, let the seller name the price, then stop.', c.what, c.max_gold);
            // Existing destination or its explicit new name, never a portable unlimited permission.
            else if ((go.to || go.newName) && (Number.isInteger(c.max_gold) || (c.any_price && !c.price_evidence))) {
                const anyPrice = !Number.isInteger(c.max_gold);
                emit({ t: 'decision.opened', d: { decision: { id: `dec.t${s.turn}.${c.seq}`, kind: 'purchase', what: c.what,
                    seller: c.from || null, at: go.to || null, destination: { to: go.to || null, name: go.newName || null },
                    turn: s.turn, max_gold: c.max_gold ?? null, any_price: anyPrice, qty: c.qty || null, seq: c.seq } } });
                ctx.expectedKeys[String(c.seq)] = 'buy';
                destinationBuy = { status: 'conditional', condition: 'arrive_and_price', line: `BUYS AT DESTINATION — ${c.what}, only after confirmed arrival and an unambiguous seller/offer within ${anyPrice ? 'his agreed price' : `${c.max_gold} gold`}. Otherwise only show the offer.` };
            }
        }
        const r = roadHalted ? { status: 'refused', reason: 'road halted', line: `NOT DONE — ${quoted}: what stopped him on the road in step ${ctx.pulse.haltedAt} came first (THE ROAD); he decides again. Nothing of it was booked; do not tell it as done.` }
            : cutShort ? { status: 'refused', reason: 'rest interrupted', line: `NOT DONE — ${quoted}: what ended his pause in step ${ctx.pulse.interruptedAt} came first (REST INTERRUPTED); he decides again. Nothing of it was booked; do not tell it as done.` }
            : halted ? { status: 'refused', reason: 'walk stopped', line: `NOT DONE — ${quoted}: the walk of step ${ctx.halt.seq} stops in ${placeName(s, ctx.halt.at)}, where ${ctx.halt.by === 'encounter' ? 'the encounter told there meets him' : 'the hidden danger told there catches him'}; he decides again. Nothing of it was booked, and it does not happen in this reply.` }
            : condWay ? { status: 'refused', reason: 'way conditional', line: `NOT DONE — ${quoted}: it was to follow at the end of his way of step ${condWay.seq}, which goes ${wayConditionText(s, condWay)}. Whether that happens is the story's; this step is his own decision again once he is there. Nothing of it was booked; do not tell it as done.` }
            : destinationBuy || (afterTravel ? { status: 'refused', reason: 'arrival pending', line: `NOT DONE — ${quoted}: the earlier journey has not arrived yet. Perform this action after confirmed arrival; no local check, payment or activity time was booked.` }
            : waitingGive ? { status: 'refused', reason: 'handover still conditional', line: 'NOT DONE — the later journey waits for the handover at the first destination.' }
            : room ? { status: 'refused', reason: 'room not booked', line: `NOT DONE — ${quoted}: he would ${c.kind} in the room or bed of step ${room.seq}, and it is not his yet: ${roomWhy(ctx.resolutions.find((x) => x.seq === room.seq))}. He does not ${c.kind} in this reply; tell no ${c.kind === 'sleep' ? 'night' : 'rest'} in it.` }
            : unmet ? { status: 'refused', reason: `needs step ${need}`, line: `NOT DONE — ${quoted}: it was to follow step ${need}, which ${failed.has(need) ? 'failed' : restsOnOpen ? 'is not settled before the story (its price, his agreement or his arrival is still open)' : 'did not happen'}; it does not happen in this reply (someone else's help does not do it for him).` }
            : fraction != null ? { status: 'refused', reason: 'no whole amount', line: `NOT DONE — ${quoted}: ${fraction} is no whole number of gold (gold is counted in whole coins). Nothing changes hands and he has agreed to no price; the other side may name its own price.` }
            // Paket 2, GPT-P1-01: a repair that changed whom he trades with, what, how many or at what price of his first
            // reading (interpret.js narrowConsent) leaves his choice unclear: he is asked, nothing is booked or narrowed
            : MONEY_STEPS.has(c.type) && c.unclear ? { status: 'clarify', reason: 'choice unclear', line: `CLARIFY — ${quoted}: the two readings of his words differ (${String(c.unclear).slice(0, 80)}). Which trade does he make, with whom, of what and at what price? Nothing changes hands and he has agreed to nothing yet.` }
            : otherCoin ? { status: 'clarify', reason: 'other coin', line: `CLARIFY — ${quoted} names money in another coin (silver, copper or a coin of other lands); gold is the only coin of Avereth and nothing is converted: how much gold does he mean? Nothing changes hands and he has agreed to no price.` }
            : trades.has(c) && !trade ? { status: 'clarify', reason: 'ambiguous trade payment', line: 'NOT PAID — this payment could belong to several trades. Clarify which; no additional coin was booked.' }
            : overdrawn.has(c) && !trades.has(c) ? {status:'refused',reason:'insufficient whole units',line:`NOT ALLOCATED — these actions together require more ${s.objects[c.object].name} than he holds. None of those portions changed hands or were used; the rest of his turn may proceed.` }
            : trade?.bought ? { status: 'resolved', done: true, line: 'TRADE — the payment and goods above already complete this same transaction; nothing is booked again.' }
            : trade?.refused ? { status: 'refused', reason: trade.refused, line: 'NOT TRADED — the same trade remains unresolved; no separate payment or gift is made.' }
            : appraise ? { status: 'pending', reason: 'price still under appraisal', line: 'NOT SOLD — the buyer must finish appraising and name the final price. The goods remain Alaric’s; no gift or payment was booked.' }
            : trade ? HANDLERS['offer.accept'](s, content, { ...trade.command, seq: c.seq }, ctx, booking)
            : invitation ? yield* resolveInvitation(s,c,booking,envx.dice)
            : h ? h(s, content, c, ctx, booking, envx) : { status: 'refused', reason: `unknown command ${c.type}`, line: null });
        if (trade && !trade.bought && !unmet && ['refused', 'pending', 'clarify'].includes(r.status)) trade.refused = r.reason || 'trade unresolved';
        // 4.3.0-c.6.6.3: a step that builds on one the story still decides (a take from someone's keeping) follows it there
        if (!unmet && Number.isInteger(c.needs) && uncertain.has(c.needs) && r.line) r.line = `${r.line} Only once step ${c.needs} has happened in the story; if it does not, this does not happen either.`;
        if (r.uncertain) uncertain.add(c.seq);
        // Fachplan Reise/Ort/Szene §4.6 (V7): a failed attempt on an obstacle did not happen for what builds on it (the way
        // it was to open stays shut: world.js wayRefused), whatever its status says about the roll itself. Review of .300
        // (GPT): so too a contract's field work whose catch, drive or clear failed (fieldStep)
        const failedAttempt = (c.type === 'attempt' || c.type === 'field') && r.success === false;
        if (failedAttempt) failed.add(c.seq);
        // a later step of the message builds on it: it does not carry him onward in this reply (no other way is offered)
        if (failedAttempt && r.line && ordered.some((x) => x.needs === c.seq)) r.line = r.line.replace(/This method fails\. A plausible alternative within his declared course may still carry him onward/, 'This method fails; he does not get past it in this reply').replace(/ another way, a tool or more care may still work\./, ' another way, a tool or more care may work another time.');
        if (!failedAttempt && (r.done || !['refused', 'pending', 'clarify'].includes(r.status))) happened.add(c.seq);
        // Handel Stufe 1.3 (Fachplan Handel 11 §7.2, Leser): the partner of a trade step is the merchant in the narrator's
        // focus (context.js tradeHere): his lines alone are shown, by the step's own reference, no word reading
        const partner = c.type === 'buy' ? c.from : c.type === 'sell' || c.type === 'pay' ? c.to
            : c.type === 'offer.accept' || c.type === 'offer.decline' ? s.offers?.[c.offer]?.seller : null;
        if (typeof partner === 'string' && s.entities[partner] && !(ctx.auth.trade ||= []).includes(partner)) ctx.auth.trade.push(partner);
        ctx.resolutions.push({ seq: c.seq, type: c.type, status: r.status, ...(r.reason ? { reason: r.reason } : {}), ...(r.cap ? { cap: r.cap } : {}), ...(r.condition ? { condition: r.condition } : {}), quote: c.quote ?? null,
            ...(envx.c && rulesetOf(s) >= 2 && c.job && jobAction(c) && jobOf(s, c.job) ? { job: c.job, ...(typeof r.success === 'boolean' ? { work_ok: r.success } : {}) } : {}) });
        if (ctx.resolutions.at(-1).job && r.line) r.line += ` For "${jobOf(s, c.job).title}": "${String(c.quote || '').slice(0, 200)}" is his chosen work action, not an automatic success or completion.`;
        if (r.line) lines.set(c.seq, r.line);
        // User29 P30: the player's words of the same step, for a panel only (never in the record or a prompt)
        if (r.display) (ctx.display ||= {})[c.seq] = r.display;
        if (r.extra) ctx.extra.push(...r.extra);
    }
    // "Register me, here is the fee": a registration a later command of the same message paid is no open decision
    if (ctx.booked.registration) {
        for (const res of ctx.resolutions.filter((x) => x.type === 'guild.register' && x.status === 'pending')) {
            res.status = 'resolved';
            delete res.reason;
            lines.set(res.seq, 'REGISTERS — he asks to be registered and pays the fee at once (below).');
        }
    }
    if (envx.c && rulesetOf(s) >= 2) tradeWalk(s, ctx, lines);
    for (const res of ctx.resolutions) {
        emit({ t: 'cmd.resolved', d: res });
        if (lines.has(res.seq)) ctx.actions.push(`${res.seq}. ${lines.get(res.seq)}`);
    }
    // Build .142 (§5.3), .144 (S1 validity window): a payment card lasts until his next message that acts or a change of
    // place; "#pay <id>" in between pays it (a status panel or another # command runs no story turn and keeps it open)
    if (envx.c) for (const d of (s.decisions || []).filter((x) => x.kind === 'payment' && x.state === 'needs_confirmation' && (x.turn < s.turn || x.at !== s.scene.at)))
        emit({ t: 'decision.closed', d: { id: d.id, status: 'expired' } });
    pulseFinish(s, content, ctx, emit, ordered);
    // .281 Etappe 10 (Fachplan B 2F): the turn's one optional hint, after every handler and the window (the planner path;
    // switch settings.hintSlot, on unless false: off, no hint is chosen). Gegenreview 2 (Nr. 9; ENT-142, Fachplan B §2.4,
    // C §4.7): a direct control (native_actions.js, panelUnlessOpen) is narrated only when its window opens, else it ends as
    // a system panel no narrator reads: no hint is chosen then, so none is recorded or locked as offered
    if (envx.c && !(envx.panelUnlessOpen && !ctx.auth.pulse?.open)) hintFinish(s, content, ctx, { on: envx.hintSlot !== false });
    delete ctx.pulse;
    delete ctx.env;
    delete ctx.searchAt;
    return ctx;
}

/** §3.7 (V8): the way of a trade walk (exit with its search): out in the settlement or inside a business that is open (N2). */
const FINDS_STEP = 'he may stop and choose, or go into a business that is open; nothing is bought, sold, priced or handed over yet; a sale is his own next action.';
function tradeWay(s, found, town, seq) {
    const Town = placeName(s, town);
    return `out into ${Town} to find ${found.what} (step ${seq}). Show where his way actually ends: out in ${Town}, where he sees the trades of step ${seq} or is pointed to them and chooses; or inside one of them that is open now and fits what he looks for, where he is met. Any other business that is open will do as well. He goes into no private house and does not leave ${Town} in this reply; a real obstacle, a closed door or a limit he set stops him where it does.`;
}

/**
 * User24 (Fachplan §1, ENT-400): his way out of the building he stands in, into the settlement around it, and his ordinary
 * search for a trade there in the same message are one task. The narrator shows the trades out in the settlement; the way
 * ends out there, or inside one shop of the search that is open now and that he is met in; a limit he set, a real halt or
 * a closed door stops him first. Fachplan §3.9 (E2, E4a): the adapter of the planner's two forms of before – a local approach
 * from here whose focus names the settlement and no other place of it, or a GO to the settlement itself (its search is not
 * held back, afterTravel) – to the one step, the way out with his search: the step carries it (search: {seq, trades, open},
 * §3.1; auth.tradeWalk of before is gone), and the world takes over the end the reply tells by that step's ends (movement.js
 * stepsAllow, world.js approachWalk). The order is that of the resolved steps: the way first, then the search; a search
 * alone claims no way out, and a way that names another place keeps its own end. Nothing is booked here: the search's time
 * once (FINDS), the way as before.
 */
function tradeWalk(s, ctx, lines) {
    const found = ctx.tradeSearch;
    const town = settlementArea(s, null, s.scene.at);
    if (!found || !town || found.town !== town || s.scene.at === town || ctx.halt || ctx.pulse?.haltedAt != null || ctx.pulse?.interruptedAt != null) return;
    const search = ctx.resolutions.find((r) => r.seq === found.seq && r.status === 'resolved');
    const step = ctx.auth.gos.length === 1 && ctx.auth.gos[0].to === town ? ctx.auth.gos[0] : null;
    if (!search || !step || step.seq > search.seq || !ctx.resolutions.some((r) => r.seq === step.seq && r.type === 'go' && r.status === 'authorized')) return;
    // Fachplan Reise/Ort/Szene §3.1/§3.9 (E2, E4a): his GO out into the settlement with his search there is his way out with it
    // (exit + search); Arch-Paket 3: it arrives out in the settlement by default
    Object.assign(step, { relation: 'exit', search: { seq: search.seq, trades: found.trades, open: found.open } });
    const way = tradeWay(s, found, town, search.seq);
    lines.set(step.seq, `GOES — ${way}`);
    lines.set(search.seq, `FINDS — ${found.line} These are the trades of his way out (step ${step.seq}): he may stop and choose, or go into one that is open and fits. Nothing is bought, sold, priced or handed over yet; a sale is his own next action.`);
}

/** The contracts a Guild hall's board shows for Alaric (the BOARD line of the catalog). */
export function boardOf(s, branch, rank) {
    return listingsOf(s, branch, rank);
}

export { boardKey, contracts, heldBy };

/** A loot word alone describes the desired find, not the thing being searched. */
function remainsSearch(s, c) {
    const focus = String(c.what || c.quote || '');
    if (/\b(?:room|chamber|area|hidden|secret|concealed|wall|floor|ceiling)\b/i.test(focus)) return false;
    if (/^(?:the\s+)?(?:loot|plunder)$/i.test(focus.trim())) return true;
    if (/\b(?:corpse\w*|bodies|body|remains|carcass\w*)\b/i.test(focus)) return true;
    return LOOT_WORDS.test(focus) && lootedHere(s).some(id => {
        const e = s.entities[id];
        return [e?.name, e?.species, e?.species?.split(' ').at(-1)].filter(Boolean).some(label => normText(focus).includes(normText(label)));
    });
}

// The surrender action has its own explicit consent. Reuse physical custody handlers on a
// private state so a failed later line cannot leave an earlier debit or unequip behind.
export class SurrenderTransferError extends Error {}

export function surrenderTransfers(state, content, lines, assets, {target, released=[], settle=false}={}) {
    const s=structuredClone(state), events=[], receipts=[];
    const emit=e=>{applyEvent(s,e); events.push(e);};
    const ctx=newTurnContext(content);
    ctx.env={msg:s.last?.input_msg ?? s.turn,commands:[],text:''};
    for (const [i,line] of lines.entries()) {
        const prior=released.find(x=>x.object===line.object);
        const qty=line.qty-(settle ? Math.min(prior?.qty || 0,line.qty) : 0);
        if (settle && prior?.pile) {
            const pile=s.objects[prior.pile];
            if (pile?.holder?.loc!==s.scene.at) throw new SurrenderTransferError('The released property is no longer here.');
            const credited=Math.min(line.qty,prior.qty);
            if (pile.holder.loc!==prior.at || prior.qty!==(pile.qty || 1)*(line.object==='coin' ? pile.source?.surrender_gold || 1 : 1))
                throw new SurrenderTransferError('The released quantity changed.');
            const split=credited<prior.qty ? {qty:credited,split:freeObjectId(s,pile.id+'_agreed')} : {};
            emit({t:'object.moved',d:{id:pile.id,to:{entity:target},...split}});
        }
        if (!qty || !settle && line.mode==='offer') continue;
        const ground=!settle && line.mode==='drop';
        if (!ground && !present(s,target)) throw new SurrenderTransferError('No present recipient.');
        const asset=assets.find(x=>x.object===line.object);
        if (!asset || qty>asset.qty) throw new SurrenderTransferError('The selected property is no longer available.');
        const receipt={object:line.object,name:asset.name,qty,at:s.scene.at,to:ground ? null : target};
        if (line.object==='coin') {
            const value=s.entities.pc.sheet.gold-qty;
            if (value<0) throw new SurrenderTransferError('Insufficient funds.');
            emit(coinMove(s,{id:'pc',delta:-qty,why:'combat surrender',base:value+qty}));
            const id=freeObjectId(s,'obj.surrender_coin_t'+s.turn);
            emit({t:'object.created',d:{object:{id,name:'Loose coin',kind:'item',qty,unit:'gold',stack:true,
                holder:ground?{loc:s.scene.at}:{entity:target},source:{how:ground?'dropped':'given',surrender_gold:1}}}});
            if (ground) receipt.pile=id;
            else {
                receipt.physical=id;
                emit({t:'transaction.completed',d:{from:'pc',to:target,gold:qty,for:'combat surrender'}});
            }
        } else {
            let ref=asset.ref || asset.object;
            if (asset.slot) {
                const worn=HANDLERS.unequip(s,content,{object:ref.startsWith('obj.')?'item.'+ref:ref},ctx,emit);
                if (worn.status!=='resolved') throw new SurrenderTransferError(worn.line);
            }
            const start=events.length;
            const result=HANDLERS[ground?'drop':'give'](s,content,{seq:i+1,object:ref,qty,to:target},ctx,emit,{c:true});
            if (result.status!=='resolved') throw new SurrenderTransferError(result.line);
            if (ground) {
                const move=events.slice(start).find(e=>e.t==='object.created' || e.t==='object.moved');
                receipt.pile=move?.d.object?.id || move?.d.split || move?.d.id;
            }
        }
        receipts.push(receipt);
    }
    return {events,receipts};
}
