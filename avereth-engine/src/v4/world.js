import { coinMove } from './cash.js';
import { formatGold } from '../economy.js';
import { recordWork, vestQuest, custodyPickups } from '../party_rewards.js';
import { following, partyDecision, bindPartyEquipment } from '../party.js';
import { campInspection, campObjects, vacantSite, atObserver, visibleSupply, uncoveredSupply } from './camp.js';
import { encounterHumanLevel } from '../npcgen.js';
import { floorRefusal, goesFrom } from './dungeon.js';
import { placeParent, placeIdentity, placeKey, localKind, holderOf as placeHolder, narratedInside, placeBoundHome } from './place_refs.js';
import { resolvePlaceRef, usualPersonNamed } from './place_book.js';
import { stepsOf, storedAuth, sceneRelation, covers, leavesSettlement } from './movement.js';
import {travelPlan,passageAt} from './routes.js';
import {roadRealm} from './road_exposure.js';
import { arrivalEvents, arrivalFloor, travelTimeEvents, locationOf, nearbyNewPlace, onTheWay } from './arrival.js';
import { sceneSteps } from './extract.js';
import { privateQuestsOf, questVisible } from '../content.js';
// Runtime V4: applying the extractor's world deltas (docs/RUNTIME_V4_PLAN.md §5.2). After the narrator's reply the
// extractor reported, in story order, what the reply established (src/v4/extract.js); the domain/authority firewall
// removed what the story may not decide (src/v4/firewall.js). Here the engine applies the rest step by step, each delta
// checked against the state at its step, and fires what waited for the reply (a turn-in on arrival at a Guild hall).
//
// World deltas without a V4 domain (people, creatures, scene, facts, knowledge, attitudes, memories, threads, combat
// commitments, intents) go through the V3 rules of src/delta.js as one-item reports: the same resolver, the same entity
// creation (names, templates, body-plan anchors), the same witness and fact rules, the same combat commitments; a fight
// opens exactly as in V3 (engine.js openCommitted). Places, time, objects, offers, coin, coercion and quests are V4
// handlers. Nothing here can change what the player's commands resolved.
import { resolveCommands, useItem } from './commands.js';
import { bookStealth } from '../checks.js';
import { transferCargo, deliveryStatus, deliveryObjectives, confirmDelivery, additionalContainerReturn } from './delivery.js';
import { Dice } from '../rng.js';
import { applyEvent } from '../state.js';
import { clone, normText, slug, hash32, formatClock } from '../util.js';
import { goldFromWords, goldMentions, numbersIn } from '../economy.js';
import { trainingOfferWhy } from './growth.js';
import { deriveCharacter } from '../derived.js';
import { reportToEvents, makeResolver, isGroup, GROUP_WORDS, heardNamePart, heardNameEvents } from '../delta.js';
import { sceneHandle } from './scene_handles.js';
import { conflictReference, helperRefusal } from './fight_help.js';
import { helperNow } from '../combat.js';
// .279 (K1.2): the predicates of a name (.280 W4: one list, knowledge.js NAME_PREDICATE)
import { engineGrantGroups, engineGrants, lootStackOf } from './loot.js';
import { truth, entityLabel, setFactEvents, statusOf, normPredicate, knows, anchorPredicate, sharedBefore, sharedDevelopment, stanceShown, deniesOrRefuses, socialSince, shownBy, REGARD_FACETS, pcNamePart, pcNamesKnown, heldDocument, spokeBeforeLeaving, documentReading, NAME_PREDICATE, writtenAsName, PC_LOOK_FACT } from '../knowledge.js';
import { perceiveAll, selfIntro, episode, openCommitted, materialise } from '../engine.js';
import { firewall, pcWound, pcActIn, contractFactNote } from './firewall.js';
import { stripOwned, wrongClaim, ownershipViolation, stateRegions, effectViolation } from './ownership.js';
import { mayOpenFight, mayTake, attackCommitted } from './envelope.js';
import { soughtMatch, CAUSE_SHORT, motifOf, huntOwed } from './pulse.js';
import { findIndividual, quarryTrail, reportedQuarry } from './quarry.js';
import { hintUsed } from './hint_slot.js';
import {
    PLACE_PARENTS, HALL_NAME, belongsAt, lineage, guildDestination, hallOf, hallOfSettlement, settlementOf, sameSettlement, placeName, contracts, heldBy, openOffers, membership, isLooseCoin, today, namesKind, SERVICE_ROLE, collectivePerson, groupSize, singularPerson, oneOfGroup,
    progressKey, sameKinds, kindOf, realmOf, encounterArea, sameSpecies, umlandOf, memberSpecies, youngInGroup, lodgingPlace, OWN_ROOM,
} from './domain.js';
import { takeOver, isArea, habitatOf, lifeStageOf, populationOf } from './population.js'; // Arch-P3/4 fix (§13.4.3): isArea for a halt out in his area; T5: the area of a halt
import { completeContract, settlementSplit, contractReady, contractSettlement, reportEvents, owedObjects, abandonContract, acceptContract, REGISTRATION_OFFER, openRegistration, countShort, tallyText, isHunt, statusCorrection, slipMarks, listingsGone, impossibleEvents } from './guild.js';
import { latchEvents, isHalt, goalState, windowEvents, watchWindows } from './objectives.js';
import { bindAnchorEvents, anchorName } from './anchors.js';
import { heldEvents, taggedThing, searchFailedNow } from './recovery.js';
import { isV2 } from './contract_terms.js';
import { blockOf } from './quests/blocks.js';
import { foreignOwner, paidWorkLine, paidServices, claimText, askedAnew, keyWords, sameWords, tradeObject, pickLines, linePrice, claimsGiven, tradeContradictions, bookPurchase, bookSale, saleUnits, unitsText, offerAdvice, purchaseLines, samePurchaseRequest, saleOfferLines, offerAvailability, rateUnits, displayedWare, wareOnSale, shortfallText, bidAnchor, closeLines } from './trade.js';
import { commercialAnchor, findQuote, priceEvidence, reportedPrice, openConditionNear, moneyLiteral, clauseOf, lotDelimitation } from './finance_evidence.js';
import { reportPlace, boardPlaceEvents, knownByName } from './known.js'; // Arch-P3/4 fix (§13.4.3): knownByName for a find's name
import { setIntentEvents, endIntentEvents } from './intents.js';
import { featureNamed, featureEvent, applySpring, featuresAt, placeState } from './features.js';
import { complexOf, dungeonOf, trueDungeonOf, classified, rankText, linkBetween, sameWay, linksAt, wayBetween, roomByName, roomKnown, markEvents, newLink, linkEvent, levelVia, blockerOf, visited } from './dungeon.js';
import { ankaufGold, tradeOf } from './counter.js';
import { wareKey, freeObjectId, itemTraits, itemProfile, priceAudit, gearOfferProfile, gearOfferName, gearOfferWhy, openEquipmentStock, creativeGearProfile, standardGearFields, priceOf, tableKey } from './items.js';
import { settlementSize } from './settlement.js';
import { groupMembers, groupWords as groupWordsOf, resolveRef, resolvePersonRef } from './identity.js';
import { combatTruth, stripFalseDeaths } from './combat_truth.js';
import { anchorFor, speciesAnchor, templateFor, npcTemplate, rulesetOf } from '../content.js';
import { sealRefusal, gateCheck, gateState, entryGroup, gateOfferId, entryLine, aheadEvents, clearDone, livingOf, floorAt, slotMet, resolved, nextSlot, thresholdSlot, witnessedOccupants, slotForNew, resolvedSlotNamed, slotEntityEvents, slotSay, establishEvents, syncEvents, insideOf, instanceOf } from './living.js';
import { jobOf, paymentJob, recordJobWork } from './private_jobs.js';
// the one narration check a P path reads (a paid treatment of a party member, case recover)
import { threadById, planWindow } from '../threads.js';

// Decision Ownership as an assertion (tests/helpers.js switches it on for the whole suite): every event of an extractor
// delta must be a kind its type may write (src/v4/ownership.js DELTA_WRITES); off in the product
// the predicates of a fight's moment (selective persistence: they end with the fight) and the words of a lasting mark
const FIGHT_MOMENT = /^(?:behaviou?r|demeanou?r|position|posture|stance|gait|movement|motion|action|activity|last_attack|attack(?:ing)?|tactics?|mood|focus|wounded|bleeding|breathing|stamina|fatigue)$/;
// Patch 3: the commands that make one of Alaric's own acts (a fact "pc ate …" after his own use is no news, no overreach)
const ACT_COMMANDS = {
    '^(?:ate|eat|drank|drink|drunk|consum|used)': ['use'],
    '^(?:bought|buy|purchas|spent|paid)': ['buy', 'offer.accept', 'pay'],
    '^(?:sold|sell|traded|trade)': ['sell', 'offer.accept'],
    '^(?:dropped|drop|discard|left|abandon)': ['drop'],
    '^(?:gave|give)': ['give'],
    '^(?:hunt|caught|catch|gather|forag|picked|loot|butcher|skinn|cook|roast|craft|kill|slew)': ['activity', 'take', 'use'],
};
const LASTING_MARK = /\b(?:lost|loses|missing|severed|scar\w*|maimed|crippled|blinded|permanent\w*|tattoo\w*|brand\w*)\b/i;

let OWNERSHIP_ASSERT = false;

// Nutzertest Phase 1 (N1-G-41004-T1 #9, D4 ENT-431): he took a thing that is here himself in this turn (his TAKE of it by
// its id, booked: "*i take the cloth bundle and check it*"); what the story then finds in his hands as his contract's thing
// is found in that take, not merely mentioned
const tookHereNow = (outcome) => (outcome?.resolutions || []).some((r) => r.type === 'take' && r.status === 'resolved' && r.reason !== 'used where it lies');
export function assertOwnership(on = true) { OWNERSHIP_ASSERT = !!on; }

// the kind a story handle starts with ("npc.drossell_shopkeeper"), never a name
const HANDLE_PREFIX = new Set(['npc', 'person', 'creature', 'mon']);
// the words that end a person's name or role in a description ("clerk at the Walk", "steward of the weirs")
const RELATION_WORDS = new Set(['of', 'at', 'in', 'on', 'with', 'by', 'from', 'near', 'behind', 'beside', 'to', 'for', 'who', 'that']);
// a local sign-off made a condition ("must inspect and sign before payment", "will sign once …")
const SIGN_OFF = /\b(?:sign(?:s|ed|ing)?|signature|countersign\w*|inspect\w*|confirm\w*|vouch\w*|witness\w*|verif\w*)\b/i;
const REQUIRE = /\b(?:must|required?|requires|need(?:s|ed)?|before|until|unless|only|once)\b/i;
// AP-05 (.300, Ivo I348: "the contract requires supplying the rations … at the south wharves … closes at forty-five gold
// once actually delivered" became the contract's note and schedule): a contract v2's terms (its objectives, places,
// windows, amounts) are fixed by the engine at publication. A clause of a note that binds its work or its settlement to
// a condition, a place or a time of the story's (a requirement or deadline about delivering, supplying, handing over,
// turning in, completing or being paid, about the contract or what it asks for) is no part of it.
const TERM_BIND = /\b(?:must|requires?|required|need(?:s|ed)? to|has to|have to|only(?: \w+){0,3} (?:if|when|once|after)|unless|before|once|no later than|deadline|due|closes?|within (?:\d+|an?|one|two|three|four|five|six|seven) (?:hours?|days?)|by (?:dusk|dawn|noon|nightfall|midnight|sunset|sunrise|morning|evening|tomorrow|tonight|the (?:next|end)|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\b/i;
const TERM_WORK = /\b(?:contracts?|turn(?:s|ed|ing)?[- ]in|deliver\w*|suppl(?:y|ies|ied|ying)|hand(?:s|ed|ing)? (?:over|in)|handover|bring\w*|brought|settle\w*|complet\w*|fulfil\w*|pay(?:s|ment|out)?|paid|reward\w*|gold|coins?|accept\w*)\b/i;
// (I215: "Temple wardens shut the lower galleries from dawn …; the window is this evening and tomorrow before first light")
const TERM_WINDOW = /\b(?:window|shut|closed?|closes|closing)\b[^;.]*\b(?:dawn|dusk|first light|nightfall|tonight|tomorrow|evening|morning|noon|midnight|sunrise|sunset|\d+ (?:hours?|days?))\b|\b(?:dawn|dusk|first light|nightfall|tonight|tomorrow|evening|morning|noon|midnight)\b[^;.]*\b(?:window|shut|closed?|closes|closing)\b/i;
// Review of .300 (GPT): one rule for a contract v2 and a Guild delivery of the older form (DELIVER/GIVE). What the contract
// asks for is named by its word ("rations", "crates") or, after it, by "they"/"them" ("drop them at the north gate before
// dusk"); an empty container is none of its goods ("the wagon must be back by noon with an empty crate beside the driver",
// F60-2: a story detail, kept). "Only … if" binds with words between ("will only accept them if the seals are unbroken")
export function termClause(q, clause) {
    if (TERM_WINDOW.test(clause)) return true;
    if (!TERM_BIND.test(clause)) return false;
    if (TERM_WORK.test(clause)) return true;
    const text = normText(clause);
    if (/\b(?:they|them)\b/.test(text)) return true;
    const asks = (q.objectives || []).map((o) => normText(o.what || '').split(' ').filter((w) => w.length > 3).at(-1)).filter(Boolean);
    return asks.some((w) => [w, w.replace(/s$/, '')].some((x) => new RegExp(`(?<!\\bempty )\\b${x.replace(/[^\w]/g, '')}\\b`).test(text)));
}

/** The firewall's view of the state after the player's turn (src/v4/firewall.js FirewallContext). */
/** Natural batch on .191: the kind of a refused creature.new (its species, body plan and count) for the thread guard. */
/** The reasons a later step of the message waits on another (ui/model/turn_changes.js HALT): no way of its own refused. */
const HELD_BEFORE = new Set(['walk stopped', 'rest interrupted', 'arrival pending']);
// User30 .289 (A1, C30-09): a halt's reason that puts him at the edge of a town (its gate, walls, streets), and one that
// puts him still short of it (on the road toward it, in sight of it, before its gate)
const TOWN_EDGE = /\b(?:gates?|gatehouse|gateway|walls?|queue|streets?|square|market\w*|toll\s*house|inside\s+(?:the\s+)?(?:town|city))\b/;
const SHORT_OF_TOWN = /\b(?:before|short\s+of|toward|towards|approach\w*|(?:road|way|path|track)\s+(?:to|toward|towards)|sight\s+of|not|never|miles?|leagues?|hours?|away\s+from|outside\s+(?:the\s+)?(?:walls|town|city))\b/;
// User30 .289 A3 (C30-A3): words of a price for all of the goods before the buyer ("the whole lot", "all of it",
// "everything") – never with an exception after them ("everything but the bones"); a bare "the lot" can be one ware's lot
const WHOLE_LOT_SAID = /\b(?:(?:the\s+)?(?:whole|entire)\s+(?:lot|pile|spread|batch|haul|load|thing)|all\s+of\s+(?:it|this|that)|every\s?thing)\b(?!\s*,?\s*(?:but|except|save|bar|apart|other\s+than|without|minus|less|short\s+of)\b)/i;
/** Fachplan Reise/Ort/Szene L10: the class of an arrival's refusal by its rule (and the engine's own reason text). */
export function endClass(rule, why = '') {
    if (rule === 'combat') return 'combat';
    if (rule === 'road_halt') return 'halt';
    if (rule === 'no_go') return 'not_chosen';
    if (rule === 'schema' || rule === 'place') return 'unclear';
    if (rule === 'passage') return /\bbarred\b|\bfee\b|capacity|\bfull\b|\bsealed\b|\bclosed\b|\blocked\b|not got past|did not go in/i.test(String(why || '')) ? 'blocked' : 'way';
    return 'unconfirmed';
}

/**
 * Kampfregie: this turn's booked grants and objects, with the names of the untold local fight ends' grants added.
 * Handel Stufe 1.7 (Vertrag V4, GPT-H-04): and the names of what local trades since the last told reply took from him
 * (gone): a reply that creates such a thing again books nothing (engine_booked).
 */
function untoldBooked(booked, engineObjects, untold, gone = []) {
    const ids = new Set(untold.map((g) => g.id));
    const names = [...(ids.size ? engineObjects.filter((x) => ids.has(x.id)).map((x) => x.name) : []), ...gone];
    return { ...booked, ...(names.length ? { grants: [...new Set([...(booked.grants || []), ...names])] } : {}), engineObjects };
}

export function firewallContext(s, content, chronicle = null, excludedFoes = [], untold = [], untoldTrade = null) {
    const o = s.last?.outcome || {};
    const guildish = (id) => {
        const e = s.entities[id];
        if (!e) return false;
        const role = [truth(s, id, 'occupation')[0]?.o, e.traits, ...(e.descriptors || [])].filter(Boolean).join(' ');
        return /\bguild\b/i.test(role) || (!!hallOf(s, e.at || s.scene.at) && s.scene.present.includes(id) && /\b(?:clerk|registrar|receptionist|desk)\b/i.test(role));
    };
    const names = new Map();
    for (const e of Object.values(s.entities)) if (e.name) names.set(normText(e.name), e.id);
    const auth = o.auth || {};
    return {
        c: !!(auth.c || o.c), // Prototype C: the turn the planner read
        // Patch 3: the engine's mechanical state the story may not overwrite (src/v4/firewall.js)
        lifeOf: (ref) => {
            const id = s.entities[ref] ? ref : names.get(normText(ref));
            const e = id && id !== 'pc' ? s.entities[id] : null;
            return e && (e.profile || s.encounter?.combatants?.[id]) ? (e.status === 'dead' ? 'dead' : 'alive') : null;
        },
        labelOf: (ref) => (s.entities[ref] ? entityLabel(s, ref) : null),
        // Patch 7.2C: a death of a fight the engine has not booked (src/v4/combat_truth.js)
        combatClaim: combatTruth(s, content, chronicle, excludedFoes),
        // Hotfix 7.2.1: his Guild standing (a fact claiming a registration the engine has not booked is refused)
        pcRegistered: !!s.guild?.membership,
        creationComplete: s.mode !== 'creation' && s.creation?.step === 3,
        pcHurt: (s.entities.pc?.sheet?.hp ?? 0) < deriveCharacter(s.entities.pc.sheet, content).maxHp,
        actedOn: (p) => {
            const done = new Set((o.resolutions || []).filter((r) => !['refused', 'clarify'].includes(r.status)).map((r) => r.type));
            return Object.entries(ACT_COMMANDS).some(([re, types]) => new RegExp(re).test(p) && types.some((t) => done.has(t)));
        },
        isGuildPerson: (ref) => guildish(ref) || guildish(names.get(normText(ref))),
        inGuildHall: !!hallOf(s, s.scene.at),
        boardFailed: o.board?.failed === true,
        isGuildPlace: ref => typeof ref === 'string' && !!s.places[ref] && !!hallOf(s, ref),
        establishedBoardFact: d => truth(s, d.s, normPredicate(d.p)).some(f=>normText(String(f.o)) === normText(String(d.o))),
        // .281 Etappe 12 Teil C (D1a): a contract v2 is known as such (the firewall leaves its failure to the engine, N12)
        contracts: contracts(s).map((q) => ({ id: q.id, title: q.title, payout_gold: q.payout_gold ?? null, client: q.client || null, status: q.status, ...(q.terms_v ? { terms_v: q.terms_v } : {}) })),
        // Kampfregie: the names of what untold local fight ends granted count as handed over this turn as well (firewall.js
        // granted: the same refusal as the narrated path's own fight end, by outcome.booked.grants)
        booked: untoldBooked(o.booked || { registration: false, grants: [], turnIns: [], accepted: [] }, engineGrants(s, untold), untold,
            (untoldTrade?.gone || []).map((id) => s.objects?.[id]?.name).filter(Boolean)),
        // Fachplan Reise/Ort/Szene §6.1 B (E1): the authority to arrive anywhere is a step of his own, a way (gos) or a local
        // step (local); where it may end is the step's (the arrive case below), a search alone is no longer a free pass
        // (a record from before the local steps keeps its search as the pass it was)
        auth: { go: !!(auth.gos || []).length || !!auth.go || !!(auth.local || []).length, roam: !!auth.roam && !auth.local, take: !!(auth.take || []).length, gather: !!auth.gather, forced: false },
        heldByPc: (ref) => s.objects?.[ref]?.holder?.entity === 'pc' || (typeof ref === 'string' && ref.startsWith('item.') && !!s.entities.pc.sheet.inventory[ref.slice(5)]),
        // Nutzertest Phase 1 (N1-G-41004-T1 #9, D4 ENT-431): the contract's thing the story finds in what he took himself in
        // this turn ("*i take the cloth bundle and check it*": the ledger in it), tied by the report to his active contract
        // (for_quest) and named as that contract's thing, is his find as if he had taken it by name; anything else found in
        // it still needs his own take (objectNew binds it or refuses it, nothing else enters his pack this way)
        foundInTake: (d) => !!(auth.c || o.c) && rulesetOf(s) >= 2 && typeof d?.name === 'string' && tookHereNow(o)
            && !!taggedThing(s, typeof d.for_quest === 'string' ? d.for_quest : Object.values(s.quests || {}).find((q) => normText(q.title) === normText(d.for_quest?.new || ''))?.id, d.name),
        // Prototype C (4.3.0-c.6.6.3): what he set out to hand over where he went in this turn (commands.js give)
        handingOver: (ref) => (o.conditionals || []).some((k) => k.kind === 'give' && (k.object === ref || normText(s.objects?.[k.object]?.name || '') === normText(ref))),
        isGuildContractRef: (ref) => {
            if (typeof ref !== 'string') return false;
            const q = s.quests?.[ref] || Object.values(s.quests || {}).find((x) => x.kind === 'guild_contract' && normText(x.title) === normText(ref));
            return q?.kind === 'guild_contract';
        },
        guildContractForObject: (ref) => {
            if (typeof ref !== 'string') return null;
            let o = s.objects?.[ref] || Object.values(s.objects || {}).find((x) => normText(x.name) === normText(ref));
            if (!o) {
                const active = contracts(s).filter((q) => q.status === 'active');
                if (active.length === 1 && /\b(?:guild\s+)?contract\s+slip\b/i.test(ref)) return active[0];
                return null;
            }
            return (o.for_quests || []).map((id) => s.quests?.[id]).find((q) => q?.kind === 'guild_contract') || null;
        },
        // the Guild's canon for the corrections of refused Guild facts (guild_canon)
        canon: { feeGold: content.rules.guild.registration_fee_gold, guildRanks: content.rules.guild.ranks, powerRanks: content.rules.ranks.order },
    };
}

// .278 C-0 (Fachplan C §4.4, GPT-C-03): what an occupation fact of a person says: a change of work the story shows, a
// past experience, a doing of the moment, or a role. Read by its phrasing, never by its length alone
const ROLE_CHANGE = /\b(?:now (?:works?|serves?|runs?|keeps?|is (?:a|an|the))|has become|became|took up|turned to|new (?:job|post|work|trade)|was made|appointed)\b/i;
const EXPERIENCE = /\b(?:has|have|had)\s+(?:been|done|seen|fought|survived|lost|hunted|worked|served|faced|met|killed|escaped|travelled|traveled)\b|\b(?:before|once|formerly|used to|in (?:his|her|their) youth|years ago)\b|^(?:ex-|former\b|retired\b|veteran of\b)/i;
// a doing: what the person is at now (an -ing at the start that goes on to its object, "carrying crates to the wharf";
// "a travelling merchant" is a role) or a time of the moment
const DOING = /^(?:currently |now |just )?\w+ing\s+(?:\w+\s+)?(?:the|a|an|his|her|their|to|at|on|in|for|with|across|over|through|from|into|by)\b|\b(?:today|tonight|right now|at the moment|this (?:morning|evening|week)|for now|for the day|on (?:this|tonight's) (?:job|watch|shift))\b/i;
/**
 * .280 (Fable F11): the lasting role in a mixed description, the part that is neither experience nor the activity of the
 * moment: "blacksmith, once a soldier" → blacksmith; "Guild clerk on the night desk tonight" → Guild clerk; "ferryman who
 * has worked the weir for twenty years" → ferryman; none in "selling charms at the market" or "retired ferryman".
 */
export function rolePart(text) {
    for (const part of String(text || '').split(/\s*[,;]\s*|\s+(?:who|which|that)\s+/i).map((x) => x.trim()).filter(Boolean)) {
        if ((EXPERIENCE.test(part) && !ROLE_CHANGE.test(part)) || /^(?:currently |now |just )?\w+ing\b/i.test(part)) continue;
        const head = part.split(/\s+(?:on|at|in|for|during|this|tonight|today|right now)\b/i)[0].trim();
        if (head && head.split(/\s+/).length <= 5) return head;
    }
    return null;
}
export function roleReading(text) {
    const t = String(text || '').trim();
    if (!t || ROLE_CHANGE.test(t)) return 'occupation';
    if (EXPERIENCE.test(t)) return 'experience';
    if (DOING.test(t)) return 'doing';
    return 'occupation';
}

import {dungeonAddress} from './regional_dungeons.js';
import {matchAddress, fixedAddress, parentOf, genericAddress} from './geography.js';

// ------------------------------------------------------------------------------------------------ places
/** Resolve a place ref; {new: {name, kind, parent}} creates it (the same name under the same parent is the same place). */
function resolvePlace(s, ref, emit, depth = 0, { c = false, reported = false, legacyMap=false, oldQuest=null, arrival = false } = {}) {
    if (typeof ref === 'string') return s.places[ref] ? { id: ref } : { error: `unknown place ${ref}` };
    let n = ref?.new;
    if (!n || typeof n !== 'object' || !n.name) return { error: 'a place needs an id or {new: {name, kind, parent}}' };
    if (depth > 1) return { error: 'at most one level of new parents' };
    const town = typeof n.parent === 'string' ? settlementOf(s, n.parent) : settlementOf(s, s.scene.at);
    const hall = guildDestination(s, n.name, town, { allowNew: c && rulesetOf(s) >= 2 });
    if (hall?.id || hall?.error) return hall;
    const parent = n.parent === null || n.parent === undefined ? { id: s.scene.at } : resolvePlace(s, n.parent, emit, depth + 1, { c, reported, legacyMap, oldQuest });
    if (parent.error) return parent;
    let address = c && !legacyMap && !dungeonOf(s,parent.id) && matchAddress(s,n,parent.id);
    // AP-01: a generic town word of the story ("the market district", for his arrival also "the smith's shop") names the one
    // atlas place of that kind in his town (geography.js genericAddress), unless a place of that name is known already. A new
    // part of town that fits no single ward stays refused below: never a new canonical ward
    if (!address && c && !legacyMap && !dungeonOf(s,parent.id) && (['district','region'].includes(n.kind) || (arrival && ['site','interior'].includes(n.kind)))
        && !placeIdentity(s,ref,null,{c,reported})) address = genericAddress(s,n,parent.id);
    // .190 (place book): a place he knows, under its own name or a closer one, is that place wherever the reply hangs it
    // ("the Tannery Rows behind the Ashbridge tanneries" under Ashbridge is the visited site in the realm, .188 Rogue
    // #76/#82); two of them are a question. Rooms keep their own parent (two cellars of two houses are two rooms)
    if (c && address?.type!=='service' && ['site', 'settlement', 'wilderness'].includes(n.kind)) {
        const known = resolvePlaceRef(s, { new: { name: n.name, kind: n.kind } }, { from: parent.id });
        if (known.ambiguous) return { error: `more than one known place "${String(n.name).slice(0, 60)}": ${known.ambiguous.join(', ')}; name it by its id` };
    }
    let pid = parent.id;
    if (address) {
        const ids = Object.values(s.places).filter(p => fixedAddress(s,p.id) === address);
        if (ids.length === 1) return {id:ids[0].id};
        if (ids.length) return {error:'ambiguous address, use the known id'};
        n = {...n,kind:address.kind,name:address.name};
        if (parentOf(address,'settlement') && address.kind!=='settlement') pid=settlementOf(s,pid);
        else {
            // New saves and old saves can both name either independent margin directly.
            const realm=parentOf(address,'realm');
            if (!s.places[realm.detail] && realm.detail.startsWith('margin.'))
                emit({t:'place.created',d:{place:{id:realm.detail,name:realm.name,kind:'realm',parent:null,realm:realm.detail,tags:[],by:'content'}}});
            const area=Object.values(s.places).find(p=>p.atlas===address.up && !['unknown','false'].includes(p.known));
            pid=area?.id || realm.detail;
            if (!s.places[pid]) return {error:'unknown realm'};
        }
    } else if (c && !legacyMap && ['region','district','settlement','realm'].includes(n.kind)) {
        const existing=placeIdentity(s,ref,null,{c,reported});
        if (existing) return {id:existing};
        // Ruleset 1 stored contracted destinations only in prose, even on an
        // active journey. Keep a named destination already owed under that contract.
        const word=' '+normText(n.name)+' ';
        const prior=n.kind==='settlement' && Object.values(s.quests||{}).some(q=>{
            if (q.status!=='active') return false;
            if (rulesetOf(s)===1 && (' '+normText(q.task)+' ').includes(word)) return true;
            if (!s.meta.canonical_npc_refs && (' '+normText(q.title)).endsWith(word.trimEnd())
                && q.objectives?.some(o=>(' '+normText(o.where)).endsWith(word.trimEnd()))) return true;
            const ground=s.places[q.hunt?.area];
            return ground && ground.realm===s.places[pid]?.realm && (' '+normText(ground.name)).endsWith(word.trimEnd())
                && (' '+normText(q.title)+' ').includes(word) && oldQuest?.(q);
        });
        if (!prior) return {error:'use an established address or a local site'};
    }
    // .286 (OPT G1, place_refs.js localKind): open country hung in a place of a settlement is an open site there
    const kind0 = address ? address.kind : localKind(s, n.kind, pid, c);
    if (kind0 !== n.kind) n = { ...n, kind: kind0 };
    // Arch-Paket 2 (§13.3.3): a room, cellar or chamber outside a Dungeon is the place that holds it, told by the story
    if (narratedInside(s, n.kind, pid, c)) return { id: placeHolder(s, pid) };
    // Arch-Paket 2 (§13.3.1): a new place hangs in exactly one settlement or area (place_refs.js placeParent); the rooms of
    // a Dungeon keep their own rule below
    const inDungeon = ['interior', 'site'].includes(n.kind) && !!dungeonOf(s, pid);
    // a kind that cannot lie in its parent climbs to the first ancestor where it can (a hamlet named inside a site of
    // the town lies in the realm or region, not in the site). Prototype C (4.3.0-c.6): the wild has insides too, a den,
    // a cave, a chamber (live 04.10.2026 16:35: "Boar den chamber" refused in the Root-Hollow)
    // (4.3.0-c.6.6) and a site out in the open (a waystation on the road, a ford) lies in the realm itself
    if (!address) pid = placeParent(s, n.kind, pid, c, !inDungeon);
    if (!pid) return { error: `a ${n.kind} cannot lie in ${placeName(s, parent.id)}` };
    // Patch 7: a room of a dungeon lies in the dungeon, not in the room he stood in when the story named it, and is
    // known there by its name (and level): the same name in another dungeon is another room; two rooms of that name
    // and nothing to tell them apart is a question, never a pick (src/v4/dungeon.js)
    const dun = ['interior', 'site'].includes(n.kind) ? dungeonOf(s, pid) : null;
    if (dun) {
        const invalid = floorRefusal(s, dun, n.level, n.name);
        if (invalid) return { error: invalid };
        if (n.parent === null || n.parent === undefined) pid = dun;
        const room = roomByName(s, dun, n, s.scene.at);
        if (room?.ambiguous) return { error: `more than one room "${String(n.name).slice(0, 60)}" in ${s.places[dun].name}: name it by its id` };
        if (room) return { id: room.id };
    }
    const same = placeIdentity(s, { new: { ...n, parent: pid } }, null, { c, reported });
    // Do not merge an addressed ward with its namesake service, or two
    // identically named landmarks in different parts of the same landscape.
    if (same && (!address || !s.places[same]?.atlas || s.places[same].atlas===address.id)) return { id: same };
    let id = `${pid.startsWith('loc.') ? pid : 'loc'}.${slug(n.name) || 'place'}`;
    for (let k = 2; s.places[id]; k++) id = `${pid.startsWith('loc.') ? pid : 'loc'}.${slug(n.name)}_${k}`;
    const p = s.places[pid];
    emit({ t: 'place.created', d: { place: { id, name: String(n.name).slice(0, 80), kind: n.kind, parent: pid, realm: p?.realm ?? null, tags: [], by: 'reply',
        ...(address ? {atlas:address.id,...dungeonAddress(address.id),...(address.kind==='settlement' ? {sub:address.type} : {})} : {}),
        created: { turn: s.turn, minute: s.clock.minute }, ...(reported ? { known: 'reported', reports: [] } : {}), ...(dun && Number.isInteger(n.level) ? { level: n.level } : {}) } } });
    return { id };
}

const p0 = (s, pid) => s.places[pid]?.realm ?? null;


// ------------------------------------------------------------------------------------------------ apply
/**
 * Apply one valid extractor answer to the state after the player's turn.
 * @param {object} state state after the player's turn (its outcome carries auth, expected keys and conditionals)
 * @param {{expected: object, deltas: object[]}} answer schema-valid extractor answer
 * @param {{msg?: number|null, prose?: string}} opts msg: the reply's chat index (ids); prose: the reply's text
 * @returns {{events, rejected, corrections, system, opened, state, arrivedHall}}
 */
/**
 * NPC E3 (R10, decisions D2/D3/D13): why a reported voice, manner or interest of a person is no lasting anchor, or null.
 * Only of someone here now, whom Alaric met before this encounter began (a shared memory of a turn before their social
 * span, knowledge.js socialSince – .281 C-1: a real separation, not each presence; the first sighting suffices; a name,
 * an importance or an agreement does not); a short trait (at most
 * 80 characters) not about Alaric and owning nothing of the engine's; never a mood without a habit word ("furious
 * tonight", "angry"; "always short with drunks" is a trait); one value per trait and reply, and a set anchor changes at
 * most once in each later presence span. The same value again changes nothing and is never refused.
 */
const ANCHOR_PREDICATES = new Set(['voice', 'manner', 'interest']);
const ANCHOR_SITUATION = /\b(?:right now|for now|now|today|tonight|this (?:morning|afternoon|evening|night)|at the moment|currently|just then|after the fight|since the attack)\b/i;
const ANCHOR_HABIT = /\b(?:always|usually|habitually|tends? to|never|every time|as ever)\b/i;
const ANCHOR_STATES = new Set(['angry', 'furious', 'upset', 'scared', 'afraid', 'tired', 'exhausted', 'drunk', 'grieving', 'crying', 'wounded', 'relieved', 'nervous']);
const ANCHOR_FILLER = new Set(['very', 'quite', 'a', 'bit', 'little', 'visibly', 'clearly', 'obviously', 'still', 'so', 'rather', 'and', 'or', 'but', 'somewhat', 'deeply', 'badly', 'slightly', 'really', 'too', 'extremely']);
const flatWords = (t) => normText(String(t || '')).replace(/[^\p{L}\p{N} ]+/gu, ' ').replace(/\s+/g, ' ').trim();
/** A passing mood, not a lasting stance (the E3 rule: a situation word without a habit word, or a state word alone). */
function moodOnly(value) {
    const v = String(value).trim();
    const words = normText(v).split(/[^a-z0-9']+/).filter(Boolean);
    const pureState = words.length > 0 && words.every((w) => ANCHOR_STATES.has(w) || ANCHOR_FILLER.has(w)) && words.some((w) => ANCHOR_STATES.has(w));
    return !ANCHOR_HABIT.test(v) && (ANCHOR_SITUATION.test(v) || pureState);
}
function anchorRefusal(s, id, p, value, anchored) {
    const v = String(value).trim();
    const current = truth(s, id, p)[0] || null;
    if (current && normText(current.o) === normText(v)) return null;
    if (!s.scene.present.includes(id)) return { rule: 'anchor_absent', why: `${p} of ${id}: a lasting trait is shown only by someone here` };
    // .281 Etappe 11 (C-1, ENT-89/136): the later encounter is the social span, not each room or place walked on to together
    let since = socialSince(s, id);
    // .282 K4 (S10, GPT-282-03; ENT-136, ENT-383): one who stays with him can show a lasting trait after a meaningful later
    // experience they shared (knowledge.js sharedDevelopment: a fight both fought to its end, a contract settled with their
    // work) – only with its habit shown (a routine fight or time alone is no trait); the encounter stays the same one
    const later = sharedBefore(s, id);
    const development = later ? null : sharedDevelopment(s, id);
    if (!later && !development)
        return { rule: 'anchor_first_contact', why: `${p} of ${id}: a lasting trait only from a later encounter (nothing shared with Alaric before this encounter began; walking on together or a short absence is the same encounter)` };
    if (development) {
        if (!ANCHOR_HABIT.test(v)) return { rule: 'anchor_development', why: `${p} of ${id}: after a shared ${development.kind} in the same encounter, a lasting trait needs its habit shown (always, usually, every time …), not this moment's conduct` };
        since = development.turn;
    }
    const pcWords = String(s.entities.pc?.name || 'Alaric').split(/\s+/).filter((w) => w.length >= 3).map((w) => w.toLowerCase());
    const words = normText(v).split(/[^a-z0-9']+/).filter(Boolean);
    if (v.length > 80 || /\{pc\}|\bpc\b/i.test(v) || words.some((w) => pcWords.includes(w) || w === 'alaric') || stripOwned(v, { store: 'note' }).owned.length)
        return { rule: 'anchor_value', why: `${p} of ${id}: a short trait of the person (at most 80 characters, not about Alaric, nothing of the engine's)` };
    if (moodOnly(v)) return { rule: 'anchor_mood', why: `${p} of ${id}: "${v}" is this moment's mood, not a lasting trait` };
    if (anchored.has(`${id}|${p}`)) return { rule: 'anchor_scope', why: `${p} of ${id}: one value per trait and reply` };
    if (current && (current.since?.turn ?? -1) >= since) return { rule: 'anchor_scope', why: `${p} of ${id}: already set in this encounter; it changes at most once in a later one` };
    return null;
}

// K8 (pilot 01 B12, .177): a person's role the extractor wrote as the word "null" ("none", "n/a") is no role (T11: Widow
// .190 (D3): the words of a room or bed he can pay for (commands.js ROOM_WORDS)
// Build .142 (§4.3): a coin handover told as a promise or a recount ("he will give", "already paid"). Since .281 (U2/S6,
// ENT-365) it is read only in the clause of the handover's own money words (finance_evidence.clauseOf), never over the
// whole sentence the report quotes.
// Nutzertest N5 RCPT-01: a clause that hands coin over (world.js giftFree, money words beside the handover's own words)
const HANDS_OVER = /\b(?:counts?|counted|press(?:es|ed)?|hands?|handed|gives?|gave|pays?|paid|drops?|dropped|toss(?:es|ed)?|puts?|slides?|slid|pass(?:es|ed)|tips?|tipped)\b[^.!?;]*\b(?:into|to|over|across|in)\b/i;
const PROMISED_OR_PAST = /\b(?:promis(?:e|es|ed)\s+to\s+|(?:will|would|could|might)\s+|(?:i|he|she|they)['’]ll\s+)(?:give|pay|hand|pass|put|transfer)\b|\b(?:already|previously)\s+(?:gave|paid|handed|passed|put|transferred)\b/i;
// Hessa's occupation and first descriptor "null")
const NO_ROLE = /^\s*(?:null|none|undefined|n\/a)?\s*$/i;
const roleless = (d) => d?.type === 'person' && typeof d.role === 'string' && NO_ROLE.test(d.role);
function noRoleWords(answer) {
    if (!Array.isArray(answer?.deltas) || !answer.deltas.some(roleless)) return answer;
    return { ...answer, deltas: answer.deltas.map((d) => (roleless(d) ? { ...d, role: null } : d)) };
}

export function applyWorld(state, content, answer, { legacyMap=false, oldQuest=null, msg = null, prose = '', chronicle = null, invalid = [], planned = [], booked: bookedBands = [], untold = [], untoldTrade = null, untoldFightMin = 0 } = {}) {
    // Kampfregie (.303): untold, the grants of the fight ends of local rounds since the last told reply, as each booked them
    // (combat_director.js untoldGrants): this reply's telling of them is no new find either, also when spent or sold since.
    // Handel Stufe 1.7 (Vertrag V1, V4): untold also holds what local trades since then brought him (runtime.js untoldOf);
    // untoldTrade, what those trades took from him and the coin they booked (counter.js untoldTrade)
    // diagnosis of this reply's movement (extract.applied moves): Arch-P3 a coupled arrival the reply contradicts
    const moves = {};
    // Arch-P4 (§13.7.1, §13.8): the reply's lines as the one parser read them (extract.js parseExtraction). An authorized way
    // arrives by default (below, before the lines) unless PULSE or the report's halt stopped it; a place line is applied at
    // its own line, and a line the parser dropped (invalid) is noted once, with nothing depending on it
    invalid = invalid || [];
    answer = noRoleWords(answer);
    // .269 (User19 M12): a free fact about a Guild contract becomes a note of that contract (firewall.js contractFactNote)
    const contractNotes = [];
    if (Array.isArray(answer?.deltas)) {
        const fctx = firewallContext(state, content, chronicle, [], untold, untoldTrade);
        const deltas = answer.deltas.map((d) => { const n = contractFactNote(d, fctx); if (n) contractNotes.push(n); return n || d; });
        if (contractNotes.length) answer = { ...answer, deltas };
    }
    const s = clone(state);
    const dice = Dice.from(s);
    const events = [];
    // .199: identity creation is not arrival. Keep these observations local to this reply.
    const knownAbsentAtStart = new Set(Object.values(state.entities).filter((e) => e.kind === 'npc' && !state.scene.present.includes(e.id)).map((e) => e.id));
    const boundAtStart = new Set([...Object.keys(state.encounter?.combatants || {}), ...(state.pending_combat || []).map((p) => p.by)]);
    const reenteredNpcs = new Set(), pulseArrivedNpcs = new Set();
    // the step whose events these are (Decision Ownership: an extractor delta writes only what its type may write)
    let step = { kind: 'engine' };
    // a gate the current delta passed (src/v4/ownership.js): only then may it reach the engine-owned kind behind it
    const grant = (gate) => step.granted?.add(gate);
    // .286 (GPT-OPT-05, C2-s286 T132: "leave wrote memory"): the engine's perception – who sees him first, its knowledge and the
    // meeting memory (engine.js perceiveAll) – is the engine's own bookkeeping, never a write of the delta at whose step it runs
    // Arch-P4 (§13.4.6): once, at the end of the reply, for those present then; never across places (no perception set)
    const perceive = () => { const was = step; step = { kind: 'engine' }; try { perceiveAll(s, emit); } finally { step = was; } };
    const settledAt = []; // .282 K3: the contracts settled on arriving at a hall in this reply (their report, below)
    // .282 K4: who goes and who comes in this reply as a whole (the plan's hearing reads them, not the delta order)
    const leavesInReply = new Set((answer?.deltas || []).filter((x) => x?.type === 'leave' && typeof x.who === 'string').map((x) => x.who));
    const entersInReply = new Set((answer?.deltas || []).filter((x) => x?.type === 'person' && x.here === true && typeof (x.id || x.ref) === 'string').map((x) => x.id || x.ref));
    // Arch-P4 (§13.7.3, §4): who was with him when the turn began (before the command phase), and who is with him now: a P
    // hand-over from either is theirs (the order of places inside one answer is no longer read)
    const presentAtStart = new Set([...(Array.isArray(state.last?.outcome?.present_at_start) ? state.last.outcome.present_at_start : []), ...state.scene.present]);
    const companyAt = new Map(); // .282 K3: who went with him at each move of this reply (emit below, latch)
    const metAtArrival = new Set(); // .286 (OPT A3): who the report has "with" him at the place the world keeps them (companions)
    // Naturtest KR2-04: who a line of this reply brought into his scene (a person here, an enter), with the place the line
    // itself gives them, if any, and whether it has them matter to his decision now; and those of them a later place line
    // of the same reply moved him away from (left). The order of lines alone does not tell where they were met (b19-warrior
    // #252: the innkeeper, scene colour at the hearth he left): one who matters to him now, or deals with him after the move
    // (their offer to him), is with him at the place he reached
    const cameInReply = new Map();
    const leftByMove = new Map();
    // Arch-Paket 2 (§13.5): the place he is at as a person's home reads it (an older campaign's room: the place that holds it)
    // Arch-Paket 2 (§13.4.6): present in the current scene now (a position or awareness is only about them)
    const presentHere = (who) => s.scene.present.includes(who);
    const hereIds = () => [...new Set([s.scene.at, placeHolder(s, s.scene.at)])].filter(Boolean);
    /** Arch-Paket 2 (§13.5): the home of a new person of a place-bound role met at this place: the persistent place or the
     * settlement; none in a Dungeon, out in an area or on the road. */
    const homeFor = (role, at) => placeBoundHome(s, role, at);
    let companyMove = null;
    const watch = watchWindows(s, content, (judgement) => {
        const owner = step;
        step = { kind: 'engine' };
        try { emit(judgement); } finally { step = owner; }
    });
    const emit = (e) => {
        if (dice.n !== s.rng.n) e.rng_to = dice.n;
        const checked = OWNERSHIP_ASSERT && step.kind === 'delta';
        const before = checked ? stateRegions(s) : null;
        if (OWNERSHIP_ASSERT) {
            const why = ownershipViolation(step, e, s);
            if (why) throw new Error(`Decision Ownership: ${why}`);
        }
        const entering = e.t === 'scene.entered' && knownAbsentAtStart.has(e.d.id) && !s.scene.present.includes(e.d.id);
        applyEvent(s, e);
        if (checked) {
            const why = effectViolation(step, e, before, stateRegions(s));
            if (why) throw new Error(`Decision Ownership: ${why}`);
        }
        if (entering && s.scene.present.includes(e.d.id) && statusOf(s, e.d.id) !== 'dead') {
            reenteredNpcs.add(e.d.id);
            if (!boundAtStart.has(e.d.id)) pulseArrivedNpcs.add(e.d.id);
        }
        const eventIndex = events.length;
        events.push(e);
        watch(e);
        // .282 K3 (GPT-281-E12-04): who went with him at each move of this reply – the members following and present
        // after it, as they come in with him, until the next move or the next change of the party (a member leaves, joins,
        // dies): the work of an objective the move meets is theirs, never of a group that is with him later (latch)
        if (e.t === 'scene.moved') companyMove = eventIndex;
        else if (['party.member', 'entity.status', 'scene.left'].includes(e.t)) companyMove = null;
        if (companyMove !== null && s.party) companyAt.set(companyMove, following(s).map((m) => m.who));
    };
    const rejected = [];
    const corrections = [];
    // .269: for a contract Alaric has not taken, the next reply hears its actual state with the converted note
    for (const n of contractNotes) {
        const q = s.quests?.[n.quest];
        if (q && ['listed', 'offered'].includes(q.status) && !corrections.includes(statusCorrection(q))) corrections.push(statusCorrection(q));
    }
    const system = [];
    // Mechanikrunde N9 B: the System line of a card this reply makes, said at its end (a card his way on in the same reply
    // lapsed is told as lapsed, never offered for #pay)
    const cardLines = new Map();
    const lotCards = new Set(); // Nutzertest D3: the things of a sale card for a lot (saleCard)
    const reject = (d, rule, why) => {
        rejected.push({ seq: d?.seq ?? 0, type: d?.type ?? 'expected', rule, why });
        emit({ t: 'delta.rejected', d: { item: d, rule, reason: why } });
    };
    // Arch-P4 (§13.7.3): a D/V/S line is applied as far as the structure lets it – a snap is its diagnosis, never a refusal
    // (the line's place, person or thing was put where the structure has it, or the part that conflicted was left out)
    const snaps = [];
    const snap = (d, rule, why) => { snaps.push({ seq: d?.seq ?? 0, type: d?.type ?? 'expected', rule, why: String(why).slice(0, 200) }); };
    // a P line whose seller, giver, recipient or thing cannot be identified stays OPEN: never guessed, never applied to a
    // snapped person; a world diagnostic and a hint record (open_p_identity) say so
    const hints = [];
    const openP = (d, why) => {
        reject(d, 'open_p_identity', why);
        hints.push({ kind: 'open_p_identity', seq: d?.seq ?? 0, type: d?.type ?? 'expected', why: String(why).slice(0, 200) });
    };
    const outcome = s.last?.outcome || {};
    // E4a: a player turn stored before E4a reads its way out with his search as its step (movement.js storedAuth: a reader of
    // stored records, no engine path); every other record as it is
    const auth = storedAuth(outcome.auth || {});
    const camp = outcome.camp;
    const nearbyCamp = () => s.places[s.scene.at]?.parent === camp.origin && normText(s.places[s.scene.at].name) === normText(camp.name);
    const campAt = () => camp && !camp.far && (s.scene.at === camp.at || (camp.approach && nearbyCamp()));
    const newlySeen = [];
    const stealthGos = (auth.gos || []).filter(g => g.sneak || g.manner?.kind === 'stealth');
    let stealthGo = null;
    // Prototype C: the turn the planner read (a story turn: auth.c; a V3-routed one: the outcome's c)
    const cPath = !!(auth.c || outcome.c);
    const explicitTravel = cPath && rulesetOf(s) >= 2;
    // .190: a reply to steps the GO handler decided before .190 (no stored step fields) keeps the Dungeon rules of then
    // (story-made rooms and ways; an existing campaign's regenerated reply is read as it was planned)
    const oldSteps = (auth.gos || []).length > 0 && !(auth.gos || []).some((g) => g.mode);
    const anchored = new Set(); // NPC E3: the anchors this answer set (one per person and trait)
    const regarded = new Set(); // .281 Etappe 11 (C-1): the holders of a regard note in this answer (one each)
    const place = (ref) => resolvePlace(s, ref, emit, 0, { legacyMap, oldQuest, c: cPath });
    const expected = answer.expected || {};
    const steps = sceneSteps(answer.deltas);
    const tag = msg !== null && msg !== undefined ? msg : s.turn;

    // Preserve the historical Rule-1 first-contact exception; Rule 2 checks every reached Dungeon.
    const livingBefore = new Set(Object.keys(s.dungeons || {}));
    // Establish the Dungeon already reached; arrivals later in this reply are handled before their creatures below.
    if (cPath) syncEvents(s, content, emit);

    // 1. authority first: what the story may not decide is never applied
    const excludedFoes = [];
    const fw = firewall(answer.deltas, firewallContext(s, content, chronicle, excludedFoes, untold, untoldTrade));
    const privateMode = cPath && rulesetOf(s) >= 2 && privateQuestsOf(s);
    const acceptanceOnly = privateMode && outcome.resolutions?.length > 0 && outcome.resolutions.every(r => r.type === 'quest.accept');
    const inventedWorkTime = acceptanceOnly && fw.accept.some(d => d.type === 'quest.close' && d.status === 'completed'
        && jobOf(s, d.quest) && !jobOf(s, d.quest).work);
    for (const x of fw.reject) reject(x.delta, x.rule, x.why);
    // Nutzertest D1 (ENT-428; M4-G-31027 #5: the clerk named "Registration is twenty gold" while the contract was refused, the
    // reported fee line was refused as the Guild's canon and nothing of it stayed open): the Guild's registration fee the
    // reply's desk names at its hall opens the canon offer at the canon fee (the story's own price is never booked), so
    // that his next "I pay" pays it
    if (cPath && rulesetOf(s) >= 2 && hallOf(s, s.scene.at) && !membership(s) && s.offers[REGISTRATION_OFFER]?.status !== 'open'
        && fw.reject.some((x) => x.rule === 'guild_canon_price' && (x.delta?.lines || []).some((l) => /\b(?:regist\w*|membership|fee)\b/i.test(String(l?.what || '')))))
        openRegistration(s, content, emit);
    // Prototype C (4.3.0-c.6.6.3): what of Alaric's the story moved to someone else without his hand-over (quest.ready below)
    const refusedMoves = new Set(fw.reject.filter((x) => x.rule === 'pc_inventory' && x.delta?.type === 'object.move').map((x) => objectRef(x.delta.object)?.id).filter(Boolean));
    const acceptedSteps = new Set();
    const pendingSteps = new Set(); // queued is not yet accepted evidence
    const pendingSeq = seq => [...pendingSteps].some(d => String(d.seq) === String(seq));
    const settlements = []; // existing delayed quest checks and wages, plus their dependent claims
    let blockedJobs = new Set();
    const deferSettlement = (d, finish, job = null) => {
        pendingSteps.add(d);
        settlements.push({ d, finish, job });
    };
    // User23 R1 (QUEST-01/08): a contract v2 is ready by its goal (objectives.js goalState), as its seal, the quests tab and
    // the desk read it. The story's word that it is ready, or that one of its objectives is done, stands only where the goal
    // holds; this reply's arrivals count first (latch, GPT-D-01). Otherwise the claim is refused and the next reply is told
    // what is still open (the story keeps its progress; nothing of the contract changes)
    const goalClaim = (d) => {
        const q = ['quest.ready', 'quest.progress'].includes(d.type) ? questRef(d.quest) : null;
        return !!q && q.kind === 'guild_contract' && isV2(q) && q.status === 'active' && (d.type === 'quest.ready' || d.status === 'done');
    };
    const goalOpen = (q, objective = null) => {
        latch();
        const g = goalState(s, content, q);
        const open = (objective ? [g.objectives[objective]] : Object.values(g.objectives)).filter((x) => x && !x.met);
        if (objective ? !open.length : g.ready) return null;
        return open.map((x) => x.why).filter(Boolean).join('; ') || 'its goal is not met';
    };
    const goalRefused = (d, q, why) => {
        reject(d, 'quest_goal', why);
        const correction = `"${q.title}" is NOT READY for turn-in yet: ${why}. Do not tell it as done or ready; the contract and its goal stay as they are.`;
        if (!corrections.includes(correction)) corrections.push(correction);
    };
    // Arch-P3/4 fix (§13.4.3, §13.2.1 (1)): a place line alaric_here whose move the engine did not book (no way or search of
    // his goes there, a PULSE halt, a fight) is no accepted step a quest claim can cite (depends_on); the arrivals of this
    // reply in line order, booked (ok) or not (away: into another settlement or area), for an escort's or delivery's readiness
    const notMoved = new Set();
    const travel = [];
    const acceptStep = d => {
        if (!pendingSteps.has(d) && !notMoved.has(d) && !rejected.some(x => x.seq === d.seq && x.type === d.type)) acceptedSteps.add(String(d.seq));
    };
    let leg = null; // .281 (GPT-280-01): the one leg of this reply, derived once below (before the reply's steps)
    // .281 Etappe 12 Teil B (D1a; Fachplan D §8.1, GPT-D-01): where in this reply's events a halt was booked (the stop of a
    // halted leg); the latch of the contracts' objectives reads this reply's events in order up to it (objectives.js),
    // run before every step that depends on it (the turn-in on arriving at a hall, the deferred turn-in, the slip marks)
    let haltIndex = null;
    // Arch-P3/4 fix (§13.4.1, §13.4.3): a halt that left him where he was (a way in his settlement, area or Dungeon) has no
    // point on the way of its own
    let haltStays = false;
    // Arch-P3/4 fix (§13.4.3, §13.7.3): one he set out on from the open streets of his town or the land of his area (not
    // from inside a place of it, not in a Dungeon) stopped him out there: a place of it the reply puts him in is where he
    // stopped (.181 P2-2); from inside a place, a place line he "enters" there is known, not his position (Arch-P4 snapping)
    let haltOpen = false;
    // Arch-P5 fix (category A, §13.4.4: a halt is pro rata, nothing twice): the place line that puts him where such a halt
    // stopped him (haltOpen) names the stop – the way up to it is the halt's share, booked with the halt; it books no second
    // arrival time (until now a flat arrival time more: 15 + 7 + 15 for one walk of the town, movement_chain T11)
    let haltPlaceTold = false;
    const haltedNow = () => (haltIndex !== null && !haltOpen) || events.some(isHalt);
    const latch = (arriving = false) => {
        const prev = step;
        step = { kind: 'engine' };
        // Nutzertest D4 (ENT-431): a contract's thing that came into his hands in this reply (recovery.js heldEvents)
        if (cPath && rulesetOf(s) >= 2) for (const e of heldEvents(s, events, { halted: haltedNow() })) emit(e);
        for (const e of latchEvents(s, events, { haltAt: haltIndex, arriving, company: (i) => companyAt.get(i) })) {
            emit(e);
            // .281 Etappe 12 Teil C (D1a; Fachplan D §10.1): a latched objective is work of Alaric and of the members of
            // his party actually with him (following, present, alive), its source its performance key (party_rewards.js)
            const q = s.quests[e.d.id];
            if (s.party && q?.latched?.[e.d.objective]) recordWork(s, emit, q, e.d.perf, ['pc', ...(companyAt.get(e.d.seq) ?? following(s).map((m) => m.who))]);
        }
        step = prev;
    };
    const readied = []; // the contracts this reply made READY (their open deliveries are told after the deltas)
    corrections.push(...fw.corrections);
    // the other side of a trade the engine books this turn: a sale's buyer, a seller he paid exactly (coin.gift below)
    const counterparts = new Set([...(outcome.booked?.sellers || []), ...s.decisions.filter((x) => x.kind === 'sale' && x.turn === s.turn).map((x) => x.seller || '*')]);
    // Build .142: the money ranges of gifts booked in this reply (one handover pays once)
    const giftRanges = [];

    // 2. world deltas in story order, each against the state at its step
    const refs = new Map(); // a delta's ref -> the entity it names (person.new, creature.new of this answer)
    const groups = new Map(); // a creature.new ref with count > 1 -> its individual ids
    const objectsNew = new Map(); // name -> object id, for object.move {new: name} of this answer
    // 4.3.0-c.6.6.48 (live 23.10.2026: the stone the shopkeeper pressed into his hand and the stone the purchase booked
    // were two stones, the bought one without its profile): goods a purchase of this turn booked are the purchase's,
    // with the offer's profile, in exactly the units paid. The story's hand-over of the same goods by that seller, in
    // that number, is that purchase and no second thing; a gift, another thing, a part of them or a unit beyond the
    // paid ones stands as the story has it. Purchases: the one his command booked (offer.accept) and the ones his
    // decision books on an offer of this answer (offer below); a hand-over told before that offer waits for it
    const bought = cPath ? (outcome.booked?.goods || []).map((g) => ({ ...g, left: g.units })) : [];
    const refusedDuplicateTake = new Set();
    const takenByStep = new Map(); // .281 Etappe 5 (B15): a TAKE step's fallback object of a bare confirmation
    // Korrekturrunde 1 (K1-06): the contract's things this reply put in his hands that no TAKE of his names (bindReported:
    // found and bound where he is): no bare confirmation of a TAKE of a new thing makes an ordinary piece beside them
    const foundNotTaken = [];
    // .281 GR1 (ENT-358): what a purchase booked in this reply handed him (bookPurchase, the one booking boundary) came
    // to him by that purchase, never by a TAKE: no USE waiting for a TAKE uses it, and it is no arrival of his TAKE
    const boughtIds = new Set();
    const buyEmit = (e) => {
        if (e.t === 'object.moved' && e.d.to?.entity === 'pc') boughtIds.add(e.d.split || e.d.id);
        if (e.t === 'object.created' && e.d.object.holder?.entity === 'pc') boughtIds.add(e.d.object.id);
        emit(e);
    };
    const boughtNames = new Set(); // a refused object.new's name: its object.move {new: name} goes with it
    const grantedNames = new Set(); // User29 P33: the same for a line that retold the engine's grant (same_as)
    const deferred = []; // the hand-overs waiting for the offer of this answer that his purchase decision may take
    const purchaseOf = (name, from, units) => bought.find((g) => g.left > 0 && g.seller === from && g.left === units && sameGoods(name, g.what)) || null;
    const awaitsPurchase = (name, from, units, seq) => cPath
        && s.decisions.some((x) => x.kind === 'purchase' && (x.max_gold !== null || x.any_price) && x.at === s.scene.at && (!x.seller || x.seller === from) && sameWant(x.what, name))
        && fw.accept.some((y) => y.type === 'offer' && (y.seq ?? 0) > (seq ?? 0) && idOf(y.seller) === from
            && (y.lines || []).some((l) => (l.kind ?? 'goods') === 'goods' && sameGoods(name, l.what) && (Number(l.qty) || 1) === units));
    const handedBought = (d, g) => {
        g.left = 0;
        reject(d, 'engine_booked', `the purchase of ${g.what} from ${entityLabel(s, g.seller)} handed it to him already, with the offer's profile`);
    };
    // Patch 7: a feature this answer names (a hazard's on, the obstacle in a way) before reporting it
    const pendingRefs = [];
    // .285 (Fachplan Reise/Ort/Szene, A1a/A1c): the reply's own reference of a feature it brings in (feature.feature) names
    // that feature for the rest of the reply – a way it bars (passage.feature) is barred by it, whatever its display name
    const featureRefs = new Map();
    const hostileRefs = new Set(fw.accept.filter((d) => d.type === 'hostile').flatMap((d) => d.by || []).map((x) => normText(x)));
    const joinedByNew = new Set();
    const bornHere = new Set(); // the people and creatures this answer introduces (an ambush is the world's move)
    // K1 (pilot 01 B1): the creatures this answer bound to the slot DUNGEON AHEAD reserved for THIS turn (living.js
    // slotForNew, x.ahead.turn): the Dungeon's own foes, governed by its slot and envelope rules, not by PULSE's refusal
    // of new attackers (PULSE plan C.1, A2 (6)). A slot bound in an earlier turn or any other newcomer is not among them.
    const aheadBorn = new Set();
    const aheadSlot = (hit) => {
        const x = hit ? livingOf(s, hit.root) : null;
        const a = x?.ahead;
        return !!a && a.turn === s.turn && a.cycle === x.cycle && [a, a.next].some((y) => y && y.floor === hit.floor && y.slot === hit.slot?.id);
    };
    // PULSE package A: this turn's window as the engine decided it (auth.pulse), and the one hostile group it allows
    const pulse = auth.pulse || null;
    const pulseHostile = new Set();
    // .278 B1 (1D, U6, GPT-B-03): the group of the danger that cut his pause short may come on the camp unseen only where
    // no watch saw it in time (pulse.interrupt.watch.seen, decided before the story): then it is concealed from him and
    // its attack is an Ambush (combat.js, Core #24); seen in time it stays in plain sight. The reply's unseen counts
    // nowhere else (no new hiding foes on a road, in a street or in a scene) and only once (one group)
    let unseenGroup = null; // diagnosis: {ids, ambush}
    const comesUnseen = (d, ids) => {
        if (d?.unseen !== true || !ids.length || unseenGroup || !cPath) return;
        const x = pulse?.interrupt;
        if (!(pulse?.open && pulse.kind === 'danger' && x?.cause === 'danger') || content.rules.pulse?.pause?.watch?.unseen_ambush === false) return;
        const seen = x.watch?.seen === true;
        unseenGroup = { ids: [...ids], ambush: !seen };
        if (!seen) emit({ t: 'scene.concealed', d: { ids: [...new Set([...(s.scene.concealed || []), ...ids])] } });
    };
    const namedHere = new Set(); // Patch 4: the creatures an entry of this answer named (new, returning or named again)
    const huntSingles = new Set(); // GPT-U30-02: the members of a hunt's group find a line of one of this answer named
    // Kampfregie (.303, fight time): a turn the engine resolved as a fight round has the fight's time only,
    // which the engine books when the fight ends (combat_director.js combatClock, every mode): the story books none for it,
    // also in the turn that ends it, so no fight is timed twice. An attack that was refused or started nothing fought no
    // round: the reply's time stays as it was
    const fightTurn = outcome?.kind === 'combat' && !outcome.not_started && !outcome.illegal && (!!outcome.records?.length || !!outcome.ended);
    const cap = fightTurn ? 0 : s.encounter ? content.rules.time.combat_cap_min : auth.timeCap ?? content.rules.time.default_cap_min;
    // Prototype C (auth.c): the minutes the engine already booked for this turn's activities count as used; the
    // extractor's time for the same span is not booked again (its minutes cover the booked ones first)
    const booked = auth.c ? auth.booked_min || 0 : 0;
    let bookedLeft = booked;
    // Kampfregie (.303): a fight that ended in local rounds since the last told reply has its time booked
    // (combatClock, untoldFightMin); this reply tells it as what has happened. The reply's time counts against those minutes
    // first and only the rest is new (what Alaric does after the fight books its own time), so no fight is timed twice
    let fightLeft = fightTurn ? 0 : Math.max(0, Number(untoldFightMin) || 0);
    let timeUsed = booked;
    const actions = (outcome.resolutions || []).filter(r => ['resolved','authorized'].includes(r.status));
    const activities = actions.filter(r => r.type === 'activity');
    // Arch-P3 (§13.4.4): a turn with a way of his – the engine's flat travel time per arrival stands for the told way
    const journeyTime = explicitTravel && !s.encounter && (auth.gos || []).length > 0;
    // Arch-P3/4 fix (§13.4.4): the time the reply tells of the way itself (a span during travel; an untagged span of a turn
    // with no activity and nothing booked before the reply), as before Arch-P3 (roadSpan); the halt's share of the way
    const roadSpan = (d) => d.during === 'travel' || (d.during == null && !activities.length && !booked);
    const toldRoad = fw.accept.filter((d) => d?.type === 'time' && Number.isInteger(d.minutes) && d.minutes > 0 && roadSpan(d)).reduce((n, d) => n + d.minutes, 0);
    // Arch-P3/4 fix (§13.4.4): whether the engine timed a way of this turn (a coupled way at command time, an arrival or a
    // halt here): its time replaces the told way time; and the told way time booked before any such timing (a way on the
    // land to a place not known yet, a search nearby), which a later timing of the same way counts first (no double booking)
    let roadMeasured = (auth.gos || []).some((g) => g.booked);
    let toldWay = 0;
    // Arch-P3/4 fix (§13.4.4; pre-P3 alreadyMeasured): whether a told way span of this reply already went against that
    // timing – only then is a further anonymous span no way time (the first is, credited first and capped)
    let wayTold = false;
    // Arch-P5 fix (category A, §13.4.4 "zusätzlich gebucht wird nur ein ausdrücklich gesondertes Ereignis unterwegs"; §13.1 P:
    // Zeit): the reply's first anonymous span is the way's – also while the engine has not timed the way yet (a way that waits
    // for a sale here, a way on the land): a further anonymous span needs an activity or event of its own. Until now every
    // anonymous span of such a turn was way time (b16-rogue-sale#80: the unbooked night's sleep added 105 travel minutes)
    let anonWayTold = false;
    // Arch-P5 fix (category A, §13.4.4 "Handlungszeit je Typ (unverändert)"; §13.1 P: Zeit): the travel time the engine books
    // for his ways (here, and a coupled way at command time) is no time the reply told: an activity's answered minutes stand
    // beside it. Since the default arrival is booked before the report (Arch-P3), its travel time had kept them out (!timeUsed:
    // b19-warrior#310 lost the 150 minutes of field-dressing before his way back)
    let wayUsed = (auth.gos || []).reduce((n, g) => n + (g.booked && Number.isInteger(g.booked_min) ? g.booked_min : 0), 0);
    // Arch-P5 fix (category A, §13.4.4): the part of the minutes still to be credited (bookedLeft) that is the travel time of
    // his ways – a span the answer gives to an activity is not credited against it (case 'time')
    let wayLeft = wayUsed;
    function roadEvents(minutes, travellers, passage, seq) {
        const owner = step;
        step = {kind:'engine'};
        for (const e of travelTimeEvents(s, content, minutes, travellers)) {
            if(passage && e.t==='time.advanced')e.d.passage=passage;
            if(seq!=null && s.pulse?.road?.stages && e.t==='time.advanced')e.d.travelSeq=seq;
            emit(e);
        }
        step = owner;
        timeUsed += minutes;
        wayUsed += minutes;
    }
    function bookRoadTime(minutes, travellers, interrupted, seq) {
        roadMeasured = true;
        const credit = Math.min(toldWay, minutes || 0);
        toldWay -= credit;
        minutes = (minutes || 0) - credit;
        if (!minutes) return;
        roadEvents(minutes, travellers, passageAt(interrupted,s.scene.at,minutes),seq);
        // the reply's own time for the same way is credited against it first (case 'time')
        bookedLeft += minutes;
        wayLeft += minutes;
    }
    // .165/.166 (reviews of .164 and .165, P2): a pause the engine cut short (PULSE package C) stays cut short. Time the
    // reply gives the pause beyond the cut is covered like the booked minutes and never booked. Which part of the
    // reply's time is the pause's: alone in the message (no other step happened before it), everything beyond the
    // booked minutes up to the planned length; with another step before it (its time is the story's), what the reply's
    // own account of the pause (expected.<seq>.minutes, the extractor's per-action answer) claims beyond the cut;
    // without that account the whole cut-away time, as for a pause alone
    const pauseCut = auth.c && pulse?.interrupt && !pulse.interrupt.at_end ? pulse.interrupt : null;
    const cutAway = pauseCut ? Math.max(0, pauseCut.of_min - pauseCut.after_min) : 0;
    const besideCut = pauseCut && (outcome.resolutions || []).some((r) => r.seq < pauseCut.seq && !['refused', 'clarify', 'pending'].includes(r.status));
    const pauseTold = pauseCut ? expected[String(pauseCut.seq)]?.minutes : null;
    let cutLeft = besideCut && Number.isInteger(pauseTold) ? Math.min(cutAway, Math.max(0, pauseTold - pauseCut.after_min)) : cutAway;
    const startAt = s.scene.at;
    let arrived = null;
    // Arch-P5 fix (GPT-P34-03): a hand-over waiting for his arrival (give hand_over) has it by this reply's arrival, or by
    // a coupled way of his message before it that arrived at its command (go.booked) where he stands
    const reachedFor = (k) => (arrived ? arrived !== transit : (auth.gos || []).some((g) => g.booked && g.to === s.scene.at && (g.seq ?? 0) < (k.seq ?? 0)));
    let separateDestination = null;
    let stealthAt = null; // actual voluntary arrival of this GO, never a forced relocation
    let arrivedHall = null;
    let sceneEpoch = 0;
    const deskVisits = new Map();
    const reachedGoals = new Map(); // GO seq → actual accepted place
    const deniedPresence = new Set();
    const arrivals = new Set();
    const arrivalManner = () => {
        const reached = g => g.booked || (g.to && arrivals.has(g.to)) || (g.intent && s.intents[g.intent]?.status === 'done');
        const all = auth.gos || [];
        const lastReached = all.findLastIndex(reached);
        return stealthGos.findLast(g => lastReached <= all.indexOf(g)
            && (g.manner?.scope === 'destination' ? reached(g) : all.length === 1 || reached(g))) || null;
    };
    let freshPart = null; // Patch 8: the new part of a Living Dungeon this reply brought him into
    const conditionals = (outcome.conditionals || []).map((c) => ({ ...c, done: false }));
    const idOf = (ref, { returning = false, callName = true } = {}) => {
        if (ref === null || ref === undefined || typeof ref !== 'string') return null;
        const k = normText(ref);
        if (refs.has(k)) return refs.get(k);
        if (s.entities[ref]) return ref;
        const hit = makeResolver(s, new Map(), content)(ref);
        if (hit) return hit;
        // a ref in the vocabulary's own form for a known person ("person.aldsa_corren" for Aldsa, live 30.09.2026)
        const bare = ref.replace(/^(?:person|npc|creature|mon)\./i, '');
        const named = bare !== ref ? makeResolver(s, new Map(), content)(bare) : null;
        if (named && named !== 'pc') return named;
        // "the same clerk", "the clerk": the one person here (or met at this place) whose role names that word. Only a
        // short reference is a person; a description ("a squat former tollhouse at the landward end of the Walk") is
        // text, never the clerk whose role ends "at the Walk" (live 30.09.2026 14:56)
        const short = k.replace(/^(?:the |a |an )?(?:same |other |first |second )?/, '').split(' ').filter(Boolean);
        if (!short.length || short.length > 3 || short.some((w) => RELATION_WORDS.has(w))) return null;
        const last = short.at(-1);
        if (last.length < 3) return null;
        const head = (x) => { const w = normText(x).split(' '); const end = w.findIndex((y) => RELATION_WORDS.has(y)); return (end < 0 ? w : w.slice(0, end)).at(-1); };
        const local = Object.values(s.entities).filter((e) => e.kind === 'npc' && e.status !== 'dead' && (s.scene.present.includes(e.id) || (e.location === s.scene.location && (!e.at || e.at === s.scene.at)))
            && [...(e.descriptors || []), truth(s, e.id, 'occupation')[0]?.o].filter(Boolean).some((x) => head(x) === last));
        if (local.length === 1) return local[0].id;
        // .281 Etappe 9 (F5b Teil A; Fachplan F §3.4 1., ENT-323): the call name or surname of the one person Alaric has
        // met who bears it, also while they are elsewhere (an actual return is enter "Dole" for Dole Merrow); several:
        // no one. Identity only, never a name he learns (identity.js resolvePersonRef)
        // .281 Gegenreview 1 (ENT-323): only with a reference beyond the equal word (here, of his party, the name he knows
        // her by, her call name at the place the world has her, or a typed return: returning, enter); callName false: no
        // such binding at all (person.named's test)
        const own = ownNamed(ref);
        if (own || !callName || !cPath || rulesetOf(s) < 2) return own;
        const met = resolvePersonRef(s, ref, { returning });
        return met.short ? met.existing : null;
    };
    // 4.3.0-c.6.6.48 (live 23.10.2026: the shopkeeper met without a name, stored by the story's handle
    // "npc.drossell_shopkeeper", sold nothing as "Drossell" and was then made a second person of that name): a proper
    // name is the one person here whose own identity holds it as a word, their name or the handle the story gave them;
    // never the only merchant or the only person here by default, and with two such people no one
    const ownNamed = (ref) => {
        const word = typeof ref === 'string' ? normText(ref.trim()) : '';
        if (!cPath || !/^[a-z][a-z'\u2019-]{2,}$/.test(word) || HANDLE_PREFIX.has(word)) return null;
        const own = (e) => [e.name, ...(e.descriptors || []).filter((x) => /^[a-z0-9_.]+$/.test(x) && /[._]/.test(x))].filter(Boolean)
            .flatMap((x) => normText(x).split(/[^a-z0-9]+/));
        const named = Object.values(s.entities).filter((e) => e.kind === 'npc' && e.status !== 'dead' && s.scene.present.includes(e.id) && own(e).includes(word));
        return named.length === 1 ? named[0].id : null;
    };
    const mapRef = (ref, o) => (typeof ref === 'string' ? idOf(ref, o) || ref : ref);
    // Concrete entity handles must resolve to real entities; ordinary narrative
    // phrases remain free text. A rejected person.named must not leave a ghost fact.
    const missingEntityRef = ref => typeof ref === 'string' && (/^(?:npc|mon)\./i.test(ref) ? !s.entities[ref]
        : /^loc\.[\w.]+$/i.test(ref) && !s.places[ref] && !content.locations.has(ref));
    // Patch 4 (live 18.10.2026: "the two survivors ... calling the rest of the pack in"): a group the story names as a
    // whole, by its ref or as a plural kind or collective; Patch 7.2B: resolved in src/v4/identity.js, which also says
    // whether the delta means all of it (scope)
    const members = (ref) => groupMembers(s, content, ref, { groups, refs });
    const groupWords = (ref) => groupWordsOf(s, content, ref, { refs });
    // Patch 7.2B: whom a delta's reference means, with the cardinality the delta gives a group's ref (scope): one entity,
    // every member of one group (scope all), or no one the engine can tell apart (a group's ref without scope all, "three
    // of the twelve"). Unclear is rejected with its reason; the caller decides whether the narrator hears of it
    const whoOf = (d, ref) => {
        // Arch-P4 (§13.4.6): a group's ref means all of it (no scope, no evidence quote any more)
        const r = resolveRef(s, content, ref, { scope: 'all', evidence: null, prose, groups, refs, single: mapRef });
        if (r.kind === 'unclear') reject({ ...d, ref }, 'group_unclear', r.why);
        return r;
    };
    // Patch 7.2C: a story store (memory, thread, quest note) keeps no death of a fight the engine has not booked as the
    // world's truth: those clauses go, the rest stays, the narrator hears the engine's count once
    const trueDeaths = (text) => {
        const cut = stripFalseDeaths(combatTruth(s, content, chronicle, excludedFoes), text);
        for (const x of cut.refused) if (!corrections.includes(x.correction)) corrections.push(x.correction);
        return cut;
    };
    const unbooked = (ref, why) => {
        const correction = `The attack of "${String(ref).slice(0, 60)}" in the last reply was not booked: ${why}. Only those the engine has fighting attack and deal damage; name each attacker by its handle, or show the whole group attacking together.`;
        if (!corrections.includes(correction)) corrections.push(correction);
    };
    // the World Envelope at this step (docs/ARCHITECTURE_GEN35.md §2.3): may this actor turn on Alaric of its own accord?
    const envelopeAllows = (id, d) => {
        if (typeof id !== 'string' || !s.entities[id] || !['npc', 'creature'].includes(s.entities[id].kind)) { grant('envelope.fight'); return true; } // the V3 rules refuse unknown attackers
        // PULSE package A (src/v4/pulse.js, plan §6 A): in a turn PULSE governs, nobody the reply brings in turns on him
        // unless the turn's window is open for DANGER (then one group) - on a leg as anywhere else. First the contact he
        // actively sought this turn (an authorized GO or a successful search, §5.8), at the place he actually reached:
        // it follows the envelope as ever, before any road or window rule. Whoever was there before is not touched.
        if (pulse?.governs && (bornHere.has(id) || pulseArrivedNpcs.has(id)) && !s.encounter && !aheadBorn.has(id)) {
            if (!soughtMatch(s, content, [...(pulse.sought || []), ...(pulse.hunts || [])], id)) {
                const g = s.entities[id].group || (s.entities[id].kind === 'npc' ? 'people' : id);
                if (!(pulse.open && pulse.kind === 'danger' && (!pulseHostile.size || pulseHostile.has(g)))) {
                    const travel = pulse.exposure === 'travel';
                    const why = pulse.open && pulse.kind === 'danger' ? 'only one hostile group was authorized' : travel ? 'this leg of the road was uneventful' : 'no new attacker was authorized in this scene';
                    reject(d, travel ? 'road' : 'pulse', `${id} does not turn on Alaric: ${why}`);
                    const correction = travel && !pulse.open
                        ? `${entityLabel(s, id)} did not attack Alaric in the last reply: that leg of his journey was uneventful (no ambush or attack on it); no fight started. Whoever the story brought onto the road is there, nothing more.`
                        : `${entityLabel(s, id)} did not attack Alaric in the last reply: ${why} (the engine's PULSE); no fight started. Whoever the story brought in is there, nothing more; a threat or a demand leaves his choice open.`;
                    if (!corrections.includes(correction)) corrections.push(correction);
                    return false;
                }
                pulseHostile.add(g);
            }
        } else if (!pulse?.governs && auth.road === 'quiet' && bornHere.has(id) && !s.encounter) {
            // Patch 5 (older campaigns, commands.js roadLine): on a leg the engine gave as uneventful nobody the reply
            // brings onto the road ambushes him; whoever was there before follows the envelope as ever
            reject(d, 'road', `${id} does not turn on Alaric: this leg of the road was uneventful`);
            const correction = `${entityLabel(s, id)} did not attack Alaric in the last reply: that leg of his journey was uneventful (no ambush or attack on it); no fight started. Whoever the story brought onto the road is there, nothing more.`;
            if (!corrections.includes(correction)) corrections.push(correction);
            return false;
        }
        const v = mayOpenFight(s, content, id, { newInAnswer: bornHere.has(id), c: cPath });
        if (v.ok) {
            const actor = s.entities[id];
            const aliases = [actor.name, sceneHandle(s, content, id), ...[...refs].filter(([, who]) => who === id).map(([ref]) => ref)];
            if (!actor.name || actor.kind === 'creature') {
                const anchor = content.anchors.get(actor.anchor || actor.profile?.anchor);
                aliases.push(actor.species, actor.descriptors?.[0], ...(anchor?.aliases || []));
                const kind = actor.species?.split(/\s+/).at(-1);
                if (kind) aliases.push(kind, `${kind}s`);
                for (const desc of actor.descriptors || []) if (/^[a-z]+(?:_[a-z]+)+$/i.test(desc)) aliases.push(desc.replace(/_/g, ' '), desc.split('_').at(-1));
                if (actor.group) aliases.push(actor.group.split(/[._\s]/).at(-1));
                for (const [ref, ids] of groups) if (ids.includes(id)) aliases.push(ref.replace(/^[a-z]+\./, '').replace(/_/g, ' '));
                // A collective noun still goes through the existing group identity/scope gate first.
                if (actor.group) aliases.push(...GROUP_WORDS);
            }
            const otherActors = s.scene.present.filter((who) => who !== id && who !== 'pc').flatMap((who) => [s.entities[who]?.name, sceneHandle(s, content, who)]).filter(Boolean);
            if (!attackCommitted(prose, d.evidence, aliases, otherActors)) {
                reject(d, 'attack_commitment', `${id}: no immediate attack established in this reply`);
                const correction = `${entityLabel(s, id)} has not committed an attack. Threats, demands and raised weapons leave negotiation and Alaric's next choice open; no attack or damage was booked.`;
                if (!corrections.includes(correction)) corrections.push(correction);
                return false;
            }
            grant('envelope.fight'); return true;
        }
        const label = entityLabel(s, id);
        reject(d, 'envelope', `${id} does not turn on Alaric: ${v.why}`);
        // .281 Gegenreview 2 (ENT-143, S11; Etappe 11 C-1): what turns a person against him is what the engine books –
        // harm, or enmity the story shows them act on (attitude kind hostile, shown in deeds: stanceRefusal below); an
        // insult or a threat in words is no such cause (until here the correction named them, and a reply that followed
        // it was refused again)
        const correction = `${label} did not turn on Alaric in the last reply (${v.why}); no fight started. ${v.rule === 'provoked_only' ? 'Only harm, or hostility the story first shows them act on (not words alone), turns them against him.' : 'An animal like this one attacks only when cornered or within reach.'}`;
        if (!corrections.includes(correction)) corrections.push(correction);
        return false;
    };
    // .281 Etappe 11 (C-1; ENT-309, ENT-314): what of a reported fight stance or regard note the reply really shows: the
    // person (a living person here who has noticed him), their own conduct or words in the reply (knowledge.js shownBy),
    // never the player's; the meaning is the report's typed field (kind, facet), no reading of the story
    const playerWords = () => ` ${flatWords([...(s.last?.carry || []), s.last?.input || ''].join(' '))} `;
    const personHere = (id) => typeof id === 'string' && s.entities[id]?.kind === 'npc' && statusOf(s, id) !== 'dead'
        && s.scene.present.includes(id) && s.scene.awareness[id] !== 'unaware';
    // the sentence of a stance's evidence and the sentences beside it (its aim is read there: stanceShown)
    const aroundOf = (evidence) => {
        const deed = String(evidence).replace(/’/g, "'");
        const all = String(prose || ''), at = all.indexOf(String(evidence));
        const parts = all.split(/(?<=[.!?])\s+/);
        let pos = 0, k = -1;
        for (let i = 0; i < parts.length; i++) { if (at >= pos && at < pos + parts[i].length + 1) { k = i; break; } pos += parts[i].length + 1; }
        return (k < 0 ? deed : parts.slice(Math.max(0, k - 1), k + 2).join(' ')).replace(/’/g, "'");
    };
    const helperDeeds = new WeakSet();
    const stanceRefusal = (who, d) => {
        if (!['hostile', 'ally', 'stand_down'].includes(d.kind) || typeof d.evidence !== 'string' || !d.evidence.trim())
            return 'only a fight stance moves the engine\'s attitude (kind hostile, ally or stand_down, with the reply\'s words that show it); how someone regards Alaric – gratitude, trust, liking, offence, a grudge – is regard on the memory of that moment';
        if (!personHere(who)) return `${entityLabel(s, who)}: a fight stance is shown by a person here who has noticed him`;
        if (d.kind === 'ally' && s.party?.members?.[who] && s.party.members[who].mode !== 'left') return `${entityLabel(s, who)} is in his party: the party decides their side`;
        // ENT-143: a threat, a vow or a curse in words is no enmity that may open violence; the reply must show it in
        // what they do (the attack itself stays the hostile delta's)
        // .282 K4 (S11, GPT-281-E11-01/C.2, P1): and what it shows must be that stance: their own deed aimed at him or his
        // side for hostile, a pledge or deed not denied for ally/stand_down (knowledge.js stanceShown); otherwise social
        const side = Object.values(s.party?.members || {}).filter((m) => m.mode !== 'left').map((m) => m.who);
        const shown = stanceShown(s, who, prose, d.evidence, d.kind, side);
        if (!shown.ok) return `${entityLabel(s, who)}: the evidence does not show their own ${d.kind === 'hostile' ? 'hostile deed' : 'stance'} (${shown.why})`;
        // .282 GPT-282-R1: and the stance itself, by the engine's own readers. Hostile: an attack of theirs (envelope.js
        // attackCommitted – a smile, a word, a threat or a raised weapon is none). Ally: their attack on someone else than
        // Alaric, or a pledge in their own first-person words ("I will stand with you", "I won't let them take you", "refuses
        // to let them pass"); a greeting is none. Otherwise it stays social (attitude_social)
        // read in the sentence of the evidence and the sentences beside it, as its aim is (stanceShown): "Bren came over the
        // bar with his cudgel raised. Bren attacks Alaric."
        const e = s.entities[who];
        const labels = [e?.name, e?.known_name, sceneHandle(s, content, who), ...(e?.descriptors || [])].filter((x) => typeof x === 'string' && x.trim());
        const deed = String(d.evidence).replace(/’/g, "'");
        const around = aroundOf(d.evidence);
        // the others here: an attack of theirs on one of them is no attack on him (his side excepted)
        const others = s.scene.present.filter((x) => x !== who && x !== 'pc' && !side.includes(x)).flatMap((x) => [s.entities[x]?.name, sceneHandle(s, content, x)]).filter(Boolean);
        const attacks = labels.length > 0 && attackCommitted(around, null, labels, others);
        if (d.kind === 'hostile' && !attacks)
            return `${entityLabel(s, who)}: the evidence shows no attack of theirs (a look, a word, a threat or a raised weapon is no hostile deed that may open violence)`;
        const fightsForHim = labels.length > 0 && attackCommitted(around, null, labels, []) && !/\b(?:at|on|into|toward|towards)\s+(?:alaric|him)\b/i.test(around);
        if (d.kind==='ally' && fightsForHim) helperDeeds.add(d);
        if (d.kind === 'ally' && !fightsForHim && !STANCE_PLEDGE.test(deed))
            return `${entityLabel(s, who)}: the evidence shows no pledge or deed of theirs on his side (ordinary words are no alliance)`;
        return null;
    };
    const regardRefusal = (holder, r, who) => {
        if (!r || typeof r !== 'object') return { rule: 'regard_value', why: 'regard is {holder, facet, note, evidence}' };
        if (r.toward != null && mapRef(r.toward) !== 'pc') return { rule: 'regard_target', why: 'a regard note is how someone regards Alaric' };
        if (!personHere(holder) || !who.includes(holder)) return { rule: 'regard_holder', why: `${typeof holder === 'string' ? entityLabel(s, holder) : 'the holder'}: a regard note is held by a living person of the memory who is here and has noticed him` };
        const note = typeof r.note === 'string' ? r.note.trim() : '';
        if (!REGARD_FACETS.includes(r.facet) || !note || note.length > 80 || /\d/.test(note) || stripOwned(note, { store: 'note' }).owned.length)
            return { rule: 'regard_value', why: `a facet of ${REGARD_FACETS.join(', ')} and a note of at most 80 characters, without numbers or the engine's state` };
        if (moodOnly(note)) return { rule: 'regard_mood', why: `"${note}" is this moment's mood, not how they regard him since` };
        if (typeof r.evidence === 'string' && flatWords(r.evidence) && playerWords().includes(` ${flatWords(r.evidence)} `)) return { rule: 'regard_player', why: 'the player\'s words are no person\'s regard' };
        const shown = shownBy(s, holder, prose, r.evidence);
        if (!shown.ok) return { rule: 'regard_evidence', why: `${entityLabel(s, holder)}: the evidence does not show their own words or conduct (${shown.why})` };
        if (regarded.has(holder)) return { rule: 'regard_scope', why: `${entityLabel(s, holder)}: one regard note per person and reply` };
        return null;
    };
    let calls = 0;
    const v3 = (report, d) => {
        calls += 1;
        const r = reportToEvents(report, s, content, { msg, prose, idTag: `d${d?.seq ?? 0}${calls > 1 ? `_${calls}` : ''}` });
        r.events.forEach(emit);
        for (const x of r.rejected) reject(d, 'world_rule', x.reason);
        return r;
    };
    // Is a group the target of an active ATTACK/DEFEAT objective? By the kind the objective names, never by the body
    // plan alone (review of 4.1.0: the deer plan's alias "goat" made a flock of sheep the targets of a wild-goat job):
    // the group's species names the objective's creature or the objective names the group's ("giant rats" ~ "rats",
    // "swarm of rats" ~ "rats"), or the objective names the body plan's whole kind ("the vermin in the cellar": rats).
    const hunted = (d, anchor) => Object.values(s.quests).filter((q) => q.status === 'active')
        .flatMap((q) => (q.objectives || []).filter((o) => o.verb === 'ATTACK' || o.verb === 'DEFEAT'))
        .some((o) => namesKind(o.what, d.species, anchor, cPath ? sameKinds(content) : null));
    // Patch 5: a living creature he left at this very place a short while ago (entity.left; the wary span of Patch 4), or,
    // on the open road, in this very reply (the stretch he just walked on from); anywhere else it is gone from his way
    // .281 (ENT-347): never an individual of a Dungeon level that has been renewed since (entity.expired)
    const nearby = (e) => e.kind === 'creature' && statusOf(s, e.id) !== 'dead' && !e.expired && !s.scene.present.includes(e.id) && !!e.left && e.left.at === s.scene.at
        && (e.left.leg ? e.left.turn === s.turn : s.clock.minute - (e.left.minute ?? 0) <= (content.rules.combat?.wary_min ?? 360));
    // User31 .289 Mini-Patch (GPT-U31-02; User31 M150–M152: seven boars of the sounder fled into the scrub, "i run after the
    // ones that scattered" went to a new site "after the scattered boar" and the sow the story called the one that fled
    // was a new boar there, other HP than any of them): his run after creatures that fled him here in this or his last turn
    // (nearby, left at this very place) is no way to a place of its own – the chase is told where he is, and the one the
    // story shows there is one of those that fled (Patch 5 back), as it was. By the words of his way: after / behind / on
    // the trail of / chasing what fled (its kind, or "them", "the ones" when they are of one kind)
    const PURSUIT = /^\s*(?:(?:run(?:ning)?|go(?:ing)?|head(?:ing)?)\s+)?(?:after|behind|chasing|following|pursuing|(?:on\s+)?the\s+(?:trail|tracks?)\s+of)\s+/i;
    const pursued = (name) => {
        const m = PURSUIT.exec(String(name || ''));
        if (!m) return [];
        const rest = String(name).slice(m[0].length).trim();
        const fled = Object.values(s.entities).filter((e) => nearby(e) && !e.left.leg && (e.left.turn ?? -Infinity) >= s.turn - 1);
        const told = fled.filter((e) => namesKind(rest, e.species, content.anchors.get(e.anchor || e.profile?.anchor), cPath ? sameKinds(content) : null));
        if (told.length) return told;
        return /^(?:them|it|the\s+(?:ones?|rest|others|survivors)\b)/i.test(rest) && new Set(fled.map((e) => normText(e.species || ''))).size === 1 ? fled : [];
    };
    // GPT-U31-REST-01 (User31 M152: the sounder that fled were "wild boar", the one the story showed at the end of his chase
    // a "wild boar sow"): those his way in this reply ran after (pursued, madeDestination). Only they may come back under
    // another name of their kind, and only as one of the same population (newEntity, chasedKin); nowhere else is a name
    // matched more loosely than before
    const chased = new Set();
    const kindOk = (d) => !!String(d.name || d.feature || '').trim() && ['obstacle', 'hazard'].includes(d.kind);
    // a ref the V3 rules resolve to a creature that is not here (dead, or left elsewhere)
    const takenRef = (ref) => { const id = makeResolver(s, new Map(), content)(ref); return !!id && s.entities[id]?.kind === 'creature'; };
    const absentRef = (ref) => { const id = makeResolver(s, new Map(), content)(ref); return !!id && s.entities[id]?.kind === 'creature' && !s.scene.present.includes(id); };
    // K8 (pilot 01 B11, .177): a name fact of a person whose value is Alaric's own name (T16: learn with the carter as
    // its subject, "name = Alaric Red") is a mixed-up subject, never their name
    // .279 (K1.2): is this value the person's own name (their name or the name Alaric knows them by)?
    const ownName = (id, o) => { const e = s.entities[id]; const v = normText(String(o || '')); return !!e && !!v && [e.name, e.known_name].filter(Boolean).some((n) => normText(n) === v || normText(n).split(/\s+/)[0] === v); };
    const pcNameOnNpc = (subject, p, o) => {
        if (typeof subject !== 'string' || subject === 'pc' || s.entities[subject]?.kind !== 'npc' || typeof o !== 'string') return false;
        if (!/^(?:name|named|known[ _]?name|true[ _]?name|full[ _]?name)$/i.test(String(p || '').trim())) return false;
        const value = ` ${normText(o)} `;
        const pcName = String(s.entities.pc?.name || '').trim();
        return [pcName, pcName.split(/\s+/)[0]].filter((n) => n.length >= 3).some((n) => value.includes(` ${normText(n)} `));
    };
    const experiencedPerson = id => {
        const profile = npcTemplate(content, 2, 'experienced_adventurer');
        return {template:profile.id, level:encounterHumanLevel(profile, null, `${s.rng.seed}|${id}`)};
    };
    // User30 .289 (A2, C30-08): the groups of people who face him that this reply brought (their members not yet told
    // apart on a line of their own), and the group itself: those already facing him here count among the number told (the
    // leader of this reply, the group named again) unless more of them come (more true); only the rest are new
    // GPT-U30-03 (GPT-Codereview .289: the poachers' line counted the three toll-men of the same reply among its four, and
    // all of them became one group): two group lines of one reply of different kinds are two groups – neither counts the
    // other's members; a line of one of them, with several groups not yet told apart, is one of the group of its kind,
    // else no one the engine can tell apart (group_unclear, nobody new); those who come to join them (more) join the
    // group of their kind when several face him; and at the reply's end each group faces him as its own group (a fight
    // with one is not a fight with the other). One group line, a group named again and the leader stay as before
    const foeGroups = [];
    const foeKind = (x) => normText(singularPerson(String(x || ''))).split(/\s+/).filter(Boolean).at(-1) || null;
    const workKind = (id) => foeKind(truth(s, id, 'occupation')[0]?.o || s.entities[id]?.descriptors?.[0]);
    const UNTOLD = Symbol('untold');
    const groupMember = (d) => {
        const open = foeGroups.filter((x) => x.ids.some((y) => !x.used.has(y)));
        const kind = open.length > 1 ? open.filter((x) => x.kind && x.kind === foeKind(d.role)) : open;
        if (open.length > 1 && kind.length !== 1) return UNTOLD;
        const x = kind[0];
        if (!x) return null;
        const id = x.ids.find((y) => !x.used.has(y));
        x.used.add(id);
        return id;
    };
    // the living members of a group of people here (two or more of them) whose work is the line's ("toll-man")
    const groupMatesHere = (d) => {
        const want = foeKind(d.role);
        if (!want) return [];
        const living = s.scene.present.filter((id) => s.entities[id]?.kind === 'npc' && s.entities[id].group && statusOf(s, id) !== 'dead');
        const sized = living.filter((id) => living.filter((x) => s.entities[x].group === s.entities[id].group).length > 1);
        return sized.filter((id) => workKind(id) === want);
    };
    /** those facing him here, by the group they face him in: a group line of this reply, a group of before, or alone */
    const facingGroups = () => {
        const threats = s.scene.present.filter((id) => id !== 'pc' && s.entities[id]?.kind === 'npc' && statusOf(s, id) !== 'dead'
            && (s.scene.threats || []).includes(id) && !s.party?.members?.[id] && !following(s).some((m) => m.who === id));
        const out = new Map();
        for (const id of threats) {
            const line = foeGroups.findIndex((x) => x.all.includes(id));
            const g = s.entities[id].group;
            const key = line >= 0 ? `line:${line}` : g && threats.filter((x) => s.entities[x].group === g).length > 1 ? `group:${g}` : 'alone';
            out.set(key, [...(out.get(key) || []), id]);
        }
        return out;
    };
    const foeGroup = (d, told) => {
        const want = foeKind(d.role);
        const here = facingGroups();
        const ofKind = (ids) => !!want && ids.some((id) => workKind(id) === want || foeGroups.some((x) => x.kind === want && x.all.includes(id)));
        const clusters = [...here].filter(([k]) => k !== 'alone');
        // those facing him count among the number told as before (the leader of this reply, the group named again),
        // except the members of another group line of this reply (another kind); those who come to join them (more)
        // join the one group here, or with several the group of their kind (none of their kind: a group of their own)
        const facing = d.more === true
            ? (clusters.length <= 1 ? [...here.values()].flat() : clusters.filter(([, ids]) => ofKind(ids)).flatMap(([, ids]) => ids))
            : [...here].filter(([k]) => !k.startsWith('line:') || foeGroups[Number(k.slice(5))].kind === want).flatMap(([, ids]) => ids);
        const n = d.more === true ? told : Math.max(0, told - facing.length);
        const made = n ? newEntity({ ...d, name: null, role: singularPerson(d.role || '') || null, desc: (d.desc || []).map(oneOfGroup), count: n, relevant: true }, 'npc') : [];
        const ids = [...(d.more === true ? [] : facing), ...made];
        if (!ids.length) return;
        refs.set(normText(d.ref), ids[0]);
        if (d.name) refs.set(normText(d.name), ids[0]);
        groups.set(normText(d.ref), ids);
        // (those who come to join them – more – join their group)
        foeGroups.push({ ref: normText(d.ref), kind: want, ids: made, all: [...new Set([...facing, ...made])], used: new Set() });
    };
    // ... and at the reply's end the adversaries it brought (a group's, each one on a line of its own) and those already
    // facing him that a group of it counted face him as one group: a fight with one of them is a fight with all of them
    // (group_combat.js groupJoiners); never one who is no threat, a creature or a member of his party. GPT-U30-03: each
    // group line of the reply its own group; the others it brought join the one group line (as before), or with several
    // the group of their kind, else they face him together as a group of their own
    const foesTogether = () => {
        const living = (id) => s.entities[id]?.kind === 'npc' && s.scene.present.includes(id) && statusOf(s, id) !== 'dead' && !s.party?.members?.[id];
        const loose = [...bornHere].filter((id) => s.entities[id]?.kind === 'npc' && (s.scene.threats || []).includes(id) && !foeGroups.some((x) => x.all.includes(id)));
        const sets = foeGroups.length <= 1 ? [{ ref: foeGroups[0]?.ref, made: foeGroups[0]?.ids || [], ids: [...(foeGroups[0]?.all || []), ...loose] }]
            : foeGroups.map((x) => ({ ref: x.ref, made: x.ids, ids: [...x.all, ...loose.filter((id) => x.kind && workKind(id) === x.kind)] }));
        if (foeGroups.length > 1) {
            const rest = loose.filter((id) => !sets.some((x) => x.ids.includes(id)));
            if (rest.length) sets.push({ ref: null, made: [], ids: rest });
        }
        const taken = new Set(Object.values(s.entities).map((e) => e.group).filter(Boolean));
        const done = new Set();
        for (const set of sets) {
            const foes = [...new Set(set.ids)].filter((id) => living(id) && !done.has(id));
            if (foes.length < 2) continue;
            const base = set.ref || normText(s.entities[foes[0]].descriptors?.[0] || 'adversaries');
            let group = foes.filter((id) => !bornHere.has(id)).map((id) => s.entities[id].group).find(Boolean)
                || set.made.map((id) => s.entities[id]?.group).find(Boolean) || null;
            if (!group) { group = base; for (let n = 2; taken.has(group); n++) group = `${base} ${n}`; }
            taken.add(group);
            for (const id of foes) { done.add(id); if (s.entities[id].group !== group) emit({ t: 'entity.updated', d: { id, set: { group } } }); }
        }
    };
    const newEntity = (d, kind, { slot = null, sightAt = null } = {}) => {
        // Patch 8 (src/v4/living.js): a creature of an encounter the engine placed ahead is that encounter, its slot of
        // this cycle (its ref, else its kind where he went on); one of a slot already resolved (the boss he killed) is
        // not brought back by the story
        // 4.3.0-c.6.6.24 (livetest 21.10.2026: "restless skeleton" on the rat body plan, Bite and pelts): a species the
        // content names by one of its body plan's own words ("skeleton") is that body plan, whatever anchor came with it,
        // unless the given anchor's words name the species too
        // Arch-Paket 3 (§13.4.5): the engine takes every new creature over into its area (population.js takeOver): its
        // habitat is the area of the place of its event (a remote sighting: the place its scene names, else none), its life
        // stage young only when stated; a member of a population there by its species takes the population's species and
        // body plan. The report names no population, and nothing of this refuses a creature
        let takeover = null;
        // User30 .289 (A4, C30-03): one of a group the story names by its collective word is of the kind ("boar sounder":
        // boars of the orchard's population, never four "boar sounders" of none); the group keeps its ref
        let kin = false;
        if (kind === 'creature') {
            if (cPath && rulesetOf(s) >= 2) {
                const one = memberSpecies(content, d.species);
                if (one !== d.species) d = { ...d, species: one };
            }
            const named = d.present === false && d.scene != null && d.scene !== 'here' ? placeKey(s, d.scene, content) : null;
            // User30 .289 (B2, C30-05): others of the kind of one he met here who are out of sight now (the survivors of the
            // band that fled into the scrub) belong to this area as it does: its population, where they may be found again
            kin = cPath && rulesetOf(s) >= 2 && d.present === false && !named && Object.values(s.entities).some((e) => e.kind === 'creature'
                && s.scene.present.includes(e.id) && (e.anchor || e.profile?.anchor) === d.anchor && sameSpecies(e.species || '', d.species || ''));
            takeover = takeOver(s, d.present === false ? (s.places[named] ? named : kin ? s.scene.at : null) : s.scene.at, d, cPath && rulesetOf(s) >= 2 ? content : null);
            // a separately established exceptional adult (individual_rank) is of no population: its own Rank's level below
            if (d.individual_rank && d.count === 1 && takeover.life_stage === 'adult' && cPath && rulesetOf(s) >= 2) takeover = { ...takeover, population: null };
            const anchor = takeover.population ? content.anchors.get(takeover.population.anchor)
                : (cPath && rulesetOf(s) >= 2) || d.species ? speciesAnchor(content, d.species, d.anchor) : null;
            // a member by its family (N1 B) keeps the name the story gave it ("gray wolf" of the wolves)
            if (takeover.population && takeover.population.by !== 'family') d = { ...d, species: takeover.population.species };
            if (anchor) d = { ...d, anchor: anchor.id };
        }
        // GPT-U31-REST-01: one he chased a moment ago (chased) is of the kind the story names when it is taken over as a
        // member of that very population by its family ("wild boar sow" of the "wild boar"): never one of another
        // population, a dead one (leftHere, nearby) or one the story calls another (more true: both paths below skip it)
        const chasedKin = (e) => chased.has(e.id) && takeover?.population?.by === 'family' && populationOf(s, e)?.key === takeover.population.key;
        const kindOf = (e) => normText(e.species || '') === normText(d.species || '') || chasedKin(e);
        let hit = slot;
        if (cPath && kind === 'creature' && !hit) {
            // An earlier arrival/classification in this reply may have reached a fresh Dungeon.
            // Fix its population before slot matching or combat materialisation, including at its gate.
            const dungeon = trueDungeonOf(s, s.scene.at);
            if (rulesetOf(s) >= 2 && dungeon && !livingOf(s, dungeon)) {
                const previousStep = step;
                step = { kind: 'engine' };
                for (const e of establishEvents(s, content, dungeon)) emit(e);
                step = previousStep;
            }
            const dead = resolvedSlotNamed(s, d);
            if (dead) {
                reject(d, 'dungeon_slot', `${dead.slot.name || dead.slot.species} of this cycle is already defeated; it stays so until the Dungeon renews`);
                const fix = `${dead.slot.name ? dead.slot.name : `The ${dead.slot.species}s`} of level ${dead.floor} ${dead.slot.count > 1 ? 'are' : 'is'} defeated (the engine's); nothing takes ${dead.slot.count > 1 ? 'their' : 'its'} place until the Dungeon renews.`;
                if (!corrections.includes(fix)) corrections.push(fix);
                return [];
            }
            hit = slotForNew(s, content, d, s.scene.at, prose);
            // Arch-P3/4 fix (§13.7.3, §13.8 witnessedOccupants): the individuals of a met encounter of this level that his
            // arrival already brought back here (living.js witnessedOccupants) are what the story shows by their kind, the
            // same individuals with their HP (slotForNew reads only those not here yet); never new ones beside them
            const root = !hit && dungeon && d.present !== false && d.more !== true && d.threat !== false && livingOf(s, dungeon) ? dungeon : null;
            if (root) {
                const floor = floorAt(s, s.scene.at);
                const open = (s.dungeons[root].run.floors[floor]?.slots || [])
                    .filter((sl) => slotMet(sl) && !resolved(s, sl) && (sl.anchor === d.anchor || (!!d.species && normText(sl.species) === normText(d.species))))
                    .map((sl) => ({ sl, ids: sl.entities.filter((id) => s.scene.present.includes(id) && statusOf(s, id) !== 'dead' && !s.entities[id]?.expired) }))
                    .filter((o) => o.ids.length);
                const named = open.filter((o) => normText(d.ref) === normText(o.sl.ref) || (o.sl.name && normText(d.ref) === normText(o.sl.name)));
                const one = named.length === 1 ? named[0] : open.length === 1 ? open[0] : null;
                if (one) hit = { root, floor, slot: one.sl, existing: true, ids: one.ids };
            }
        }
        if (hit?.existing) {
            // .281 (ENT-346): by its roster at this place (hit.ids), else the whole encounter's
            const ids = (hit.ids || hit.slot.entities).filter(id => {
                const foe=s.entities[id];
                return foe && foe.status !== 'dead' && !foe.fled && !foe.surrendered_to;
            });
            if (d.present === false) {
                for (const id of ids) namedHere.add(id);
                if (ids.length) refs.set(normText(d.ref), ids[0]);
                if (ids.length > 1) groups.set(normText(d.ref), ids);
                return ids;
            }
            const here = ids.filter((id) => {
                if (s.scene.present.includes(id)) return true; // an explicit enter/arrival already moved it
                const e = s.entities[id];
                const at = e.left?.at || e.at || hit.slot.at;
                const meetingReserved = !sightAt && !hit.slot.at && e.sight_at === hit.root && aheadSlot(hit);
                if (at && at !== (sightAt || s.scene.at) && !meetingReserved) {
                    reject(d, 'dungeon_presence', `${id} remains at ${at || 'its last known room'}; a story reference alone does not move it`);
                    const fix = `${entityLabel(s, id)} was not brought into this room. It remains at its last booked location unless an actual entrance or arrival establishes its movement.`;
                    if (!corrections.includes(fix)) corrections.push(fix);
                    return false;
                }
                emit({ t: 'scene.entered', d: { id, band: d.band || 'MEDIUM' } });
                return true;
            });
            if (here.length) {
                if (!sightAt && !hit.slot.at) {
                    grant('dungeon.slot');
                    emit({ t:'dungeon.slot', d:{id:hit.root, ...instanceOf(s.dungeons[hit.root], hit.floor), floor:hit.floor, slot:hit.slot.id, set:{at:s.scene.at, met_turn:s.turn}} });
                }
                for (const id of here) {
                    if (s.entities[id].sight_at && !sightAt) emit({ t:'entity.updated', d:{id, set:{sight_at:null,at:s.scene.at,left:null}} });
                    namedHere.add(id);
                }
                for (const id of here) materialise(s, content, dice, emit, id);
                refs.set(normText(d.ref), here[0]);
                if (here.length > 1) groups.set(normText(d.ref), here);
                comesUnseen(d, here);
            }
            return here;
        }
        if (cPath && kind === 'creature' && !hit) {
            // Patch 8.4.1 (live 22.10.2026 05:43, turn 16: a search's SUCCESS on level 1 of the Old Crown Catacombs, a
            // "robed waiting thing" the reply brought that was no encounter of the level; its fight gave 13 XP and level
            // 2): inside a Living Dungeon only the engine adds the foes (its encounters, placed ahead and filled here). A
            // creature the reply brings there that fills none is no foe of the world: no entity, so no fight, no XP, no
            // loot and no progress. One the story shows as no foe (threat: false: a bat, rats in the dust) stays a
            // creature as before, and so does every creature outside a Living Dungeon.
            const root = !hit && d.threat !== false ? trueDungeonOf(s, s.scene.at) : null;
            // 4.3.0-c.6.6.53 (live 23.10.2026 20:56: the entry not read, three goblins of the Mossback Warrens the next
            // reply brought before its gate were booked at Level 5, outside its encounters): at its root too, a creature
            // of the Dungeon's own kinds (its slots' anchors and species) is none of the world's; any other stays
            if (root && (rulesetOf(s) >= 2 || livingBefore.has(root)) && livingOf(s, root) && (insideOf(s, root) || (s.scene.at === root && dungeonKind(livingOf(s, root), d)))) {
                const name = s.places[root]?.name || root;
                excludedFoes.push({ ref: d.ref, species: d.species, count: d.count });
                reject(d, 'dungeon_foe', `only the engine adds the foes of ${name}: ${d.species || d.ref} is no encounter of this level`);
                const fix = `The ${d.species || d.ref} of the last reply is no foe here: in ${name} only the engine adds foes (its DUNGEON lines). It is not there as one: nothing of it acts, attacks or can be fought. Its imagined keys add no gate requirement; use the existing Dungeon seal and booked objects.`;
                if (!corrections.includes(fix)) corrections.push(fix);
                return [];
            }
        }
        if (hit) d = { ...d, ref: hit.slot.ref, species: hit.slot.species, anchor: hit.slot.anchor, count: hit.slot.count, stronger: null, more: true, ...(hit.slot.roster ? {armed:null,threat:true,life_stage:"adult"} : {}) };
        // A large group of skittish animals (their body-plan's temperament: a flock, a herd, a flight of birds) that nobody
        // set on Alaric is the scene's background, one fact, not a dozen combat profiles (live 30.09.2026: twelve penned
        // sheep). A pack of aggressive, defensive or cautious creatures stays individual, whatever its size, and so do
        // the animals an active contract is to attack or defeat (the rats of a cellar job); one animal singled out later
        // is a creature.new of its own.
        const anchor = kind === 'creature' ? content.anchors.get(d.anchor) : null;
        // 4.3.0-c.6.6.24: on the planner path a background group is one the reply shows as no foe (threat: false), not one
        // of a "skittish" body plan
        const background = cPath ? d.threat === false : anchor?.temperament === 'skittish';
        if (!hit && background && d.count > 4 && !hunted(d, anchor) && !s.encounter && !hostileRefs.has(normText(d.ref))) {
            setFactEvents(s, { s: s.scene.at, p: 'background_fauna', o: `${d.count} ${d.species}`, source: { kind: 'narration', msg }, importance: 0.3 }).forEach(emit);
            return [];
        }
        // One animal of a kind that left this area alive, and no other of its kind: the story shows it coming back, not
        // a second one (live 30.09.2026 14:56: the big bog strider withdrew into the reeds and returned as "Bog
        // Strider D" while the first stayed alive in the state). Two or more such animals stay a question for the story.
        // Patch 5 (review of c.6.6.13): "this area" is the very place it was left at (entity.left), never the settlement or
        // realm it shares with another place (the wolf of one cave is not the wolf of the next cave in Duskreach); at a
        // place of its own it is still there later (Patch 4: the quarry wolf after hours), on the open road only nearby
        // Mechanikrunde T5 (ENT-424): the stop on the way may lie in an area now (the Umland he set out in): one left there on
        // a stretch of his way (left.leg: a further leg from that same stop) is as on the open road, only nearby
        const leftHere = (e) => e.kind === 'creature' && statusOf(s, e.id) !== 'dead' && !e.expired && !s.scene.present.includes(e.id) && e.left?.at === s.scene.at
            && (s.places[s.scene.at]?.kind === 'realm' || e.left?.leg ? nearby(e) : true);
        // Patch 6 (the Patch 5 edge): "another one" (more true) is never the one he left here
        if (kind === 'creature' && (d.count || 1) === 1 && d.present !== false && d.more !== true) {
            const same = Object.values(s.entities).filter((e) => leftHere(e)
                && kindOf(e) && (e.anchor || e.profile?.anchor) === d.anchor);
            // a stronger one than the ordinary one that left, whose numbers are fixed, is another individual (review of
            // 4.1.5: the returning path skipped the variation); one not yet fixed is this one, shown stronger now
            const other = same.length === 1 && d.stronger === true && same[0].variation !== 'strong' && !!same[0].profile;
            if (same.length === 1 && !other) {
                emit({ t: 'scene.entered', d: { id: same[0].id, band: d.band || 'MEDIUM' } });
                refs.set(normText(d.ref), same[0].id);
                if (d.stronger === true && same[0].variation !== 'strong') emit({ t: 'entity.updated', d: { id: same[0].id, set: { variation: 'strong' } } });
                if (!same[0].profile) materialise(s, content, dice, emit, same[0].id);
                namedHere.add(same[0].id);
                return [same[0].id];
            }
        }
        const before = new Set(Object.keys(s.entities));
        const entries = [];
        // (User30 .289 A2: a group of people who face him – foeGroup – is as many persons as it counts)
        const count = hit ? hit.slot.count : kind === 'creature' || (kind === 'npc' && d.count > 1) ? Math.max(1, Math.min(12, d.count || 1)) : 1;
        // Patch 4 (live 18.10.2026: the quarry wolves, named again as a group of four, would have been four more): the
        // creatures of this kind already here are the ones the reply names again, the same individuals with their HP,
        // places and letters; only those beyond them are new. One that joins a running fight (hostile in this reply)
        // is a new one, and so is a stronger individual among ordinary ones, and so are those another entry of this same
        // reply introduced (the strider by the mound and the two flankers of one reply are three, live 30.09.2026)
        const anchorOf = (e) => e.anchor || e.profile?.anchor;
        const here = kind === 'creature' && d.present !== false && !(s.encounter && hostileRefs.has(normText(d.ref)))
            ? s.scene.present.filter((id) => {
                const e = s.entities[id];
                // the same kind by the same name: "a big boar" among wild boars is another animal (4.1.5)
                return e?.kind === 'creature' && !namedHere.has(id) && statusOf(s, id) !== 'dead' && anchorOf(e) === d.anchor && normText(e.species || '') === normText(d.species || '');
            }) : [];
        // review of c.6.6.12: which of them the reply means is the extractor's to say, never the engine's guess by kind. A
        // group here is named by its ref (the catalog's "group ..."): with more false or null those are that group named
        // again (only the ones beyond them are new), with more true they are newcomers who join it. Under any other ref:
        // more true is a group of their own; more false is those here only when they are one group (two packs of wolves:
        // which?); null is unclear. Unclear: nothing is merged, picked or doubled, the story is told
        const own = here.filter((id) => s.entities[id].group === normText(d.ref));
        const sets = new Set(here.map((id) => s.entities[id].group || id));
        const unclear = here.length && !own.length && (d.more === false ? sets.size > 1 : d.more !== true);
        if (unclear) {
            const which = d.more === false ? 'which of the groups here they are' : 'whether they are those already here or others';
            reject(d, 'group_unclear', `${count} ${d.species}: the reply does not say ${which} (a group's ref, or more)`);
            const correction = `The engine holds ${here.map((id) => sceneHandle(s, content, id)).join(', ')} here; the ${count > 1 ? `${count} ` : ''}${d.species} of the last reply ${count > 1 ? 'were' : 'was'} not added: it could not tell ${which}. If others came, the story shows them arriving; if not, it names those here.`;
            if (!corrections.includes(correction)) corrections.push(correction);
            return [];
        }
        // Patch 5: none of this kind here, but a group of it he left at this very place a short while ago (nearby): the
        // story showing that kind here again means them, hurt as they were, never unhurt copies; only those beyond them
        // are new. Fewer than they are, or two groups of them: which is the story's to say, nothing is picked
        let back = kind === 'creature' && !here.length && d.present !== false && d.more !== true && !(s.encounter && hostileRefs.has(normText(d.ref)))
            ? Object.values(s.entities).filter((e) => nearby(e) && anchorOf(e) === d.anchor && kindOf(e)).map((e) => e.id) : [];
        // Nutzertest N4 BACK-01 (D5, N3-W-42004 #47): two yearlings had fled him at the orchard; after his search the story
        // showed one grown boar standing its ground. Fewer than were left here was "the reply does not say which": the boar was
        // not added, and his four attacks on it found no target ("not a valid target in the active scene"). D5: reuse what
        // exists, no precautionary refusal for every thinkable model error. Fewer than were left here are among them, hurt as
        // they were (never unhurt copies): a whole group of just that many first (two groups are not mixed), else in order.
        // As many or more: all of them, only those beyond them are new (as before)
        if (back.length > count) {
            // GPT-U31-02 (User31 M152: "a grown sow, the one that fled"): fewer than were left here are of the life stage the
            // story gives them (adult unless it says young) where enough of that stage fled; else as before (BACK-01)
            const fit = back.filter((id) => lifeStageOf(s.entities[id]) === (d.life_stage === 'young' ? 'young' : 'adult'));
            if (fit.length >= count) back = fit;
        }
        if (back.length > count) {
            const groups = new Map();
            for (const id of back) groups.set(s.entities[id].group || id, [...(groups.get(s.entities[id].group || id) || []), id]);
            back = [...groups.values()].find((ids) => ids.length === count) || back.slice(0, count);
        }
        const pool = own.length ? (d.more === true ? [] : own) : here.length ? (d.more === false ? here : []) : back;
        const again = d.stronger === true && !pool.some((id) => s.entities[id].variation === 'strong') ? [] : pool.slice(0, count);
        // .277 (User21 R2-06): one group may stand spread over the bands (the ghoul on the spoil-heap at SHORT, the one in the
        // trench at MEDIUM): bands gives each individual's own distance, in order (one per individual, else all at band)
        const spread = kind === 'creature' && Array.isArray(d.bands) && d.bands.length === count && count > 1
            && d.bands.every((b) => ['ENGAGED', 'SHORT', 'MEDIUM', 'LONG'].includes(b)) ? d.bands : null;
        // U28-03 (User28 T20, the quartz ooze): a new creature the reply shows here gave no distance (no band, no position
        // line yet) and stood in the scene without one, so no attack, area or step could reach it. Like one returning here
        // (below) and like the fight's own default, it stands at MEDIUM; a told band or a position line of this reply
        // still sets its distance. Never for one not here, one only heard (unseen) or one sighted across a threshold
        const unplaced = kind === 'creature' && d.present !== false && d.unseen !== true && !sightAt ? 'MEDIUM' : undefined;
        const bandOf = (i) => spread?.[i - 1] || d.band || undefined;
        again.forEach((id, k) => { if (!s.scene.present.includes(id)) emit({ t: 'scene.entered', d: { id, band: bandOf(k + 1) || 'MEDIUM' } }); });
        for (let i = again.length + 1; i <= count; i++) {
            // a newcomer to a group here is one animal of it, numbered after its members ("cre.quarry_pack 5"), never the
            // group's own ref (that would be the whole pack held as one creature, src/delta.js isGroupCreature)
            let ref = own.length ? `${d.ref} ${own.length + i - again.length}` : count > 1 ? `${d.ref} ${i}` : d.ref;
            // Patch 5: a newcomer's ref is its own, never one an earlier creature of that name had (a dead wolf of the
            // last pack, one left far behind): the V3 rules would take it for that one, and the newcomer would be lost
            // Patch 7.2B (live Glimmerdeep: the twelfth beetle of a swarm of eleven living, one dead, was numbered 12, the ref
            // of beetle L, and taken for it): a ref the engine numbers for a newcomer names no creature that exists at all
            const numbered = own.length > 0 || count > 1;
            for (let n = count + 1; kind === 'creature' && n < count + 64 && (entries.some((x) => normText(x.ref) === normText(ref)) || (numbered ? takenRef(ref) : absentRef(ref))); n++) ref = `${d.ref} ${n}`;
            const member=hit?.slot.roster?.[i-1];
            entries.push(kind === 'npc'
                ? { ref, kind: 'npc', name: d.name || undefined, anonymous: !d.name, desc: [...(d.role ? [d.role] : []), ...(d.desc || [])], traits: (d.desc || []).join(', '), band: d.band || undefined, ...(d.newcomer ? { newcomer: true } : {}) }
                : { ref, present: d.present !== false, kind: 'creature', name: undefined, species: member?.species || d.species, anchor: member?.anchor || d.anchor, desc: sightAt ? [d.desc[i-1]] : member ? [member.species] : spread && d.desc?.length === count ? [d.desc[i - 1]] : d.desc || [], band: member?.band || bandOf(i) || unplaced });
        }
        const joins = kind === 'creature' && d.present !== false && s.encounter && hostileRefs.has(normText(d.ref));
        if (joins) grant('envelope.fight'); // introduced by this reply: an ambush or a reinforcement is the world's move
        const r = entries.length ? v3({ new: entries, ...(joins ? { combat: entries.map((e) => ({ by: e.ref })) } : {}) }, d) : { events: [], accepted: [] };
        if (joins) joinedByNew.add(normText(d.ref));
        const created = r.events.filter((e) => e.t === 'entity.created').map((e) => e.d.entity.id).filter((id) => !before.has(id));
        if (d.present !== false) for (const id of created) bornHere.add(id);
        // Arch-Paket 2 (§13.5): a person of a place-bound role belongs to the place they were met at
        const home = kind === 'npc' && d.present !== false ? homeFor(d.role, s.scene.at) : null;
        if (home) for (const id of created) emit({ t: 'entity.updated', d: { id, set: { home } } });
        if (d.present !== false) comesUnseen(d, created);
        const known = r.accepted.map((a) => /^known (\S+) \(not duplicated\)$/.exec(a)?.[1]).filter(Boolean);
        const ids = [...again, ...created, ...known];
        // Arch-Paket 3 (§13.4.5): the habitat and life stage the engine took it over with (takeOver), fixed with the
        // individual and independent of its level; an exceptional individual of no population here its own Rank's level
        const ruled = cPath && rulesetOf(s) >= 2;
        if (ruled && takeover && d.individual_rank && !takeover.population && d.count === 1 && takeover.life_stage === 'adult'
            && !hit && !trueDungeonOf(s, s.scene.at)) {
            const band = content.rules.ranks.bands.find(b => b.rank === d.individual_rank);
            if (band) for (const id of created) {
                const level = encounterHumanLevel({level:band}, null, `${s.rng.seed}|${id}`);
                emit({t:'entity.updated', d:{id, set:{level}}});
            }
        }
        // User30 .289 (C30-25): a group the story shows of mixed ages (two young pigs and two grown sows) is booked by its ages,
        // read from the group's own description (domain.js youngInGroup); its young never take the grown ones' window or count
        const young = ruled && takeover?.life_stage === 'adult' && created.length === count ? youngInGroup(content, d.desc, count) : null;
        const stageOf = (k) => (young && (young.first ? k < young.n : k >= count - young.n) ? 'young' : takeover.life_stage);
        if (takeover) created.forEach((id, k) => emit({ t: 'entity.updated', d: { id, set: { habitat: takeover.habitat, ...(ruled ? { life_stage: stageOf(k) } : {}),
            ...(takeover.population?.by === 'family' ? { population: takeover.population.key } : {}) } } }));
        // B2 (C30-05): those out of sight of a kind met here were left here (Patch 5's nearby: met again as they were)
        if (kin && takeover?.habitat) for (const id of created) emit({ t: 'entity.updated', d: { id, set: { left: { at: s.scene.at, minute: s.clock.minute, turn: s.turn, leg: false } } } });
        // the members of a group keep its name (the ref the story gave them), so a later "the quarry pack" means them; one
        // that joins those already here joins their group (review of c.6.6.12: the fifth wolf under the ref "wolves" is
        // of the quarry pack); a group of others never takes the name of a group already here
        // a newcomer named under a group's ref joins that group (the fifth wolf of "cre.quarry_pack", count 1, more true)
        const joined = own.length ? [normText(d.ref)] : [...new Set(again.map((id) => s.entities[id].group).filter(Boolean))];
        const taken = new Set(Object.values(s.entities).map((e) => e.group).filter(Boolean));
        let name = normText(d.ref);
        // Patch 5: nor the name of a group met before elsewhere (the dead pack of the last stretch of road)
        if (d.more === true || !joined.length) for (let n = 2; taken.has(name); n++) name = `${normText(d.ref)} ${n}`;
        const group = joined.length === 1 ? joined[0] : name;
        if (count > 1 || joined.length === 1) for (const id of [...again.filter((x) => !s.entities[x].group), ...created]) emit({ t: 'entity.updated', d: { id, set: { group } } });
        // the group's ref in this reply (a hostile after it) is the whole group here, its newcomers with it
        if (own.length) groups.set(normText(d.ref), s.scene.present.filter((id) => s.entities[id]?.group === group && statusOf(s, id) !== 'dead'));
        if (ids.length) refs.set(normText(d.ref), ids[0]);
        // Scene relevance is ephemeral; an important person is not automatically an enemy.
        // The NPC identity persists, but relevance and explicit threat expire when the scene ends.
        // (User30 .289 A2: one who stands against him here – threat true – matters to his decision now as well)
        if (cPath && kind === 'npc' && d.present !== false && (d.relevant === true || d.threat === true)) {
            for (const id of ids) emit({ t: 'scene.tactical', d: { id, relevant: true, threat: d.threat === true } });
        }
        if (d.name && ids.length) refs.set(normText(d.name), ids[0]);
        if (count > 1 && !own.length) groups.set(normText(d.ref), ids);
        // who the person is shows on their card (occupation), as text: the V3 fact rule would read "Guild clerk" as a
        // reference to the clerk himself
        if (kind === 'npc' && d.role && created.length && !truth(s, created[0], 'occupation').length) occupation(created[0], d.role);
        // Handel Stufe 1.1 (Fachplan Handel 11 §7.2; delta-2.4-trade): das typisierte Gewerbe einer neuen Person, einmal
        // gemeldet; tradeOf (counter.js) liest es vor Rolle, Ort und Mustern
        if (kind === 'npc' && created.length && ['smith', 'armor', 'arcane', 'herbs', 'loot', 'goods'].includes(d.trade) && !s.entities[created[0]]?.trade)
            emit({ t: 'entity.updated', d: { id: created[0], set: { trade: d.trade } } });
        // Patch 9A.1: the weapon a new person holds ready (person.new armed), as their fact; their sheet takes it when it is
        // first built (src/engine.js rulesetTwoPerson). A legacy campaign keeps no such fact
        if (kind === 'npc' && d.individual_rank === 'E' && rulesetOf(s) >= 2) {
            for (const id of created) emit({t:'entity.updated', d:{id, set:experiencedPerson(id)}});
        }
        if (kind === 'npc' && created.length) {
            armedFact(created[0], d.armed);
            if (d.individual_rank === 'E' && rulesetOf(s) >= 2) {
                grant('npc.signature');
                materialise(s, content, dice, emit, created[0]);
            }
        }
        if (kind === 'npc' && pulse?.open && pulse.kind === 'danger' && d.present !== false && rulesetOf(s) >= 2) {
            const area = encounterArea(s,s.scene.at);
            for (const id of created) {
                const e = s.entities[id];
                const template = npcTemplate(content,2,e.template);
                if (template?.id !== 'bandit' && !(d.threat && template?.training === 'trained')) continue;
                const level = encounterHumanLevel(template,area?.encounter_levels,`${s.rng.seed}|${s.scene.at}|${id}`);
                if (!e.level && level) emit({t:'entity.updated',d:{id,set:{level}}});
            }
        }
        // an individual the story establishes as bigger or stronger than ordinary ones of its kind (creature.new stronger):
        // the individual variation of Content #7, fixed with its profile (live run 30.09.2026 22:41: the big boar had the
        // numbers of a common one); the name it goes by decides nothing
        if (kind === 'creature' && d.stronger === true) for (const id of created) emit({ t: 'entity.updated', d: { id, set: { variation: 'strong' } } });
        // Monster A2 (.186, K3): the weapon this report states for a humanoid creature – the whole report's, it holds only
        // when the reply shows it for every one of them (the contract); its profile takes it when it is fixed below
        // (src/engine.js creatureGear). Another kind's weapon words are ignored (no loadout)
        const armed = kind === 'creature' && typeof d.armed === 'string' && d.armed.trim() ? d.armed.trim().slice(0, 80) : null;
        if (armed) for (const id of created) if (content.monsters?.loot?.anchors?.[s.entities[id]?.anchor]?.humanoid) emit({ t: 'entity.updated', d: { id, set: { armed } } });
        // Prototype C (4.3.0-c.6.6.2): a creature the story shows as no foe (the packhorse, a goat, a pet) is no part of the
        // field an area attack is thrown into; a deliberate attack on it still makes it the target (scene_handles.js)
        if (cPath && kind === 'creature' && d.threat === false) for (const id of created) emit({ t: 'entity.updated', d: { id, set: { threat: false } } });
        // Gameplay visibility: once an actual creature is visibly present, lock its deterministic profile immediately.
        // This gives the player a canonical target handle + HP + Range before deciding whether to attack; Initiative still waits for Combat START.
        if (hit && created.length) {
            if (sightAt) for (const id of created) emit({t:'entity.updated',d:{id,set:{sight_at:sightAt,at:sightAt}}});
            grant('dungeon.slot');
            for (const e of slotEntityEvents(s, content, hit, created, sightAt || d.present === false ? null : s.scene.at)) emit(e);
            if (d.present !== false && aheadSlot(hit)) for (const id of created) aheadBorn.add(id);
        }
        if (kind === 'creature' && d.present !== false) for (const id of ids) materialise(s, content, dice, emit, id);
        for (const id of ids) namedHere.add(id);
        return ids;
    };

    // Arch-Paket 3 (§13.4.1–13.4.3): his ways arrive by default. Every authorized way of the message that the GO handler did
    // not already book (coupled travel, go.booked) arrives here, in the order of the message, before the reply's deltas:
    // what the reply tells without a place of its own is told where his ways took him. Exceptions: the PULSE halt decided at
    // authorization (his stop on the road, booked here), the report's halt (he is on the way to it), a way to a place not known
    // yet (no engine arrival: inside his settlement or area it resolves; outside he is on the way to find it), a way the
    // Dungeon's own rules turn back (its gate, a seal, a way he does not know). A missing halt is the report's slip: the
    // arrival stands (V). No arrival evidence, endpoint or chronology is read.
    let transit = null; // the engine's point on the way where a halt left him: no arrival, goal or turn-in there
    const goSteps = (auth.gos || []).length ? stepsOf(s, auth.gos) : [];
    const startOf = (i) => (i > 0 && typeof auth.gos[i - 1]?.to === 'string' && s.places[auth.gos[i - 1].to] ? auth.gos[i - 1].to : startAt);
    const outOnLand = (g, i) => !['local', 'within'].includes(g.mode) && !(dungeonOf(s, startOf(i)) && dungeonOf(s, startOf(i)) === g.enter?.dungeon);
    // .281 (GPT-280-01): the one leg PULSE decided a window for (the halted step, else the step of the decided window, else the
    // first step out on the land), its realm road and the extractor's "with" of that step (the halt's group)
    leg = (() => {
        const halted = goSteps.findIndex((g) => g.halt === 'road');
        const decided = pulse?.exposure === 'travel' && Number.isInteger(pulse.leg) ? (auth.gos || []).findIndex((g) => (g.seq ?? 0) === pulse.leg) : -1;
        const index = halted >= 0 ? halted : decided >= 0 ? decided : goSteps.findIndex(outOnLand);
        const go = index >= 0 ? auth.gos[index] : null;
        const start = index >= 0 ? startOf(index) : startAt;
        const window = index >= 0 && outOnLand(goSteps[index], index) && explicitTravel && pulse?.exposure === 'travel' && pulse.open === true ? realmOf(s, start) : null;
        const said = go ? expected[String(go.seq)]?.with : null;
        return {
            index, go, seq: go?.seq ?? 0, start, to: go?.to ?? null,
            toward: go ? go.journey || go.name || go.newName || 'the destination' : null,
            with: Array.isArray(said) ? said : [],
            halted: go?.halt === 'road', window, halt: !!window && pulse.halt === true,
            booked: { stop: null }, // the place the halt stopped him at
        };
    })();
    // §13.4.1 (b): the report's halt – the step it names (its PLAYER ACTION number), else the first open way of the message
    const halts = (answer.deltas || []).filter((d) => d?.type === 'halt');
    const openWays = (auth.gos || []).filter((g) => !g.booked && g.halt !== 'road');
    const haltWay = (h) => (Number.isInteger(h.step) ? (auth.gos || []).find((g) => g.seq === h.step) || null : openWays[0] || (auth.gos || []).filter((g) => g.booked).at(-1) || null);
    const reportHalt = halts.map((h) => ({ h, g: haltWay(h) })).filter((x) => x.g && !x.g.booked && x.g.halt !== 'road').sort((a, b) => a.g.seq - b.g.seq)[0] || null;
    // §13.4.2: a halt of a way the engine already booked with the steps at its end is no halt: the reply contradicts a fact
    const contradicted = halts.map((h) => haltWay(h)).filter((g) => g?.booked);
    for (const g of [...new Set(contradicted)]) {
        const name = g.name || placeName(s, g.to);
        system.push(`COUPLED TRAVEL — the reply tells he did not reach ${name}, but ${name} was reached and the steps there were booked before the story; swipe to retell.`);
        moves.coupled_contradiction = (moves.coupled_contradiction || 0) + 1;
    }
    /**
     * The engine's point on the way of way `g`: the realm road of where he sets out from (a way out of his settlement or out on
     * the land); a way that stays in his settlement or Dungeon stops where he is. Who goes with him: the way's own charge and the
     * report's "with" of it, whoever joins him in this reply by the party's own rules, its followers unless he goes alone.
     */
    const bookOnTheWay = (g, said = [], { halt = true, minutes = 0, setOut = false, land = null } = {}) => {
        if (s.encounter) return false;
        const start = s.scene.at;
        // Mechanikrunde T5 (ENT-424, §12.6): his stop on the way (a halt: PULSE's, the report's) lies in the area he sets out
        // in (a settlement's Umland, the area he stands in, the area of a Dungeon he leaves), on the realm's road only where
        // he sets out in none; until then always on the realm. A way on to find a place far out on the land is no halt: it
        // stays on the realm's road
        const openArea = (id) => {
            const dun = trueDungeonOf(s, id);
            const h = habitatOf(s, dun ? s.places[dun]?.parent : id);
            return h && !trueDungeonOf(s, h) && ['region', 'wilderness'].includes(s.places[h]?.kind) ? h : null;
        };
        // (an area that is itself a goal of his ways is no stop short of it: the realm's road as before; a way to the realm
        // itself has no stop short of it at all, as before)
        const realm = land || realmOf(s, start), goals = new Set((auth.gos || []).map((x) => x.to)), area = openArea(start);
        const site=g.halt==='road' && pulse?.leg===g.seq && pulse.road?.site.at;
        // Never attribute a distant encounter to the starting town's
        // population. Use the existing anonymous realm road if no known
        // habitat can host it. Scripted and legacy stops retain T5.
        const road = site && isArea(s,site) && !goals.has(site) && (!land || realmOf(s,site)===land) ? site
            : land && land!==realmOf(s,start) ? land
            : g.halt==='road' && pulse?.road && realm ? realm
            : halt && !goals.has(realm) && area && !goals.has(area) ? area : realm;
        // Arch-P3/4 fix (§13.4.1, §13.4.3): a way that stays in his settlement, his area or the Dungeon he is at (a known place
        // of it, a place not known yet nearby, a part of that Dungeon from its gate) and, but for PULSE's stop out on the road,
        // any way out of a Dungeon he is inside stops where he is: never on the realm road, never past rooms (and their traps)
        // he did not reach. A find from his settlement whose way the reply tells beyond the turn's ordinary frame went out on
        // the land (Patch 5: "follow the northern road until I find a village"); so did one from a place out on the land of no
        // area that was no search within where he stood (E198: from the smith's yard toward the Warrens). A find is nearby
        // where its authorization found it so (go.nearby); a way without that verdict (an older ruleset or record) is, unless
        // it names a place he knows outside his town (fix150: "the Mossback Warrens" from the inn is a journey)
        const dun = dungeonOf(s, start);
        const outOfTown = !!settlementOf(s, start) && !dun && minutes > content.rules.time.default_cap_min;
        const sought = typeof g.to === 'string' ? null : knownByName(s, String(g.newName || g.name || '').replace(/^(?:the|a|an)\s+/i, ''), s.places[start]?.realm || s.scene.location);
        const nearby = g.nearby ?? (findsNearby(g) && !(sought && settlementOf(s, sought.id) !== settlementOf(s, start)));
        const nearLocal = !!nearby && (!!g.within || (!!settlementOf(s, start) && !outOfTown) || lineage(s, start).some((id) => isArea(s, id)));
        const local = (typeof g.to === 'string' && !!s.places[g.to] && ((!!settlementOf(s, start) && sameSettlement(s, g.to, start))
            || (!!dun && dun === dungeonOf(s, g.to))))
            || nearLocal || (!!dun && ((start !== dun && g.halt !== 'road') || g.section?.root === dun || g.enter?.dungeon === dun));
        // Arch-P3/4 fix (§13.4.1): only a halt (PULSE's, the report's) stops the latch; a way on to a place not known yet out
        // on the land is no halt (the report's place line may still put him there)
        if (halt && haltIndex === null) haltIndex = events.length; // .281 D1a: nothing latches at or after the halt
        if (halt && local) haltStays = true;
        if (halt && local && !dun && (s.places[start]?.kind === 'settlement' || isArea(s, start))) haltOpen = true;
        if (local || !road || !['realm', 'region', 'wilderness'].includes(s.places[road]?.kind) || (auth.gos || []).some((x) => x.to === road)) return false;
        const previousStep = step;
        step = { kind: 'engine' };
        // Arch-P3/4 fix (§13.4.1; Patch 5): a further leg on the road he is already on moves on as well where the reply tells
        // time on it (an hour or more): whoever does not go with him (the last leg's creatures, the dead) stays behind.
        // User30 .289 (A1, C30-07; GPT: leaving an encounter in the same area resets who is there): so does PULSE's stop (he
        // set out, something stopped him further on) and the report's halt of a way he set out on from the place itself (not
        // from a point on the way he already stands at, not from the realm's road): from the open land of an area his stop
        // lies in that same area (road === start), and until now a stop short of an hour left the dead of his last fight and
        // the people of the place with him (M256: four dead boars in the orchards on the way to the Guild hall)
        // (a halt the reply tells time on is way he made, from a point on the way too – the time alone is no reason to keep
        // him: GPT-U30 A1; never away from a living foe that holds him, whom the halt does not shake off)
        const held = (s.scene.threats || []).some((id) => s.scene.present.includes(id) && statusOf(s, id) !== 'dead');
        const leftPlace = setOut || (halt && !held && ((!onTheWay(s) && s.places[start]?.kind !== 'realm') || minutes > 0));
        if (road !== start || leftPlace || minutes >= content.rules.time.engine_clock.go_min_elsewhere) {
            // .286 (OPT A4): who joins or follows him in this reply by the engine's own party rules walks the road with him
            const joiners = (answer?.deltas || []).filter((x) => x?.type === 'party' && ['accept', 'follow'].includes(x.act) && typeof x.who === 'string')
                .filter((x) => { const id = idOf(x.who); return id && !said.includes(id) && s.entities[id]?.kind === 'npc' && state.scene.present.includes(id) && s.scene.present.includes(id)
                    && statusOf(s, id) !== 'dead' && cPath && rulesetOf(s) >= 2
                    && (following(s).some((m) => m.who === id) || (!s.party?.members?.[id] && !!partyDecision(clone(s), content, { ...x, who: id }, prose, id, () => {}, contractReady)?.done)); })
                .map((x) => idOf(x.who));
            const party = companions([...said, ...new Set(joiners)], { seq: g.seq, type: 'expected' }, [g]);
            bookArrival(road, party, true, g);
        }
        transit = s.scene.at;
        emit({ t: 'scene.moved', d: { place: `On the way to ${g.journey || g.name || g.newName || 'the destination'}` } });
        step = previousStep;
        return true;
    };
    /** The goal a way he did not finish leaves him: reach its known place, find the one he set off to find (intents.js). */
    const goOnGoal = (g) => {
        const previousStep = step;
        step = { kind: 'engine' };
        const quote = (outcome.resolutions || []).find((r) => r.seq === g.seq)?.quote || null;
        if (typeof g.to === 'string' && s.places[g.to] && !auth.journey && s.places[g.to].kind !== 'realm')
            setIntentEvents(s, { goal: `reach ${placeName(s, g.to)}`, place: g.to, quote, why: 'he set off for it' }).events.forEach(emit);
        else if (!g.to && g.newName && !g.journey && !g.intent) {
            grant('player.goal');
            setIntentEvents(s, { goal: `find ${g.newName}`, seek: g.newName, quote, why: 'he set off to find it' }).events.forEach(emit);
        }
        step = previousStep;
    };
    // a way to a place not known yet that stays in his settlement, his area or the Dungeon he is in (§13.4.3): no arrival
    const findsNearby = (g) => nearbyNewPlace(s, g);
    // §13.4.3: who may be where the report puts him (place.reported alaric_here): a way of this message to a place not known yet
    // (openFind: then wherever it is), or a way or search of his in the settlement or area he is in (inArea: a place of it)
    const areaOf = (id) => settlementOf(s, id) || dungeonOf(s, id) || null;
    const openFind = () => (auth.gos || []).some((g) => !g.booked && typeof g.to !== 'string' && !g.section);
    // Korrekturrunde 1 (K1-03, §13.4.3; CLAUDE-ARCH-R11, GPT-P5-01): a find nearby (go.nearby) is a search where he is – his
    // settlement with its Umland, the area he is in (with the town it is the Umland of), the Dungeon he is in, else the place he
    // stands at and what lies in it. A place line of it ends there: a new place it hangs elsewhere snaps into that scope (the
    // smithy he looked for in Glassmere is one of Glassmere, not of Asterhall), a place he knows elsewhere becomes no place
    // of his (it stays known; no move, no time). An open way of his message beyond it (a known place, a find out on the land)
    // keeps every place open, as before
    const farOpen = () => (auth.gos || []).some((g) => !g.booked && typeof g.to !== 'string' && !g.section && !g.nearby);
    const findScope = () => {
        const here = s.scene.at;
        const town = settlementOf(s, here);
        const area = lineage(s, here).find((id) => isArea(s, id)) || null;
        const dun = dungeonOf(s, here);
        const root = town || dun || area || here;
        const umland = town && !dun ? umlandOf(s, town) || null : null;
        const roots = [root, umland, ...(area && s.places[area]?.umland_of ? [s.places[area].umland_of] : [])].filter(Boolean);
        // a town of a state from before the area model (no Umland; the recordings, no save migration): what lies around it
        // is the open land of its realm – a place out there (no settlement, no area of its own) is where its Umland would be
        const land = town && !dun && !umland ? realmOf(s, town) : null;
        return { root, roots, umland, land };
    };
    // where a new place snaps that the line hangs outside his scope: out on the open land (a realm, a region) from his town is
    // its Umland – outside the town, and still where he searched; anywhere else the scope itself
    const snapInto = (scope, parent) => (scope.umland && ['realm', 'region'].includes(s.places[parent]?.kind) ? scope.umland : scope.root);
    const inScope = (scope, id) => {
        if (!id || !s.places[id]) return false;
        if (lineage(s, id).some((x) => scope.roots.includes(x))) return true;
        if (!scope.land) return false;
        const top = id === scope.land ? null : lineage(s, id).find((x) => s.places[x]?.parent === scope.land);
        return id === scope.land || (!!top && !['settlement', 'region', 'realm'].includes(s.places[top]?.kind) && !isArea(s, top));
    };
    const inArea = (id) => lineage(s, id).includes(s.scene.at) || (!!areaOf(id) && areaOf(id) === areaOf(s.scene.at))
        || (!!s.places[id]?.parent && s.places[id].parent === s.places[s.scene.at]?.parent && !['realm', 'region'].includes(s.places[s.places[id].parent]?.kind));
    // Arch-P3/4 fix (§13.4.3): a movement or search of his own this turn (a go he made in this settlement or area, a search: its
    // FINDS or SEARCHES step) lets a place of this settlement or area be where the report puts him – not when his stated
    // frame is to stay (directions only)
    // Arch-P3/4 fix (§13.4.3 "innerhalb eines Ortes: nichts gebucht"): a MOVES within the place he is at (to a standpoint, up
    // to a door) is no way of his – it lets no place line move him (B03/C05: the well behind the hall)
    const ownMove = () => auth.continuation !== 'stay' && actions.some((r) => (r.type === 'go' && r.reason !== 'within the place')
        || (r.type === 'activity' && (r.kind === 'search' || (outcome.actions || []).some((x) => typeof x === 'string' && (x.startsWith(`${r.seq}. FINDS`) || x.startsWith(`${r.seq}. SEARCHES`))))));
    const hereByReport = () => openFind() || !!auth.roam || ownMove() || (auth.gos || []).some((g) => typeof g.to === 'string' && s.places[g.to] && inArea(g.to));
    // AP-01 (II-B L14, I288): a step of his within the town street or the open area he stands in (MOVES within the place) lets a
    // site of that street or area be where the report puts him: a shop he walked up to, a landmark he followed a path to. Not a
    // room of a building he is in (that stays the building), not in a Dungeon, not when his stated frame is to stay
    const openGround = () => ['settlement', 'district', 'wilderness', 'region'].includes(s.places[s.scene.at]?.kind) && !dungeonOf(s, s.scene.at);
    const localStep = () => auth.continuation !== 'stay' && openGround() && actions.some((r) => r.type === 'go' && r.reason === 'within the place');
    const entered = (id) => !!s.places[id] && id !== s.scene.at && s.places[id].kind === 'site' && openGround() && lineage(s, id).includes(s.scene.at) && !dungeonOf(s, id);
    const stepIntoLine = (ref) => {
        if (!localStep()) return false;
        if (typeof ref === 'string') return entered(ref);
        const n = ref?.new && typeof ref.new === 'object' ? ref.new : null;
        return !!n && ['site', 'interior'].includes(n.kind) && (n.parent == null || (typeof n.parent === 'string' && !!s.places[n.parent] && lineage(s, n.parent).includes(s.scene.at)));
    };
    // Arch-P3/4 fix (§13.4.3): the open find of this message a place line alaric_here ends – the first one not reached yet
    // and not halted (its go answer's with and met are read at that arrival)
    const placeRoute = () => (auth.gos || []).find((g) => !g.booked && typeof g.to !== 'string' && !g.section && g.halt !== 'road'
        && reportHalt?.g !== g && !reachedGoals.has(String(g.seq))) || null;
    // Arch-P3/4 fix (§13.4.3, §13.7.3): whether the reply reports where a find of his ends (a place line alaric_here)
    const findReported = (answer.deltas || []).some((x) => x?.type === 'place.reported' && x.alaric_here === true);
    /**
     * Mechanikrunde N7 A (ENT-423): the place the engine makes for his way `g` to a place not known yet, or the place he knows
     * by that name there (resolvePlace: Guild hall, place book, same name under the same parent); null for a way that keeps
     * its own path – an older ruleset, a Dungeon (its parts, a way from inside one), a quest's journey or goal, a step within
     * the habitat he is in, a search, a Guild hall not established yet, and an outcome applied again after it took him on
     * (movedOn: its find ended where an earlier reply put him). Where: the frame his way names (go.frame); out of a
     * settlement its Umland (its realm where it has none) where the reply tells the way beyond the turn's frame, else the
     * town itself; out of an area that area; on the open land the realm.
     */
    /**
     * Where way `g` goes out of the settlement he sets out from (not in a Dungeon): the Umland of that town (its realm where
     * it has none), else null. Out: the reply tells his way beyond the turn's ordinary frame (Patch 5, K1-03 outOfTown: he
     * went out on the land), or – GPT-MECH-04 (Mechanik-Naturtest 10.12.2026) – his words for this way leave the town (its
     * gate, its name, a compass heading from it: movement.js leavesSettlement) though the reply tells no way time beyond
     * the frame; such a place lay in the town (K14-R #35, M-59 #39, M1-H-31014-T1 #5). One reading for the engine's own
     * place (madeDestination) and the reply's new place without a parent of its own at the end of that way (M-51-T1 #13).
     */
    const leavingTown = (g) => {
        const start = s.scene.at, town = settlementOf(s, start);
        if (!town || dungeonOf(s, start)) return null;
        const words = `${(outcome.resolutions || []).find((r) => r.seq === g.seq)?.quote || ''} ${g.newName || ''}`;
        return toldRoad > content.rules.time.default_cap_min || leavesSettlement(words, placeName(s, town)) ? umlandOf(s, town) || realmOf(s, town) || town : null;
    };
    const madeDestination = (g) => {
        if (movedOn || !auth.c || !cPath || rulesetOf(s) < 2 || s.encounter || !g.newName || g.journey || g.intent || g.along || g.within || g.search || g.guild_candidate) return null;
        const start = s.scene.at;
        if (dungeonOf(s, start)) return null;
        // a find whose words name the place he stands at ("inside the eel keeper's steading" there) is no way elsewhere – the
        // reading the command phase gives it already (Korrekturrunde 1, K1-02: movement.js covers): he is there
        if (covers(placeName(s, start), g.newName)) return start;
        // Mechanikrunde P6 (gekoppelte Originalkette W-49 #11/#12): going into the place he stands at ("I lift the latch and
        // go inside the hut" at the streamside shelter hut: go {new: "inside the shelter hut", relation: enter}) is no way to
        // another place either: its inside is that place, where the search of the same message finds the warden's ledger and
        // the next message takes it (protected: Questobjekt-Fundbedingungen, gekoppelte Schritte, Fachplan §12.6 Paket 4).
        // Every content word of what he enters, its "inside" aside, in the name of the place he stands at (covers).
        const inner = String(g.newName).replace(/^\s*(?:(?:the\s+)?(?:inside|interior)\s+of|inside|into|within)\s+/i, '');
        if ((g.relation === 'enter' || inner !== String(g.newName)) && /[a-z]{4}/i.test(inner) && covers(inner, placeName(s, start))) return start;
        // AP-07 (N-02, User30 .288 msg 62/64/68): his room while he has lodging booked in this town is the place he lodges at
        // (its rooms are that place, §13.3.3) – never a new place of the town, where the innkeeper would be met as another
        const lodging = lodgingPlace(s);
        if (lodging && OWN_ROOM.test(String(g.newName).trim()) && settlementOf(s, lodging) && settlementOf(s, lodging) === settlementOf(s, start))
            return lineage(s, start).includes(lodging) ? start : lodging;
        // GPT-U31-02: his run after what fled him here a moment ago is no new place (pursued, above)
        const chase = pursued(g.newName);
        if (chase.length) { for (const e of chase) chased.add(e.id); return start; }
        const town = settlementOf(s, start);
        // out of a settlement: its Umland where his way leaves it (leavingTown), else a place of the town (P2-R: a walk in
        // town stays a local walk); his chosen frame (go.frame) comes first
        const parent = g.frame && s.places[g.frame] && !dungeonOf(s, g.frame) ? g.frame
            : town ? leavingTown(g) || town : habitatOf(s, start) || realmOf(s, start) || start;
        const previous = step;
        step = { kind: 'engine' };
        try {
            const r = resolvePlace(s, { new: { name: String(g.newName).slice(0, 80), kind: 'site', parent } }, emit, 0, { legacyMap, oldQuest, c: true });
            return r?.id && s.places[r.id] && !dungeonOf(s, r.id) ? r.id : null;
        } finally { step = previous; }
    };
    /** The default arrival of way `g` (the place it goes to: its stop, its Living Dungeon section, its gate); false where none. */
    const arriveOnWay = (g, i) => {
        let to = g.stop || (typeof g.to === 'string' ? g.to : null);
        if (g.section) to = sectionPlace(g.section) || to;
        if (!to || !s.places[to]) return false;
        // Arch-P3/4 fix (§13.4.1): a stop short of the way's place (the trap that caught him) is no goal reached and ends the
        // walk: the turn's end names the place he did not reach, and the people of that place are not met at the stop
        const short = !!g.stop && g.stop !== g.to;
        // (User30 .289 A1: from a point on the way in its area – a halt's – he walks back to the place itself)
        if (to === s.scene.at && !(onTheWay(s) && !short)) { if (!short) reachedGoals.set(String(g.seq), to); return !short; }
        // a Living Dungeon's gate that turns him back (its fee, who may enter, how many are inside): he reached the gate
        const root = trueDungeonOf(s, to);
        const shut = root && to !== root && trueDungeonOf(s, s.scene.at) !== root ? gateRefusal(to) : null;
        if (shut) {
            reject({ seq: g.seq, type: 'go' }, 'passage', shut);
            const fix = `Alaric is at ${placeName(s, root)}: ${shut}; he did not go in.`;
            if (!corrections.includes(fix)) corrections.push(fix);
            to = root;
        }
        if (to !== s.scene.at && wayRefused(to, { seq: g.seq, type: 'go' })) return false;
        const from = s.scene.at;
        // the charge of this way, and of a later way of the message that sets out with him (along), comes along; so do the
        // people of PRESENT the report has go with him (expected.<seq>.with); one whose own place it is meets him there
        const said = Array.isArray(expected[String(g.seq)]?.with) ? expected[String(g.seq)].with : null;
        metAtArrival.clear();
        const party = companions(said, { seq: g.seq, type: 'expected' }, [g, ...(auth.gos || []).slice(i + 1).filter((x) => x.along)], to);
        const back = to === from; // (User30 .289 A1: back from a point on the way to the place itself)
        const charge=auth.c && arrivalFloor(s,content,from,to);
        arriveThrough(to, party);
        if (s.scene.at === from && !back) return false;
        if (!short) travel.push({ seq: 0, ok: true }); // Arch-P3/4 fix (§13.4.1): an arrival applied before the reply's lines
        if (!short) reachedGoals.set(String(g.seq), s.scene.at);
        for (const id of metAtArrival) admitPresence(id, { seq: g.seq, type: 'expected' });
        // NPC E2-A (R1): the known people the report shows at this way's place are there with him
        if (!short) for (const m of expected[String(g.seq)]?.met || []) admitPresence(m.who, { seq: g.seq, type: 'expected', met: m });
        // The pre-move quote includes credit from a previous interruption.
        if (auth.c) bookRoadTime(s.scene.at===to?charge:arrivalFloor(s, content, from, s.scene.at), ['pc', ...following(s).filter((m) => s.scene.present.includes(m.who)).map((m) => m.who)],null,g.seq);
        return !short;
    };
    // User30 .289 (A1, C30-09): the town of a way's goal (a place inside a settlement he is not in) that the report's halt
    // names as where it stopped him – at its gate, walls or streets, not on the way toward it – else null
    const haltTown = (g, h) => {
        const town = typeof g.to === 'string' && s.places[g.to] ? settlementOf(s, g.to) : null;
        if (!town || town === g.to || settlementOf(s, s.scene.at) === town || dungeonOf(s, s.scene.at)) return null;
        const why = normText(h?.reason || '');
        const name = normText(s.places[town]?.name || '');
        if (name.length < 3 || !(` ${why.replace(/[^a-z0-9']+/g, ' ')} `).includes(` ${name.replace(/[^a-z0-9']+/g, ' ')}`)) return null;
        return TOWN_EDGE.test(why) && !SHORT_OF_TOWN.test(why) ? town : null;
    };
    let openFindGoal = null; // Arch-P3/4 fix (§13.4.1): the way on to a place not known yet that left him on the road
    // Arch-P3/4 fix (§13.4.4): the reply's time for the part of a way he did not finish – the halt's own minutes, else the told
    // way time not yet covered by the engine's travel of this turn – at most a leg's cap; null where it tells none
    const wayShare = (h) => {
        // Arch-P5 fix (category A, §13.4.4 "nur die anteilige Reisezeit bis zum Haltpunkt"; §13.1 P: Zeit): a halt that tells
        // 0 minutes on the way (the schema allows 0: he never set out) books nothing; until now 0 counted as not told and
        // the halt booked half the flat time of the way
        if (h?.minutes === 0) return 0;
        const told = Number.isInteger(h?.minutes) && h.minutes > 0 ? h.minutes : toldRoad > bookedLeft ? toldRoad - bookedLeft : null;
        return told === null ? null : Math.min(told, content.rules.time.travel_cap_min);
    };
    // Korrekturrunde 1 (K1-04, §13.4.4 "höchstens die gebuchte Strecke"): the time booked for the part of a way he did not
    // finish is at most the way's authorized duration – its flat time to a place he knows (arrivalFloor); a way to find a
    // place not known yet has none of its own: the story tells how far it went, within a leg's cap (Patch 5: "follow the
    // northern road until I find a village", the coast path toward the lighthouse)
    const wayCap = (g, floor) => (typeof g.to === 'string' && s.places[g.to] ? floor : content.rules.time.travel_cap_min);
    // a way already behind him: the last open way of the outcome ends where he stands and is no way back (the GO handler
    // refuses a way to where he is) – its ways were booked when this outcome was first applied; nothing arrives twice
    const lastOpen = (auth.gos || []).filter((g) => !g.booked).at(-1);
    // Arch-P4: also when an earlier reply to this outcome took him on into a place of its goal (a place line, alaric_here):
    // he stands inside it, and the command phase had left him elsewhere
    const movedOn = typeof outcome.scene_at === 'string' && outcome.scene_at !== s.scene.at;
    const behindHim = !!lastOpen && typeof lastOpen.to === 'string' && ((lastOpen.to === s.scene.at && !onTheWay(s)) || (movedOn && !!s.places[lastOpen.to] && lineage(s, s.scene.at).includes(lastOpen.to)))
        && !lastOpen.back && !lastOpen.stop && !lastOpen.section;
    if (behindHim) for (const g of auth.gos || []) reachedGoals.set(String(g.seq), g.to ?? s.scene.at);
    // Arch-P3/4 fix (§13.4.2): the last way of the message after a step of it that waits for this reply where he stands (a
    // purchase or sale here, before the way by its seq) sets out once that step is settled: its default arrival follows it
    let waitingWay = null;
    const waitsHere = (g) => explicitTravel && (s.decisions || []).some((x) => ['purchase', 'sale'].includes(x.kind) && x.turn === s.turn
        && x.at === s.scene.at && Number.isInteger(x.seq) && x.seq < g.seq);
    const setOut = () => {
        const w = waitingWay;
        waitingWay = null;
        if (s.encounter) return; // a fight the reply began there keeps him (no default arrival in a fight)
        const was = step;
        step = { kind: 'engine' };
        try { arriveOnWay(w.g, w.i); } finally { step = was; }
        if (stealthGos.length) { stealthGo = arrivalManner(); stealthAt = stealthGo ? s.scene.at : null; }
    };
    if (!s.encounter && !behindHim) for (const [i, g] of (auth.gos || []).entries()) {
        if (g.booked) {
            reachedGoals.set(String(g.seq), g.to);
            // Arch-P3/4 fix (§13.4.2, §13.5): a coupled way booked at its command still has its report's met: the known people
            // the reply shows at its place are there with him (as at a default arrival)
            if (typeof g.to === 'string' && s.scene.at === g.to)
                for (const m of expected[String(g.seq)]?.met || []) admitPresence(m.who, { seq: g.seq, type: 'expected', met: m });
            continue;
        }
        if (g.halt === 'road') {
            // .278 B1 (1A): the PULSE halt of this leg, decided at authorization: his stop on the road (no arrival beyond it)
            const plan=typeof g.to==='string' && travelPlan(s,content,startOf(i),g.to);
            const floor=plan?.minutes ?? content.rules.time.engine_clock.go_min_elsewhere;
            // Atlas III authorizes the exact share. Keep halfway only for old
            // records, scripted controls and ways with no mapped duration.
            const after=pulse?.leg===g.seq ? pulse.road?.site.after : null;
            const share = Math.min(floor,after??Math.floor(floor/2));
            // Arch-P3/4 fix (§13.4.4): the way up to PULSE's stop is travel time, booked once as at the report's halt, for him
            // and the followers who set out with him (as before Arch-P3)
            const setOut = following(s).filter((m) => s.scene.present.includes(m.who)).map((m) => m.who);
            const at = bookOnTheWay(g, leg.with, { minutes: share, setOut: true, land: roadRealm(s,plan,share) }) ? s.scene.at : null;
            leg.booked.stop = at;
            if (auth.c) bookRoadTime(share, [...new Set(['pc', ...setOut, ...following(s).filter((m) => s.scene.present.includes(m.who)).map((m) => m.who)])],plan,g.seq);
            break;
        }
        if (reportHalt?.g === g) {
            const t = content.rules.time;
            // Arch-P5 fix (category A, §13.4.4 halt = pro rata): the halt of his way to a place not known yet in the settlement
            // or area he is in (go.nearby) is a share of the local way's time (go_min_same_settlement), not of a way elsewhere –
            // until now the halt booked 30 minutes where the arrival there books 15
            const plan=typeof g.to==='string' && travelPlan(s,content,startOf(i),g.to);
            const floor=plan?.minutes ?? (g.nearby ? t.engine_clock.go_min_same_settlement : t.engine_clock.go_min_elsewhere);
            // §13.4.1 (b): the report's halt: on the way to it, only the part of the way up to the stop is booked (case 'time')
            // Korrekturrunde 1 (K1-04): the told time places him (bookOnTheWay reads it as before: a way told beyond the turn's
            // ordinary frame went out on the land); the time booked is at most the way's authorized duration (wayCap)
            const said = wayShare(reportHalt.h);
            const told = said === null ? null : Math.min(said, wayCap(g, floor));
            // Korrekturrunde 1 (K1-04, R04): a halt of 0 minutes is a way he never set out on: he stays where he is (no point
            // on the way, no road, no travel time, no goal of it); nothing after the halt latches
            // User30 .289 (A1, C30-09; GPT: the town reached is not the place in it): a halt that tells where it stopped him as
            // the town of his way's goal (its gate, its walls, its streets: "the cart queue at Alderwatch's west gate") is his
            // arrival in that town, its own place (no new one); the place in it he set out for stays his goal. Until now a halt
            // of 0 minutes kept him where he set out while the reply's hours on the road were booked (M262)
            const town = haltTown(g, reportHalt.h);
            if (town) {
                if (haltIndex === null) haltIndex = events.length;
                arriveOnWay({ ...g, stop: town }, i);
                if (s.scene.at === town) goOnGoal(g);
                moves.halt = (moves.halt || 0) + 1;
                break;
            }
            if (reportHalt.h?.minutes === 0) {
                if (haltIndex === null) haltIndex = events.length;
                haltStays = true;
                moves.halt = (moves.halt || 0) + 1;
                break;
            }
            const out = bookOnTheWay(g, Array.isArray(expected[String(g.seq)]?.with) ? expected[String(g.seq)].with : [], { minutes: said ?? 0, land: roadRealm(s,plan,told??Math.floor(floor/2)) });
            if (out) goOnGoal(g);
            // (Arch-P5 fix: a way he went on alone is his time alone)
            if (auth.c) bookRoadTime(told ?? Math.floor(floor / 2), ['pc', ...(g.solo ? [] : following(s).filter((m) => s.scene.present.includes(m.who)).map((m) => m.who))],plan,g.seq);
            moves.halt = (moves.halt || 0) + 1;
            break;
        }
        if (typeof g.to !== 'string' && !g.section) {
            // Mechanikrunde N7 A (ENT-423, erweitert ENT-412): where the report puts him at no place (no place line alaric_here,
            // no arrive line, no place in the step's answer) and halts nothing (its halt, PULSE's: above), his way to a place
            // not known yet arrives by default as a way to a place he knows: the engine makes the ordinary place
            // (madeDestination: in the area he sets out from or the frame his way names; a way told out of a settlement in its
            // Umland, a walk in town in the town) and books the arrival and its flat time (arriveOnWay, arrivalFloor). A place line still
            // ends the find where it says (K1-03, findScope). Until then such a find left him where he stood, the clock still
            // (K14 FP-07; the report hints KR2-10/14, now gone)
            const told = findReported || (answer.deltas || []).some((x) => x?.type === 'arrive') || expected[String(g.seq)]?.at != null;
            const made = !told && madeDestination(g);
            if (made) {
                if (made === s.scene.at) { reachedGoals.set(String(g.seq), made); continue; }
                if (!arriveOnWay({ ...g, to: made }, i)) break;
                continue;
            }
            // a place not known yet: inside his settlement or area the way resolves (the report's place.reported alaric_here
            // puts him there); outside it he is on his way to find it (the journey of a quest, a goal with no place yet)
            if (findsNearby(g)) {
                // Arch-P3/4 fix (§13.4.3, §13.7.3): a reply that reports no place of it (no place line alaric_here) leaves
                // him where he stands, which is as far as the world knows the find's place: the people its go answer has
                // him meet are here (a person with another place snaps to the current one)
                if (!findReported && (expected[String(g.seq)]?.met || []).length) {
                    reachedGoals.set(String(g.seq), s.scene.at);
                    snap({ seq: g.seq, type: 'expected' }, 'place', 'no place of the find was reported: who he met there is where he is');
                    for (const m of expected[String(g.seq)].met) admitPresence(m.who, { seq: g.seq, type: 'expected', met: m });
                }
                continue;
            }
            // Arch-P3/4 fix (§13.4.1, §13.4.4): on his way to find it is no halt; the time the reply tells of that way is his time
            // on the road (a place line that ends the find counts it toward that arrival's time: bookRoadTime). The goal of
            // finding it is his only where the reply does not end the find (after the reply's lines, below)
            const share = wayShare(null);
            const out = bookOnTheWay(g, Array.isArray(expected[String(g.seq)]?.with) ? expected[String(g.seq)].with : [], { halt: false, minutes: share ?? 0 });
            if (out) openFindGoal = g;
            if (out && share && auth.c) {
                roadEvents(share, ['pc', ...following(s).filter((m) => s.scene.present.includes(m.who)).map((m) => m.who)]);
                bookedLeft += share;
                wayLeft += share;
                toldWay += share;
            }
            break;
        }
        if (i === auth.gos.length - 1 && waitsHere(g)) { waitingWay = { g, i }; break; } // Arch-P3/4 fix (§13.4.2): waits
        if (!arriveOnWay(g, i)) break;
    }
    // the way of his with a stealthy manner whose place he reached (the arrival's opposed Stealth check, turn end)
    stealthGo = arrivalManner();
    stealthAt = stealthGo ? s.scene.at : null;
    const allowed = new Set(fw.accept);
    // Arch-P4 (§13.7.3): a line the parser dropped is noted once, at its line; nothing that follows depends on it (no
    // cascade). A thing of his own TAKE whose line broke stays open: the TAKE takes no stand-in for it (custody, P)
    for (const { delta, why } of invalid) {
        reject(delta, 'schema', why);
        if (delta?.type === 'object' && typeof delta.name === 'string')
            for (const [k, name] of Object.entries(auth.takeNames || {})) if (normText(name) === normText(delta.name)) refusedDuplicateTake.add(k);
        if (delta?.type === 'object_moved' && typeof delta.object === 'string') refusedMoves.add(delta.object);
    }
    // Arch-P4 (§13.5): a person line becomes its steps at its own line, read against the state there (identity, then presence)
    function* lines() {
        for (const { d } of steps) {
            if (!allowed.has(d)) continue;
            if (d.type === 'person' && !d.who) yield* personSteps(d);
            else yield d;
        }
    }
    for (const d of lines()) {
        step = { kind: 'delta', type: d.type, seq: d.seq ?? 0, granted: new Set() };
        // a P line naming a person whose own line of this answer broke stays open (never applied to a snapped person)
        if (d.open_identity) { openP(d, `"${String(d.open_identity).slice(0, 60)}" of this line cannot be identified: their own line was unreadable`); continue; }
        // Authority is checked again at the actual story step: earlier deltas may have changed its context.
        const stepFw = firewall([d], firewallContext(s, content, chronicle, excludedFoes, untold, untoldTrade));
        if (!stepFw.accept.length) {
            for (const x of stepFw.reject) reject(x.delta, x.rule, x.why);
            for (const x of stepFw.corrections) if (!corrections.includes(x)) corrections.push(x);
            continue;
        }
        const claim = ['quest.detail', 'quest.progress', 'quest.ready', 'quest.close'].includes(d.type) ? questRef(d.quest) : null;
        if (!privateQuestsOf(s) && (d.type === 'quest.offer' || (claim && !questVisible(s, claim)))) {
            reject(d, 'private_quests_disabled', 'NPC help uses ordinary facts, threads and memories; only Guild contracts are formal quests');
            continue;
        }
        // a quest claim's own prerequisite (P): the lines of this answer it cites as its proof (depends_on), each accepted
        // before it, earlier in the answer, and one line
        if (cPath && rulesetOf(s) >= 2 && ['quest.ready', 'quest.progress', 'quest.close'].includes(d.type)
            && d.depends_on?.some(seq => (!acceptedSteps.has(String(seq)) && !pendingSeq(seq))
                || Number(seq) >= d.seq || (answer.deltas.filter(source => String(source.seq) === String(seq)).length + invalid.filter(x => String(x.delta?.seq) === String(seq)).length) !== 1)) {
            reject(d, 'quest_dependency', 'a cited supporting step was not accepted before this quest claim');
            continue;
        }
        switch (d.type) {
            case 'time': {
                if (inventedWorkTime) { reject(d, 'private_work', 'accepting a job does not authorize its narrated working time'); break; }
                if (fightTurn && Number(d.minutes) > 0) { reject(d, 'time_authority', 'a fight round\'s time is the engine\'s (ten seconds a round, booked when the fight ends); the story books none'); break; }
                // Arch-P3 (§13.4.4): the reply's time is credited first against what this turn already booked – the activities
                // and the travel the engine booked at command time (auth.booked_min) and the flat travel time of each arrival
                // or halt booked above (bookRoadTime); only the rest is added, within the turn's cap. An event on the way told
                // apart from the way (during event: a rest, a camp, a fight) is its own time
                const separateSpan = d.during === 'event';
                // Arch-P5 fix (category A, §13.4.4 "Handlungszeit je Typ (unverändert)", "nie doppelt"; §13.1 P: Zeit): a span the
                // extractor's answer gives to an activity of this turn (its answered minutes cover the span) is that activity's
                // time – credited against time booked for activities, never against the travel time of his way, and no way of a
                // search nearby (localWay). Until now it went against the way: b17-rogue#22 lost the walk's hour after two hours
                // of skinning, b18-rogue#120 the walk to the mill after two hours of gathering
                const activitySpan = d.during == null && activities.some((r) => r.status === 'authorized' && expected[r.seq]?.done !== false
                    && Number.isInteger(expected[r.seq]?.minutes) && expected[r.seq].minutes >= d.minutes);
                const covered = separateSpan ? 0 : Math.min(activitySpan ? Math.max(0, bookedLeft - wayLeft) : bookedLeft, d.minutes);
                bookedLeft -= covered;
                wayLeft = Math.min(wayLeft, bookedLeft);
                const lost = separateSpan ? 0 : Math.min(cutLeft, d.minutes - covered);
                cutLeft -= lost;
                if (lost) reject(d, 'rest_cut', `${lost} min of the ${pulse.interrupt.of_min} min ${pulse.interrupt.kind} the engine cut short after ${pulse.interrupt.after_min} min are not booked`);
                const fightCredit = Math.min(fightLeft, Math.max(0, d.minutes - covered - lost));
                fightLeft -= fightCredit;
                const want = d.minutes - covered - lost - fightCredit;
                const timedAction = activities.some(r => expected[r.seq]?.done !== false && expected[r.seq]?.minutes >= want && r.status === 'authorized');
                // A second, independently chosen task can take its own scene time alongside a timed pause.
                const services = (s.services || []).filter(service => service.turn === s.turn);
                const shortAction = actions.some(r => ['equip','use'].includes(r.type) || (r.type === 'activity' && !booked))
                    || (booked > 0 && actions.some(r => r.type === 'other'))
                    || (services.length && services.every(service => service.service !== 'lodging'));
                const ordinaryAction = shortAction && want <= content.rules.time.default_cap_min;
                // An open window is an opportunity. Extended event time needs an actual narrated
                // external delay; PC rest and waiting remain dedicated choices.
                const eventTime = d.during === 'event' && pulse?.open && d.evidence
                    && /\b(?:minutes?|hours?|days?)\b/i.test(d.evidence)
                    && !/\b(?:alaric|he|we|they)\s+(?:slept|rested|waited|stayed)\b/i.test(d.evidence);
                if (explicitTravel && d.during === 'event' && !eventTime) {
                    reject(d, 'time_authority', 'Event minutes need an open event and a narrated delay.');
                    break;
                }
                const incidental = content.rules.time.engine_clock.go_min_same_settlement;
                // Arch-P3/4 fix (§13.4.4; pre-P3 onRoad/localWay): in a travel turn the engine's time of a way replaces the told
                // way time: a span told as the way's (during travel) adds nothing beyond it; the reply's first anonymous span is
                // credited against it and only its rest added, as narration, within the cap (wayPath); a further span after it
                // needs an activity or event of its own like any time. The told way time is travel only where the engine timed no
                // way of this turn (onRoad), and for a search nearby, up to the turn's ordinary frame (localWay); a later arrival
                // of that way counts it first (bookRoadTime)
                const nearbyWay = journeyTime && (auth.gos || []).some((g) => !g.booked && (g.nearby || findsNearby(g)));
                // (minutes booked at command time for a way of his alone – a coupled way, no activity – are that way's time)
                const waySpan = roadSpan(d) || (d.during == null && !activities.length && (auth.gos || []).some((g) => g.booked));
                const wayPath = journeyTime && waySpan && (d.during == null ? !anonWayTold && (!roadMeasured || !wayTold) : !roadMeasured) && !nearbyWay;
                if (wayPath && d.during == null) anonWayTold = true;
                const onRoad = wayPath && !roadMeasured;
                if (waySpan && !separateSpan && covered > 0) wayTold = true;
                const localWay = nearbyWay && !booked && !activitySpan && want <= content.rules.time.default_cap_min;
                // the told way time of a travel turn whose cap the way's time already used up: beyond what the turn allows
                if (want > 0 && journeyTime && roadSpan(d) && cap - timeUsed <= 0) {
                    reject(d, 'time_cap', `${d.minutes} min exceed what this turn allows (${cap} min); 0 applied`);
                    break;
                }
                // a span told as the way's own (during travel) where the engine timed the way: replaced by it, nothing refused
                if (want > 0 && journeyTime && d.during === 'travel' && roadMeasured && !nearbyWay) break;
                if (explicitTravel && want > 0 && !s.encounter && !wayPath && !timedAction && !ordinaryAction && !localWay &&
                    (d.during === 'travel' || (want > incidental && !(want <= cap && eventTime)))) {
                    reject(d, 'time_authority', 'No chosen activity or established event accounts for this elapsed time.');
                    break;
                }
                const room = Math.max(0, cap - timeUsed);
                const m = Math.min(want, room);
                if (m < want) reject(d, 'time_cap', `${d.minutes} min exceed what this turn allows (${cap} min${auth.go ? '' : ' without travel or an activity'}); ${m} applied`);
                if (m > 0 && onRoad) {
                    roadEvents(m, ['pc', ...following(s).filter((x) => s.scene.present.includes(x.who)).map((x) => x.who)]);
                    toldWay += m;
                } else if (m > 0) {
                    emit({ t:'time.advanced', d:{ minutes:m, why:eventTime ? 'event' : 'narration' } });
                    timeUsed += m;
                    if (localWay && !eventTime) toldWay += m;
                }
                break;
            }
            // Arch-P3 (§13.4.1 b): the report's halt was read before the deltas (the way it stops is booked on the way there)
            case 'halt':
                break;
            case 'person.new': {
                // Arch-P4 (§13.5): a person line that names no one known (personSteps): a new person, here or elsewhere
                // User30 .289 (A2, C30-08): a group of visible adversaries who face him together (the six toll-men barring the
                // road) is each of them a person of the scene – identity, place in a fight, XP and loot as any person's –, never
                // one person and never scene colour: how many, the line's count, else the number its words give. A threat is no
                // fight begun: what he does about them is his decision
                const told = cPath && rulesetOf(s) >= 2 && d.present !== false && d.threat === true && d.unseen !== true
                    ? (Number.isInteger(d.count) && d.count > 1 ? Math.min(12, d.count) : collectivePerson(d.role, d.desc, d.name) ? groupSize(d.role, d.desc, d.name) : null) : null;
                if (told) { foeGroup(d, told); break; }
                // (one of such a group this reply brought, told on its own line: that one of them, not one more)
                const member = cPath && rulesetOf(s) >= 2 && d.present !== false && d.threat === true && !d.name && d.more !== true ? groupMember(d) : null;
                if (member === UNTOLD) {
                    reject(d, 'group_unclear', `${d.role || d.ref}: one of the ${foeGroups.length} groups facing him; the reply does not say of which (their kind)`);
                    break;
                }
                if (member) {
                    refs.set(normText(d.ref), member);
                    if (d.role && normText(d.role) !== normText(truth(s, member, 'occupation')[0]?.o || '')) occupation(member, d.role);
                    armedFact(member, d.armed);
                    if (d.relevant === true) emit({ t: 'scene.tactical', d: { id: member, relevant: true, threat: true } });
                    break;
                }
                // (a later line of one of such a group here, none of them coming anew: one of those here – which one, the line does
                // not say; never one more beside them, as with creatures: group_unclear)
                const mates = cPath && rulesetOf(s) >= 2 && d.present !== false && d.threat === true && !d.name && d.more !== true ? groupMatesHere(d) : [];
                if (mates.length) {
                    reject(d, 'group_unclear', `${d.role || d.ref}: one of ${mates.length} here; the reply does not say which (their id), or that one more came (more)`);
                    const fix = `The engine holds ${mates.map((id) => sceneHandle(s, content, id)).join(', ')} here; the ${d.role || 'adversary'} of the last reply was not added as one more: the story names which of them it is.`;
                    if (!corrections.includes(fix)) corrections.push(fix);
                    break;
                }
                // NPC E2-A (R3): one person per line; a group is scene colour until one of them acts
                if (cPath && rulesetOf(s) >= 2 && collectivePerson(d.role, d.desc, d.name)) {
                    reject(d, 'collective_person', 'a group of people is scene colour, not one person; when one of them acts, that one is a person line of their own');
                    break;
                }
                // Prototype C (4.3.0-c.6): an unnamed person whom nothing else of this answer deals with is scene colour (a gate
                // guard, a mailed man at the board), kept until it matters; never a place's service person
                // (User30 .289 A2: never one who stands against him here – threat true is dealing with him; M258 five armed men)
                if (cPath && !d.name && !d.relevant && !(d.threat === true && d.present !== false) && !d.snapped && !SERVICE_ROLE.test(String(d.role || ''))
                    // (Arch-P4: where they stand – a position or aware line of theirs – is colour too, no dealing with them)
                    && !(answer.deltas || []).some((x) => x && x.seq !== d.seq && !['position', 'aware'].includes(x.type) && JSON.stringify(x).includes(String(d.ref)))) {
                    reject(d, 'ambient', 'scene colour: an unnamed person nothing else of the reply deals with is not kept; the story brings them back when they matter');
                    break;
                }
                if (d.present === false) {
                    // someone the reply mentions who is elsewhere: exists, not here, not met (P0/S3 E3, Ossler)
                    let where = null;
                    if (d.at) { const p = place(d.at); where = p.error ? null : p.id; }
                    // .190 place book: the known person of that place by a shorter name stays who he is
                    const usual = cPath && d.name && where && !d.namesake_of ? usualPersonNamed(s, String(d.name), where) : null;
                    if (usual) { refs.set(normText(d.ref), usual); refs.set(normText(d.name), usual); break; }
                    const id = uniqueEntityId(s, d.name || d.role || d.ref);
                    bornHere.add(id);
                    const descriptors = [...new Set([...(d.role ? [d.role] : []), ...(d.desc || []), d.ref].map((x) => String(x).toLowerCase().slice(0, 40)))];
                    const traits = (d.desc || []).join(', ').slice(0, 240);
                    // Patch 9A review: under ruleset 2 a person established elsewhere gets the template of their role as
                    // anyone met here does (a bandit, a hedge mage), fixed now; a legacy campaign keeps 'commoner'
                    const template = rulesetOf(s) >= 2 ? templateFor(content, [...descriptors, traits].join(' '), rulesetOf(s))?.id || 'commoner' : 'commoner';
                    const home = cPath ? (typeof d.home === 'string' && s.places[d.home] ? d.home : where ? homeFor(d.role, where) : null) : null;
                    emit({ t: 'entity.created', d: { entity: { id, kind: 'npc', name: d.name ? String(d.name).slice(0, 60) : null, descriptors, traits, status: 'alive', location: where ? locationOf(s, where) : s.scene.location, ...(home ? { home } : {}), ...(where && where !== s.scene.at ? { at: where, away: { where, since: s.clock.minute } } : {}), template, met: false } } });
                    refs.set(normText(d.ref), id);
                    for (const k of d.aliases || []) refs.set(normText(k), id);
                    if (d.namesake_of) emit({ t: 'entity.updated', d: { id, set: { namesake_of: d.namesake_of } } });
                    if (d.role) occupation(id, d.role);
                    armedFact(id, d.armed);
                    break;
                }
                const made = newEntity(d, 'npc');
                // User29 P17: a new person of a known person's name (a namesake) keeps whom they are not (scene handle, card)
                if (d.namesake_of && made?.[0] && s.entities[made[0]]) emit({ t: 'entity.updated', d: { id: made[0], set: { namesake_of: d.namesake_of } } });
                // a home the line gives a new person (a known place); otherwise their role's place where they were met
                const id = refs.get(normText(d.ref)) || made?.[0];
                if (id) for (const k of d.aliases || []) refs.set(normText(k), id);
                if (id && s.scene.present.includes(id) && !cameInReply.has(id)) cameInReply.set(id, { at: d.at ?? null, relevant: d.relevant === true });
                if (cPath && id && s.entities[id] && typeof d.home === 'string' && s.places[d.home] && s.entities[id].home !== d.home)
                    emit({ t: 'entity.updated', d: { id, set: { home: d.home } } });
                break;
            }
            case 'person.named': {
                // Arch-P4 (§13.5): a known person without a name whom a person line now names: the same entity, now with its
                // name; a named person keeps theirs (another name is another person, personSteps)
                const id = d.who;
                const e = s.entities[id];
                const name = String(d.name || '').trim().slice(0, 60);
                if (!e || e.kind !== 'npc' || !name || (e.name && !expandsName(e.name, name))) break;
                // .281 Gegenreview 1 (ENT-323, Kanon §2 Namenswissen): the name Alaric knows of her grows by the source model
                // alone (the words of it he knew or this reply and his message say: delta.js heardNamePart)
                const knownName = heardNamePart(name, (e.known_name == null ? e.name : e.known_name) || '', `${prose}\n${s.last?.input || ''}`);
                emit({ t: 'entity.updated', d: { id, set: { name, known_name: knownName, descriptors: [...new Set([name.toLowerCase(), ...(e.descriptors || [])])].slice(0, 6) } } });
                refs.set(normText(name), id);
                break;
            }
            case 'person': {
                // Arch-P4 (§13.5): what a person line says of a known person beside who they are and where they are: their
                // work (when they have none yet), the weapon they hold, and their home – changed only by an explicit move
                // (home_change: moved, new_job), or a first home where they have none (GPT-P2-04)
                const id = d.who;
                const e = s.entities[id];
                if (!e || e.kind !== 'npc') break;
                if (d.role && !truth(s, id, 'occupation').length) occupation(id, d.role);
                armedFact(id, d.armed);
                if (!cPath || statusOf(s, id) === 'dead') break;
                if (d.home_change) {
                    const p = d.home != null ? place(d.home) : { id: s.scene.at };
                    if (p.error) { snap(d, 'place', p.error); break; }
                    const home = homeFor(d.role || truth(s, id, 'occupation')[0]?.o || '', p.id) || p.id;
                    if (home !== e.home) emit({ t: 'entity.updated', d: { id, set: { home } } });
                } else if (d.home != null && !e.home && typeof d.home === 'string' && s.places[d.home]) {
                    emit({ t: 'entity.updated', d: { id, set: { home: d.home } } });
                } else if (d.home != null && e.home && (typeof d.home !== 'string' || d.home !== e.home)) {
                    snap(d, 'home', `${id} keeps the home ${e.home}: a home changes only with home_change`);
                }
                break;
            }
            case 'dead': {
                // Arch-P4 (K0 found_dead): someone the reply shows dead – their status, from the narration. Never Alaric, never
                // a fighter of the running fight (the fight books its deaths), and no kill of his: a Guild credit reads only
                // the engine's combat deaths (guild.js defeatTally)
                const who = mapRef(d.who);
                const e = typeof who === 'string' && who !== 'pc' ? s.entities[who] : null;
                if (!e || !['npc', 'creature'].includes(e.kind)) { snap(d, 'dead', `"${String(d.who).slice(0, 60)}" names no known person or creature`); break; }
                if (statusOf(s, who) === 'dead') break;
                const fighting = s.encounter?.combatants?.[who] && !s.encounter.combatants[who].current?.defeated;
                if (fighting) { snap(d, 'dead', `${who} fights in the running fight: the fight books its deaths`); break; }
                emit({ t: 'entity.status', d: { id: who, status: 'dead' } });
                setFactEvents(s, { s: who, p: 'status', o: 'dead', source: { kind: 'narration', msg, how: d.how ? String(d.how).slice(0, 120) : null }, importance: 0.7 }).forEach(emit);
                break;
            }
            case 'creature.new': {
                // Arch-P4 (§13.5): a creature line with the id of a known creature is that creature (identity); here again it
                // comes in where he is, outside a Living Dungeon (whose individuals stay where the engine has them)
                const own = typeof d.id === 'string' && s.entities[d.id]?.kind === 'creature' ? d.id : null;
                if (own) {
                    refs.set(normText(d.ref), own);
                    namedHere.add(own);
                    if (d.present !== false && statusOf(s, own) !== 'dead' && !s.scene.present.includes(own)) {
                        // Arch-P3/4 fix (§13.5, §13.8 Dungeon kept): the line by its id is its entrance (the old enter: a pursuit
                        // into the next room too); only an individual of a Dungeon level renewed since (expired) stays out.
                        // Arch-P5 fix (GPT-P34-07): an individual of a Dungeon level (entity.slot, living.js slotEntityEvents)
                        // belongs to its level: by its id it comes in within that level (a pursuit through its rooms) or out
                        // at the gate from the first level; on another level or in another Dungeon it stays where the
                        // Dungeon has it (the level's seal and run are the engine's)
                        const lvl = s.entities[own].slot;
                        const where = lvl?.dungeon ? trueDungeonOf(s, s.scene.at) : null;
                        if (s.entities[own].expired || (where && (where !== lvl.dungeon || (floorAt(s, s.scene.at) || 1) !== lvl.floor)))
                            snap(d, 'presence', `${own} stays where the Dungeon has it`);
                        else {
                            emit({ t: 'scene.entered', d: { id: own, band: 'MEDIUM' } });
                            // Arch-P3/4 fix (§13.4.5): one reported without its area (a remote sighting) and not yet met is taken
                            // over into the area it is met in (its local profile follows from there when encountered)
                            const e = s.entities[own];
                            const area = !e.habitat && !e.profile ? takeOver(s, s.scene.at, { species: e.species || '' }).habitat : null;
                            if (area) emit({ t: 'entity.updated', d: { id: own, set: { habitat: area } } });
                        }
                    }
                    break;
                }
                // Arch-Paket 3 (K0 quarry, simplified): the animal his search came upon (commands.js, quarry.js) is already
                // here with its id: the reply's report of one such animal names it, never a second one beside it
                const quarry = (outcome.search_checks || []).find((c) => c.result?.kind === 'contact' && c.at === s.scene.at);
                const animal = quarry && s.entities[quarry.result.ref];
                const referred = idOf(d.ref);
                // User30 .289 (B2): the group it came upon is named by the reply's report of as many of them (or fewer): those,
                // never new ones beside them; a report of more stays the question it was (no multiplication of the find)
                const found = quarry ? (quarry.result.ids || [quarry.result.ref]).filter((id) => s.scene.present.includes(id) && statusOf(s, id) !== 'dead') : [];
                const many = d.count;
                if (animal && found.includes(animal.id) && d.present !== false && Number.isInteger(many) && many >= 1 && many <= found.length && !d.more
                    && (d.ref === animal.id || (sameSpecies(memberSpecies(content, d.species || ''), animal.species || '') && !(s.entities[referred] && !found.includes(referred))))) {
                    // GPT-U30-02 (GPT-Codereview .289: a line per goblin bound each line to the first of them – two never placed,
                    // and the line by the third's id moved the first): each line of the reply names its own of them. A line by
                    // the id of one of them is that one, wherever it stands; a line of one is the first of them that no line of
                    // one and no line by its id names; a line of several takes those not yet named first. A line of one when
                    // every one of them is named already is none the engine can tell apart: nobody, and nobody new beside them
                    const own = found.includes(referred) ? referred : null;
                    const byId = new Set(steps.map(({ d: x }) => x).filter((x) => x?.type === 'creature.new').flatMap((x) => [x.ref, x.id]).filter((x) => found.includes(x)));
                    const open = found.filter((id) => id !== own && !huntSingles.has(id) && !byId.has(id));
                    const rest = found.filter((id) => id !== own && !open.includes(id));
                    const pick = (own ? [own, ...open, ...rest] : many === 1 ? open : [...open, ...rest.filter((id) => !huntSingles.has(id)), ...rest.filter((id) => huntSingles.has(id))]).slice(0, many);
                    if (!pick.length) { reject(d, 'group_unclear', `every one of the ${found.length} found here is named by a line of its own already`); break; }
                    refs.set(normText(d.ref), pick[0]);
                    if (many > 1) groups.set(normText(d.ref), pick);
                    else huntSingles.add(pick[0]);
                    for (const id of pick) namedHere.add(id);
                    break;
                }
                const interior = trueDungeonOf(s,s.scene.at);
                const reserved = thresholdSlot(s);
                // An across report can identify the reserved group by its ref, or
                // by its matching body plan at this approach (Arch-Paket 3: a report names no population).
                // The slot below verifies the actual individuals, count and quoted view.
                const threshold = reserved && (d.ref === reserved.ref ||
                    (d.across && reserved.anchor === d.anchor));
                const root = interior || (threshold ? s.scene.approaching : null);
                const dungeon = livingOf(s,root);
                if (d.across == null || !dungeon) {
                    if (d.ref && d.ref === thresholdSlot(s)?.ref) {
                        reject(d, 'dungeon_sight', 'The reserved encounter needs a witnessed sighting before entry.');
                        break;
                    }
                    newEntity(d, 'creature');
                    break;
                }
                const floor = interior ? floorAt(s,s.scene.at) : 1;
                const section = s.places[s.scene.at]?.section;
                const slot = dungeon && Number.isInteger(section)
                    ? nextSlot(s,dungeon,floor,section+1)
                    : dungeon?.run.floors[floor]?.slots[0];
                const home = root;
                // Arch-P4 (§13.7.3): the sighting's structure only – the reserved encounter's body plan and number, one
                // description per individual (no quote of the reply is checked any more)
                const cues = (d.desc || []).map((label) => String(label || '').trim());
                if (!slot || slot.role !== 'minion' || slot.taken || resolved(s,slot) || slot.anchor !== d.anchor
                    || slot.at || d.count !== (slot.entities.length ? slot.entities.filter(id => statusOf(s,id) !== 'dead').length : slot.count)
                    || !d.present || cues.length !== d.count
                    || cues.some(label => !label) || new Set(cues.map(normText)).size !== d.count) {
                    reject(d,'dungeon_sight','A threshold sighting needs the identifiable individuals of the entrance encounter.');
                    break;
                }
                newEntity({...d,desc:cues}, 'creature', {slot:{root,floor,slot,existing:!!slot.entities.length,story_ref:d.ref},sightAt:home});
                break;
            }
            case 'enter': {
                // .281 Gegenreview 1 (ENT-323): enter is the typed return of a known person; her call name or surname binds
                const who = mapRef(d.who, { returning: true });
                if (explicitTravel && s.entities[who]?.kind === 'npc') admitPresence(who, d);
                else enterKnown(who, d);
                if (s.scene.present.includes(who) && !cameInReply.has(who)) cameInReply.set(who, { at: d.at ?? null, relevant: d.relevant === true });
                break;
            }
            case 'leave': {
                // Arch-P4 (§13.5): the gone line – someone goes (from here) or is reported elsewhere (away, with where if told);
                // the story showing them again ends it (person here). Perception is the turn end's, never this line's
                const who = mapRef(d.who);
                const was = s.scene.present.includes(who);
                const there = typeof d.where === 'string' && d.where.trim() ? placeKey(s, d.where, content) : null;
                const where = there && s.places[there] && there !== s.scene.at ? there : null;
                if (was || !cPath || s.entities[who]?.kind !== 'npc') v3({ leave: [who] }, d);
                // who walks off is not waiting at this place when Alaric comes back. Arch-Paket 2 (§13.5): on the planner path the
                // place stays where he last saw them (entity.at) and the absence is reported (away) until the story shows them again
                if (cPath && s.entities[who]?.kind === 'npc' && !s.scene.present.includes(who) && statusOf(s, who) !== 'dead'
                    && (was || !s.entities[who].away || (where && s.entities[who].away.where !== where)))
                    emit({ t: 'entity.updated', d: { id: who, set: { ...(was ? { at: s.scene.at } : {}), away: { where, since: s.clock.minute } } } });
                else if (!cPath && s.entities[who]?.at && !s.scene.present.includes(who)) emit({ t: 'entity.updated', d: { id: who, set: { at: null } } });
                // Patch 5: a creature that goes off stays in the area it left for a while (newEntity: the same one again)
                if (s.entities[who]?.kind === 'creature' && was && !s.scene.present.includes(who)) emit({ t: 'entity.updated', d: { id: who, set: { left: { at: s.entities[who].sight_at || s.scene.at, minute: s.clock.minute, turn: s.turn, leg: false } } } })
                break;
            }
            case 'position': {
                // Patch 5 (the Patch 4 gap): a group's ref moves each living member of it here, as aware, intent and
                // hostile do ("the east pair closes in"), never only the first; one creature's own ref moves that one
                // Patch 7.2B: a group's ref moves all of it only with scope all
                const r = whoOf(d, d.who);
                if (r.kind === 'unclear') break;
                // Arch-Paket 2 (§13.4.6): band and cover are the snapshot of someone present here; a position brings nobody
                // into the scene and moves nobody (until then it admitted an absent person, and the V3 rules let it enter
                // anyone: the thief seen through the door was moved by it). Without it the defaults hold (MEDIUM, none)
                const ids = cPath ? r.ids.filter(presentHere) : r.ids.filter(who => !explicitTravel || s.entities[who]?.kind !== 'npc' || admitPresence(who, d));
                // Arch-P4 (§13.4.6): of one not here the line is a snap (a diagnostic), nobody moves
                if (!ids.length) { if (cPath && r.ids.length) snap(d, 'presence', `${r.ids.map((x) => entityLabel(s, x)).join(', ')} not here: a position is only of those present`); break; }
                // T2 (Mechanikrunde, ENT-421): a band the engine booked with his message (his step, his approach) is the
                // engine's this turn; another band for the same one is a snap, nobody moves (the same band, cover or knot passes)
                const bookedBand = new Map((bookedBands || []).map((x) => [x.id, x.band]));
                const held = cPath ? ids.filter((who) => bookedBand.has(who) && String(d.band || '').toUpperCase() !== bookedBand.get(who)) : [];
                if (held.length) snap(d, 'booked', `${held.map((x) => `${entityLabel(s, x)} at ${bookedBand.get(x)}`).join(', ')}: the band the engine booked with his message this turn stays`);
                const moving = ids.filter((who) => !held.includes(who));
                if (!moving.length) break;
                v3({ position: moving.map((who) => ({ who, band: d.band, cover: d.cover || undefined })) }, d);
                break;
            }
            case 'aware':
                // 4.3.0-c.6.6: a group's ref (creature.new count > 1) means each of them (live 07.10.2026: "kobold_small_a"
                // unaware reached only the first of the two small kobolds); its own Ambush awareness, not perception's
                // Patch 4: one that fought him (or watched his fight) a short while ago has not lost track of him because the
                // story says so: no Ambush from it (rules.combat.wary_min); his own stealth check is the engine's way
                // Arch-Paket 2 (§13.4.6): the awareness of someone present here; perception never changes where anyone is
                const wr = whoOf(d, d.who);
                const whos = wr.ids.filter(cPath ? presentHere : (who) => !explicitTravel || s.entities[who]?.kind !== 'npc' || admitPresence(who, d)); // Patch 7.2B: a group only with scope all
                if (!whos.length && cPath) { const named = wr.ids.filter((x) => typeof x === 'string' && s.entities[x]); if (named.length) snap(d, 'presence', `${named.map((x) => entityLabel(s, x)).join(', ')} not here: awareness is only of those present`); }
                if (!whos.length) break;
                const wary = d.level === 'unaware' ? whos.filter((who) => { const w = s.entities[who]?.wary; return !!w && s.clock.minute - (w.minute ?? 0) < (content.rules.combat?.wary_min ?? 360); }) : [];
                if (wary.length) {
                    reject({ ...d, who: wary.length === whos.length ? d.who : wary }, 'engine_owned', `${wary.map((x) => entityLabel(s, x)).join(', ')} fought Alaric or watched his fight a short while ago and is still aware of him`);
                    const correction = `${wary.map((x) => entityLabel(s, x)).join(', ')} did not lose track of Alaric: ${wary.length > 1 ? 'they' : 'it'} fought him or watched his fight a short while ago and ${wary.length > 1 ? 'are' : 'is'} still aware of him. Only his own stealth catches ${wary.length > 1 ? 'them' : 'it'} unaware.`;
                    if (!corrections.includes(correction)) corrections.push(correction);
                }
                const left = whos.filter((who) => !wary.includes(who));
                if (left.length) v3({ aware: left.map((who) => ({ who, level: d.level })) }, d);
                break;
            case 'intent': {
                // an intent to attack him is the same decision as turning on him: the World Envelope's (outside a fight);
                // Patch 4: a group's intent is each member's ("the wolves break and run")
                // Patch 7.2B: a group only with scope all; an attack of a group the engine cannot tell apart is not booked
                const r = whoOf(d, d.who);
                if (r.kind === 'unclear' && d.intent === 'attack') unbooked(d.who, r.why);
                const whos = r.ids.filter((who) => !(d.intent === 'attack' && !s.encounter && !envelopeAllows(who, d)));
                if (!whos.length) break;
                grant('narrated_intent');
                v3({ intent: whos.map((who) => ({ who, intent: d.intent })) }, d);
                break;
            }
            case 'hostile': {
                // Patch 4: a group named as a whole is each member here, except one this reply shows doing something else
                // (fleeing, holding back, giving up: its own intent); presence or kinship alone commits no one
                // Patch 7.2B: a group's ref commits all of it only with scope all (src/v4/identity.js); one beetle's lunge
                // under the swarm's ref commits no swarm, and an attack of some of them the engine cannot tell apart
                // ("three of the twelve") commits none, the narrator hears why
                const other = new Set(fw.accept.filter((x) => x.type === 'intent' && x.intent !== 'attack').flatMap((x) => resolveRef(s, content, x.who, { scope: 'all', evidence: null, prose, groups, refs, single: mapRef }).ids));
                const by = (d.by || []).flatMap((x) => {
                    const r = whoOf(d, x);
                    if (r.kind === 'unclear') { if (!joinedByNew.has(normText(x))) unbooked(x, r.why); return []; }
                    return r.kind === 'all' ? r.ids.filter((id) => !other.has(id)) : r.ids;
                }).filter((x) => !joinedByNew.has(normText(x)));
                // who turns on Alaric: inside the World Envelope at this step (an attitude the reply lowered before is
                // a cause); outside it nobody attacks, the next engine block says why
                const left = by.filter((x) => !(typeof x === 'string' && s.encounter?.combatants?.[x])).filter((x) => envelopeAllows(x, d));
                if (left.length) {
                    const r = v3({ combat: left.map((x) => ({ by: x })) }, d);
                    // Patch 4: an attack the engine could not give to anyone ("two wolves" of four): the story must not go on
                    // as if they fight; only the combatants of the engine block do
                    for (const x of left.filter((y) => typeof y === 'string' && !s.entities[y] && r.rejected.length)) {
                        const correction = `The attack of "${String(x).slice(0, 60)}" in the last reply was not booked: the engine cannot tell which of those here attack. Only those the engine has fighting attack and deal damage; name each attacker by its handle when the story has them attack.`;
                        if (!corrections.includes(correction)) corrections.push(correction);
                    }
                }
                // Prototype C (4.3.0-c.6.6.6, review): one already in the fight but no foe of his (caught in his area
                // attack, at his side) whom the story turns on him fights him from its next Turn (src/combat.js asideTurn)
                const turning = cPath ? by.filter((x) => typeof x === 'string' && x !== 'pc' && s.encounter?.combatants?.[x] && s.encounter.combatants[x].side !== 'hostile').filter((x) => envelopeAllows(x, d)) : [];
                if (turning.length) v3({ intent: turning.map((who) => ({ who, intent: 'attack' })) }, d);
                break;
            }
            case 'fact': {
                // selective persistence (Gen 3.5): what the story says about the fighters while the fight runs (how they
                // move, what they do, a fresh wound) describes state the fight owns; it lives as long as that fight. Only
                // such known moment-to-moment predicates, and never a lasting mark ("lost two fingers", a scar): anything
                // else said during a fight keeps its lifetime, as everything said outside one (review of 4.2.0)
                const subject = mapRef(d.s);
                if (d.p === 'share_terms' && s.entities[subject]?.kind==='npc' && s.party?.members[subject]) {
                    reject(d,'party_agreement','Only a booked party agreement establishes binding shares.'); break;
                }
                // Arch-P4 (§13.7.3): Alaric's name told as someone else's, a subject no one is: nothing of it is kept (a snap)
                if (pcNameOnNpc(subject, d.p, d.o)) { snap(d, 'identity_subject', `"${String(d.o).slice(0, 40)}" is Alaric's name, not ${entityLabel(s, subject)}'s`); break; }
                // An encounter/group reference is not an individual Entity (Run 9).
                if (missingEntityRef(subject)) {
                    snap(d, /^mon\./i.test(subject) ? 'group_fact' : 'entity_fact', `fact subject ${subject} is not a known entity`);
                    break;
                }
                const object = typeof d.o === 'string' ? makeResolver(s, refs, content)(d.o, { exact: true }) || d.o : d.o;
                if (missingEntityRef(object)) {
                    snap(d, 'entity_fact', `fact object ${object} is not a known entity`);
                    break;
                }
                // NPC E3 (R10): a person's voice, manner or interest is a lasting anchor only from a later encounter; a
                // fighter's "demeanor" while the fight runs stays the fight's moment (below), never a synonym of an anchor
                const named = normPredicate(d.p);
                const fighting = !!s.encounter?.combatants?.[subject];
                if (fighting && s.entities[subject]?.kind === 'npc' && named === 'armed') {
                    reject(d, 'engine_owned_fact', 'The active fighter’s equipped weapon is already recorded on their sheet.');
                    break;
                }
                const anchorP = explicitTravel && s.entities[subject]?.kind === 'npc' && typeof object === 'string'
                    ? (ANCHOR_PREDICATES.has(named) ? named : !fighting ? anchorPredicate(d.p) : null) : null;
                if (anchorP) {
                    // Arch-P3/4 fix (§13.4.1, §13.8): one with him when the reply began whom its way left behind was with him
                    // during the message (the default arrival is booked before the lines): read on the reply's start
                    const behind = s.scene.at !== state.scene.at && !s.scene.present.includes(subject) && state.scene.present.includes(subject);
                    const no = anchorRefusal(behind ? state : s, subject, anchorP, object, anchored);
                    if (no) { reject(d, no.rule, no.why); break; }
                    anchored.add(`${subject}|${anchorP}`);
                }
                const enc = s.encounter;
                const combatant = !!enc && typeof subject === 'string' && subject !== 'pc' && !!enc.combatants?.[subject];
                // "the wolves", "the last wolf", "wolf pack": no one entity, but the kind of the opponents still fighting
                const fighters = !!enc && typeof subject === 'string' && !s.entities[subject] && Object.values(enc.combatants).some((c) => c.id !== 'pc' && c.side === 'hostile'
                    && !c.current.defeated && namesKind(String(d.s), s.entities[c.id]?.species, content.anchors.get(s.entities[c.id]?.anchor || s.entities[c.id]?.profile?.anchor)));
                const scoped = (combatant || fighters) && FIGHT_MOMENT.test(normPredicate(d.p)) && !LASTING_MARK.test(String(d.o ?? ''));
                // Patch 3: a wound of Alaric's lives while he is hurt; at full health it is healed (a scar is no wound)
                const hurt = !scoped && pcWound(d) ? { hurt: deriveCharacter(s.entities.pc.sheet, content).maxHp } : null;
                // .278 C-0 (Fachplan C §4.4, C3-A, GPT-C-03): a person's occupation is their lasting role; what they are doing
                // now or have been through is kept as that (doing, experience), never as a change of their work. A change of
                // work the story shows ("now works the ferry") replaces it as before; no rule of length decides it
                const role = explicitTravel && s.entities[subject]?.kind === 'npc' && named === 'occupation' && typeof object === 'string' ? roleReading(object) : null;
                // .280 (Fable F11): what he is doing now lives with this scene, not for days; a mixed description keeps its
                // role part as the person's occupation when they have none yet (no change of work by length or words)
                const lasting = role && role !== 'occupation' && !anchorP && !truth(s, subject, 'occupation').length
                    ? rolePart(object) || (role === 'experience' ? object : null) : null;
                const momentScope = role === 'doing' && !anchorP ? { scope: { doing: { at: s.scene.at, minute: s.clock.minute } } } : null;
                v3({ facts: [{ s: subject, p: anchorP || (role && role !== 'occupation' ? role : d.p), o: object, ...(scoped ? { scope: { fight: enc.id } } : hurt ? { scope: hurt } : momentScope || {}) },
                    ...(lasting ? [{ s: subject, p: 'occupation', o: lasting }] : [])] }, d);
                break;
            }
            case 'learn': {
                // who/s may be concrete references; o is literal proposition text.
                const who = mapRef(d.who);
                let subject = mapRef(d.s);
                if (missingEntityRef(who) || missingEntityRef(subject)) {
                    snap(d, 'entity_fact', 'learning cannot reference an unknown NPC or creature');
                    break;
                }
                const from = d.from ? mapRef(d.from) : null;
                // .279 (User22 M8/M24, K1.2): the learner reported as the subject of a name they learn is a recurring slip
                // of the report. Only where it is unambiguous it is read as meant: the name is one of Alaric's (or the
                // name of the person they learn it from) and not the learner's own; a person who is called "Alaric"
                // themself keeps the report as it is (and its refusal). No source is made up by it.
                if (subject === who && who !== 'pc' && NAME_PREDICATE.test(String(d.p || '').trim()) && typeof d.o === 'string' && !ownName(who, d.o)) {
                    if (pcNamePart(s, d.o)) subject = 'pc';
                    else if (from && s.entities[from]?.kind === 'npc' && ownName(from, d.o)) subject = from;
                }
                // Arch-P4 (§13.7.3): Alaric's name learned as someone else's is learned of him (the subject snaps to pc)
                if (pcNameOnNpc(subject, d.p, d.o)) { snap(d, 'identity_subject', `"${String(d.o).slice(0, 40)}" is Alaric's name, not ${entityLabel(s, subject)}'s: learned of him`); subject = 'pc'; }
                // .279 (K1.1): a source is a person here who tells it (told), Alaric, or a document of his that he holds
                // (read: how witnessed); whether this reply shows the telling or the reading is the source model's
                // (knowledge.js pcNameSourceCheck, for his names)
                // a name of his the learner already knows needs no source again (nothing is booked twice)
                const part = subject === 'pc' && NAME_PREDICATE.test(String(d.p || '').trim()) && typeof d.o === 'string' && writtenAsName(d.o) ? pcNamePart(s, d.o) : null;
                if (part && s.entities[who] && pcNamesKnown(s, who)[part]) break;
                const document = from && from !== 'pc' && !s.entities[from] ? heldDocument(s, d.from) : null;
                if (from && !document && (from===who || (from!=='pc' && s.entities[from]?.kind!=='npc') || statusOf(s,from)==='dead' || d.how!=='told' || !s.scene.present.includes(from) || !s.scene.present.includes(who))) {
                    reject(d,'knowledge_source','A direct report needs its speaker and listener here; a reading names a document of his that he holds.'); break;
                }
                if (document && (!s.scene.present.includes(who) || !['witnessed', 'told'].includes(d.how))) { reject(d, 'knowledge_source', 'A reading needs the reader here.'); break; }
                // .279 (GPT-279-02): a document is the source only of what it carries, read in this reply (his names: the
                // source model's own check, knowledge.js pcNameSourceCheck)
                if (document && !part && !documentReading(s, who, document, d.o, prose)) { reject(d, 'knowledge_source', `The reply shows no reading of his ${document.name} that carries this.`); break; }
                const learned = v3({ learn: [{ who, s: subject, p: d.p, o: typeof d.o === 'string' ? d.o : String(d.o), how: document ? 'witnessed' : d.how, from: document ? document.id : from }] }, d);
                const observer = who==='pc' ? from : from==='pc' ? who : null;
                if (!learned.rejected.length && observer && s.entities[observer]?.kind==='npc' && s.scene.awareness[observer]!=='aware')
                    emit({t:'scene.awareness',d:{id:observer,level:'aware'}});
                break;
            }
            case 'attitude': {
                // .281 Etappe 11 (C-1, Fachplan C §4.1; ENT-88, ENT-143): the value is the engine's fight stance and nothing
                // else (scene_handles.js sideOf from +20, policy.js opensViolence from -20: the envelope, npcDecide, the
                // card's ENGINE STANCE). It moves only with a kind and the person's own conduct or words in this reply;
                // how someone likes, thanks, distrusts or resents him is regard on the memory of the moment (case memory).
                // The attack itself stays the hostile delta's, with its own commitment (attack_commitment).
                const who = mapRef(d.who);
                const why = stanceRefusal(who, d);
                if (why) { reject(d, 'attitude_social', why); break; }
                const booked = v3({ attitude: [{ who, kind: d.kind, why: d.why, evidence: d.evidence }] }, d);
                if (booked?.rejected?.length) break;
                // User29 P06 (Fachplan §6 P06, §16.5; GPT-FP02): their ally stance with a deed or pledge naming a foe of
                // this very conflict is their help in it (the next fight here, or this one from their next Turn); a
                // pledge in general, an older ally note or kindness is none. An active helper's stand-down takes them
                // out of the fight; their hostile stance turns them into his foe (src/engine.js, src/combat.js)
                const helping = helperNow(s.encounter, who);
                if (d.kind === 'ally' && !helping && !helperRefusal(s, who)) {
                    const ref = conflictReference(s, content, aroundOf(d.evidence));
                    if (ref.ok) grant('owner.helper_stance');
                    if (ref.ok) emit({ t: 'helper.agreement', d: { who, phase: 'accepted', via: 'stance', at: s.scene.at, turn: s.turn, evidence: d.evidence, ...(helperDeeds.has(d)?{deed:true}:{}), ...(ref.foe ? { foe: ref.foe } : {}) } });
                } else if (helping && (d.kind === 'stand_down' || d.kind === 'hostile')) {
                    grant('owner.helper_stance');
                    emit({ t: 'helper.agreement', d: { who, phase: d.kind === 'hostile' ? 'turned' : 'withdrawn', via: s.encounter.helpers[who].via, at: s.scene.at, turn: s.turn, evidence: d.evidence } });
                }
                break;
            }
            case 'memory': {
                // a memory keeps the moment, never the engine's state as a second truth (Decision Ownership): a clause
                // that states a contract's status, a payout, Quest XP, Guild rank or membership goes; the rest stays
                // Patch 3 (review): nor an act of his he did not choose (the fact firewall's pc_decision, in a memory's words:
                // "Alaric hunted and roasted wood pigeons" on a road he only travelled); what he did stays
                const fw = firewallContext(s, content, chronicle, excludedFoes, untold, untoldTrade);
                // "He" opening a later clause of a memory about Alaric is Alaric
                const actOf = (c) => pcActIn(/^\s*alaric\b/i.test(d.text) ? c.replace(/^\s*he\b/i, 'Alaric') : c);
                const invented = (c) => { const act = actOf(c); return !!act && !fw.actedOn(act); };
                const deaths = trueDeaths(d.text);
                if (deaths.refused.length && !deaths.text) { reject(d, 'engine_owned_combat', `a memory of deaths the engine has not booked (${deaths.refused.map((x) => x.why).join('; ')})`); break; }
                const cut = stripOwned(deaths.text, { store: 'memory', extra: invented });
                const acts = cut.other.map(actOf);
                if (acts.length) {
                    const correction = `Alaric did not ${[...new Set(acts)].join(' or ')} anything in the last reply: hunting, eating, buying, using up or leaving behind his things is his decision, and he did not make it. His food, coin and things are as the engine has them.`;
                    if (!corrections.includes(correction)) corrections.push(correction);
                }
                if (!cut.kept.length) { reject(d, acts.length ? 'pc_decision' : 'engine_owned_memory', acts.length ? `a memory of his own act he did not choose (${acts.join(', ')})` : `a memory keeps the moment; ${cut.kinds.join(', ')} is the engine's state, recorded by the engine`); break; }
                // .281 Etappe 11 (C-1, Fachplan C §4.3, variant R1): how one of its people regards Alaric since this moment,
                // a note of the memory; a note that fails a check falls, the memory stays
                const who = (d.who || []).map(mapRef);
                let regard = null;
                if (d.regard != null) {
                    const holder = typeof d.regard === 'object' ? mapRef(d.regard.holder) : null;
                    const refused = regardRefusal(holder, d.regard, who);
                    if (refused) reject({ seq: d.seq, type: 'memory.regard', ...(typeof d.regard === 'object' ? d.regard : {}) }, refused.rule, refused.why);
                    else { regarded.add(holder); regard = { holder, facet: d.regard.facet, note: String(d.regard.note).trim(), evidence: d.regard.evidence }; }
                }
                v3({ memory: [{ text: cut.owned.length || cut.other.length || deaths.refused.length ? cut.kept.join(' ') : d.text, who, imp: d.imp, ...(regard ? { regard } : {}) }] }, d);
                break;
            }
            case 'party': {
                const who = idOf(d.who);
                const r = cPath && rulesetOf(s)>=2 && partyDecision(s,content,{...d,who},prose,who,e=>{
                    grant('owner.party_decision');emit(e);
                },contractReady);
                // .279 (K2.1): a share the engine cannot book is a discussion, told as such to the narrator and the player
                if (!r?.done && r?.code === 'unsupported_share') { reject(d, 'party_share', r.reason); if (!corrections.includes(r.reason)) corrections.push(r.reason); }
                else if (!r?.done) reject(d,'party_decision',r?.reason || 'Unsupported campaign.');
                break;
            }
            case 'thread': {
                // Patch 2: an id from the catalog's THREADS updates or resolves that thread (src/threads.js)
                // Patch 7.2C: no death the engine has not booked, in its text or its resolution; a rumour is someone's claim
                const rumour = d.kind === 'rumor';
                const text = rumour ? { text: d.text, refused: [] } : trueDeaths(d.text);
                const resolution = rumour || !d.resolution ? { text: d.resolution || null, refused: [] } : trueDeaths(d.resolution);
                if ((text.refused.length && !text.text) || (resolution.refused.length && !resolution.text && d.status === 'resolved')) {
                    reject(d, 'engine_owned_combat', `a thread of deaths the engine has not booked (${[...text.refused, ...resolution.refused].map((x) => x.why).join('; ')})`);
                    break;
                }
                // NPC E2-B (R7): an agreement's parties – living people of the record (or of this answer) and Alaric,
                // who is one only face to face (one of the people present); without a person it stays unbound
                let who = null;
                const occasion = typeof d.recall_at === 'string' && s.places?.[d.recall_at] ? d.recall_at : null;
                const terms = typeof d.player_words === 'string' ? d.player_words.trim() : '';
                const playerInput = s.last?.input || '';
                const witness = d.who?.some(ref => ref !== 'pc' && s.scene.present.includes(mapRef(ref)));
                if (terms && (d.kind !== 'promise' || !d.who?.includes('pc') || !playerInput.includes(terms) || !witness)) {
                    reject(d, 'promise_evidence', 'player terms must quote this player decision');
                    break;
                }
                if (cPath && rulesetOf(s) >= 2 && (['promise', 'debt', 'request'].includes(d.kind) || occasion) && Array.isArray(d.who) && d.who.length) {
                    const ids = [...new Set(d.who.map((x) => (x === 'pc' ? 'pc' : mapRef(x))))]
                        .filter((x) => x === 'pc' || (s.entities[x]?.kind === 'npc' && statusOf(s, x) !== 'dead'));
                    const npcs = ids.filter((x) => x !== 'pc');
                    const faceToFace = npcs.some((x) => s.scene.present.includes(x));
                    if (npcs.length) who = ids.filter((x) => x !== 'pc' || faceToFace).slice(0, 3);
                }
                const reporter=d.reporter ? mapRef(d.reporter) : null;
                // .279 (User22 M54, K5.2): a speaker here at the start of the reply who goes in it keeps what the reply
                // has them say before going, whatever order the report lists it in; nothing they say after it, and no
                // later presence is assumed
                const wentAfterSpeaking = reporter && state.scene.present.includes(reporter) && !s.scene.present.includes(reporter) && spokeBeforeLeaving(state, reporter, prose, state.scene.present, text.text, d.said);
                if (reporter && (s.entities[reporter]?.kind!=='npc' || (!s.scene.present.includes(reporter) && !wentAfterSpeaking))) {
                    reject(d,'thread_source','The named speaker must be present for this report.'); break;
                }
                // .281 Etappe 11 (C-2, Fachplan C §4.6; ENT-91, ENT-139, ENT-309, ENT-314): who may say a plan or a change –
                // a person of the matter here at the start of the reply or now, or the reporter passing it on – and whether
                // the reply has them say (or do) it in the words reported (knowledge.js shownBy: identity and source only;
                // what the words mean is the report's typed field)
                // .281 Gegenreview 2 (Fachplan C §6: a plan is the player's only as heard or learned from a source,
                // presence alone is not enough; ENT-147): one of them who goes in this reply is heard only in what the
                // reply has them say before going (knowledge.js spokeBeforeLeaving, the reporter's own check above);
                // until here their words after they had left his scene (outside, among themselves) were booked and
                // listed in his journal
                // .282 K4 (GPT-281-E11-02, GR2 open): heard by the reply as a whole, whatever order the report lists its
                // deltas in: one here at its start who goes in it, by what they said before going; one who stays, or
                // comes in it, as present
                const heard = (x) => x === reporter
                    || (state.scene.present.includes(x) ? (![...leavesInReply].some((r) => r === x || mapRef(r) === x) || spokeBeforeLeaving(state, x, prose, state.scene.present, null, d.said))
                        : ([...entersInReply].some((r) => r === x || mapRef(r) === x) || s.scene.present.includes(x)));
                const speaks = (ids) => typeof d.said === 'string' && ids.some((x) => heard(x) && shownBy(s, x, prose, d.said).ok);
                const target = d.id ? threadById(s, d.id) : null;
                let planned = null;
                if (d.kind === 'plan' && !target && d.status !== 'resolved') {
                    // a new plan: its people (living people of the record, never Alaric), a known place, their words; its
                    // time in the record's minutes (a habit has none) and how firm it is (said without it: a possibility)
                    const people = [...new Set((Array.isArray(d.who) ? d.who : []).filter((x) => x !== 'pc').map(mapRef))]
                        .filter((x) => s.entities[x]?.kind === 'npc' && statusOf(s, x) !== 'dead').slice(0, 3);
                    if (!occasion) { reject(d, 'plan_place', 'a plan is an intention at a known place (recall_at, a PLACES id); without one it is no plan'); break; }
                    if (!people.length) { reject(d, 'plan_people', 'a plan names the living people who intend it (who), never Alaric'); break; }
                    if (!speaks([...people, ...(reporter ? [reporter] : [])])) { reject(d, 'plan_evidence', 'a plan rests on the words of one of its people here, or of the one passing it on (said, copied from the reply)'); break; }
                    // .282 K4 (GPT-281-E11-02/03): passed on by someone else (hearsay) or without a valid time it is at most a
                    // possibility, never a firm intention that stands without end
                    const window = planWindow(d.window, s.clock.minute);
                    const told = ['concrete', 'habit', 'possibility'].includes(d.mode) ? d.mode : 'possibility';
                    // .282 Gegenreview (area 2, no. 7): hearsay is a possibility whatever mode it was told in (a habit too)
                    const hearsay = !!reporter && !people.includes(reporter);
                    const mode = hearsay || (told === 'concrete' && !window) ? 'possibility' : told;
                    planned = { who: people, mode, ...(mode !== 'habit' && window ? { window } : {}), quote: d.said };
                }
                // Fable .279 F12 (ENT-309): a change of a listed request's or plan's place, time or terms is the typed changed
                // of the report, said by one of its people or passed on by the reporter; a change that is not shown so is an
                // update beside the matter (its place and time stay), never a reading of the update's words
                let change = null;
                if (d.changed === true) {
                    const parties = (target?.who || []).filter((x) => x !== 'pc' && s.entities[x]);
                    const why = !target || !['request', 'plan'].includes(target.kind) || target.status !== 'open' ? 'only a listed open request or plan changes (by its id)'
                        : d.status === 'resolved' ? 'a settled matter does not change; it ends'
                        : typeof d.recall_at === 'string' && !occasion ? 'its new place is no known place (recall_at, a PLACES id)'
                        : !speaks([...parties, ...(reporter ? [reporter] : [])]) ? 'a change is said by one of its people here, or passed on by the reporter, in the words reported (said)' : null;
                    if (why) reject({ seq: d.seq, type: 'thread.change', id: d.id ?? null }, 'thread_change', why);
                    else change = { changed: true, ...(planWindow(d.window, s.clock.minute) ? { window: planWindow(d.window, s.clock.minute) } : {}), ...(d.mode && target.kind === 'plan' ? { mode: d.mode } : {}), ...(typeof d.said === 'string' ? { quote: d.said } : {}) };
                }
                v3({ threads: [{ ...(reporter?{reporter}:{}), id: d.id || null, text: text.text, kind: d.kind, status: d.status, resolution: resolution.text || null, ...(occasion ? {recall_at:occasion} : {}), ...(terms ? {player_words:playerInput} : {}), ...(planned ? { who: planned.who } : who ? { who } : {}),
                    ...(planned ? { mode: planned.mode, ...(planned.window ? { window: planned.window } : {}), quote: planned.quote } : {}), ...(change || {}) }] }, d);
                break;
            }
            case 'guild.branch': {
                // Arch-P4 (§13.7.2): a place line with the function guild_hall – the World establishes the staffed institution
                // on that structure (a site or interior of a canonical settlement, no Dungeon); its desk mechanics stay the
                // engine's. No quote of the reply is checked any more
                const at = cPath && rulesetOf(s) >= 2 ? resolvePlace(s, d.place, emit, 0, { legacyMap, oldQuest, c: true, reported: true }) : { error: 'a Guild branch is established on the planner path only' };
                const town = !at.error && settlementOf(s, at.id);
                const place = s.places[at.id];
                if (!town || !['site', 'interior'].includes(place?.kind) || dungeonOf(s, at.id)) {
                    reject(d, 'guild_branch', at.error || 'a branch needs an identified Guild premises in a canonical settlement');
                    break;
                }
                establishBranch(at.id);
                break;
            }
            case 'place.reported': {
                // .190 (B5): the parts of a Living Dungeon are the engine's sections; a part told of is no place
                const told = livingPartTold(d.place);
                if (told) { reject(d, 'dungeon_way', told); break; }
                // Arch-P3/4 fix (§13.4.3, c.6.6 onward): a new place in the scene (known here) whose stated parent is the settlement
                // this reply took him out of lies where he is now
                const ref = d.how === 'seen' ? onward(d.place) : d.place;
                // Arch-Paket 3 (§13.4.3): a new place the reply shows him go into is where he is – after a way or a search of his
                // in this settlement or area, or a way of his to a place he did not know yet; otherwise it is only recorded
                // Arch-P4 (§13.7.3): a place beyond the PULSE halt of this reply snaps to the halt point (he stays there; the
                // place is known by report, below)
                if (d.alaric_here === true && haltedNow()) snap(d, 'halt', 'he stopped on the way (PULSE halt): the place is known, he is at the halt point');
                // Arch-P3/4 fix (§13.4.3, §13.7.2): a known place by its id (the contract's ref) as well as a new one
                else if (d.alaric_here === true && ref && (typeof ref === 'object' || !!s.places[ref]) && !s.encounter && (hereByReport() || stepIntoLine(ref))) {
                    // AP-01: after a step of his within the town street or open area he stands in, the place of it the reply
                    // has him enter (the smith's shop he walked up to, the weir he followed the boards to) is where he is
                    const entryOnly = !hereByReport();
                    // Arch-P3/4 fix (§13.3.1, §13.4.3, §13.4.5): a new place a find scoped within an area (go within) ends at lies
                    // in that area – one the line hangs outside it (a den in the realm beside the hunting area) snaps into it (no
                    // new area of its own: the hunt's area stays his habitat)
                    const within = placeRoute();
                    // Korrekturrunde 1 (K1-10): the frame of a way to an area or town elsewhere (go.frame) bounds its find the same way
                    const scope = within?.within || within?.frame || null;
                    const n = ref?.new && typeof ref.new === 'object' ? ref.new : null;
                    const outside = !!scope && !!s.places[scope] && !!n && typeof n.parent === 'string' && !!s.places[n.parent] && !lineage(s, n.parent).includes(scope);
                    if (outside) snap(d, 'place', `${String(n.name).slice(0, 60)} lies in ${placeName(s, scope)}, where his way went, not in ${placeName(s, n.parent)}`);
                    // GPT-MECH-04: a new place without a parent of its own at the end of his way out of his settlement (no
                    // frame) lies in its Umland, as the engine's own place for that way would (leavingTown)
                    const leaving = !outside && !scope && !!n && !n.parent && !!within?.newName && !within.within ? leavingTown(within) : null;
                    // Korrekturrunde 1 (K1-03): the scope of his find nearby (findScope) – for a way without a frame of its own: a
                    // way the plan set in an area or town (within, go.frame) is bounded by that frame above, also when it lies
                    // outside his town (K1-10, chain b19-warrior #93: the third wall of the orchard terraces is no place of Alderwatch)
                    const local = !outside && !(scope && s.places[scope]) && !!within?.nearby && !farOpen() ? findScope() : null;
                    const strays = !!local && !!n && typeof n.parent === 'string' && !!s.places[n.parent] && !inScope(local, n.parent);
                    const into = strays ? snapInto(local, n.parent) : null;
                    if (strays) snap(d, 'place', `${String(n.name).slice(0, 60)} lies in ${placeName(s, into)}, where he searched, not in ${placeName(s, n.parent)}`);
                    const had = Object.keys(s.places).length;
                    const target = outside ? { new: { ...n, parent: scope } } : strays ? { new: { ...n, parent: into } } : leaving ? { new: { ...n, parent: leaving } } : ref;
                    let r = resolvePlace(s, target, emit, 0, { legacyMap, oldQuest, c: cPath, arrival: true, reported: entryOnly });
                    // AP-01: a new part of town his own way to a place not known yet in his town ends at, that fits no single
                    // ward of the atlas, is a local site of the town (the rule's "local site"), never a new canonical ward
                    if (r.error && cPath && target?.new?.kind === 'district' && openFind() && settlementOf(s, s.scene.at) && /established address/.test(r.error))
                        r = resolvePlace(s, { new: { ...target.new, kind: 'site' } }, emit, 0, { legacyMap, oldQuest, c: cPath });
                    if (r.error) { placeKept(d, r.error); break; }
                    if (entryOnly && !entered(r.id)) { if (r.id !== s.scene.at && s.places[r.id]) placeNotBooked(d, r.id); break; }
                    // a place this line created lies where the structure put it from the scope of his find (a site found on
                    // the open flats lies beside them in the land); a place he knew already must lie in that scope
                    const fresh = Object.keys(s.places).length > had;
                    if (r.id === s.scene.at && placeRoute()) {
                        // Arch-P3/4 fix (§13.4.3, §13.3.3): the place it names is where he stands (a room of a place is the place
                        // that holds it): the find ends here, and the people its go answer has him meet are here
                        const found = placeRoute();
                        reachedGoals.set(String(found.seq), s.scene.at);
                        for (const m of expected[String(found.seq)]?.met || []) admitPresence(m.who, { seq: found.seq, type: 'expected', met: m });
                        break;
                    }
                    if (r.id !== s.scene.at && s.places[r.id] && ((openFind() && !(local && !fresh && !inScope(local, r.id))) || inArea(r.id))) {
                        // a Dungeon's own rules stand: its gate (fee, who may enter, how many are inside) and a way it bars.
                        // Arch-P4 (§13.7.3): a Dungeon interior he has no access to snaps to its gate
                        const root = trueDungeonOf(s, r.id);
                        const shut = root && r.id !== root && (trueDungeonOf(s, s.scene.at) !== root || s.scene.at === root) ? gateRefusal(r.id) : null;
                        // Arch-P3/4 fix (§13.7.3, §13.8): a part of a Dungeon not yet Living, named from outside it, is reached at
                        // its gate (no way of the story leads in past it; the gate itself is no way inside to refuse)
                        const unopened = !shut && root && r.id !== root && trueDungeonOf(s, s.scene.at) !== root && !livingOf(s, root);
                        const to = shut || unopened ? root : r.id;
                        if (shut) snap(d, 'gate', shut);
                        else if (unopened) snap(d, 'gate', `${placeName(s, r.id)} lies in ${s.places[root].name}: he comes to its gate`);
                        if (to === s.scene.at || (!unopened && wayRefused(to, d))) break;
                        const previousStep = step;
                        step = { kind: 'engine' };
                        const from = s.scene.at;
                        const route = (auth.gos || []).filter((g) => !g.booked && typeof g.to !== 'string' && g.followers).at(-1) || null;
                        // Arch-P3/4 fix (§13.4.3, §13.7.2): the way of this message the place line ends (its first open find not
                        // reached yet): its go answer's with comes along (companions), its met is there, the way is reached
                        const found = placeRoute();
                        const said = found && Array.isArray(expected[String(found.seq)]?.with) ? expected[String(found.seq)].with : null;
                        metAtArrival.clear();
                        // Arch-P3/4 fix (§13.4.3, Patch 5 escort): the charge of the journey under way comes along also when its go
                        // answer names no one (companions takes the along go's with)
                        const joined = found ? companions(said || [], { seq: found.seq, type: 'expected' }, [found, ...(auth.gos || []).filter((x) => x.seq > found.seq && x.along)], to) : [];
                        // Arch-P5 fix (§13.4.1, §13.4.4): the place line of where his halted way stopped him (haltOpen) ends that way:
                        // who goes with him is that way's company – a way he went on alone takes nobody along to its stop
                        const stopWay = haltOpen && !haltPlaceTold ? reportHalt?.g || null : null;
                        const party = stopWay?.solo ? [] : [...new Set([...joined, ...(route ? [] : following(s).filter((m) => (m.standard || m.duty) && s.scene.present.includes(m.who)).map((m) => m.who))])];
                        const herePrior = new Set(s.scene.present);
                        const charge=auth.c && arrivalFloor(s,content,from,to);
                        bookArrival(to, party, true, route);
                        if (s.scene.at === to) travel.push({ seq: d.seq ?? 0, ok: true });
                        // Naturtest KR2-04 (P1-B-31003 T4: the innkeeper's line came before the inn's place line and stayed on the
                        // street, his offer refused): one this reply brought here, not with him when it began and not going in it,
                        // whom the move left behind: with him at the place he reached when the report has them matter to his
                        // decision now (relevant, the contract's "now" as here's), or by their own dealing with him there (offerLines)
                        if (s.scene.at === to) for (const [id, line] of cameInReply) {
                            if ((line.at == null || line.at === to) && herePrior.has(id) && !presentAtStart.has(id) && !s.scene.present.includes(id)
                                && ![...leavesInReply].some((r) => r === id || mapRef(r) === id)) {
                                if (line.relevant) admitPresence(id, { seq: d.seq ?? 0, type: 'person' });
                                else leftByMove.set(id, to);
                            }
                        }
                        if (found && s.scene.at === to) {
                            reachedGoals.set(String(found.seq), to);
                            for (const id of metAtArrival) admitPresence(id, { seq: found.seq, type: 'expected' });
                            for (const m of expected[String(found.seq)]?.met || []) admitPresence(m.who, { seq: found.seq, type: 'expected', met: m });
                        }
                        // what he set off to find is found
                        const name = normText(s.places[r.id].name || '');
                        for (const i of Object.values(s.intents || {}).filter((x) => ['active', 'paused'].includes(x.status) && !x.place && x.seek)) {
                            const sought = normText(i.seek);
                            if (sought && name && (name.includes(sought) || sought.includes(name))) endIntentEvents(s, i.id, 'done', `he found ${s.places[r.id].name}`).forEach(emit);
                        }
                        const atStop = haltOpen && !haltPlaceTold;
                        if (atStop) haltPlaceTold = true;
                        else if (auth.c) bookRoadTime(charge, ['pc', ...following(s).filter((m) => s.scene.present.includes(m.who)).map((m) => m.who)],null,found?.seq);
                        moves.alaric_here = (moves.alaric_here || 0) + 1;
                        step = previousStep;
                    } else if (r.id !== s.scene.at && s.places[r.id]) placeNotBooked(d, r.id);
                    break;
                }
                // Patch 2: a place someone tells of, a map shows or a rumour names: a known place by report, not a
                // place in the world as the story has shown it (src/v4/known.js)
                const r = reportPlace(s, ref === d.place ? d : { ...d, place: ref }, emit, { by: d.by ? idOf(d.by) || null : null, place: (x) => resolvePlace(s, x, emit, 0, { legacyMap, oldQuest, c: cPath, reported: true }) });
                if (r.error) snap(d, 'place', r.error);
                else if (d.alaric_here === true && r.id !== s.scene.at && s.places[r.id]) placeNotBooked(d, r.id, { halted: haltedNow() });
                break;
            }
            case 'feature': {
                // Patch 6 (src/v4/features.js): an obstacle or danger of the place where he is; named again it is the same
                // one (no copy). What it takes, how hard and whether it hurts is fixed when the story establishes it; what
                // Alaric achieves on it (got past, made harmless, found) is the engine's; the world itself may destroy it
                const here = s.scene.at;
                // R3c (UI-1, User20 feat.2): an existing feature named by its id is that one; one of another place is
                // never copied here
                const byId = typeof d.feature === 'string' ? s.features?.[d.feature] || null : null;
                const local = !!byId && featuresAt(s, here, { hidden: true }).some((f) => f.id === byId.id); // its room or a way of it
                if (byId && !local) { snap(d, 'elsewhere', `${byId.id} is a feature of ${placeName(s, byId.at)}, not of ${placeName(s, here)}; not copied`); break; }
                const known = byId || featureNamed(s, here, d.feature) || featureNamed(s, here, d.name);
                if (known) {
                    if (d.status === 'destroyed' && known.status !== 'destroyed') { emit(featureEvent({ ...known, status: 'destroyed', history: [...(known.history || []), { turn: s.turn, minute: s.clock.minute, what: 'destroyed (the story)' }] })); break; }
                    const fixed = ['kind', 'trigger', 'stat', 'difficulty', 'harm'].filter((k) => d[k] != null && d[k] !== known[k]);
                    if (known.hidden && d.hidden === false) fixed.push('hidden');
                    if (fixed.length) reject(d, 'engine_owned', `${known.id}: ${fixed.join(', ')} of a known feature stay as established (found, passed and made harmless only by the engine)`);
                    break;
                }
                // R3c: a trap of this turn's way by its name (the room it stopped him in or one he passed) is that trap;
                // a new one of the same name in a room of no trap of this turn may still be told (two rooms, two plates)
                const trapRooms = [...new Set(conditionals.filter((k) => k.kind === 'spring' && k.at && k.at !== here).map((k) => k.at))];
                const there = trapRooms.map((r) => featureNamed(s, r, d.feature) || featureNamed(s, r, d.name)).find(Boolean);
                if (there) { snap(d, 'elsewhere', `${there.id} is a feature of ${placeName(s, there.at)}, not of ${placeName(s, here)}; not copied`); break; }
                if (!kindOk(d)) { reject(d, 'world_rule', 'a feature needs a name and a kind'); break; }
                const id = `feat.${Object.keys(s.features || {}).length + 1}`;
                const harm = d.harm || (d.kind === 'hazard' ? 'hp' : null);
                // review of 32c7d2c: a hidden hazard that is part of a feature here (the needle in that chest's lock)
                const on = d.kind === 'hazard' && d.on ? ((typeof d.on === 'string' && s.features?.[d.on]?.at === here ? s.features[d.on] : null) || featureNamed(s, here, d.on))?.id || null : null;
                // Patch 7 (open point of the Patch 6 review): the feature it is part of may come later in this report
                if (d.kind === 'hazard' && d.on && !on) pendingRefs.push({ kind: 'on', id, at: here, name: String(d.on) });
                for (const ref of [d.feature, d.name]) if (typeof ref === 'string' && ref.trim()) featureRefs.set(normText(ref), id);
                emit(featureEvent({
                    id, at: here, name: String(d.name || d.feature).slice(0, 80), kind: d.kind, hidden: d.hidden === true,
                    status: d.status === 'destroyed' ? 'destroyed' : 'active', trigger: d.kind === 'hazard' ? d.trigger || 'touch' : d.trigger || null,
                    stat: d.stat || null, difficulty: d.difficulty || 'moderate', harm, on,
                    since: { turn: s.turn, minute: s.clock.minute }, found: d.hidden === true ? null : { turn: s.turn, minute: s.clock.minute, how: 'seen' },
                    history: [{ turn: s.turn, minute: s.clock.minute, what: 'established' }], by: 'reply',
                }));
                break;
            }
            case 'passage':
                passage(d);
                break;
            case 'dungeon':
                dungeonClass(d);
                break;
            case 'recover': {
                const who = idOf(d.who) || 'pc';
                // User29 P11 (Fachplan §6 P11 point 5): a paid treatment is the engine's (trade.js giveTreatment), booked in
                // the purchase or when he redeems it; a recover line beside one of this turn (bought or given now) is no
                // second healing, and a treatment is never given by the story (no model-chosen HP)
                const treatedNow = (s.services || []).some((x) => x.service === 'healing' && x.patient === who
                    && (x.turn === s.turn || x.given_turn === s.turn));
                if (treatedNow) { reject(d, 'engine_recovery', 'the engine books a paid treatment itself; the story gives no HP beside it'); break; }
                if(s.party?.members?.[who]) {
                    reject(d,'party_recovery','Only booked personal recovery changes a party profile.');break;
                }
                const serviced = (s.services || []).some((x) => x.turn === s.turn && !x.patient && ['lodging', 'meal'].includes(x.service));
                if (who === 'pc' && !auth.rest && !serviced) { reject(d, 'recover', 'Alaric recovers only while resting or sleeping, or with lodging he paid for; a paid treatment is booked by the engine'); break; }
                // Prototype C: his natural recovery for the rest or sleep is the engine's, booked with the turn
                if (who === 'pc' && auth.c && auth.recovered) { reject(d, 'engine_recovery', 'the engine already booked his recovery for the rest or sleep'); break; }
                const amounts = {};
                if (d.hp) amounts.hp = d.hp;
                if (d.sta) amounts.sta = d.sta;
                if (who === 'pc') grant('player.rest');
                if (Object.keys(amounts).length) v3({ recover: [{ who, ...amounts, why: who === 'pc' ? (serviced ? 'lodging or healing' : 'rest') : 'rest' }] }, d);
                break;
            }
            case 'object.new':
                // coin is a number, never a thing: Alaric's in his purse, anyone else's in the story; coin he gains is
                // coin.gift (a phantom "copper" after the Guild payout, live 30.09.2026)
                if (isLooseCoin(d.name)) {
                    reject(d, 'currency_wallet', 'loose coin is no object: Alaric\'s coin is his purse total, and coin he gains in the story is coin.gift');
                    break;
                }
                objectNew(d);
                break;
            case 'object.move':
                if(s.party?.members?.[objectRef(d.object)?.holder?.entity]) {reject(d,'party_custody','An explicit owner-authorized transfer is required.');break;}
                objectMove(d);
                break;
            case 'object.mark': {
                const o = objectRef(d.object);
                if (!o) { reject(d, 'object', 'unknown object'); break; }
                emit({ t: 'object.marked', d: { id: o.id, mark: String(d.mark).slice(0, 120), by: idOf(d.by) || String(d.by || '').slice(0, 60) || null, turn: s.turn } });
                break;
            }
            case 'offer':
                offer(d);
                break;
            case 'bid':
                bid(d);
                break;
            case 'coin.gift': {
                const from = idOf(d.from);
                if(s.party?.members?.[from]) {reject(d,'party_custody','Member money must be transferred from their own balance.');break;}
                // Build .142: a campaign without formal private quests (every new one) books a gift only through giftFree.
                // Build .281 (Wirtschaftsreview S1): what follows is the legacy private-quest path of historical campaigns
                // alone (the wages of a private job, ENT-368); the free-path conditions after this return were dead.
                if (!privateQuestsOf(s)) { giftFree(d, from); break; }
                if (from === 'pc') { reject(d, 'coin', 'Alaric does not gift himself coin'); break; }
                const refusal = coinRefusal(d, from);
                if (refusal) {
                    reject(d, refusal.rule, refusal.why);
                    const correction = `Alaric's purse did not change: the ${d.gold} gold from ${String(d.from).slice(0, 60)} in the last reply were not booked (${refusal.fix}).`;
                    if (!corrections.includes(correction)) corrections.push(correction);
                    break;
                }
                const coin = s.entities.pc.sheet.gold;
                const gold = evidenced(d.gold, d.said, d);
                if (gold === null) {
                    reject(d, 'coin', `${d.gold} gold is no sum the reply names`);
                    const correction = `Alaric's purse did not change: the ${d.gold} gold from ${String(d.from).slice(0, 60)} in the last reply were not booked (the reply names no such sum).`;
                    if (!corrections.includes(correction)) corrections.push(correction);
                    break;
                }
                const wage = privateMode ? paymentJob(s, d, from, fw.accept.filter(x => x.type === 'quest.close' && x.status === 'completed').map(x => x.quest)) : null;
                if (wage) { deferSettlement(d, () => finishPayment(d, wage, from, gold), wage.job?.id); break; }
                grant('envelope.give');
                emit(coinMove(s, { id: 'pc', delta: gold, why: `${from ? entityLabel(s, from) : d.from}: ${String(d.why || 'a gift').slice(0, 80)}`, base: coin }));
                break;
            }
            case 'coerce':
                coerce(d);
                break;
            case 'quest.offer':
                questOffer(d);
                break;
            case 'quest.detail': {
                const q = questRef(d.quest);
                if (!q) { reject(d, 'quest', 'unknown quest'); break; }
                // A Guild contract's note keeps the story, not the engine's state: a clause that states its status,
                // payout, XP or rank is dropped (live run 30.09.2026 22:41: "Contract registered and active; payout
                // 60 cp" while it was still on the board), and a status the contract is not in is corrected. So is a
                // clause that changes the mechanics (another payout, a payment withheld, the fee); the firewall refuses
                // such a note when it keeps no story. A hunt is proven by the trophies of its kills at a Guild hall: a
                // local inspection or signature the story makes a condition is no part of it (live 30.09.2026 14:56:
                // "the steward must inspect and sign before payment"). The rest of the note (route, contacts, what was
                // seen) stays.
                // Patch 7.2C: a quest note keeps no death the engine has not booked either
                const deaths = trueDeaths(String(d.note));
                let termsCut = false;
                if (deaths.refused.length && !deaths.text) { reject(d, 'engine_owned_combat', `a quest note of deaths the engine has not booked (${deaths.refused.map((x) => x.why).join('; ')})`); break; }
                let note = deaths.text;
                const delivery = cPath && q.kind === 'guild_contract' && rulesetOf(s) >= 2 && deliveryObjectives(q).length > 0;
                // review of .300 (GPT): a Guild delivery's goods, destination and settlement are fixed at its publication as
                // a contract v2's terms are: the story adds no deadline, place or condition to either, by the same rule
                // (termClause); a story detail that is no term of the contract ("the wagon must be back by noon") stays a note
                const terms = cPath && q.kind === 'guild_contract' && (isV2(q) || delivery);
                const isTerm = (clause) => termClause(q, clause);
                if (q.kind === 'guild_contract') {
                    // the one free-text rule of the Decision Ownership (src/v4/ownership.js), with the hunt's sign-off
                    const hunt = isHunt(q, content);
                    const cut = stripOwned(note, { store: 'note', quest: q, extra: clause =>
                        (hunt && SIGN_OFF.test(clause) && REQUIRE.test(clause))
                        || (delivery && additionalContainerReturn(q, clause))
                        || (terms && isTerm(clause)) });
                    if (cut.claims.some((c) => wrongClaim(c, q)) && !corrections.includes(statusCorrection(q))) corrections.push(statusCorrection(q));
                    const signOff = cut.other.filter((clause) => hunt && SIGN_OFF.test(clause) && REQUIRE.test(clause));
                    if (hunt && signOff.length) {
                        // Prototype C (4.3.0-c.6): its contract slip shows the outcome; trophies are loot
                        const correction = cPath ? `"${q.title}" is a hunt contract: the Guild pays it at a Guild hall once its contract slip shows the outcome READY; no local inspection, witness, signature or trophy is required.`
                            : `"${q.title}" is a hunt contract: the Guild pays it on the trophies of the kills brought to a Guild hall; no local inspection, witness or signature is required.`;
                        if (!corrections.includes(correction)) corrections.push(correction);
                    }
                    if (delivery && cut.other.some((clause) => additionalContainerReturn(q, clause))) {
                        corrections.push(`"${q.title}": the original delivery destination and terms are unchanged. No additional return duty was booked.`);
                    }
                    if (terms && cut.other.some((clause) => !signOff.includes(clause) && isTerm(clause))) {
                        const correction = `"${q.title}": its terms are the engine's and unchanged (${(q.objectives || []).map((o) => blockOf(o.block)?.line?.(o, q) || (o.verb && o.where ? `${o.verb.toLowerCase()} ${o.what} to ${o.where}` : o.what)).join('; ')}; paid only at a Guild desk at his turn-in). The story adds no place, deadline, condition or amount to it; the one recorded in the last reply was not kept.`;
                        if (!corrections.includes(correction)) corrections.push(correction);
                        termsCut = true;
                    }
                    if (!cut.kept.length) { reject(d, cut.other.length || cut.altered.length ? 'guild_quest_detail' : 'engine_owned_detail', 'a Guild contract note keeps the story; its status, payout, XP, rank and (for a hunt) the proof are the engine\'s'); break; }
                    note = cut.kept.join(' ');
                }
                // AP-05 (.300): a contract v2 (and, review of .300, a Guild delivery) keeps no schedule of the story's that is one of its terms
                const schedule = d.schedule && !termsCut && !(terms && isTerm(String(d.schedule))) ? String(d.schedule).slice(0, 80) : null;
                emit({ t: 'quest.detailed', d: { id: q.id, note, schedule } });
                break;
            }
            case 'quest.progress':
            case 'quest.ready':
            case 'quest.close':
                // User23 R1: a contract v2's readiness, or an objective of it done, is read from its goal after this reply's
                // arrivals (goalClaim): it waits with the other settlements
                if (cPath && rulesetOf(s) >= 2 && (d.depends_on?.some(pendingSeq) || goalClaim(d))) deferSettlement(d, () => questClaim(d, true));
                else questClaim(d);
                break;
            case 'listing.gone': {
                // The same reply in which the player reads an official board is not allowed to retroactively take
                // away its just-published choices. On Prototype C the current-day board stays Alaric's stable choice set;
                // background adventurers do not get a second chance to consume one on a later reply either.
                if ((outcome.board?.listings || []).some((id) => id === (typeof d.listing === 'string' ? d.listing : questRef(d.listing)?.id))) {
                    reject(d, 'board_first_display', 'a listing just presented as available cannot vanish retroactively during the same board-reading reply');
                    const title = questRef(d.listing)?.title || String(d.listing?.new || d.listing);
                    const correction = cPath
                        ? `The newly displayed Guild listing "${title}" remains AVAILABLE to Alaric for this Guild day; background adventurers do not consume one of his five daily choices.`
                        : `The newly displayed Guild listing "${title}" remains AVAILABLE. The previous reply's claim that it had just been taken was not booked; only a later established event may remove it.`;
                    if (!corrections.includes(correction)) corrections.push(correction);
                    break;
                }
                const q = questRef(d.listing);
                // Prototype C (4.3.0-c.5): nor the contract the engine takes for him at the hall this reply brings him to
                if (q && (outcome.conditionals || []).some((k) => k.kind === 'accept' && k.quest === q.id)) {
                    reject(d, 'engine_booked', 'the contract he takes on his arrival in this reply is the engine\'s to book');
                    const correction = `Nobody else took the Guild contract "${q.title}" in the last reply: the engine books it for Alaric when he reaches its Guild hall, else it stays on the board.`;
                    if (!corrections.includes(correction)) corrections.push(correction);
                    break;
                }
                if (!q || q.status !== 'listed') { reject(d, 'quest', 'no such listing on the board'); break; }
                const key = Object.keys(s.guild.boards).find((k) => s.guild.boards[k].listings.includes(q.id));
                // Prototype C daily board is the player's stable set of choices. Ambient adventurers may exist in the
                // fiction, but they do not consume one of Alaric's remaining same-day listings. Explicit withdrawal or
                // expiry is a different world event and remains possible.
                if (cPath && d.why === 'taken_by_other' && key && s.guild.boards[key].day === today(s)) {
                    reject(d, 'board_stable_player', 'another adventurer does not consume Alaric\'s stable same-day Guild listing');
                    const correction = `The Guild listing "${q.title}" remains AVAILABLE to Alaric for this Guild day; another adventurer taking work in the background does not remove one of his five daily choices.`;
                    if (!corrections.includes(correction)) corrections.push(correction);
                    break;
                }
                grant('world.taken');
                // .281 (ENT-344, V4): the one way a listing leaves its board, with the story's reason
                listingsGone(s, [q.id], d.why, 'world', emit);
                break;
            }
            case 'overreach':
                overreach(d.kind, d.what);
                break;
            default:
                reject(d, 'unknown', `the engine has no handler for ${d.type}`);
        }
        acceptStep(d);
        if (acceptedSteps.has(String(d.seq)) && ['enter', 'person.new'].includes(d.type)) settleCanonicalPurchases();
        if (waitingWay && !waitsHere(waitingWay.g)) setOut(); // Arch-P3/4 fix (§13.4.2): the step it waited for is settled
    }
    // a hand-over whose offer never came to be (refused) stands as the story told it
    settleDeferred();
    // Arch-P4 fix (Kanon §2 Namenswissen, §13.7.2): the part of a name this reply or his message says is what Alaric knows of
    // it, whatever lines the answer holds. The pass at the end of reportToEvents runs only where a line goes through it (v3);
    // a reply of other lines alone (a person met elsewhere, answer, place or time lines) learned nothing, so "Hild and I set
    // off west" left her a stranger to him. Once here after the lines; where v3 already ran it, nothing is left to learn
    { const was = step; step = { kind: 'delta', type: 'person', seq: 0, granted: new Set() };
        for (const e of heardNameEvents(s, `${prose}\n${s.last?.input || ''}`)) emit(e);
        step = was; }

    // Patch 7 (the open point of the Patch 6 review): a feature that a hazard is part of (on), that stands in a way or
    // holds a thing, named before the same report established it: found now by its name where it was named, once,
    // whatever the order of the report (no second chest, the trap stays hidden); a thing's container by its name
    // when he reaches for it (in_name: commands.js take)
    for (const r of pendingRefs) {
        step = { kind: 'delta', type: r.kind === 'on' ? 'feature' : 'passage', seq: r.seq ?? 0, granted: new Set() };
        const target = wayFeature(r.name, r.at);
        if (!target) continue;
        if (r.kind === 'on' && s.features[r.id] && !s.features[r.id].on && target !== r.id) emit(featureEvent({ ...s.features[r.id], on: target }));
        if (r.kind === 'way' && s.links[r.id] && !s.links[r.id].feature) emit(linkEvent({ ...s.links[r.id], feature: target }));
    }
    // Arch-P3/4 fix (§13.4.1, §13.4.3): a way on to a place not known yet that the reply did not end (no place line took him
    // into it: he is still on the road) leaves him the goal of finding it; a stopover the reply ended leaves none
    if (openFindGoal && transit && s.scene.at === transit) goOnGoal(openFindGoal);
    // Arch-P3/4 fix (Patch 5 seek, as before Arch-P3): one the reply ended (a place line took him into a place) is found there:
    // the goal with no place he went on with (its intent, or the one of its words) is done at that place
    else if (openFindGoal && arrived && arrived !== transit && s.places[arrived]) {
        const g = openFindGoal;
        const i = Object.values(s.intents || {}).find((x) => ['active', 'paused'].includes(x.status) && x.seek && !x.place && (x.id === g.intent || normText(x.seek) === normText(g.newName || '')));
        if (i) {
            const previousStep = step;
            step = { kind: 'engine' };
            grant('player.goal');
            emit({ t: 'intent.set', d: { intent: { ...i, place: arrived, status: 'done', updated: { turn: s.turn, minute: s.clock.minute }, why: `he found it: ${placeName(s, arrived)}` } } });
            step = previousStep;
        }
    }

    // 3. what the extractor answered about the player's commands
    step = { kind: 'expected' };
    for (const [k, type] of Object.entries(outcome.expected_keys || {})) {
        const e = expected[k];
        if (!e) continue;
        if (type === 'activity' && !(timeUsed - wayUsed) && Number.isInteger(e.minutes) && e.minutes > 0) {
            const m = Math.min(e.minutes, Math.max(0, cap - timeUsed));
            if (m > 0) { emit({ t: 'time.advanced', d: { minutes: m, why: 'activity' } }); timeUsed += m; }
        }
        // .281 GR1 (ENT-358): a purchase of other goods is no arrival of this TAKE and does not stand in for its object
        // (a purchase of these very goods still does: no second piece of them is made)
        // .282 GPT-282-R2 (E2-A): a thing that comes into being in this reply in a living person's hands and is handed to him
        // is that person's gift: this TAKE's arrival only where it is this TAKE's own goods (a stamina potion Wren presses
        // on him is not the healing potion he takes from the shelf). A thing of theirs that was there before and is handed
        // over by its ID stays what his TAKE from them got him (the bag Wren offered)
        const own = (id) => !!auth.takeNames?.[k] && !!s.objects[id] && sameGoods(auth.takeNames[k], s.objects[id].name);
        const gift = (from) => { const h = events.find((x) => x.t === 'object.created' && x.d.object.id === from)?.d.object.holder;
            return !!h?.entity && h.entity !== 'pc' && statusOf(s, h.entity) !== 'dead'; };
        const takeArrival = (id, from = id) => (gift(from) ? own(id) : !boughtIds.has(id) || own(id));
        if (!camp && type === 'take' && e.taken === true && !events.some((x) => x.t === 'object.created' && x.d.object.holder?.entity === 'pc' && takeArrival(x.d.object.id)) && !events.some((x) => x.t === 'object.moved' && x.d.to?.entity === 'pc' && takeArrival(x.d.split || x.d.id, x.d.id))) {
            const name = (auth.takeNames || {})[k];
            // A bare confirmation cannot override a refused duplicate declaration. A genuinely new find
            // with no catalog conflict still uses the established fallback (e.g. the boards from the woodpile).
            // .281 Etappe 9 (U5): what he already holds is no source of a TAKE of a new thing (takeSources)
            if (name && cPath && rulesetOf(s) >= 2 && (refusedDuplicateTake.has(k) || (s.scene.at === state.scene.at && takeSources(state, name).length))) {
                if (!refusedDuplicateTake.has(k)) openP({ seq: Number(k), type: 'expected' }, 'TAKE needs the existing object ID; no second copy was established');
            } else if (name && cPath && rulesetOf(s) >= 2 && foundNotTaken.length) {
                // Korrekturrunde 1 (K1-06, GPT-P5-05; E-questobjekt): the reply put the contract's thing in his hands, found
                // here, and his TAKE's words do not name it ("the tin cup" for Senna's tin coo): it lies here, found and his
                // to take by its id; no ordinary piece of his words is made beside or instead of it (until K1: "tin cup" in
                // his hands, the contract's thing on the floor). Which thing the reply meant is not guessed: nothing of the
                // TAKE is booked, another thing the reply shows in his hands has its own object line
                openP({ seq: Number(k), type: 'expected' }, `the reply showed him finding ${foundNotTaken.join(', ')}, which lies here now; no other piece was made in its stead: a TAKE of it by its id takes it`);
            } else if (name && !isLooseCoin(name)) {
                // .281 Etappe 5 (B15, ENT-358): as many as his TAKE step took (commands.js take: auth.takeQty), and the
                // object is that step's own (the USE that waits for it reads it, below)
                const units = Number.isSafeInteger(auth.takeQty?.[k]) && auth.takeQty[k] > 1 ? auth.takeQty[k] : 1;
                const id = uniqueObjectId(s, tag, name);
                emit({ t: 'object.created', d: { object: { id, name, kind: 'item', stack: false, qty: units, unit: null, ...itemTraits(content, { name, balance: true }, s.clock.minute), holder: { entity: 'pc' }, marks: [], for_quests: [], source: { turn: s.turn, how: 'taken' } } } });
                takenByStep.set(String(k), id);
            }
        }
        // Handel Stufe 1.8 (GPT-Korrektur 3, NSC-Autonomie): the payee or seller refused in this reply: the step's open card
        // closes now, no button stays that could pay against that choice (commands.js cardAnswer)
        if (type === 'card' && e.refused === true) refusedCard(k);
        if ((type === 'buy' || type === 'pay') && e.taken_anyway === true) overreach(type === 'buy' ? 'purchase' : 'payment', `the reply had Alaric ${type === 'buy' ? 'take or use what he had not bought' : 'pay'} although he had not agreed`);
        if ((type === 'buy' || type === 'pay') && e.priced === true) {
            for (const dec of s.decisions.filter((x) => x.seq === Number(k) && x.turn === s.turn && !x.priced)) emit({ t: 'decision.opened', d: { decision: { ...dec, priced: true } } });
        }
        if (type === 'sell' && !explicitTravel) sale(k, e);
        if (type === 'sell' && explicitTravel && e.sold && !events.some(x => x.t === 'transaction.completed' && x.d.to === 'pc')) {
            // Mechanikrunde N9 B (ENT-425): the sale the reply told at a price his sale allows is his card to confirm
            // (saleCard); a sale summary itself still pays nothing
            if (!saleCard(k, e)) reject({ seq: Number(k), type: 'expected' }, 'sale_evidence', 'a sale summary cannot pay without an accepted matching bid');
        }
    }

    // .287 (GPT-287-02): a hunt he searched in this turn (pulse.js huntSearch; rolled here or booked on his arrival, found or
    // not: the place's search record, features.js) takes time even where the reply told none – the engine's incidental
    // minimum after it, so the same hunt goes on later (searchGoesOn) and is never a free roll. None where time passed after
    // it already, none for a search not done (refused, searched already, held for an arrival that did not come)
    // K1 (GPT-K-02, Arch-Paket 3): the same rule as for a reply the world never received (pulse.js huntOwed, runtime.js)
    if (auth.c) {
        const m = huntOwed(s, content, { used: timeUsed, cap });
        if (m > 0) { emit({ t: 'time.advanced', d: { minutes: m, why: 'search' } }); timeUsed += m; }
    }
    // Arch-Paket 3 (K0 quarry, simplified; K3 port): a hunt's search held for his arrival, or beside a way of this message,
    // is resolved once the reply has him at its place: what the reply admitted at that visit (the one animal, a sign of it),
    // else the engine's own result there (the animal it sought, or a fresh trail). Nothing where he did not get there
    if (auth.c) {
        const pending = (outcome.search_checks || []).filter((c) => c.quarry && c.success && !c.result);
        if (pending.length === 1 && outcome.search_checks.length === 1) {
            const c = pending[0];
            const held = conditionals.find((k) => k.kind === 'search' && k.seq === c.seq);
            if (s.scene.at === c.at && (!held || held.done)) {
                const since = events.findLastIndex((e) => e.t === 'scene.moved' && e.d.at);
                const result = reportedQuarry(s, content, c.quarry, events.slice(since + 1))
                    || (c.quarry.goal === 'individual' ? findIndividual(s, content, c.quarry, dice, emit) : quarryTrail(s, c.quarry, emit));
                if (result) emit({ t: 'search.quarry', d: { seq: c.seq, turn: s.turn, at: c.at, result } });
            }
        }
    }

    function giveReceiver(k) {
        if (k.to) return k.to;
        const label = normText(k.toName || '').replace(/^the /, '');
        if (!label) return null;
        const matches = s.scene.present.filter(id => {
            const e = s.entities[id];
            return e?.kind === 'npc' && [e.name, e.known_name, e.descriptors?.[0], truth(s,id,'occupation')[0]?.o]
                .some(x => x && normText(x).replace(/^the /, '') === label);
        });
        return matches.length === 1 ? matches[0] : null;
    }
    // Patch 8: he went on into a new part of a Living Dungeon where the engine placed its encounter ahead, and the story
    // did not bring it: it is there all the same (the next reply shows it); the level's progress never rests on wording
    const placed = freshPart && livingOf(s, trueDungeonOf(s, freshPart))?.ahead;
    if (placed && placed.turn === s.turn && !s.encounter) {
        const x = livingOf(s, trueDungeonOf(s, freshPart));
        const a = [placed, placed.next].filter(Boolean).find((y) => y.floor === floorAt(s, freshPart));
        const sl = a && x.run.floors[a.floor]?.slots.find((y) => y.id === a.slot);
        if (sl && !slotMet(sl) && !resolved(s, sl) && !sl.entities.some(id => namedHere.has(id))) {
            step = { kind: 'engine' };
            const reserved = !!sl.entities.length;
            const ids = newEntity({ seq: 0, type: 'creature.new', ref: sl.ref, species: sl.species, anchor: sl.anchor, desc: [], count: sl.count, present: true, band: 'MEDIUM', more: true }, 'creature', { slot: { root: x.id, floor: a.floor, slot: sl, existing: reserved } });
            if (ids.length && reserved) corrections.push('ENGINE ENCOUNTER — here: '+ids.map(id=>s.entities[id].name).join(', '));
            else if (ids.length) corrections.push(`ENGINE ENCOUNTER — ${sl.roster ? slotSay(sl) : sl.name ? sl.name : `${sl.count} ${sl.species}${sl.count > 1 ? 's' : ''}`} ${sl.count > 1 ? 'are' : 'is'} here in ${placeName(s, freshPart)} (the engine placed ${sl.count > 1 ? 'them' : 'it'} for this part of level ${a.floor}): the next reply shows ${sl.count > 1 ? 'them' : 'it'} at once.`);
        }
    }

    if (explicitTravel) {
        step = { kind: 'engine' };
        for (const { dec, why } of settleCanonicalPurchases()) {
            const notice = `NOT BOUGHT — ${dec.what}: ${why}. No purchase was booked; establish a present seller and valid offer within the accepted price/funds, then repeat the purchase.`;
            system.push(notice); corrections.push(notice);
        }
        for (const dec of s.decisions.filter(x => ['purchase', 'sale'].includes(x.kind)))
            emit({ t: 'decision.closed', d: { id: dec.id, status: 'expired' } });
    }
    // Arch-P3/4 fix (§13.4.2): a way that waited for a purchase or sale here sets out once it is settled or lapsed
    if (waitingWay) setOut();

    // 4. what waited for the reply and did not happen
    step = { kind: 'conditional' };
    // Patch 3: what he uses of a thing he took in this very reply (commands.js use, condition 'taken'): the thing the
    // story let him take, in the amount he uses; a tool stays his. Nothing taken, nothing used.
    // .281 Etappe 5 (Wirtschaftsreview B1, S2; ENT-358): bound to its own TAKE step (k.take), which the reply must
    // confirm (expected.<take>.taken), and to the one object that step got him: what came into his hands under his take
    // in this reply (a thing the reply put in his hands, a thing of this place or of a body here moved to him; never a
    // purchase or a hand-over of the living), or that step's fallback object. Where several things came so, the one of
    // this step's own goods and no other step's; never a namesake among everything he got. The same handler as his
    // own USE books effect and consumption together (commands.js useItem): a potion heals, a full resource or a fight
    // the reply brought refuses it, a tool stays his; a Return Stone or a Skill Stone is not used after a reply
    const ownTakes = Object.keys(auth.takeNames || {});
    const takenNow = () => {
        const ids = [];
        for (const e of events) {
            if (e.t === 'object.created' && e.d.object.holder?.entity === 'pc' && e.d.object.source?.how === 'taken') ids.push(e.d.object.id);
            else if (e.t === 'object.moved' && e.d.to?.entity === 'pc') {
                const from = state.objects[e.d.id]?.holder || events.find((x) => x.t === 'object.created' && x.d.object.id === e.d.id)?.d.object.holder;
                if (from?.loc || (from?.entity && from.entity !== 'pc' && statusOf(s, from.entity) === 'dead')) ids.push(e.d.split || e.d.id);
            }
        }
        // .281 GR1: a displayed ware (holder loc) he bought came by that purchase (boughtIds), not by his TAKE
        return [...new Set(ids)].filter((id) => s.objects[id]?.holder?.entity === 'pc' && !boughtIds.has(id));
    };
    for (const k of conditionals.filter((x) => !x.done && x.kind === 'use')) {
        const own = String(k.take);
        if (expected[own]?.taken !== true) continue; // his TAKE did not happen: nothing used (cmd.expired below)
        const others = new Set([...takenByStep].filter(([key]) => key !== own).map(([, id]) => id));
        const ids = takenByStep.has(own) ? [takenByStep.get(own)] : takenNow().filter((id) => !others.has(id));
        const name = (auth.takeNames || {})[own] || k.name;
        // .282 K2 (GPT-281-E5-01/02): the thing his own TAKE step got him, by that step's own words even where it is the only
        // thing he took (a copper coin is no healing potion), and still his in the units this USE spends: a second USE of
        // the same fallback object, or of one used up meanwhile, uses nothing
        const pick = takenByStep.has(own) ? ids
            // .282 GPT-282-R2: by the goods themselves, never one shared word ("mana potion" is no healing potion)
            : ids.filter((id) => sameGoods(name, s.objects[id].name)
                && !ownTakes.some((x) => x !== own && sameGoods(auth.takeNames[x], s.objects[id].name)));
        if (!ids.length) continue;
        k.done = true;
        if (pick.length !== 1) {
            const line = `NOT USED — ${name}: it is not clear which of the things he took in the last reply his take (step ${own}) got him; nothing was used up, it all stays his.`;
            emit({ t: 'cmd.completed', d: { seq: k.seq, ok: false, reason: 'which taken thing' } });
            system.push(line); corrections.push(line);
            continue;
        }
        const held = s.objects[pick[0]];
        const units = Number.isSafeInteger(k.qty) && k.qty >= 1 ? k.qty : 1;
        if (held?.holder?.entity !== 'pc' || (held.qty ?? 1) < units) {
            const line = `NOT USED — ${name}: what his take (step ${own}) got him is no longer his to use${held?.holder?.consumed ? ' (it was used up already)' : ''}; nothing more was used up.`;
            emit({ t: 'cmd.completed', d: { seq: k.seq, ok: false, reason: 'not his any more' } });
            system.push(line); corrections.push(line);
            continue;
        }
        const r = useItem(s, content, s.objects[pick[0]], { qty: k.qty, seq: k.seq, emit, c: cPath, after: true });
        const ok = r.status === 'resolved';
        emit({ t: 'cmd.completed', d: { seq: k.seq, ok, reason: ok ? null : r.reason || r.status } });
        if (!ok) { system.push(r.line); corrections.push(r.line); }
    }
    for (const k of conditionals.filter(x => x.kind === 'craft')) {
        const material = s.objects[k.material];
        if (expected[k.seq]?.done !== true || s.scene.at !== k.at || material?.holder?.entity !== 'pc' || k.qty > material.qty) continue;
        emit({t:'object.consumed',d:{id:material.id,by:'craft',qty:k.qty}});
        k.done = true;
        emit({t:'cmd.completed',d:{seq:k.seq,ok:true,reason:null}});
    }
    // Settle private work only after this reply's actual arrivals and conditional actions.
    // Completion and wage order in the extractor answer cannot change the result.
    step = { kind: 'engine' };
    blockedJobs = privateMode ? recordJobWork(s, emit, outcome, expected, events, explicitTravel ? reachedGoals : null) : new Set();
    // Sources settle before dependants. Wages still wait for this reply's private close,
    // even when the extractor reported the payment first. Every queued item runs at most once.
    const waiting = settlements.sort((a, b) => a.d.seq - b.d.seq);
    while (waiting.length) {
        const before = waiting.length;
        for (const entry of [...waiting]) {
            const { d, finish, job } = entry;
            if (d.depends_on?.some(pendingSeq)) continue;
            if (job && waiting.some(x => x.d.type === 'quest.close' && x.d.status === 'completed' && questRef(x.d.quest)?.id === job)) continue;
            pendingSteps.delete(d);
            step = { kind: 'delta', type: d.type, seq: d.seq, granted: new Set() };
            if (d.depends_on?.some(seq => !acceptedSteps.has(String(seq)))) reject(d, 'quest_dependency', 'a cited supporting step failed its final validation');
            else finish();
            acceptStep(d);
            waiting.splice(waiting.indexOf(entry), 1);
        }
        if (waiting.length === before) {
            // Only an unresolvable dependency remains (for example, work closed on proof of its own wages).
            for (const { d } of waiting.splice(0)) {
                step = { kind: 'delta', type: d.type, seq: d.seq, granted: new Set() };
                pendingSteps.delete(d);
                reject(d, 'quest_dependency', 'the supporting steps cannot be confirmed independently');
            }
        }
    }
    step = { kind: 'engine' };
    for (const id of readied) {
        const r = contractReady(s, content, s.quests[id], { c: true });
        const correction = `"${s.quests[id].title}" is NOT READY for turn-in yet: ${r.reason}. Its goal and recipient stay as they are: it is done when he hands it over there (no new recipient, address or condition).`;
        if (r.mode === 'not_delivered' && !corrections.includes(correction)) corrections.push(correction);
    }

    // .282 K3: a contract v2 settled on his arrival at a hall is his report to the counter: whoever the reply shows at that
    // counter while he is still there hears it too (guild.js reportEvents: what he knows, never twice)
    step = { kind: 'engine' };
    for (const x of settledAt) if (s.scene.at === x.hall && s.quests[x.quest]) reportEvents(s, s.quests[x.quest]).forEach(emit);
    latch(); // .281 D1a (GPT-D-01): before the deferred turn-in
    step = { kind: 'conditional' };
    // Deferred READY/proof checks now settled: retry only the player's still-current desk handover.
    for (const k of conditionals.filter(x => !x.done && x.kind === 'turn_in' && hallOf(s, s.scene.at) && (
        x.guild_candidate ? arrivals.has(s.scene.at) && candidateHallReached(x) : hallOf(s, s.scene.at) === x.hall))) {
        const q = s.quests[k.quest];
        const r = q?.status === 'active' ? completeContract(s, content, q, emit, { step: k.seq, c: cPath, partial: k.partial === true }) : { ok: false, reason: 'the contract is no longer active' };
        k.done = true;
        if (r.ok) deskVisits.set(String(k.seq),sceneEpoch);
        // OR282-C03: the settlement on his arrival tells what the desk at once tells: the payout and its split
        if (r.ok) system.push(`TURNED IN — ${q.title}: the Guild paid ${r.pay} gold.${settlementSplit(s, content, q, r)}`);
        emit({ t: 'cmd.completed', d: { seq: k.seq, ok: r.ok, reason: r.reason ?? null } });
        if (!r.ok) system.push(`TURN-IN REFUSED — ${q?.title || k.quest}: ${r.reason}`);
    }
    // a trap of a place he did not get into does not spring (no expiry of his GO for it: the GO stands as it went)
    for (const c of conditionals.filter((x) => !x.done && x.kind !== 'spring')) {
        emit({ t: 'cmd.expired', d: { seq: c.seq, reason: 'the condition did not happen in this reply' } });
        // .286 (OPT D2): the search of a place he did not get to did not happen – the next reply hears it
        if (c.kind === 'search' && s.places[c.at]) {
            const fix = `Alaric did not get to ${placeName(s, c.at)} in the last reply: his search there did not happen and found nothing.`;
            if (!corrections.includes(fix)) corrections.push(fix);
        }
    }

    // NPC E2-A: a met of a GO step that brought him nowhere enters no one; the desk steps' actual handlers
    step = { kind: 'expected' };
    if (explicitTravel) for (const [k, type] of Object.entries(outcome.expected_keys || {})) {
        if (type !== 'go' || reachedGoals.has(k) || !Array.isArray(expected[k]?.met)) continue;
        for (const m of expected[k].met) reject({ seq: Number(k), type: 'expected', met: m }, 'met_without_arrival', `GO step ${k} did not bring him to its place in this reply`);
    }
    if (explicitTravel) deskHandlers();

    // 5. who noticed him, his introduction, his own record of the turn, a fight the reply committed to
    step = { kind: 'engine' };
    if (campAt() && !s.places[s.scene.at].camp_stock) {
        const ids = [...new Set([...campObjects(s, s.scene.at).map(o => o.id), ...newlySeen])];
        if (ids.length) emit({t:'place.updated', d:{id:s.scene.at, set:{camp_stock:ids}}});
    }
    // Prototype C (4.3.0-c.6): his contract slips show what the engine holds of their contracts (READY, COMPLETED)
    // Patch 8: what the reply's arrivals and deaths bring about in a Living Dungeon (a level cleared, its contracts)
    if (cPath) syncEvents(s, content, emit, { touch: [trueDungeonOf(s, s.scene.at)] });
    latch(); // .281 D1a: what this reply's arrivals achieved, before the slip shows it
    // .281 Etappe 12 Teil C (D1a; Fachplan D §8.4 N12): a contract v2 whose goal this reply made impossible; no payment
    // Questarchitektur (research 11 §3): finalize windows after ordered event goals, before failing a contract
    if (cPath) windowEvents(s, content, emit);
    if (cPath) impossibleEvents(s, content, emit);
    if (cPath) slipMarks(s, content, emit);
    // Arrival resets visibility as always. Only now, after this room's complete population (including
    // the Living Dungeon fallback), can the existing opposed Stealth check resolve this one GO.
    const arrivedStealth = stealthGo && stealthAt === s.scene.at && s.scene.at !== startAt && s.scene.at !== transit && !s.encounter;
    // Arch-P5 fix (category A, a regression of Arch-Paket 3; §13.1 P: Würfe): his sneaking step within the place he is at
    // (commands.js auth.sneak; "Detection awaits actual observers") is the opposed Stealth check against those present there,
    // as the local stealth of his local step was until Arch-Paket 3 – when no sneaking way of his arrived this turn
    const localStealth = !arrivedStealth && !!auth.sneak && auth.sneak.at === s.scene.at
        && s.scene.present.some((id) => id !== 'pc' && statusOf(s, id) !== 'dead');
    if (arrivedStealth || localStealth) {
        const r = bookStealth(s, content, dice, emit, { what: localStealth ? 'local stealth' : 'arrival stealth', at: s.scene.at, turn: s.turn, seq: localStealth ? auth.sneak.seq : stealthGo.seq });
        if (r.check.success) {
            for (const p of [...s.pending_combat]) if (s.scene.present.includes(p.by) && s.scene.awareness[p.by] !== 'aware') {
                emit({ t: 'combat.pending_cleared', d: { by: p.by } });
            }
        }
        corrections.push(`${localStealth ? 'LOCAL' : 'ARRIVAL'} STEALTH — ${placeName(s, s.scene.at)}: ${r.check.success ? 'SUCCESS; use the engine concealment and observer awareness, not an earlier narrated discovery' : 'FAILURE; use the engine observer awareness. Detection alone is not an attack'}. No further movement or attack was chosen.`);
    }
    else if (stealthGos.some(g => g.manner?.scope === 'destination')) {
        system.push(`DESTINATION STEALTH NOT RESOLVED — current location: ${placeName(s, s.scene.at)}. The voluntary target arrival was not confirmed; no destination Detection result or future stealth permission was granted.`);
    }
    // .286 (GPT-OPT-05, C2-s286 T132): what follows is the engine's own turn end (perception, his introduction, the episode
    // memory of the reply), never a write of the reply's last delta (a leave does not write memory: Decision Ownership)
    step = { kind: 'engine' };
    if (cPath && rulesetOf(s) >= 2) foesTogether(); // User30 .289 (A2, C30-08)
    perceive();
    selfIntro(s, emit, content.start.pc.full_name);
    const ep = episode(s, msg);
    if (ep) emit({ t: 'memory.recorded', d: { memory: ep } });
    for (const member of following(s)) if (member.combat && !s.entities[member.who].sheet) {
        materialise(s,content,dice,emit,member.who);
        bindPartyEquipment(s,content,member.who,emit);
    }
    const fightFrom = events.length;
    const opened = openCommitted(s, content, dice, emit, { hold: false, c: cPath });
    if (cPath && opened?.records?.length) latch();
    if (opened) opened.from = fightFrom;
    if (cPath && !opened) openEquipmentStock(s, content, emit);
    // .280 (Fable F4, ENT-312): the window's unseen lasts as long as the reply that tells it: a group that came on the
    // camp unseen and did not attack in it (no fight began or waits) is no longer hidden from him afterwards. Concealment
    // that is not the window's (his stealth, a check) is untouched; a later ambush needs its own cause
    if (unseenGroup?.ambush && !s.encounter && !(s.pending_combat || []).some((p) => unseenGroup.ids.includes(p.by))) {
        const still = (s.scene.concealed || []).filter((id) => !unseenGroup.ids.includes(id));
        if (still.length !== (s.scene.concealed || []).length) emit({ t: 'scene.concealed', d: { ids: still } });
    }
    // PULSE package A (plan §6 A5): what this reply did with the turn's window, separate from the engine's decision.
    // `narrated` is a booking-signal heuristic, not evidence of narrative quality or PULSE causality. Package B:
    // also for a Dungeon's window (its own foe rule governs there, so governs is false, yet the turn drew)
    if (pulse?.governs || pulse?.rolled) {
        const created = events.filter((e) => e.t === 'entity.created').map((e) => e.d.entity);
        const persisted = {
            threads: events.filter((e) => e.t === 'thread.set').length, npc_reentries: reenteredNpcs.size,
            persons: created.filter((x) => x.kind === 'npc').length, creatures: created.filter((x) => x.kind === 'creature').length,
            features: events.filter((e) => e.t === 'feature.set').length, objects: events.filter((e) => e.t === 'object.created').length,
            places: events.filter((e) => e.t === 'place.created').length,
            fight: !!opened || (s.pending_combat || []).length > 0,
            ...(pulse.frame === 'dungeon' ? { slots: events.filter((e) => e.t === 'dungeon.slot').length } : {}),
            rejected_pulse: rejected.filter((r) => ['pulse', 'pulse_take'].includes(r.rule) || (r.rule === 'road' && pulse.exposure === 'travel')).length,
        };
        const any = persisted.persons + persisted.creatures + persisted.features + persisted.objects + persisted.places + persisted.threads + persisted.npc_reentries > 0 || persisted.fight;
        // .278 B1 (1E): the halt or passing event of a leg and where it was booked, the arrival after a passing event, the
        // shelter that kept the weather off and the watch with its check and what came of an unseen group (diagnosis only)
        const b1 = {
            ...(typeof pulse.halt === 'boolean' ? { halt: pulse.halt } : {}),
            // .279 (GPT-278-01): halted where he already stood on the road, that is the stop
            ...(pulse.exposure === 'travel' && pulse.halt ? { stop: leg.booked.stop ?? (leg.halted && s.places[s.scene.at]?.kind === 'realm' ? s.scene.at : null) } : {}),
            // Arch-P3: a passing event happens on the way; his way arrives by default (no point on the way is booked)
            // Arch-P3/4 fix (§13.4.1): the engine's point on the way where a halt left him is no arrival
            ...(pulse.exposure === 'travel' && pulse.passing ? { passing_point: null, arrived_after_passing: !!arrived && arrived !== transit && s.scene.at === arrived } : {}),
            ...(pulse.sheltered ? { sheltered: pulse.sheltered } : {}),
            ...(pulse.interrupt?.watch ? { watch: { ...pulse.interrupt.watch, unseen: unseenGroup ? unseenGroup.ids : null, ambush: unseenGroup ? unseenGroup.ambush : null } }
                : pulse.watch ? { watch: { who: pulse.watch } } : {}),
            ...(!pulse.interrupt?.watch && unseenGroup ? { unseen: unseenGroup } : {}),
        };
        // .281 Etappe 10 (Fachplan B §2.2, 1E, 2C/2F): the motif of an open window's reply (the projection
        // s.pulse.recent[].motif) and the turn's hint with whether the reply booked something of it (a heuristic, like
        // `narrated`; diagnosis only, no authority)
        const motif = pulse.open ? motifOf(s, events, state) : null;
        const hint = auth.hint?.key ? { hint: auth.hint.key, hint_used: hintUsed(auth.hint, events, s) } : {};
        emit({ t: 'pulse.outcome', d: { v: 2, turn: s.turn, rolled: !!pulse.rolled, open: !!pulse.open, kind: pulse.kind ?? null,
            narrated: pulse.open ? (any ? 'likely' : 'none') : null, heuristic: true, persisted, ...b1, ...(motif ? { motif: motif.text, motif_ref: motif.ref } : {}), ...hint } });
        // package C (plan §6 C 5, §12.4 c): a pause the engine cut short for someone (danger, trouble) whom the reply did
        // not bring in: the next reply makes that cause plain, from the engine's event; no new attacker, no fight for it
        const x = pulse.interrupt;
        if (x && ['danger', 'trouble'].includes(x.cause) && !persisted.persons && !persisted.creatures && !persisted.fight && !persisted.rejected_pulse && !persisted.slots) {
            const booked = x.at_end ? `his ${x.of_min} min ${x.kind} ran in full` : `only ${x.after_min} of the ${x.of_min} min of his ${x.kind}${x.kind === 'wait' ? '' : ' and their recovery'} were booked`;
            const correction = `REST INTERRUPTED (the engine's, last turn): the last reply did not show what ${x.at_end ? `met him as his ${x.kind} ended` : `cut his ${x.kind} short`} at ${formatClock(x.minute)}: ${x.who ? `${x.who} of this level came upon him` : CAUSE_SHORT[x.cause]}; ${booked}. Make that cause plain in this reply as what ${x.at_end ? 'met' : 'woke or stopped'} him (it may still be near or already gone); bring in no new attacker or fight for it.`;
            if (!corrections.includes(correction)) corrections.push(correction);
        }
    }
    // Build .182 (P2-4, batch 12./13.11.2026 Mage T40 → T42): a status correction states the contract as it was when
    // it was written (the firewall reads every report before any is applied; a quest note at its own step). A contract
    // whose status this very reply changed (a turn-in booked on arrival, a give-up at the desk) is told as it now is:
    // its correction of an earlier status is replaced by the one of its final status, never "ACTIVE … nothing paid"
    // beside a booked payout. A correction of a contract whose status did not change stays as it is.
    for (const id of new Set(events.filter((e) => e.t === 'quest.status').map((e) => e.d.id))) {
        const q = s.quests[id];
        if (!q) continue;
        const now = statusCorrection(q);
        const stale = new Set(events.filter((e) => e.t === 'quest.status' && e.d.id === id && e.d.from !== q.status)
            .map((e) => statusCorrection({ ...q, status: e.d.from })));
        for (let i = 0; i < corrections.length; i++) if (stale.has(corrections[i])) corrections[i] = corrections.indexOf(now) >= 0 && corrections.indexOf(now) !== i ? null : now;
        for (let i = corrections.length - 1; i >= 0; i--) if (corrections[i] === null) corrections.splice(i, 1);
    }
    for (const who of deniedPresence) {
        if (!s.scene.present.includes(who) && s.entities[who]?.name)
            corrections.push(`${s.entities[who].name} is absent from the confirmed scene.`);
    }
    // Arch-Paket 4 (Fachplan §13.2.3): a paid service the reply shows given is owed no longer (trade.js claimsGiven); a
    // purchase of this turn the reply tells otherwise than booked stands as booked: the world diagnostic
    // trade_contradiction and its System line (trade.js tradeContradictions)
    step = { kind: 'engine' };
    for (const x of claimsGiven(state, s, events)) {
        emit({ t: 'service.fulfilled', d: { offer: x.offer, line: x.line, ...(x.units ? { units: x.units } : {}) } });
        // Arch-P5 fix (GPT-P34-05): a claim of several pieces given in part stays owed for the rest
        const rest = s.services?.find((y) => y.offer === x.offer && y.line === x.line && y.units > 1 && !y.fulfilled);
        system.push(rest ? `SERVICE GIVEN IN PART — ${x.what} (${entityLabel(s, x.by)}): ${rest.given} of ${rest.units} given now (${x.how}); the rest is still owed.`
            : `SERVICE GIVEN — ${x.what} (${entityLabel(s, x.by)}): paid before, given now (${x.how}); nothing of it is owed any more.`);
    }
    // User29 P12 (F7): a share the Guild holds for a companion is collected by them at any Guild hall where they stand in
    // his scene at the end of the turn (party_rewards.js custodyPickups): exactly the held amount, once, by its claim id
    for (const x of custodyPickups(s, emit, !!hallOf(s, s.scene.at)))
        system.push(`GUILD CUSTODY COLLECTED — ${entityLabel(s, x.who)} collects the held share (${formatGold(x.gold)}) of ${s.quests?.[x.source]?.title || x.source} at the Guild; nothing of it is owed by Alaric or changes his coin.`);
    if (cPath) for (const x of tradeContradictions(s, { before: state, deltas: answer?.deltas, positions: tradePositions(), idOf })) {
        system.push(`PURCHASE AS BOOKED — the reply told ${x.told}; booked: ${x.booked}. The booking stands; swipe to retell.`);
        moves.trade_contradiction = (moves.trade_contradiction || 0) + 1;
    }
    for (const [id, line] of cardLines) system.push((s.decisions || []).some((d) => d.id === id && d.state === 'needs_confirmation') ? line.open : line.lapsed);
    return { events, rejected, corrections, system, opened, state: s, arrivedHall, end: turnEnd(), ...(Object.keys(moves).length ? { moves } : {}), ...(snaps.length ? { snaps } : {}), ...(hints.length ? { hints } : {}) };

    /** Arch-Paket 4: what his trade steps of this turn bought (with the booked price) and the positions they named unbought. */
    function tradePositions() {
        const gold = (g) => {
            const l = Object.values(s.offers || {}).filter((o) => o.seller === g.seller && !o.bid).flatMap((o) => [...(o.lines || []), ...(o.settled || [])]).find((x) => x.what === g.what);
            const p = l ? linePrice(l, g.units) : null;
            return Number.isInteger(p?.gold) ? p.gold : null;
        };
        const status = new Map((outcome.resolutions || []).map((r) => [r.seq, r.status]));
        const tried = (planned || []).filter((c) => ['offer.accept', 'buy'].includes(c?.type) && status.has(c.seq) && status.get(c.seq) !== 'resolved').flatMap((c) => {
            const o = c.type === 'offer.accept' ? state.offers?.[c.offer] : null;
            if (o) return [...(o.lines || []), ...(o.settled || [])].filter((l) => !c.lines?.length || c.lines.includes(l.id)).map((l) => ({ seller: o.seller, what: l.what, units: 0 }));
            return c.type === 'buy' && c.what ? [{ seller: typeof c.from === 'string' ? c.from : null, what: c.what, units: 0 }] : [];
        });
        return [...bought.map((g) => ({ seller: g.seller, what: g.what, units: g.units, gold: gold(g) })), ...tried];
    }

    // ---------------------------------------------------------------------------------------------- the turn end
    /**
     * Fachplan Reise/Ort/Szene §4.9 (E1, L10): the end of this reply as one state for the player, the next narrator and the
     * prompt history (display.js, ui/model/turn_changes.js, host.js, context.js read it; nothing else decides it again):
     * where he is, and every place of this turn he did not get to – (1) an arrival the reply reported that was not booked
     * (whatever the rule), (2) a receipt of an arrival none of the reply's bookings stands for, (3) the goal of a way of
     * his without a booked end (one he is still approaching is underway, not missed), also of a later way of the message
     * refused before the reply (`planned`: the message's commands) – each with the class of its reason, and what of the
     * reply fell with them (scene_context). From this reply's own record only; no reading of the story.
     */
    function turnEnd() {
        const here = s.scene.at;
        const line = lineage(s, here);
        const moved = events.filter((e) => e.t === 'scene.moved' && e.d?.at).map((e) => e.d.at);
        const named = (name) => !!name && [...moved, ...line].some((id) => normText(s.places[id]?.name || '') === normText(name));
        // a place counts reached where he is or was booked in this reply; a goal also from inside it (the hall of the town he
        // set out for) once the reply moved him – standing still in it is not going out into it
        const inside = (to) => to === here || moved.includes(to) || (moved.length > 0 && line.includes(to));
        const missed = [];
        const seen = new Set();
        const add = (to, cls, extra = {}) => {
            if (to == null || to === 'here' || (typeof to === 'string' ? inside(to) : named(to?.name))) return;
            const name = typeof to === 'string' ? (s.places[to] ? placeName(s, to) : null) : String(to.name || '').slice(0, 80);
            const key = typeof to === 'string' ? to : `name:${normText(name || '')}`;
            if (!name || seen.has(key)) return;
            seen.add(key);
            missed.push({ to: typeof to === 'string' ? to : null, name, cls, told: false, ...extra });
        };
        const steps = [...(auth.gos || [])];
        // Arch-P3 (§13.4.1): the goal of each way of his that did not arrive – stopped on the way (a trap, an encounter, the
        // road's halt, the report's halt) or turned back by a Dungeon's rules – and a later way refused before the reply
        // Arch-P3/4 fix (§13.4.1): the report's halt of a way that left him where an earlier way of this reply took him has no
        // point on the way: the card names where he is now (E4: the same whether a trap beyond him was rolled or not)
        const haltClass = (g) => ((g?.stop && here === g.stop) || g?.halt === 'road' || (reportHalt?.g === g && !(haltStays && here !== startAt)) || (transit && here === transit) ? 'halt' : 'unconfirmed');
        const goalOf = (g) => (g?.to && s.places[g.to] ? g.to : (g?.name || g?.newName) ? { name: g.name || g.newName } : null);
        const haltAt = (outcome.conditionals || []).find((c) => c.kind === 'spring' && c.success === false)?.at ?? null;
        const firstGo = Math.min(...steps.map((g) => g.seq).filter(Number.isInteger));
        const goals = steps.filter((g) => !reachedGoals.has(String(g.seq)) && !g.journey && !(g.search && g.search.seq === g.seq) && (g.to ? s.places[g.to] && s.scene.approaching !== g.to : !moved.length && g.seq === firstGo && (g.name || g.newName) && !findsNearby(g)))
            .map((g) => ({ seq: g.seq, to: goalOf(g), cls: haltClass(g) }));
        for (const r of outcome.resolutions || []) {
            if (r.type !== 'go' || !['refused', 'clarify'].includes(r.status) || !Number.isInteger(r.seq)) continue;
            const stopped = r.reason === 'walk stopped';
            if (stopped ? !!haltAt && here === haltAt : !(r.seq > firstGo && !HELD_BEFORE.has(r.reason))) continue;
            const to = (planned || []).find((c) => c.seq === r.seq)?.to;
            if (typeof to === 'string' && s.places[to]) goals.push({ seq: r.seq, to, cls: 'unconfirmed' });
        }
        for (const x of goals.sort((a, b) => a.seq - b.seq)) if (x.to !== startAt) add(x.to, x.cls, moved.length ? { partial: here } : {});
        // Arch-P4: no line is dropped for its scene any more (scene_context is gone; a line that does not fit is snapped)
        return { at: here, atName: placeName(s, here), focus: s.scene.focus || null, missed };
    }

    // ---------------------------------------------------------------------------------------------- step helpers
    function questClaim(d, settling = false) {
        switch (d.type) {
            case 'quest.progress': {
                const q = questRef(d.quest);
                if (!q) { reject(d, 'quest', 'unknown quest'); break; }
                // Patch 7.2C: progress that counts deaths the engine has not booked is no progress
                const deaths = trueDeaths(String(d.objective));
                if (deaths.refused.length) { reject(d, 'engine_owned_combat', `quest progress of deaths the engine has not booked (${deaths.refused.map((x) => x.why).join('; ')})`); break; }
                // Prototype C (4.3.0-c.6.6.6): the same word on the same objective again is no news (one entry each)
                const said = String(d.objective).slice(0, 160);
                if (cPath && (q.progress || []).some((p) => progressKey(q, p.objective) === progressKey(q, said) && p.status === d.status)) break;
                // User23 R1: an objective of a contract v2 the story calls done (the objective its words name, progressKey) is
                // done by its goal's reading only; other progress of the story stays as it is
                if (settling && goalClaim(d)) {
                    const o = (q.objectives || []).find((x) => progressKey(q, said) === `objective:${x.id ?? x.what}`);
                    const why = o ? goalOpen(q, o.id) : null;
                    if (why) { goalRefused(d, q, why); break; }
                }
                emit({ t: 'quest.progressed', d: { id: q.id, objective: said, status: d.status } });
                break;
            }
            case 'quest.ready': {
                const q = questRef(d.quest);
                if (!settling && cPath && rulesetOf(s) >= 2 && q?.kind === 'guild_contract' && deliveryObjectives(q).length) deferSettlement(d, () => questClaim(d, true));
                else finishReady(d);
                break;
            }
            case 'quest.close': {
                const q = questRef(d.quest);
                if (!q) { reject(d, 'quest', 'unknown quest'); break; }
                if (q.status !== 'active' && q.status !== 'offered') { reject(d, 'quest', `the quest is ${q.status}`); break; }
                if (q.kind === 'private' && d.status === 'completed' && q.giver && idOf(d.by) !== q.giver) { reject(d, 'quest', 'private work is closed by its giver'); break; }
                if (privateMode && q.kind === 'private' && d.status === 'completed') {
                    if (!settling) deferSettlement(d, () => questClaim(d, true));
                    else if (!q.work || blockedJobs.has(q.id)) {
                        reject(d, 'private_work', 'no successful player-authorized work is recorded for this job');
                        corrections.push(`"${q.title}" is still ${q.status}: acceptance or progress text is no performed work. Only the player's actual job actions count; do not invent a journey, working time, completion or wages.`);
                    } else emit({ t: 'quest.status', d: { id: q.id, from: q.status, to: 'completed', by: idOf(d.by) } });
                    break;
                }
                if (d.status === 'failed') grant('world.failed');
                emit({ t: 'quest.status', d: { id: q.id, from: q.status, to: d.status, by: idOf(d.by) || null } });
                break;
            }
        }
    }

    function finishPayment(d, { job: q, error }, from, gold) {
        const why = error || (!q.work || q.status !== 'completed' || blockedJobs.has(q.id) ? 'job is not completed through authorized work'
            : q.payment ? 'the agreed wages were already paid'
            : q.giver && from !== q.giver ? 'only this job\'s giver pays its wages'
            : q.payout_gold != null && q.payout_gold !== gold ? 'payment differs from the agreed job reward' : null);
        if (why) { reject(d, 'private_payment', why); corrections.push(`No private-job wages were booked: ${why}. Independent genuine gifts remain possible; never rename unpaid wages as a gift.`); return; }
        grant('envelope.give');
        emit(coinMove(s, { id: 'pc', delta: gold, why: `Private job: ${q.title}`, base: s.entities.pc.sheet.gold }));
        emit({ t: 'transaction.completed', d: { to: 'pc', from, gold, job: q.id, for: q.title, at: s.scene.at } });
    }

    // All READY paths converge here after delayed acquisitions.
    function finishReady(d) {
        const q = questRef(d.quest);
        if (cPath && rulesetOf(s) >= 2 && q?.kind === 'guild_contract' && deliveryObjectives(q).length && deliveryStatus(q, s)) {
            const previousStep = step;
            step = { kind: 'engine' };
            const action = (outcome.resolutions || []).find(r => r.type === 'other' && r.status === 'resolved' && r.quote && String(s.last?.input || '').includes(r.quote));
            if (action) confirmDelivery(s, q, emit, action.quote, action.seq);
            step = previousStep;
        }
        if (cPath && rulesetOf(s) >= 2 && q?.kind === 'guild_contract' && deliveryObjectives(q).length && deliveryStatus(q, s)) {
            reject(d, 'quest_delivery', deliveryStatus(q, s).reason);
            const held = owedObjects(s,q);
            corrections.push(`"${q.title}" is NOT READY for turn-in yet: ${held.length ? `he still carries ${held.map(o=>o.name).join(', ')}; ` : ''}${deliveryStatus(q, s).reason}`);
            return;
        }
        if (!q) { reject(d, 'quest', 'unknown quest'); return; }
        if (q.status !== 'active') { reject(d, 'quest', `the quest is ${q.status}`); return; }
        // User23 R1: the story's readiness of a contract v2 stands only where its goal holds (goalOpen)
        if (q.kind === 'guild_contract' && isV2(q)) { const why = goalOpen(q); if (why) { goalRefused(d, q, why); return; } }
        const clearance = cPath && rulesetOf(s) >= 2 && q.kind === 'guild_contract' && clearDone(s, q);
        if (clearance && !clearance.ok) {
            reject(d, 'dungeon_clear', clearance.name + ', level ' + clearance.floor + ': ' + clearance.text);
            return;
        }
        // the readiness note is story memory too: the contract's status, payout, XP or rank stay the engine's
        const ownNote = q.kind === 'guild_contract' && d.note ? stripOwned(d.note, { store: 'note', quest: q }).kept.join(' ') : d.note;
        const claimed = String(ownNote || q.desired_end_state || '');
        // Arch-P3/4 fix (§13.2.1 (1), §13.4.3; P quest readiness): an escort or delivery is ready where it arrives – a change
        // into another settlement or area the engine did not book (a place line alaric_here without a step of his), with no
        // arrival applied before this claim, has not taken it there; a step inside the place he is in, or one after an
        // applied arrival, does not undo where the engine has him
        const before = travel.filter((t) => t.seq < (d.seq ?? 0));
        if (before.some((t) => !t.ok && t.away) && !before.some((t) => t.ok) && (q.objectives || []).some((o) => ['ESCORT', 'DELIVER'].includes(o.verb))) {
            reject(d, 'quest_dependency', 'the escort/delivery destination was not reached in this reply: the engine booked no arrival there');
            const correction = `"${q.title}" is still IN PROGRESS: the destination arrival in the previous reply was not authorized or booked, so the Guild Quest is not ready to turn in yet.`;
            if (!corrections.includes(correction)) corrections.push(correction);
            return;
        }
        // a count the engine keeps is not the story's to settle: fewer defeated than the objective names is ready
        // only when the story says how the outcome was reached otherwise (alternative); trophies are no count
        const short = q.kind === 'guild_contract' ? countShort(s, content, q) : [];
        const alternative = String(d.alternative || '').trim();
        if (short.length && (!alternative || q.count_rule)) {
            reject(d, 'quest_count', `the engine counts ${tallyText(short)} defeated; trophies or a claimed number do not make the count`);
            const correction = `"${q.title}" is still IN PROGRESS: the engine counts ${tallyText(short)} defeated. ${q.count_rule ? 'This fixed hunt requires its published engine count; narrative alternatives do not complete it.' : 'It is ready only when the story establishes that the outcome was reached otherwise (the rest driven off for good, the colony broken).'}`;
            if (!corrections.includes(correction)) corrections.push(correction);
            return;
        }
        // Prototype C (4.3.0-c.6.6.4): an escort is done by travelling with the charge, not by waiting where it
        // arrives (live 15.10.2026: Alaric walked to the quarry gate alone, the pay wagon came in, READY and paid).
        // Its journey (quest.journey: he set off or arrived with them) shows it; another arrangement the client
        // agreed to is the claim's alternative. Any number of fights, or none
        if (cPath && q.kind === 'guild_contract' && !q.journey && !String(d.alternative || '').trim() && (q.objectives || []).some((o) => o.verb === 'ESCORT')) {
            reject(d, 'quest_escort', 'an escort is done by travelling with the charge; the engine has no journey with them');
            const correction = `"${q.title}" is still IN PROGRESS: an escort is done by travelling with the escorted party along the way, and Alaric has not travelled with them. Their safe arrival without him is not his escort. The contract and its goal stay as they are.`;
            if (!corrections.includes(correction)) corrections.push(correction);
            return;
        }
        // Patch 5: nor is it done on the open road between (a washed-out bridge "as good as there"): the charge
        // arrives where the journey leads, and the arrival must happen
        if (cPath && q.kind === 'guild_contract' && s.places[s.scene.at]?.kind === 'realm' && !String(d.alternative || '').trim() && (q.objectives || []).some((o) => o.verb === 'ESCORT')) {
            reject(d, 'quest_escort', 'the escort is still on the road; it is done where the charge arrives');
            const correction = `"${q.title}" is still IN PROGRESS: Alaric and his charge are still on the road, not where the escort leads. It is done when the story has them arrive there together.`;
            if (!corrections.includes(correction)) corrections.push(correction);
            return;
        }
        // Prototype C (4.3.0-c.6.6.3): an outcome that rests on a hand-over this very reply could not book (Alaric
        // still holds the basket the story put into Sister Maren's hands, live 11.10.2026) is no outcome: no READY
        // beside the thing in his hands. The real hand-over later is the delivery, and its reply the outcome
        if (cPath && q.kind === 'guild_contract') {
            const refused = owedObjects(s, q).filter((o) => refusedMoves.has(o.id));
            if (refused.length) {
                reject(d, 'quest_delivery', `the hand-over of ${refused.map((o) => o.name).join(', ')} in this reply was not booked; Alaric still holds it`);
                const correction = `"${q.title}" is still IN PROGRESS: the hand-over of ${refused.map((o) => o.name).join(' and ')} in the last reply did not happen in the engine's state; Alaric still holds it. The contract, its goal and its recipient stay exactly as they were: do not invent a new recipient, address or condition to explain it. It is delivered when Alaric hands it over.`;
                if (!corrections.includes(correction)) corrections.push(correction);
                return;
            }
            readied.push(q.id);
        }
        // the alternative is kept with the contract: the turn-in accepts the short count on it (guild.js contractReady)
        emit({ t: 'quest.ready', d: { id: q.id, note: `${claimed}${short.length ? ` — ${alternative}` : ''}`.slice(0, 220), ...(short.length ? { alternative: alternative.slice(0, 200) } : {}) } });
        // .281 Gegenreview 2 (Fachplan D §3.6, §10.2; ENT-121 O5-C): of a contract v2 the story's quest.ready is only a
        // reminder: it vests no party claim (a half agreement is half of what the Guild actually pays at the settlement,
        // guild.js completeContract -> settleQuest); a contract v1 as before
        if (s.party && !isV2(q)) {
            grant('quest.earned');
            const escorts = following(s);
            if (escorts.length && q.journey && q.objectives?.some(o => o.verb === 'ESCORT'))
                recordWork(s,emit,q,'escort/'+s.scene.at,['pc',...escorts.map(m=>m.who)]);
            vestQuest(s,emit,q);
        }
        return;
    }

    /** A known person's entry into the scene (enter, and E2-A met): the V3 entry, the .158 desk witness, their place. */
    function enterKnown(who, d) {
        v3({ enter: [who] }, d);
        if (s.scene.present.includes(who)) {
            if (s.entities[who]?.kind === 'npc' && s.entities[who].at !== s.scene.at)
                emit({ t: 'entity.updated', d: { id: who, set: { at: s.scene.at } } });
        }
    }

    function isGroupPerson(e) {
        return !!e && e.kind === 'npc' && collectivePerson(e.descriptors?.[0] || e.role || '', [e.traits, ...(e.descriptors || []).slice(1)].filter(Boolean), e.name || null);
    }

    function admitPresence(who, d) {
        const person = s.entities[who];
        const member = s.party?.members[who];
        const combatant = s.encounter?.combatants?.[who];
        if (person?.kind !== 'npc' || statusOf(s, who) === 'dead' ||
            (member?.mode === 'wait' && member.at !== s.scene.at) ||
            (combatant && !combatant.current.escaped && !combatant.current.defeated &&
                (s.encounter.at || person.at || s.scene.at) !== s.scene.at)) {
            // Arch-P4 (GPT-P2-06): the dead, a companion waiting elsewhere, one bound in a fight elsewhere are not moved;
            // the rest of the line stands (no refusal)
            snap(d, 'presence', `the recorded state keeps ${who} where they are`);
            deniedPresence.add(who);
            return false;
        }
        if (!s.scene.present.includes(who)) enterKnown(who, d);
        return s.scene.present.includes(who);
    }

    /** Attribute each actual desk step within the visit in which the Guild booked it. */
    function deskHandlers() {
        if (!hallOf(s,s.scene.at)) return;
        const desks = outcome.desk ?? Object.fromEntries(conditionals
            .filter(k => k.quest && ['accept','turn_in'].includes(k.kind))
            .map(k => [k.seq,k]));
        for (const [k,desk] of Object.entries(desks)) {
            const res = outcome.resolutions?.find(r => String(r.seq) === k);
            const visit = res?.status === 'resolved' ? 0 : deskVisits.get(k);
            if (visit !== sceneEpoch) continue;
            const fact = desk.kind === 'accept' ? `f.pc.accepted.${desk.quest}` : `f.pc.completed.${desk.quest}`;
            if (!s.facts[fact]) continue;
            const {isGuildPerson} = firewallContext(s,content);
            const staff = s.scene.present.filter(who => s.entities[who]?.kind === 'npc'
                && statusOf(s,who) !== 'dead' && isGuildPerson(who));
            const ref = expected[k]?.handled_by;
            const who = staff.length === 1 ? staff[0] : idOf(ref?.who ?? ref);
            if (who && staff.includes(who) && s.scene.awareness[who]!=='aware' && ref && idOf(ref?.who ?? ref)===who)
                emit({t:'scene.awareness',d:{id:who,level:'aware'}});
            if (who && staff.includes(who) && !knows(s,who,fact))
                emit({t:'knowledge.gained',d:{who,about:fact,stance:'knows',source:'witnessed',turn:s.turn,minute:s.clock.minute}});
        }
    }

    /**
     * Arch-P4 (§13.5, GPT-P2-04..06): a person line as the world's steps – first who it is (identity), then where they are
     * (presence); the two are separate, and a line that only says where someone is never changes who they are.
     *   new person      no one known: person.new (here, or elsewhere with away / here false)
     *   known person    person.named where they had no name yet, enter where the line has them here (the recorded state
     *                   still decides: the dead, a companion waiting elsewhere, one bound in a fight elsewhere are not
     *                   moved), leave where it has them elsewhere, and the rest of the line (person: work, weapon, home)
     */
    function personSteps(d) {
        const base = { seq: d.seq ?? 0 };
        const found = personIdentity(d);
        const away = d.here === false || (!!d.away && d.here !== true);
        // User29 P17: an open identity is refused (no merge, no new person); its diagnosis is #audit's (rejected lines)
        if (found?.ambiguous) { reject(d, 'identity_ambiguous', found.ambiguous); return []; }
        const namesake = found?.namesake?.length ? found.namesake : null;
        const id = namesake ? null : found;
        if (!id) {
            // a namesake: never under the known person's id (the line's id is theirs, not the newcomer's)
            const own = (k) => (typeof k === 'string' && k.trim() && !(namesake && s.entities[k]) ? k : null);
            const aliases = [own(d.id), d.name].filter((x) => typeof x === 'string' && x.trim());
            if (namesake) snap(d, 'namesake', `a new person of the name ${String(d.name || '').slice(0, 40)}, not ${namesake.join(', ')}`);
            return [{ ...base, type: 'person.new', ref: String(own(d.ref) || own(d.id) || d.name || d.role || 'someone'), aliases,
                ...(namesake ? { namesake_of: namesake, newcomer: true } : {}),
                name: d.name ?? null, role: d.role ?? null, desc: d.desc || [], present: !away, at: away ? d.away?.where ?? null : null, home: d.home ?? null,
                armed: d.armed ?? null, individual_rank: d.individual_rank ?? null, threat: d.threat ?? null, relevant: d.relevant ?? null, unseen: d.unseen ?? null,
                ...(Number.isInteger(d.count) && d.count > 1 ? { count: d.count } : {}), ...(d.more === true ? { more: true } : {}), // (User30 .289 A2: a group of adversaries)
                ...(d.snapped ? { snapped: d.snapped } : {}),
                // Handel Stufe 1.1: das gemeldete Gewerbe reist mit der neuen Person (sonst erreicht es die Anlage nie)
                ...(typeof d.trade === 'string' ? { trade: d.trade } : {}) }];
        }
        for (const k of [d.ref, d.id, d.name]) if (typeof k === 'string' && k.trim()) refs.set(normText(k), id);
        const out = [];
        if (d.name && (!s.entities[id].name || (expandsName(s.entities[id].name, d.name) && shownHere(id, d)))) out.push({ ...base, type: 'person.named', who: id, name: d.name });
        if (d.here === true && !s.scene.present.includes(id)) out.push({ ...base, type: 'enter', who: id, ...(d.relevant === true ? { relevant: true } : {}) });
        else if (away) out.push({ ...base, type: 'leave', who: id, where: d.away?.where ?? null });
        out.push({ ...base, type: 'person', who: id, role: d.role ?? null, home: d.home ?? null, home_change: d.home_change ?? null, armed: d.armed ?? null });
        return out;
    }

    /**
     * Arch-P3/4 fix (§13.5 "ergänzen, nie ersetzen"): a fuller name that begins with the whole known one ("Brast" → "Brast
     * Wenlock"); it completes the name only of one this reply shows here (who introduces himself), never from hearsay of
     * someone elsewhere (a named person keeps that name; the name he knows grows by learn)
     */
    function expandsName(known, name) {
        const k = normText(String(known || '')), n = normText(String(name || ''));
        return !!k && n.startsWith(`${k} `);
    }
    function shownHere(id, d) {
        return d.here === true || s.scene.present.includes(id) || steps.some(({ d: x }) => allowed.has(x) && x.type === 'person' && x.here === true
            && [x.id, x.ref].some((k) => typeof k === 'string' && k.trim() && (k === id || refs.get(normText(k)) === id)));
    }

    /**
     * Arch-P4 (§13.5): the known person a person line means, or null (a new person). Never a replacement of anyone.
     * User29 P17 (Fachplan §6 P17, §16.1; GPT-FP06): a known person who is NOT here is brought into the scene only with
     * evidence of her return; the id a line gives and her exact name need the same evidence (before, an exact name or a
     * known id bound her without any: the physicker's boy "Tam" of #152 became the absent woodcutter npc.tam). Three
     * outcomes instead of "a namesake when in doubt":
     *   return     an established reference (returnEvidence): she is that person;
     *   namesake   an established new person of the name (distinct_from naming every bearer of it, or a reply that
     *              introduces someone Alaric has met as new, without recognition): {namesake: [ids]}, a new person;
     *   ambiguous  neither (several bearers, an unclear reference, no evidence either way): {ambiguous: why}, the line is
     *              refused (identity_ambiguous) – no merge and no new person; missing evidence of a return is no evidence
     *              of another person.
     * Identity only: nothing here writes a name, a known_name or any knowledge (the diagnosis is #audit's).
     */
    function personIdentity(d) {
        const p17 = cPath && rulesetOf(s) >= 2;
        const name = typeof d.name === 'string' ? d.name.trim() : '';
        // a ref this answer already resolved: one resolution for all its lines (§6 P17 4.)
        for (const k of [d.id, d.ref]) if (typeof k === 'string' && k.trim() && refs.has(normText(k))) return refs.get(normText(k));
        const distinct = p17 ? distinctOf(d) : { ids: [] };
        if (distinct.conflict) return { ambiguous: distinct.conflict };
        // the id it gives, or a ref that is a known id
        for (const k of [d.id, d.ref]) {
            if (typeof k !== 'string' || !k.trim() || s.entities[k]?.kind !== 'npc') continue;
            if (!p17) return k;
            return knownReturn(k, d, name, distinct.ids);
        }
        if (d.snapped) return null;
        if (name) {
            // the one person the name means (identity.js resolvePersonRef: the whole name, or the call name or surname of the
            // one person Alaric has met who bears it); the one person here known without a name whose handle holds it
            // Arch-P3/4 fix (§13.5, ENT-323/333): a line that has someone here by a name is no typed return (a known person's
            // return names her id); the equal call name or surname alone never binds a met person elsewhere (a namesake)
            const met = p17 ? resolvePersonRef(s, name, { returning: false, distinctFrom: distinct.ids.length ? distinct.ids : null }) : null;
            if (met?.existing && s.entities[met.existing]?.kind === 'npc') return met.short ? met.existing : knownReturn(met.existing, d, name, distinct.ids);
            if (met?.new && met.distinct) return { namesake: distinct.ids };
            if (met?.ambiguous) {
                const open = met.remaining || met.ambiguous;
                const here = open.filter((id) => s.scene.present.includes(id));
                if (here.length === 1) return here[0];
                if (open.every((id) => introducedAsNew(id, name, d))) return { namesake: open };
                return { ambiguous: `"${name.slice(0, 40)}" may mean ${open.join(' or ')}: the reply establishes neither a return of one of them nor a new person` };
            }
            const unnamed = ownNamed(name);
            if (unnamed && !s.entities[unnamed].name) return unnamed;
            if (!cPath) { const id = idOf(name); return id && s.entities[id]?.kind === 'npc' ? id : null; }
            // a different name is a second person
            return null;
        }
        // no name of their own: the one established living person of the role at this place or home; several: none
        if (d.role) return roleBound(d.role, d);
        const id = typeof d.ref === 'string' ? idOf(d.ref) : null;
        return id && id !== 'pc' && s.entities[id]?.kind === 'npc' && !bornHere.has(id) ? id : null;
    }

    /**
     * User29 P17 (§6 P17 5.; delta-1.21/ENT-378 semantics): the line's distinct_from as known person ids; an id it names
     * that is no known person is left out (a snap), and distinct_from naming the very id the line gives is a contradiction
     * (the line is refused, the last model field does not simply win).
     */
    function distinctOf(d) {
        const raw = (Array.isArray(d.distinct_from) ? d.distinct_from : [d.distinct_from]).filter((x) => typeof x === 'string' && x.trim()).map((x) => x.trim());
        const ids = raw.filter((x) => s.entities[x]?.kind === 'npc');
        if (raw.length > ids.length) snap(d, 'distinct_from', `distinct_from names no known person: ${raw.filter((x) => !ids.includes(x)).join(', ').slice(0, 80)}`);
        if (typeof d.id === 'string' && ids.includes(d.id)) return { ids, conflict: `the line gives ${d.id} and says it is not ${d.id}` };
        return { ids };
    }

    /**
     * User29 P17: the known person X a line names by id or by her whole name. Here (or one of the party with him), or a line
     * that does not bring her into the scene: X as before. Brought in from elsewhere: X with evidence of her return
     * (returnEvidence); a new namesake where the reply introduces a new person of a name of someone Alaric has met
     * (introducedAsNew); X where she is someone Alaric has met in person and the line gives her no other name (the
     * typed return of a known person by her id or whole name, ENT-323; calibrated against the return cases of the
     * protective suites and the archived runs, Fachplan §6 P17 Aufwand/Risiko); otherwise – someone known only by
     * hearsay without a heard feature, or a line that gives her another name – a refused, open identity.
     */
    function knownReturn(x, d, name, distinct) {
        if (distinct.includes(x)) return { namesake: [x] };
        const e = s.entities[x];
        // GPT-U29-01: one here is not someone the reply plainly introduces as a new bearer of other work (a ref of its own,
        // not her id; "a young Guild runner named Tam" beside Tam the woodcutter): a namesake, she stays
        if (s.scene.present.includes(x) && d.here === true && name && ownRef(d, x) && d.id !== x
            && roleConflict(x, d.role) && introducedAsNew(x, name, d)) return { namesake: [x] };
        if (s.scene.present.includes(x) || d.here !== true) return x;
        if (returnEvidence(x, d)) return x;
        if (name && introducedAsNew(x, name, d)) return { namesake: [x] };
        if (name && newBearer(x, d, name)) return { namesake: [x] };
        const otherName = !!name && !!e.name && normText(e.name) !== normText(name) && !expandsName(e.name, name) && !normText(e.name).split(' ').includes(normText(name));
        // a work word alone proves neither identity nor difference of someone he has met (§6 P17 Grenzen): it decides
        // only of someone known by hearsay, whose heard work is the feature a first meeting is recognised by
        const personally = knows(s, x, PC_LOOK_FACT) || e.met !== false;
        const otherWork = !personally && roleConflict(x, d.role);
        // the dead stay dead (admitPresence); their name without evidence of a new person is no new person either (§6 P17)
        const dead = statusOf(s, x) === 'dead';
        if (personally && !otherName && !dead) return x;
        const why = dead ? `${x} (${entityLabel(s, x)}) is dead` : otherName ? `the line gives ${x} (${e.name}) the name "${name.slice(0, 40)}"`
            : otherWork ? `the line's ${String(d.role).slice(0, 40)} is not what is known of ${x} (${entityLabel(s, x)})`
            : `${x} (${entityLabel(s, x)}) is known to Alaric only by hearsay`;
        return { ambiguous: `${why}, is elsewhere, and the reply shows neither their return (recognition, his words to them by name, their place, an appointment, a heard feature) nor a new person` };
    }

    /** User29 P17: the head word of a role ("physicker's boy" → boy, "woodcutter at the camp" → woodcutter). */
    function roleHead(v) {
        const w = normText(String(v || '')).replace(/['’]s\b/g, '').replace(/-/g, ' ').split(' ').filter(Boolean);
        const end = w.findIndex((y) => RELATION_WORDS.has(y));
        return (end < 0 ? w : w.slice(0, end)).at(-1) || null;
    }
    /** User29 P17: the line's work is none of the work known of X (their occupation, their descriptors); no work known: none. */
    function roleConflict(x, role) {
        const want = role ? roleHead(role) : null;
        const e = s.entities[x];
        const known = [truth(s, x, 'occupation')[0]?.o, ...(e.descriptors || []).filter((v) => !/^[a-z0-9_.]+$/.test(v) || !/[._]/.test(v))].filter(Boolean).map(roleHead).filter(Boolean);
        return !!want && known.length > 0 && !known.includes(want);
    }

    /**
     * GPT-U29-01: the line's reference of its own – not X, no other known id, and not merely a name (the line's or X's: a
     * ref that is the name sets no one apart, E9-02 / Arch-P3/4)
     */
    function ownRef(d, x) {
        const r = typeof d.ref === 'string' ? d.ref.trim() : '';
        const names = [d.name, s.entities[x]?.name, s.entities[x]?.known_name].filter((v) => typeof v === 'string' && v.trim()).map((v) => flatWords(v));
        return !!r && r !== x && !s.entities[r] && !names.includes(flatWords(r));
    }
    /**
     * GPT-U29-01: returning as the reply's own words of recognition of X (deltas.json: "Tam again", "the same ferryman"):
     * in the reply, at least three words, and words that recognise – a word of a return or sameness, or a feature known of
     * X (their work); any other quote of the reply ("he said to the boy") is no recognition.
     */
    function recognition(x, d) {
        if (typeof d.returning !== 'string') return false;
        const q = flatWords(d.returning);
        if (q.split(' ').length < 3 || !` ${flatWords(prose)} `.includes(` ${q} `)) return false;
        if (/\b(?:again|(?:came|comes|come|is|was|were) back|back again|returned|returning|recogni[sz]\w*|remember\w*|familiar|same|knew|once more)\b/.test(q)) return true;
        const e = s.entities[x];
        const known = [truth(s, x, 'occupation')[0]?.o, ...(e.descriptors || []).filter((v) => !/^[a-z0-9_.]+$/.test(v) || !/[._]/.test(v))].filter(Boolean).map(roleHead).filter(Boolean);
        return q.split(' ').some((w) => known.includes(w));
    }
    /**
     * GPT-U29-01 (User29 #152, Fachplan §16.1): a new person of the name of someone known to Alaric only by hearsay, where
     * the reply establishes her as another: the line's reference of its own, a work contrary to what is known of X (not a
     * rule of place or work alone: all of it together), and the reply shows that person by the name and that work ("Tam,"
     * he said to the boy), with no recognition. Anything less stays an open identity.
     */
    function newBearer(x, d, name) {
        const e = s.entities[x];
        if (knows(s, x, PC_LOOK_FACT) || e.met !== false || statusOf(s, x) === 'dead') return false;
        if (typeof d.returning === 'string' && d.returning.trim()) return false;
        if (!ownRef(d, x) || !roleConflict(x, d.role)) return false;
        const words = ` ${flatWords(prose)} `;
        const n = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        if (new RegExp(`\\b${n}\\s+again\\b|\\bthe\\s+same\\s+${n}\\b`, 'i').test(prose)) return false;
        return words.includes(` ${flatWords(name)} `) && words.includes(` ${roleHead(d.role)} `);
    }

    /**
     * User29 P17 (§6 P17 "Belege für eine Wiederkehr"; each suffices): one of his party with him or waiting here; the
     * reply's recognition (returning: its own words, which must be in the reply); Alaric calls them by the name he knows
     * them by in his OWN message (never the line's name field: that would prove itself, GPT-FP06); their place (where the
     * world has them, their home) or an open appointment of theirs at this place; the first meeting of someone known
     * only by hearsay who bears a feature he heard (their work).
     */
    function returnEvidence(x, d) {
        const e = s.entities[x];
        const member = s.party?.members?.[x];
        if (member && member.mode !== 'left' && (member.mode !== 'wait' || member.at === s.scene.at)) return true;
        if (metAtArrival.has(x)) return true;
        if (recognition(x, d)) return true;
        const input = String(s.last?.input || '');
        const known = e.known_name == null ? e.name : e.known_name;
        const said = (w) => !!w && new RegExp(`(^|[^\\p{L}])${w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\p{L}])`, 'u').test(input);
        if (known && (said(known) || said(known.split(/\s+/)[0]))) return true;
        const here = hereIds();
        if ([belongsAt(e), e.home, e.at].some((p) => p && here.includes(p))) return true;
        if (Object.values(s.threads || {}).some((t) => t && t.status === 'open' && ['plan', 'promise'].includes(t.kind) && Array.isArray(t.who) && t.who.includes(x) && here.includes(t.recall_at))) return true;
        // someone known only by hearsay, met at last: a feature he heard of them (their work) is the reply's
        if (!knows(s, x, PC_LOOK_FACT) && e.met === false && d.role && !roleConflict(x, d.role) && roleHead(d.role)) return true;
        return false;
    }

    /**
     * User29 P17 (§6 P17 1.; §16.1): the reply introduces a person of this name as new to Alaric ("a young Guild man named
     * Tam", "who introduced himself as Tam", "Tam turned out to be a long, stooped man": b18-rogue #366) and shows no recognition, while the known bearer is someone Alaric has met
     * himself (they saw him). Of someone known only by hearsay a first introduction is no evidence of another person: it
     * may be that very person, met at last (§16.1).
     */
    function introducedAsNew(x, name, d) {
        if (!knows(s, x, PC_LOOK_FACT) || typeof d.returning === 'string') return false;
        const n = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const intro = new RegExp(`\\b(?:named|called)\\s+${n}\\b|\\bintroduc\\w*\\s+(?:him|her)self\\s+as\\s+${n}\\b|\\b(?:my|his|her)\\s+name(?:'s|\\s+is|\\s+was)\\s+${n}\\b|\\bname(?:'s|\\s+is)\\s+${n}\\b|\\b${n}\\s+turned\\s+out\\s+to\\s+be\\s+(?:a|an)\\b`, 'i');
        const again = new RegExp(`\\b${n}\\s+again\\b|\\bthe\\s+same\\s+${n}\\b`, 'i');
        return intro.test(prose) && !again.test(prose);
    }

    /**
     * Arch-P4 (§13.5): the one established living person of this role here – present, or whose home (or, in an older record,
     * the place Alaric last saw them) is this place; several share a role: none (a new person). Never someone this reply
     * brought in, never a historical group entity.
     */
    function roleBound(role, line = null) {
        const headOf = (x) => { const w = normText(x).split(' '); const end = w.findIndex((y) => RELATION_WORDS.has(y)); return (end < 0 ? w : w.slice(0, end)).at(-1); };
        const want = headOf(String(role || ''));
        if (!want) return null;
        // Arch-P3/4 fix (§13.5, GPT-P2-05): several distinct nameless lines of this role in one answer (five bandits beside
        // Rask) cannot all be the one established person, and which of them is would be an arbitrary choice: none binds
        const key = (x) => normText(String(x.ref ?? x.id ?? ''));
        if (line && steps.some(({ d: x }) => x !== line && allowed.has(x) && x.type === 'person' && !x.who && !x.snapped
            && !(typeof x.name === 'string' && x.name.trim()) && x.role && headOf(String(x.role)) === want && key(x) !== key(line)
            && ![x.id, x.ref].some((k) => typeof k === 'string' && s.entities[k]?.kind === 'npc' && !bornHere.has(k)))) return null;
        // AP-07 (B-03): a room of a building he stands in (an interior) reads the people of that building too (the innkeeper
        // of the inn whose room he is in); never the people of a whole town, district or area, and never those of an outdoor
        // site around the one he is at (replay b17-warrior#310: a new eel-man at the third weir is not the weirwoman of the
        // weirs around it)
        const holder = s.places[s.scene.at]?.kind === 'interior' ? s.places[s.places[s.scene.at]?.parent] : null;
        const here = [...hereIds(), ...(holder && ['site', 'interior'].includes(holder.kind) && !dungeonOf(s, holder.id) ? [holder.id] : [])];
        const bound = Object.values(s.entities).filter((e) => e.kind === 'npc' && statusOf(s, e.id) !== 'dead' && !bornHere.has(e.id) && !isGroupPerson(e)
            && (s.scene.present.includes(e.id) || here.includes(belongsAt(e)) || (!!e.home && here.includes(e.home)))
            && [truth(s, e.id, 'occupation')[0]?.o, ...(e.descriptors || [])].filter(Boolean).some((x) => headOf(x) === want));
        return bound.length === 1 ? bound[0].id : null;
    }

    function occupation(id, role) {
        setFactEvents(s, { s: id, p: 'occupation', o: String(role).slice(0, 80), source: { kind: 'narration', msg }, importance: 0.5 }).forEach(emit);
    }

    /** Patch 9A.1 (ruleset 2): the weapon a person holds ready, as the reply shows it (person.new armed). */
    function armedFact(id, armed) {
        if (s.encounter?.combatants?.[id] || rulesetOf(s) < 2 || typeof armed !== 'string' || !armed.trim()) return;
        setFactEvents(s, { s: id, p: 'armed', o: armed.trim().slice(0, 80), source: { kind: 'narration', msg }, importance: 0.5 }).forEach(emit);
    }

    /** The people an arrival brings along (arrive.with, an expected go's with): known, alive, here before the move. */
    function companions(list, d, gos = auth.gos || [], dest = null) {
        // Patch 5: the charge of a quest journey he travels on (the GO's with, along: the journey is under way) arrives
        // with him unless the story parted them; a GO that only might start it (still in town) takes no one along
        // .281 (GPT-280-01): at a point on the way of the leg, only the leg's own step (gos: [leg.go]) takes its charge along
        const out = gos.filter(g => g?.along).flatMap(g => g.with || []).filter(id =>
            s.scene.present.includes(id) && statusOf(s,id) !== 'dead' && !['wait','left'].includes(s.party?.members?.[id]?.mode));
        for (const ref of Array.isArray(list) ? list : []) {
            const id = idOf(ref);
            const e = id && id !== 'pc' ? s.entities[id] : null;
            if (!e || !['npc', 'creature'].includes(e.kind) || e.status === 'dead') { reject(d, 'world_rule', `with: unknown person ${String(ref).slice(0, 40)}`); continue; }
            // .286 (OPT A3; Berrin the cooper, the Thornden scribe, the hostess, the Guild clerk): someone the report has "with" him
            // at the place the world keeps them (their recorded place is this destination) did not travel with him – they are
            // there when he arrives (admitPresence after the arrival: the dead, one waiting elsewhere in his party, one bound
            // to a fight elsewhere stay as they are)
            if (!s.scene.present.includes(id) && dest && e.kind === 'npc' && e.at === dest) { metAtArrival.add(id); continue; }
            if (!s.scene.present.includes(id)) { reject(d, 'world_rule', `with: ${id} was not with Alaric`); continue; }
            if (['wait','left'].includes(s.party?.members?.[id]?.mode)) { reject(d,'party_wait','Not travelling with Alaric.'); continue; }
            if (!out.includes(id)) out.push(id);
        }
        return [...new Set(out)];
    }

    /**
     * 4.3.0-c.6.6: a new place he reaches after this reply has taken him out of the settlement it began in does not lie
     * in that settlement (live 07.10.2026: "arrive Thornwick", then "arrive Thornwick chapel infirmary" in a chapel the
     * extractor parented to Ashbridge, the town he had left). Its stated parent there becomes where he is now. Prototype C.
     * Arch-P3/4 fix (§13.4.3, §13.7.2): restored for the place line (known here, or alaric_here) and its parent lines.
     */
    function onward(ref) {
        const from = settlementOf(s, startAt);
        const now = settlementOf(s, s.scene.at);
        if (!cPath || !from || now === from || !ref || typeof ref !== 'object') return ref;
        const fix = (r) => {
            const n = r?.new;
            if (!n || typeof n !== 'object' || ['realm', 'region', 'wilderness', 'settlement'].includes(n.kind)) return r;
            // Arch-P3/4 fix (.190 place book): a place he knows under that name is that place wherever the line hangs it
            // ("the Tannery Rows" under Ashbridge is the visited Rows he went to, .188 Rogue #82): only a new place moves
            if (placeIdentity(s, r, null, { c: cPath })) return r;
            if (n.parent && typeof n.parent === 'object') return { new: { ...n, parent: fix(n.parent) } };
            if (typeof n.parent === 'string' && s.places[n.parent] && settlementOf(s, n.parent) === from) return { new: { ...n, parent: now || s.scene.at } };
            return r;
        };
        return fix(ref);
    }

    /**
     * Why coin the story gives Alaric is not his (review of 4.1.0), or null. Coin is hard state; three questions decide:
     * who hands it over, whether he took it himself, whether the engine has booked it already.
     *   - a living person here may give him coin of their own will; the other side of a trade the engine books this
     *     turn does not (a sale's price and a purchase's change are the engine's numbers)
     *   - coin from anywhere else (a dead man's purse, a chest, a counter) he takes: it is his only by his own TAKE the
     *     reply carried out, or a search or gathering, in PLAYER ACTIONS
     *   - and never when it is the coin the engine credited him at this place today (a Guild payout, a sale): the
     *     story counting it out on the counter and him pocketing it is the same coin
     */
    /**
     * Build .142 (finance consolidation §4.3, §7): a coin gift on the free path pays only an actual handover now
     * (phase transferred) that is its own economic event (relation independent), with the complete amount in the words
     * the report assigns (money), from a giver who is here (or coin he takes himself). Proceeds or change of a trade
     * are paid by the trade (relation trade_settlement); a recount (repeat_of, recount) never pays again; a promise
     * pays nothing; the same handover reported twice in this reply pays once. A trade partner may still give a
     * separate thanks.
     */
    function giftFree(d, from) {
        const money = d.money && typeof d.money === 'object' ? d.money : null;
        // the money words are looked for first where the report's own words of this handover stand (said), as for a
        // bid or offer line: "three silver" told twice for two handovers is each one's own
        const saidAt = typeof d.said === 'string' ? findQuote(prose, d.said) : { state: 'missing' };
        const within = saidAt.state === 'found' ? saidAt : null;
        const literal = (w) => moneyLiteral(prose, money.quote, { within: w });
        const near = money && within ? literal(within) : null;
        // Nutzertest N5 RCPT-01 (N4-M-42009 #56: "… and counted twenty gold into Alaric's palm, whole coins … 'Twenty, as
        // agreed.'"): money words that stand once beside the handover's own words, in the same paragraph, read there exactly
        // and in a clause that itself hands coin over ("counted twenty gold into his palm", not "mentions 50 gold in his
        // purse"), are that handover's money (D3: a clear handover is booked); anything less stays the receipt card
        const line = within ? { start: prose.lastIndexOf('\n', within.start - 1) + 1, end: prose.indexOf('\n', within.end) < 0 ? prose.length : prose.indexOf('\n', within.end) } : null;
        const beside = near?.state === 'missing' && near.reason === 'quote_not_found' ? literal(line) : null;
        const handsOver = (r) => { const c = clauseOf(prose, r.start, r.end); return HANDS_OVER.test(prose.slice(c.start, c.end)); };
        const besideOk = beside?.state === 'verified' && (beside.source?.money?.length ? beside.source.money : beside.source?.ranges || []).every(handsOver);
        const ev = (besideOk ? beside : near) || { state: 'missing', reason: 'no_action_anchor', source: null };
        const at = ev.source?.ranges?.[0] || null;
        // the record identity of a gift stays its reported handover (said), as before: the same money words or the same
        // amount from the same giver alone are no repetition (§7.2)
        const giftId = `gift.${tag}.${hash32(`${from || d.from}|${normText(d.said || money?.quote || '').replace(/[^a-z0-9]+/g, ' ').trim()}`)}`;
        const refuse = (rule, why, fix) => {
            reject(d, rule, why);
            const correction = `Alaric's purse did not change: the ${d.gold} gold from ${String(d.from).slice(0, 60)} in the last reply were not booked (${fix}).`;
            if (!corrections.includes(correction)) corrections.push(correction);
        };
        if (d.repeat_of != null || d.relation === 'recount' || (s.credits || []).some(c => c.gift?.id === giftId))
            return refuse('coin_already_received', 'an existing handover or its recount never creates another payment', 'it recounts a handover already booked');
        if (d.phase !== 'transferred')
            return refuse('coin_phase', d.phase === 'promised' ? 'a promised or offered payment is no handover now' : 'the report does not say that coin changed hands now', 'no coin changed hands now');
        if (d.relation === 'trade_settlement')
            return refuse('engine_booked', 'proceeds or change of a trade come only through the trade itself (its accepted bid or offer), never as a gift', 'proceeds of a trade are paid only through its accepted bid or offer');
        if (d.relation !== 'independent')
            return refuse('coin_relation', 'the report does not say whether this coin is a gift or part of a trade', 'it is not known what this coin is for');
        // Build .281 (Wirtschaftsreview U2/S6, ENT-365): the report's phase says the coin changes hands now; the reply's
        // own words are checked at the handover itself, the clause of its money words. A promise or an earlier favour told
        // elsewhere in the sentence ("'This will pay for your trouble,' Tam says, and presses five copper …") decides
        // nothing; a handover clause that only promises or recounts ("he will give him five copper") still pays nothing.
        const places = ev.source?.money?.length ? ev.source.money : at ? [at] : [];
        // .282 K4 (GPT-281-E5-06): nor a handover the clause denies ("Tam did not give Alaric five copper"), nor money words
        // a promise leads into with a colon ("Tam promised: five copper tomorrow")
        const notNow = places.some((r) => {
            const c = clauseOf(prose, r.start, r.end);
            const clause = prose.slice(c.start, c.end);
            const lead = prose[c.start - 1] === ':' ? prose.slice(clauseOf(prose, c.start - 2, c.start - 2).start, c.start) : '';
            // .282 Gegenreview (area 2, no. 5): the denial of the handover itself, its words up to the money ("did not give
            // him five copper"); what follows it ("… and would not take them back") denies no handover
            return PROMISED_OR_PAST.test(clause) || deniesOrRefuses(prose.slice(c.start, r.start)) || /\b(?:promis\w*|swears?|swore|vows?|vowed|pledges?|pledged|offers?|offered)\b/i.test(lead);
        });
        // Mechanikrunde N9 B (ENT-425): a handover now (phase, relation and giver checked above, no promise or denial at
        // its money words) whose amount the reply's words do not carry (missing) is his card to confirm (receiptCard),
        // never booked; money the words leave open ("3 gold, and a few more": incomplete) or contradict has no one amount
        // for a card and stays refused
        // GPT-MECH-05: coin the engine credited from this giver just now is told as that coin (engine_booked), not as missing
        // words: the correction must not tell the narrator that his purse did not change when the engine paid him
        const credited = ev.state === 'missing' && from && from !== 'pc' ? coinRefusal(d, from, false) : null;
        if (credited?.credited) return refuse(credited.rule, credited.why, credited.fix);
        if (ev.state === 'missing' && !notNow && receiptCard(d, from, giftId, money)) return;
        if (ev.state !== 'verified' || notNow)
            return refuse('coin_evidence', ev.state === 'incomplete' ? 'the handed-over amount is not complete in the reply' : 'a gift needs the exact words of a current handover with its full amount; promises, recounts and invented quotes do not pay', 'the reply does not show this amount handed over now');
        if (from === 'pc') { reject(d, 'coin', 'Alaric does not gift himself coin'); return; }
        if (at && giftRanges.some(r => r.start < at.end && at.start < r.end)) return refuse('coin_already_received', 'the same handover is reported twice in this reply', 'it is the same handover as another report');
        const refusal = coinRefusal(d, from);
        if (refusal) return refuse(refusal.rule, refusal.why, refusal.fix);
        const gold = ev.gold;
        if (gold !== d.gold) emit({ t: 'note', d: { kind: 'amount.corrected', seq: d.seq, type: d.type, reported_gold: d.gold, said: String(money.quote).slice(0, 60), gold } });
        if (at) giftRanges.push(at);
        grant('envelope.give');
        const coin = s.entities.pc.sheet.gold;
        emit(coinMove(s, { id: 'pc', delta: gold, why: `${from ? entityLabel(s, from) : d.from}: ${String(d.why || 'a gift').slice(0, 80)}`, base: coin }));
        emit({ t: 'transaction.completed', d: { to: 'pc', from: from || String(d.from), gold, at: s.scene.at, gift: { id: giftId, said: String(money.quote).slice(0, 300), why: String(d.why || 'a gift').slice(0, 120) } } });
    }

    /** Handel Stufe 1.8: close the open payment cards of step k of this turn that the other side refused in the reply. */
    function refusedCard(k) {
        for (const d of (s.decisions || []).filter((x) => x.kind === 'payment' && x.state === 'needs_confirmation' && x.turn === s.turn && String(x.source?.seq) === String(k))) {
            emit({ t: 'decision.closed', d: { id: d.id, status: 'refused' } });
            const line = `ZAHLUNG ABGELEHNT — ${entityLabel(s, d.seller)} nimmt ${d.amount_gold} Gold (${String(d.what).slice(0, 80)}) nicht an. Die Karte ist geschlossen; nichts hat den Besitzer gewechselt.`;
            if (!system.includes(line)) system.push(line);
            corrections.push(`PAYMENT REFUSED — ${entityLabel(s, d.seller)} refused ${d.amount_gold} gold (${String(d.what).slice(0, 80)}) in the last reply; that card is closed and nothing changed hands. Alaric may ask again.`);
        }
    }

    /**
     * Mechanikrunde N9 B: coin someone here hands him now in the reply, its amount not proven by the reply's words: a card
     * (route "receipt") with the giver, the amount the report gives and what it is for; "#pay <id>" books exactly this
     * handover once (its gift identity; native_pay.js). Not for coin of a trade, a recount or a giver who is not here.
     */
    function receiptCard(d, from, giftId, money) {
        if (!from || from === 'pc' || !s.entities[from] || !s.scene.present.includes(from) || statusOf(s, from) === 'dead') return false;
        if (!Number.isInteger(d.gold) || d.gold <= 0 || coinRefusal(d, from, false)) return false;
        const id = `dec.pay.t${s.turn}.r${d.seq ?? 0}`;
        if ((s.decisions || []).some((x) => x.id === id) || events.some((x) => x.t === 'decision.opened' && x.d.decision?.gift === giftId)) return false;
        const why = String(d.why || 'a gift').slice(0, 120);
        emit({ t: 'decision.opened', d: { decision: { id, kind: 'payment', state: 'needs_confirmation', route: 'receipt', seller: from, at: s.scene.at, amount_gold: d.gold, what: why,
            gift: giftId, said: String(d.said || money?.quote || '').slice(0, 300), turn: s.turn, source: { message: msg, seq: d.seq ?? null, input_hash: null } } } });
        cardLines.set(id, { open: `RECEIPT CARD — NOT BOOKED YET: ${d.gold} gold from ${entityLabel(s, from)} (${why}), as the reply tells it; its words do not show exactly this amount handed over. To take exactly this, send on its own: #pay ${id}`,
            lapsed: `RECEIPT CARD LAPSED — ${d.gold} gold from ${entityLabel(s, from)} (${why}) were not booked: he is no longer where the reply told them handed over. Nothing changed hands.` });
        return true;
    }

    function coinRefusal(d, from, told = true) {
        const giver = from ? s.entities[from] : null;
        // Preserve the transaction's purpose across turns: pocketing a paid sale is no second payment.
        // A distinct gift/thanks/bonus is allowed, even from the same buyer for the same amount.
        const purpose = keyWords(d.why || '');
        const extra = /\b(?:another|additional|extra|bonus|gift|tip|thanks|thank\w*)\b/i.test(d.said || '');
        // Build .142 (§7.2, "vorhandene credits … und den zugeordneten Quellvorgang verwenden"; "widersprüchliche Angaben
        // werden … abgewiesen"): a gift whose own why names it the payment for goods this giver's sale here already
        // credited is that sale again, whatever relation the report gives it – unless the words make it an explicitly
        // separate extra. The trade partner alone (counterparts) stays a rule of the legacy private path only.
        const legacy = privateQuestsOf(s);
        const paidSale = !extra && /\b(?:payment|sale|price|proceeds|sold)\b/i.test(d.why || '')
            && (s.credits || []).find(c => !c.gift && c.from === from && c.for && c.at === s.scene.at
                && keyWords(c.for).filter(w => purpose.includes(w)).length >= Math.min(2, keyWords(c.for).length));
        // Build .138 (batch 20 T32: "these sale proceeds are already in his purse" for a shard that was never sold): the
        // refusal names the sale the engine actually credited, and claims no payment for anything else
        if (paidSale) return { rule: 'engine_booked', why: `sale proceeds come only through an accepted bid; the sale credited here (${String(paidSale.for).slice(0, 80)}, ${paidSale.gold} gold) is not paid again`, fix: `only the sale of ${String(paidSale.for).slice(0, 80)} was credited (${paidSale.gold} gold); a recount is not another handover, and anything else is not sold until its bid is accepted` };
        // GPT-MECH-05 (Mechanik-Naturtest; domain.js credits: "coin the story then shows him pick up there that day is
        // this coin, not new coin"): coin the engine itself credited him from this giver in this turn or the last one (a
        // sale at its accepted bid, wages, a payout), or in this reply, is that coin when the reply shows it handed over,
        // whatever else the report's why says, unless the handover is named a separate extra (thanks, a tip, a bonus: its
        // words or its why, as .142 and PJ11 allow it beside a sale or wages). Without the amount in the reply's words
        // (told false: the receipt card's case) the report's amount equal to that credit is that coin even so. Never a
        // second booking and never a card to confirm (a989a370: "payment for the sale" or "for the goods" booked a sale
        // twice, and without amount words the receipt card offered it again).
        const separate = extra || /\b(?:another|additional|extra|bonus|gift|tip|thanks|thank\w*|separate)\b/i.test(d.why || '');
        // Handel Stufe 1.7 (Vertrag V4): and the coin a local trade with this giver since the last told reply booked
        const credited = from ? [...events.filter((e) => e.t === 'transaction.completed' && e.d.to === 'pc' && e.d.from === from && !e.d.gift).map((e) => e.d),
            ...(s.credits || []).filter((c) => !c.gift && c.from === from && Number.isInteger(c.turn) && c.turn >= s.turn - 1),
            ...(untoldTrade?.coin || []).filter((c) => c.with === from && c.delta > 0).map((c) => ({ gold: c.delta, for: c.why }))]
            .find((c) => !separate || (!told && c.gold === d.gold)) : null;
        if (credited) return { credited: true, rule: 'engine_booked', why: `the engine credited ${entityLabel(s, from)}'s ${credited.gold} gold (${String(credited.for || 'a payment').slice(0, 80)}) to him already; the reply shows that coin handed over, not new coin`, fix: `the ${credited.gold} gold for ${String(credited.for || 'that payment').slice(0, 80)} are already in his purse; a separate gift needs words that make it one` };
        // Build .142 (§4.3 "Quell-, Transaktions-… prüfungen bleiben nötig"; batch 20 T26): coin whose own why names it the
        // payment for goods Alaric still holds is the price of a sale that did not happen – whatever relation the report
        // gives it; the sale pays only through its accepted bid, the goods stay his.
        // Build .281 (Wirtschaftsreview U1, ENT-365): a word the why shares with something he carries decides nothing by
        // itself ("payment for clearing the crystal beetle nest" while he carries beetle plates is a wage). That coin is
        // the price of a sale only where a sale of exactly that thing to this giver is on record: his own sale decision
        // for it (to this buyer or to anyone), an open bid of the giver covering it, or the giver's bid in this reply.
        const forSale = (o) => s.decisions.some((x) => x.kind === 'sale' && x.object === o.id && (!x.seller || x.seller === from))
            || openOffers(s).some((x) => x.bid && x.seller === from && (x.lines || []).some((l) => l.object === o.id))
            || fw.accept.some((x) => x.type === 'bid' && idOf(x.buyer) === from && (x.lines || []).some((l) => objectRef(l.object)?.id === o.id));
        const unsold = !extra && /\b(?:payment|sale|price|proceeds|sold)\b/i.test(d.why || '') && from && s.entities[from]?.kind === 'npc'
            && Object.values(s.objects || {}).find((o) => o.holder?.entity === 'pc' && keyWords(o.name).length
                && keyWords(o.name).filter((w) => purpose.includes(w)).length >= Math.min(2, keyWords(o.name).length) && forSale(o));
        if (unsold) return { rule: 'engine_booked', why: `coin for ${String(unsold.name).slice(0, 80)}, which Alaric still holds, is the price of a sale: it pays only through an accepted bid`, fix: `${String(unsold.name).slice(0, 80)} was not sold and stays his; a sale pays only when Alaric accepts a matching bid` };
        // Arch-P4 (§13.8): one present at the start of the turn was with him during the message (the default arrival is
        // booked before the lines); no one else
        if (giver?.kind === 'npc' && statusOf(s, from) !== 'dead' && (s.scene.present.includes(from) || presentAtStart.has(from))) {
            // … and does not say a trade was booked when only an offer or an open sale exists this turn
            if (legacy && (counterparts.has(from) || counterparts.has('*'))) {
                const booked = events.some((e) => e.t === 'transaction.completed' && [e.d.from, e.d.to, e.d.seller].includes(from));
                return booked ? { rule: 'engine_booked', why: 'the other side of a trade the engine booked this turn does not give him coin', fix: 'the engine booked that trade at its price' }
                    : { rule: 'engine_booked', why: 'the other side of a trade in this reply does not give him coin; a sale pays only through its accepted bid', fix: 'nothing was sold or paid: a sale pays only when Alaric accepts a matching bid' };
            }
            return null;
        }
        const took = Object.entries(outcome.expected_keys || {}).some(([k, t]) => t === 'take' && expected[k]?.taken === true)
            || (outcome.resolutions || []).some((r) => r.type === 'take' && r.status === 'resolved') || !!auth.gather;
        if (!took) return { rule: 'pc_inventory', why: 'coin nobody here hands him is his only by his own TAKE or search in PLAYER ACTIONS', fix: 'Alaric took no coin himself' };
        if ((s.credits || []).some((c) => !c.gift && c.at === s.scene.at && c.day === today(s))) return { rule: 'engine_booked', why: 'the coin the engine paid him here today is already in his purse', fix: 'that coin is what the engine paid him here, already counted in his purse' };
        return null;
    }

    /**
     * Prototype C (4.3.0-c.6.6.6, live 18.10.2026: "I walk into the dark looking for the pups" made the den a room of
     * the alleys, and the four pups the scene held were gone from it: "PRESENT: nobody besides Alaric", his Arcane
     * Burst had no one to hit). A step into a part of the place he is in, back out of it or into the next part of the
     * same place, toward creatures of the scene: those his GO names (their kind or name) are there with him. The story's
     * arrive.with brings anyone else; nobody else is moved into another room.
     */
    function soughtHere(id, party) {
        const from = s.scene.at;
        const toParent = s.places[id]?.parent;
        const enclosing = s.places[toParent === from ? from : s.places[from]?.parent];
        // A shared realm or region can contain distant destinations. Only a step within a local place
        // carries creatures implicitly; explicitly reported companions travelled with their party.
        if (!enclosing || (id !== from && ['realm', 'region'].includes(enclosing.kind))
            || (id !== enclosing.id && toParent !== enclosing.id)) return [];
        const said = [...(auth.gos || []).map((g) => g.newName || g.name || ''), ...(outcome.resolutions || []).filter((r) => r.type === 'go').map((r) => r.quote || '')].join(' ');
        const words = kindOf(said).words;
        const named = (e) => [e.species, e.name, e.known_name].filter(Boolean).some((t) => { const h = kindOf(t).head; return !!h && h.length >= 3 && words.has(h); });
        return s.scene.present.filter((who) => who !== 'pc' && !party.includes(who) && s.entities[who]?.kind === 'creature' && statusOf(s, who) !== 'dead' && named(s.entities[who]))
            .map((who) => ({ id: who, awareness: s.scene.awareness?.[who] || null, relevant: (s.scene.relevant || []).includes(who), threat: (s.scene.threats || []).includes(who) }));
    }

    /**
     * Patch 7: an arrival in or out of a dungeon goes by a way he knows and can take (src/v4/dungeon.js), whichever
     * path books it (the arrive delta, an expected go). A part he has not seen (new in this reply, or never joined to
     * any way) he reaches by going on from where he is; one carried or dropped through a way next to him (forced) is
     * there. Refused: the reason (rejected, told as a correction), and he stays where he was.
     */
    /**
     * Review of a5035f0: a walk the GO stopped short (a hidden trap on the way back: commands.js dungeonGo) ends where
     * it stops, also when the story tells it on to the far end.
     */
    /** Patch 7/8: why a way in or out of a Dungeon turns him back (its seals, its gate, a way he does not know), or null. */
    function wayRefused(to, d, { forced = false } = {}) {
        const from = s.scene.at;
        if (to === from) return null;
        // Arch-P3 (§13.8): outside a Dungeon no micro-geography (thresholds of rooms) turns a way back
        if (!dungeonOf(s, from) && !dungeonOf(s, to)) return null;
        // Patch 8 (13B): a part he had not seen, reached beyond the room his GO named, is reached through that room
        const invalid = cPath && to !== trueDungeonOf(s, to) && floorRefusal(s, trueDungeonOf(s, to), s.places[to]?.level);
        if (invalid) { reject(d, 'passage', invalid); return invalid; }
        const via = throughGoal(to);
        if (via) return wayRefused(via, d, { forced });
        // Patch 8: a sealed level, and the gate of a Living Dungeon (who may enter, its fee, how many are inside)
        // a new room the answer shows below (its passage down) lies on the level that way leads to
        const shown = cPath && !Number.isInteger(s.places[to]?.level) ? passageInto(to) : null;
        const lv = shown && dungeonOf(s, from) ? levelVia(s, from, { a: from, dir: shown.dir }) : null;
        const barred = cPath ? sealRefusal(s, to, lv) || gateRefusal(to) : null;
        if (barred) {
            reject(d, 'passage', barred);
            const fix = `Alaric is still in ${placeName(s, from)}: ${barred}; he did not get there.`;
            if (!corrections.includes(fix)) corrections.push(fix);
            return barred;
        }
        const direct = linkBetween(s, from, to);
        // a part he has not seen: new in this reply, or a place nobody showed him (no way, not known, not stood in)
        // that his GO into the unknown found; a room he knows of (by report too) is reached only by a way (review of
        // a5035f0)
        const exploring = (auth.gos || []).some((g) => !g.to);
        const unseen = events.some((e) => e.t === 'place.created' && e.d.place.id === to)
            || (exploring && !roomKnown(s, to) && !linksAt(s, to, { hidden: true }).length && !visited(s, to));
        // a room of another dungeon only where he set out for that dungeon (no jump from one ruin into another's room)
        const dTo = dungeonOf(s, to);
        const elsewhere = !explicitTravel && !!dTo && dTo !== to && dTo !== dungeonOf(s, from) && !forced && !(auth.gos || []).some(g => {
            const destination = g.to || (g.newName && placeIdentity(s, { new: { name: g.newName, kind: 'site' } }));
            return destination && dungeonOf(s, destination) === dTo;
        });
        const w = elsewhere ? { none: true } : (unseen && !direct) || (forced && direct) ? { path: [] } : wayBetween(s, from, to);
        if (w.path || w.danger) return null;
        const why = w.blocked
            ? `the way to ${placeName(s, to)} is barred by ${w.blocked.feature.name} (${w.blocked.feature.id}), which he has not got past`
            : elsewhere ? `${placeName(s, to)} lies in ${s.places[dTo].name}, where he did not set out for`
                : `he knows no open way from ${placeName(s, from)} to ${placeName(s, to)}`;
        reject(d, 'passage', why);
        const fix = `Alaric is still in ${placeName(s, from)}: ${why}; he did not get there.`;
        if (!corrections.includes(fix)) corrections.push(fix);
        return why;
    }

    /**
     * Patch 8 (13B, live 21.10.2026 02:22: "I walk down the stairs" to the stairway room of level 2, and the story went on
     * into a new corridor beyond it; the corridor was joined to the Bier Chamber of level 1 and inherited its level):
     * a part he had not seen, reached in a reply whose GO named a room he knows (and can reach), lies beyond that room:
     * the walk goes through it. Null when there is no such room.
     */
    function throughGoal(to) {
        if (!cPath || visited(s, to) || linksAt(s, to, { hidden: true }).length || !dungeonOf(s, to)) return null;
        const goal = (auth.gos || []).map((g) => g.to).find((x) => x && x !== to && x !== s.scene.at && dungeonOf(s, x) === dungeonOf(s, to) && dungeonOf(s, x) !== x && s.places[x]);
        return goal && wayBetween(s, s.scene.at, goal).path ? goal : null;
    }
    /** .190 (B5), Arch-P3: the section of a Living Dungeon his step previewed (go.section, sections.js), made now at its
     * default arrival with the engine's name (the story names no part of its own); null where its Dungeon is no Living one */
    function sectionPlace(p) {
        if (!p?.id || !livingOf(s, p.root)) return null;
        if (!s.places[p.id]) {
            emit({ t: 'place.created', d: { place: { id: p.id, name: p.name, kind: 'interior', parent: p.root, realm: s.places[p.root]?.realm ?? null, tags: [], by: 'dungeon', level: p.level, section: p.k, created: { turn: s.turn, minute: s.clock.minute } } } });
            emit(linkEvent(newLink(s, { a: p.from, b: p.id, how: 'dungeon', by: 'dungeon', both: true, dir: p.down ? 'down' : null, name: p.down ? 'the way down' : null })));
        }
        return p.id;
    }
    /**
     * Arch-P3/4 fix (§13.4.3, §13.7.3): a place line alaric_here the engine did not book (no way or search of his goes there,
     * a PULSE halt, a fight): he stays where he is (snap); the line is no step a quest claim can cite (notMoved); a change into
     * another settlement or area without a step of his is an overreach hint, unless the reply's own overreach line says so.
     */
    function placeNotBooked(d, id, { halted = false } = {}) {
        if (lineage(s, s.scene.at).includes(id)) return;
        notMoved.add(d);
        const away = !inArea(id);
        travel.push({ seq: d.seq ?? 0, ok: false, away });
        if (halted) return;
        snap(d, 'place', `no way or search of his this turn goes to ${placeName(s, id)}: he stays at ${placeName(s, s.scene.at)}`);
        // Mechanik-Naturtest LOC-01 (M3-M-32051 #6: the reply walked him from the Guild hall out to the verge, a place of the
        // same town; the snap was silent, and story and state stayed apart for four inputs): a place outside the one he stands
        // at, in this settlement or area too, is a place he was taken to; one inside it (a room of the hall) is no change
        const elsewhere = !lineage(s, id).includes(s.scene.at);
        if ((away || elsewhere) && !(answer.deltas || []).some((x) => x?.type === 'overreach' && x.kind === 'travel'))
            overreach('travel', `the reply took Alaric to ${placeName(s, id)} without a step of his`);
        // AP-01: a place inside the one he stands at that the reply put him in is never a silent difference either
        else if (!away && !elsewhere) placeNote(placeName(s, id), `no step of his went into it`);
    }
    /**
     * AP-01 (User34 M77, II-B L14/I288): a place line alaric_here the engine cannot apply (no such address, an invented part of
     * town, an ambiguous name) leaves him where he is – visibly: the player's System line and the next reply's correction say
     * where he still is. No step a quest claim can cite.
     */
    function placeKept(d, why) {
        notMoved.add(d);
        travel.push({ seq: d.seq ?? 0, ok: false, away: false });
        snap(d, 'place', why);
        const n = typeof d.place === 'string' ? (s.places[d.place] ? placeName(s, d.place) : d.place) : d.place?.new?.name;
        placeNote(String(n || 'another place').slice(0, 60), why);
    }
    function placeNote(name, why) {
        const here = placeName(s, s.scene.at);
        const line = `PLACE NOT BOOKED — the reply put Alaric at ${name}; he is still at ${here}.`;
        if (!system.includes(line)) system.push(line);
        const c = `Your last reply put Alaric at ${name}, which the engine did not book (${String(why).slice(0, 120)}). He is still at ${here}: continue from there, unless he goes on by a step of his own.`;
        if (!corrections.includes(c)) corrections.push(c);
    }
    /** .190 (B5): why a place told of is no place: a part of a Living Dungeon, or null. */
    function livingPartTold(ref) {
        const n = ref?.new && typeof ref.new === 'object' ? ref.new : null;
        if (!explicitTravel || !n || !['interior', 'site'].includes(n.kind)) return null;
        const parent = typeof n.parent === 'string' && s.places[n.parent] ? n.parent : n.parent == null ? s.scene.at : null;
        const root = parent ? trueDungeonOf(s, parent) : null;
        // Arch-P3/4 fix (§13.3.1, §13.7.3): from outside a Dungeon (Living or not yet) a part the story tells is no place
        // either, for steps of any build: its way in is its gate (story rooms of the old rules only inside it)
        const outside = !!root && trueDungeonOf(s, s.scene.at) !== root;
        if (oldSteps && !outside) return null;
        return (livingOf(s, root) || outside) && parent ? `the parts of ${s.places[root].name} are the engine's sections, reached by going on; one told of is no place` : null;
    }
    /** Patch 8: the passage of this answer into a room of this name (its way and direction), or null. */
    function passageInto(id) {
        const name = normText(s.places[id]?.name || '');
        return fw.accept.find((d) => d.type === 'passage' && d.dir && (d.to === id || normText(d.to?.new?.name || d.to?.new || '') === name)) || null;
    }
    function candidateHallReached(k) {
        const go = (auth.gos || []).find(g => g.seq === k.go_seq && g.guild_candidate);
        if (!go) return false;
        const hall = hallOf(s, s.scene.at);
        const town = settlementOf(s, hall);
        // A confirmed known premises supplies the canonical identity even when its descriptive town
        // prefix was not a complete settlement name. A conflicting canonical town id still refuses.
        if (s.places[go.guild_settlement]?.kind === 'settlement' && go.guild_settlement !== town) return false;
        const destination = guildDestination(s, go.newName || go.name, town, { allowNew: true });
        if (destination?.id) return hallOf(s, destination.id) === hall;
        if (go.guild_settlement && go.guild_settlement !== town
            && normText(go.guild_settlement) !== normText(s.places[town]?.name || '')) return false;
        if (go.to) return hallOf(s, go.to) === hall;
        return guildDestination(s, go.newName || go.name, town, { allowNew: true })?.id === hall;
    }

    /**
     * The Guild branch on a persistent place (the place line with the function guild_hall, case 'guild.branch').
     * Arch-P5 (Rückbau §13.8): the implicit branch from a premises' title word, a present clerk role and a prose sentence
     * check (sentence heuristic, negation, title word) is gone; the hall is a place with its function, and the content's
     * Guild settlements have theirs from the start (domain.js). As there, the hall is the institution: who of its people the
     * story shows at the desk (the desk answer handled_by) learns of it, no condition of the turn-in or its payout.
     */
    function establishBranch(id) {
        const place = s.places[id], hall = hallOfSettlement(s, settlementOf(s, id));
        if (hall && hall !== id && !lineage(s, id).includes(hall) && !lineage(s, hall).includes(id)) {
            emit({ t: 'place.updated', d: { id, set: { parent: hall, kind: 'interior' } } });
        } else if (!hall) {
            emit({ t: 'place.updated', d: { id, set: { tags: [...new Set([...(place.tags || []), 'guild_hall'])] } } });
            system.push(`GUILD BRANCH ESTABLISHED — ${placeName(s, id)}. Contract services use the existing Guild rules; no contract or payment is created by establishing this branch.`);
        }
        if (hallOf(s, s.scene.at)) arrivedHall = hallOf(s, s.scene.at);
    }

    function arriveThrough(id, party, voluntary = true) {
        const via = throughGoal(id);
        if (via) bookArrival(via, party, voluntary);
        bookArrival(id, party, voluntary);
    }
    /** Patch 8: why the gate of a Living Dungeon turns him back on a step from its gate (or from outside) into its parts. */
    function gateRefusal(to) {
        const root = trueDungeonOf(s, to);
        if (!root || to === root || insideOf(s, root) || !livingOf(s, root)) return null;
        // .281 (Kanon R2-04): the step that goes in alone (go.solo) is checked for him only, as its arrival takes nobody in
        const alone = (auth.gos || []).some((g) => g.solo && (g.to === to || g.section?.id === to));
        const g = gateCheck(s, content, root, { group: entryGroup(s, { c: !!auth.c, extra: (auth.gos || []).flatMap(g=>g.along ? g.with || [] : []), alone }) });
        return g?.refuse || (g?.fee ? `${g.keeper} has not let him past the gate: the entry fee (${g.fee} gold) is not paid` : null);
    }

    /** Patch 7: the feature a way, a hazard or a thing names (its id or its name), at these places. */
    function wayFeature(ref, at) {
        const places = [].concat(at);
        if (typeof ref === 'string' && s.features?.[ref] && places.some((p) => s.features[ref].at === p || linksAt(s, p, { hidden: true }).some((l) => l.feature === ref))) return ref;
        const own = typeof ref === 'string' ? featureRefs.get(normText(ref)) : null;
        if (own && s.features?.[own] && places.includes(s.features[own].at)) return own;
        for (const p of places) { const f = featureNamed(s, p, ref); if (f) return f.id; }
        return null;
    }

    /**
     * Patch 7: a way between two rooms of a dungeon as the story shows it (src/v4/dungeon.js). It makes the place a
     * dungeon (its building or cave), the room it leads to a room of it, and keeps the way once: named again it is the
     * same way. What the story may not do: find a hidden way (his search does) or open a barred one (his attempt does).
     */
    function passage(d) {
        // .190 (B5): the ways of a Living Dungeon are the engine's (on, back, down, out along its sections)
        if (explicitTravel && !oldSteps) {
            const ancestry = ref => typeof ref === 'string' ? ref : ref?.new?.parent;
            const root = [s.scene.at, ancestry(d.to), ancestry(d.from)].map(ref => typeof ref === 'string' ? ref : ancestry(ref)).map((x) => x && s.places[x] ? trueDungeonOf(s, x) : null).find((r) => livingOf(s, r));
            if (root) {
                reject(d, 'dungeon_way', `the engine keeps the ways of ${s.places[root].name}: he goes on, back, down or out along its parts, never by a way the story tells`);
                // .269 (User19 M20): a way the story tells from outside into an existing Dungeon is not established; the
                // next narration hears that, without claiming the way is shut or impassable
                if (trueDungeonOf(s, s.scene.at) !== root) {
                    const way = typeof d.name === 'string' && d.name.trim() ? `The ${d.name.trim().replace(/^(?:the|a|an)\s+/i, '')}` : 'The way the last reply told of';
                    const fix = `${way} at ${placeName(s, s.scene.at)} is not an established way into ${s.places[root].name}; where it leads is not yet known.`;
                    if (!corrections.includes(fix)) corrections.push(fix);
                }
                return;
            }
        }
        // Patch 8: a way into the room this reply already brought him to (the stair he went down) starts where he was
        const made = (id) => events.some((e) => e.t === 'place.created' && e.d.place.id === id);
        // Arch-Paket 2: the places only this passage's ends would make (outside a Dungeon it is not kept, below)
        const pmark = events.length;
        const into = arrived && made(arrived) && (d.to === arrived || normText(d.to?.new?.name || d.to?.new || '') === normText(s.places[arrived]?.name || ''));
        const a0 = d.from === null || d.from === undefined ? { id: into ? s.scene.history?.at(-1) || startAt : s.scene.at } : place(d.from);
        if (a0.error) { snap(d, 'place', a0.error); return; }
        // a way up or down leads to a room of another level: a room of the same name there is another room
        const lv = d.dir && dungeonOf(s, a0.id) ? levelVia(s, a0.id, { a: a0.id, dir: d.dir }) : null;
        const targetId = typeof d.to === 'string' ? d.to : null;
        const targetLevel = targetId && targetId !== dungeonOf(s, a0.id) ? s.places[targetId]?.level : null;
        const invalid = targetId === dungeonOf(s, a0.id) ? null : floorRefusal(s, dungeonOf(s, a0.id), lv ?? targetLevel, d.to?.new?.name || s.places[targetId]?.name);
        if (invalid) { reject(d, 'passage', invalid); return; }
        if (Number.isInteger(lv) && Number.isInteger(targetLevel) && targetLevel !== lv) { reject(d, 'passage', 'passage direction conflicts with the established target floor'); return; }
        // .190 (D1b): a way the story shows in a building no longer makes it a place explored room by room; the way is
        // kept with what blocks it (a locked door keeps him out), an unknown way is no refusal there
        const b0 = place(Number.isInteger(lv) && d.to?.new && typeof d.to.new === 'object' ? { new: { ...d.to.new, level: lv } } : d.to);
        if (b0.error) { snap(d, 'place', b0.error); return; }
        const dun = dungeonOf(s, a0.id) || dungeonOf(s, b0.id);
        // Arch-Paket 2 (§13.3.3): outside a Dungeon the ways between the rooms of a building, cave or ruin are told, not
        // kept (its rooms are the place itself); an obstacle there stays a feature of the place. A place only its ends
        // would have made is not made by it (an arrival there later in the report makes it as its own)
        if (!dun && cPath) {
            const made = events.slice(pmark).filter((e) => e.t === 'place.created');
            events.splice(pmark, events.length - pmark, ...events.slice(pmark).filter((e) => !made.includes(e)));
            for (const e of made) delete s.places[e.d.place.id];
            return;
        }
        const building = !dun && complexOf(s, a0.id) && complexOf(s, a0.id) === complexOf(s, b0.id) && !settlementOf(s, complexOf(s, a0.id)) ? complexOf(s, a0.id) : null;
        if (!dun && !building) { reject(d, 'world_rule', 'a passage joins the rooms of a building, cave or ruin'); return; }
        // from outside, a way in starts at the dungeon itself
        const a = !dun || dungeonOf(s, a0.id) === dun ? a0.id : dun;
        const b = !dun || dungeonOf(s, b0.id) === dun ? b0.id : dun;
        if (a === b) { reject(d, 'world_rule', 'a passage joins two different places'); return; }
        const feature = d.feature ? wayFeature(d.feature, [a, b]) : null;
        // review of a5035f0: the way of that name between them, not any way (an iron door and a shaft are two)
        const known = sameWay(s, a, b, d.name);
        if (known) {
            if (known.hidden && d.hidden === false) reject(d, 'engine_owned', `${known.id}: a hidden way is found by his search, not by the story`);
            // a new obstacle in a way that was open (rubble falls, a portcullis drops); the one that stands stays
            const set = { ...(feature && feature !== known.feature && !blockerOf(s, known) ? { feature } : {}), ...(!known.name && d.name ? { name: String(d.name).slice(0, 60) } : {}) };
            if (Object.keys(set).length) emit(linkEvent({ ...known, ...set }));
            if (d.feature && !feature && !known.feature) pendingRefs.push({ kind: 'way', id: known.id, at: [a, b], name: String(d.feature), seq: d.seq });
            return;
        }
        const l = newLink(s, { a, b, name: d.name, both: d.one_way !== true, hidden: d.hidden === true, feature, dir: d.dir || null });
        emit(linkEvent(l));
        if (d.feature && !feature) pendingRefs.push({ kind: 'way', id: l.id, at: [a, b], name: String(d.feature), seq: d.seq });
        // the room it leads to lies on the level the way leads to
        if (dun && b !== dun && !Number.isInteger(s.places[b].level)) {
            const level = levelVia(s, a, l);
            if (Number.isInteger(level)) emit({ t: 'place.updated', d: { id: b, set: { level } } });
        }
    }

    /**
     * Review of a5035f0: a true Dungeon as the story establishes it or someone tells of it (src/v4/dungeon.js
     * classified): theme, Rank range, a level's Rank, who controls access. Its building or cave (or the place itself out
     * in the wilds); never a settlement or a land. What the world established stays: a later other value is refused and
     * told; a rumour is kept as a rumour. It is also explored room by room (rooms).
     */
    function dungeonClass(d) {
        // An unparented new room cannot make its unrelated starting building a Dungeon. The confirmed GO scope
        // above supplies a known Dungeon parent; a genuinely new Dungeon needs its own explicit place/root.
        if (d.place?.new?.kind === 'interior' && d.place.new.parent == null && !trueDungeonOf(s, s.scene.at)) {
            snap(d, 'place', 'a new Dungeon room needs its Dungeon parent; the current building is not its implied root');
            return;
        }
        const at = d.place === null || d.place === undefined ? { id: s.scene.at } : place(d.place);
        if (at.error) { snap(d, 'place', at.error); return; }
        const root = trueDungeonOf(s, at.id) || complexOf(s, at.id) || (['wilderness', 'site', 'interior'].includes(s.places[at.id]?.kind) ? at.id : null);
        if (!root) { reject(d, 'world_rule', 'a Dungeon is a cave, ruin or site of its own, not a settlement or a land'); return; }
        const order = content.rules.ranks.order;
        const [lo, hi] = [d.rank_min || d.rank_max, d.rank_max || d.rank_min].sort((a, b) => order.indexOf(a) - order.indexOf(b));
        const r = classified(s.places[root].dungeon, { theme: d.theme, rank: lo ? { min: lo, max: hi } : null, level: d.level, control: d.control, how: d.how }, s.turn, s.places[root].by);
        if (r.conflicts.length) {
            const c = s.places[root].dungeon;
            const was = r.conflicts.map((k) => (k === 'rank' ? `Rank ${rankText(c.rank)}` : k.startsWith('level:') ? `level ${k.slice(6)} Rank ${rankText(c.levels[k.slice(6)])}` : `${k} "${c[k]}"`)).join(', ');
            snap(d, 'world_canon', `${s.places[root].name}: ${was} as established; a Dungeon does not change with the telling`);
            const fix = `${s.places[root].name} stays as established: ${was}.`;
            if (!corrections.includes(fix)) corrections.push(fix);
        }
        if (d.how !== 'rumor') markEvents(s, root).forEach(emit);
        if (JSON.stringify(r.next) !== JSON.stringify(s.places[root].dungeon || null)) emit({ t: 'place.updated', d: { id: root, set: { dungeon: r.next } } });
    }

    // Fachplan Reise/Ort/Szene §4.5 (E1): the one writer of his position – every arrival of this reply (a step's end, the
    // PULSE stop on the road, a forced move, a cut-short way) is booked here and only here (scene.moved with a place)
    function bookArrival(id, party = [], voluntary = true, route = null) {
        // .281 (GPT-280-01, ENT-313): the step whose followers go with him (and stay when he goes alone): at a point on the way,
        // that way itself (route); else the step that goes to this place
        const routes = route ? [route].filter((go) => go.followers) : (auth.gos || []).filter((go) => (go.to === id || go.section?.id === id) && go.followers);
        if (voluntary && routes.length === 1) {
            const route = routes[0];
            const companions = following(s).filter((m) => route.followers.includes(m.who)).map((m) => m.who);
            party = route.solo ? party.filter((who) => !route.followers.includes(who)) : [...new Set([...party, ...companions])];
        }
        arrivals.add(id);
        if (explicitTravel) deskHandlers();
        sceneEpoch++;
        const from = s.scene.at;
        // Patch 7: whether he knew a way here before he took it (else the way he took is kept). .190 (D1b): walking
        // between two rooms of a building no longer makes it a place explored room by room (only an older save's stays)
        const dun = dungeonOf(s, id);
        const knownWay = dun || dungeonOf(s, from) ? !!wayBetween(s, from, id).path : true;
        const near = cPath ? soughtHere(id, party) : [];
        const fresh = cPath && !!livingOf(s, trueDungeonOf(s, id)) && id !== trueDungeonOf(s, id) && !visited(s, id);
        // Arch-P3: the arrival's own events (arrival.js, the same as a coupled arrival at command time): who stays, the move,
        // who comes in with him, the visit, his goals, the journey, the decisions of the place he leaves
        const own = arrivalEvents(s, content, { to: id, party, from, journey: auth.journey || null, c: cPath,
            transitRealm: !!route && s.places[id]?.kind==='realm' });
        const moved = own.findIndex((e) => e.t === 'scene.moved');
        for (const e of own.slice(0, moved + 1)) emit(e);
        // Patch 7: in a dungeon, the way he took (found by walking it), the room's level, and that he has stood there
        if (dun) {
            const a = dungeonOf(s, from) === dun ? from : dun;
            let way = linkBetween(s, a, id);
            // Patch 8 (13B): the way this very answer shows into the new room (a stair down) is the way he took
            const shown = passageInto(id);
            if (!knownWay && a !== id && !way) { way = newLink(s, { a, b: id, how: 'walked', by: 'walked', dir: shown?.dir || null, name: shown?.name || null }); emit(linkEvent(way)); }
            else if (!knownWay && way?.hidden) emit(linkEvent({ ...way, hidden: false, found: { turn: s.turn, minute: s.clock.minute, how: 'walked' } }));
            const level = id !== dun && way && !Number.isInteger(s.places[id].level) ? levelVia(s, a, way) : null;
            if (!s.places[id].visited || Number.isInteger(level)) emit({ t: 'place.updated', d: { id, set: { ...(s.places[id].visited ? {} : { visited: { turn: s.turn, minute: s.clock.minute } }), ...(Number.isInteger(level) ? { level } : {}) } } });
        }
        // Patch 8: a part of a Living Dungeon he had not stood in counts toward its level's progress (src/v4/living.js)
        if (fresh) {
            const root = trueDungeonOf(s, id);
            grant('dungeon.part');
            if (voluntary && trueDungeonOf(s,from) !== root && livingOf(s,root)?.ahead?.turn !== s.turn &&
                stepsOf(s,auth.gos).some(g => g.to === root && !g.enter?.gate)) {
                const ahead = aheadEvents(s,content,{into:true,root,floor:1,section:1});
                for (const event of ahead?.events || []) emit(event);
            }
            emit({ t: 'dungeon.part', d: { id: root, ...instanceOf(s.dungeons[root], floorAt(s, id)), floor: floorAt(s, id), at: id } });
            freshPart = id;
        } else if (cPath && voluntary && id !== trueDungeonOf(s, id) && livingOf(s, trueDungeonOf(s, id))?.ahead?.turn === s.turn
            && livingOf(s, trueDungeonOf(s, id)).ahead.cycle === instanceOf(livingOf(s, trueDungeonOf(s, id)), floorAt(s, id)).cycle) {
            // .282 K8 (GPT-281-E3-04): a part he knew before the level renewed, where the engine placed its encounter of this
            // turn for the instance that stands: the encounter is there when the story does not bring it (as in a new part)
            freshPart = id;
        }
        const rest = own.slice(moved + 1);
        if (rest.some((e) => e.t === 'intent.set' || e.t === 'intent.ended')) grant('player.goal');
        for (const e of rest) emit(e);
        // Arch-P4 (K3 port): in a part of a Living Dungeon, the occupants he saw there and left standing are there again,
        // with their HP as he left them (living.js witnessedOccupants)
        const occupied = cPath ? trueDungeonOf(s, id) : null;
        if (occupied && livingOf(s, occupied)) for (const occ of witnessedOccupants(s, occupied, id)) if (!s.scene.present.includes(occ)) emit({ t: 'scene.entered', d: { id: occ, band: 'MEDIUM' } });
        // and the creatures he went to in a part of the place he was in are there with him, as he knew them
        for (const n of near) {
            emit({ t: 'scene.entered', d: { id: n.id, band: 'SHORT' } });
            if (n.awareness) emit({ t: 'scene.awareness', d: { id: n.id, level: n.awareness } });
            if (n.relevant || n.threat) emit({ t: 'scene.tactical', d: { id: n.id, relevant: n.relevant, threat: n.threat } });
        }
        arrived = id;
        // Patch 6 (review of 32c7d2c): the hidden trap his GO rolled for springs now that he is in (src/v4/features.js).
        // D9 (UI-1, GPR1): a trap he avoided on the way springs once a confirmed arrival lies on or beyond its room on
        // the way his GO was authorized to take, from a place before it on that way; never by the authorization alone.
        // .276 (review B1, Fachplan E1 §4.4): or once the known way he walked from where he stood to this confirmed arrival
        // holds its room behind the start, whatever node of a leg the arrival is: the town before the hall, a place of the
        // town or the road, one arrival for several legs, a place inside the destination. Only a roll he passed (one that
        // caught him is a stop, booked where he stands), once (done), and never without a confirmed arrival
        const walked = (dungeonOf(s, from) || dungeonOf(s, id)) ? (wayBetween(s, from, id).path || []) : [];
        const passedOn = (k) => {
            if (k.success !== true) return false;
            if (walked.indexOf(k.at) > 0) return true;
            if (!k.passed || !Array.isArray(k.path) || !Number.isInteger(k.index)) return false;
            const a = k.path.indexOf(from), b = k.path.indexOf(id);
            return a >= 0 && b >= 0 && a < k.index && b >= k.index;
        };
        for (const k of conditionals.filter((x) => !x.done && x.kind === 'spring' && (x.at === id || passedOn(x)))) {
            k.done = true;
            grant('conditional');
            applySpring(s, content, emit, k);
        }
        // .286 (OPT D2, GPT-OPT-01): his search of the place his way went to, rolled with his message, is booked on his arrival
        // there (at it or at a place within it): what it found, the way it opened, the contract's thing and its record; without
        // such an arrival it expires below with nothing found or recorded where he never got
        for (const k of conditionals.filter((x) => !x.done && x.kind === 'search' && lineage(s, id).includes(x.at))) {
            k.done = true;
            grant('conditional');
            // its record keeps the place as this search left it (placeState after its find, as a search here does: commands.js),
            // so the same search there again is no new roll (review K4, finding 2)
            for (const e of k.events || []) emit(e.t === 'check.recorded' && e.d?.search ? { ...e, d: { ...e.d, sig: placeState(s, e.d.at) } } : e);
            emit({ t: 'cmd.completed', d: { seq: k.seq, ok: true, reason: null } });
        }
        const hall = hallOf(s, id);
        if (hall) {
            arrivedHall = hall;
            latch(true); // .281 D1a (GPT-D-01): an arrival at a contract's place earlier in this reply counts for the turn-in here
            // §4.2/6 (P2): an arrival no way is credited with settles no condition of a way
            for (const k of conditionals.filter((x) => !x.done && x.condition === 'arrive_guild_hall')) {
                // Prototype C (4.3.0-c.5): a contract taken or a board read at its own hall waits for that hall
                if (k.guild_candidate || (k.hall && k.hall !== hall)) continue;
                const q = s.quests[k.quest];
                // .282 K3 (GPT-281-E12-06/C.5): a contract v2 by the settlement it allows now, at this authorised arrival (a
                // partial tier he chose, or the only one left), never by full readiness alone; a later deed of this reply does
                // not settle a hand-over at an earlier arrival (the deferred retry below is for the hall he ends at)
                if (k.kind === 'turn_in' && q?.status === 'active' && !(isV2(q) ? contractSettlement(s, content, q, { partial: k.partial === true }) : contractReady(s, content, q, { c: cPath })).ok) continue;
                k.done = true;
                grant('conditional');
                if (k.kind === 'accept') {
                    const accepted = q?.status === 'listed' ? acceptContract(s, content, q, emit, { step: k.seq })
                        : { ok: false, reason: 'the contract is no longer on the board' };
                    const { ok, reason } = accepted;
                    if (ok) deskVisits.set(String(k.seq),sceneEpoch);
                    emit({ t: 'cmd.completed', d: { seq: k.seq, ok, reason: ok ? null : reason } });
                    if (!ok) {
                        const why = q?.status === 'listed' ? reason : 'it is no longer on the board';
                        system.push(`NOT ACCEPTED — ${q?.title || k.quest}: ${why}`);
                        corrections.push(`"${q?.title || k.quest}" was not taken: ${why}; he holds no slip for it.`);
                    }
                    continue;
                }
                if (k.kind === 'board') {
                    emit({ t: 'board.shown', d: { branch: k.branch, rank: k.rank, listings: k.listings } });
                    for (const e of boardPlaceEvents(s, k.listings)) emit(e); // .277 (E1-B): its places are known now
                    emit({ t: 'cmd.completed', d: { seq: k.seq, ok: true, reason: null } });
                    continue;
                }
                if (k.kind === 'abandon') {
                    // Prototype C: the contract he gives up at the desk; its slip goes back, nothing is paid
                    const ok = q?.status === 'active';
                    if (ok) abandonContract(s, q, emit, { step: k.seq, desk: true });
                    emit({ t: 'cmd.completed', d: { seq: k.seq, ok, reason: ok ? null : 'the contract is no longer active' } });
                    continue;
                }
                const r = q && q.status === 'active' ? completeContract(s, content, q, emit, { step: k.seq, c: cPath, partial: k.partial === true }) : { ok: false, reason: 'the contract is no longer active' };
                if (r.ok) { deskVisits.set(String(k.seq),sceneEpoch); settledAt.push({ quest: q.id, hall: s.scene.at }); }
                // OR282-C03: the settlement on his arrival tells what the desk at once tells: the payout and its split
                if (r.ok) system.push(`TURNED IN — ${q.title}: the Guild paid ${r.pay} gold.${settlementSplit(s, content, q, r)}`);
                emit({ t: 'cmd.completed', d: { seq: k.seq, ok: r.ok, reason: r.reason ?? null } });
                if (!r.ok) system.push(`TURN-IN REFUSED — ${q?.title || k.quest}: ${r.reason}`);
            }
        }
    }

    function objectRef(ref) {
        if (typeof ref === 'string') return s.objects[ref] || null;
        if (ref && typeof ref.new === 'string') {
            const id = objectsNew.get(normText(ref.new));
            if (objectsNew.has(normText(ref.new))) return id ? s.objects[id] : null;
            const here = namedLocalObjects(s, ref.new);
            return here.length === 1 ? here[0] : null;
        }
        return null;
    }

    /**
     * .282 K2 (GPT-281-E5-01/02, E12-01/C.4, ENT-379): the one reader of an authorised change of possession in this reply:
     * the keys of his TAKE steps whose own words mean a thing of one of these names (a shared key word), never "any TAKE".
     * The conditional USE, the anchor binding and the duplicate check read it; no new event, no second resolver.
     */
    function takeStepsFor(...names) {
        const want = names.filter((x) => typeof x === 'string' && x.trim());
        // .282 GPT-282-R2: by the goods themselves (the words of one name all in the other: "the brass seal", "the seal"),
        // never one shared word ("brass buckle" is no brass survey seal); a search keeps its looser reader (sameWant)
        return Object.entries(auth.takeNames || {}).filter(([, n]) => want.some((x) => sameGoods(n, x))).map(([k]) => k);
    }
    /** .282 K2 (ENT-379): a source that sets one piece apart from another of its name is a real container or way of the place (its feature), never free words. */
    function featureKey(ref) { return ref ? wayFeature(ref, s.scene.at) || null : null; }

    function holderOf(h) {
        const t = String(h ?? '').trim();
        if (!t || normText(t) === 'here') return { loc: s.scene.at };
        if (s.places[t]) return { loc: t };
        const id = idOf(t);
        if (id === 'pc') return { entity: 'pc' };
        if (id && s.entities[id]) return { entity: id };
        return null;
    }

    function campGroundAllowed(d, loc) {
        if (loc !== s.scene.at) return false;
        if (loc === separateDestination) return d.holder === loc;
        if (!campAt()) return camp.far && loc === camp.origin && atObserver(s.places[loc], d.name, prose);
        // N10.1 (ENT-446): not after his roll for what is hidden there missed
        if (camp.hidden && outcome.search_checks?.some(r => r.success && r.hidden_success !== false && r.at === loc) && uncoveredSupply(d, prose)) return true;
        return camp.free && !s.places[loc].camp_stock && campInspection(s, 'inspect the camp')?.free
            && visibleSupply(content, d, prose, vacantSite(state, camp))
            && !Object.values(s.objects).some(o => o.holder?.loc === loc && sameGoods(o.name, d.name));
    }

    function objectNew(d, settling = false) {
        // .281 Etappe 5 (B13, ENT-358): a thing exists at least once, in whole units (delta-1.20: object.new qty >= 1)
        // Refused like a schema error: no namesake fallback of his TAKE and no move of it by that name
        if (d.qty != null && !(Number.isSafeInteger(d.qty) && d.qty >= 1)) {
            if (typeof d.name === 'string') {
                objectsNew.set(normText(d.name), null);
                for (const [key, name] of Object.entries(auth.takeNames || {})) if (normText(name) === normText(d.name)) refusedDuplicateTake.add(key);
            }
            reject(d, 'object_quantity', 'an object exists at least once, in whole units');
            return;
        }
        let holder = holderOf(d.holder);
        if (!holder) { reject(d, 'object', `unknown holder ${String(d.holder).slice(0, 40)}`); return; }
        // User29 P33 (#136; Fachplan §6 P33, §16.3): what the engine's fight end granted this turn is no second object
        const engineDup = settling ? null : engineDuplicate(d, holder);
        if (engineDup?.same) return;
        if (engineDup?.possible && holder.entity === 'pc') holder = { loc: s.scene.at };
        if (camp && holder.entity === 'pc' && !(camp.gather || []).some(n => sameGoods(n, d.name))) {
            reject(d, 'pc_inventory', 'a look cannot take an item from the camp'); return;
        }
        // .281 Etappe 12 Teil B (D1a; Fachplan D §6.3, §7.3; ENT-118 O2-B): a thing the reply brings into the story as a
        // contract's thing (its typed field anchor: the reserved id the CATALOG's ANCHORS HERE names) is bound only by the
        // shared check (anchors.js bindAnchorEvents): a contract of his active, in its search area where he is, this world
        // event, no halt before it in this reply, one identity. Refused, it stays an ordinary thing of the story and the
        // narrator hears why; a thing of the same name without the field is never the contract's thing
        if (cPath && rulesetOf(s) >= 2 && typeof d.anchor === 'string' && d.anchor.trim() && !settling && bindReported(d, holder)) return;
        // Nutzertest D4 (ENT-431): a thing the reply ties to his active contract (for_quest) and calls by that contract's
        // thing is reported as that thing, wherever he finds it: the same check (a bound one makes it that thing, no copy)
        const tagged = cPath && rulesetOf(s) >= 2 && !settling && !(typeof d.anchor === 'string' && d.anchor.trim()) && d.for_quest
            ? taggedThing(s, questRef(d.for_quest)?.id, d.name) : null;
        if (tagged && bindReported({ ...d, anchor: tagged }, holder)) return;
        // what the firewall let through only as a find in his own take (foundInTake) is his only as the contract's thing
        if (holder.entity === 'pc' && !(auth.take || []).length && !auth.gather && !settling) {
            reject(d, 'pc_inventory', 'found in what he took, a thing is his only as his contract\'s thing; anything else needs his own take'); return;
        }
        // A real source (featureKey) can distinguish another item from an NPC's or PC's possession.
        // Two articles at the same source still need their own physical receipt.
        if (holder.entity === 'pc' && cPath && rulesetOf(s) >= 2 && auth.take?.length) {
            // .281 Etappe 9 (F5b, Wirtschaftsreview U5): the thing his TAKE of a new thing by this name took was not his
            // own; what he holds is no source of it (a second room key from the anvil beside his own is another key)
            const takesNew = Object.values(auth.takeNames || {}).some((n) => normText(n) === normText(d.name));
            const sameName = takesNew ? takeSources(s, d.name) : namedLocalObjects(s, d.name);
            // .282 K2 (ENT-379): another piece needs its own real source: against a piece in someone's hands, a source of the
            // place he names (another holder); against a piece of the place, a container or way of the place other than its
            // own (a feature) – other container words alone are none
            const from = featureKey(d.in);
            // .282 Gegenreview (area 1, no. 3): against a piece in someone's hands only a real source of the place counts
            // (a feature or way of it), never free words ("at his belt", "Odo's belt"): a TAKE from a person needs their hand-over
            const separate = sameName.every(o => o.holder.entity ? !!from : !!from && featureKey(o.in || o.in_name) !== from);
            if (sameName.length && !separate) {
                for (const [key, name] of Object.entries(auth.takeNames || {})) {
                    if (normText(name) === normText(d.name)) refusedDuplicateTake.add(key);
                }
                openP(d, 'this name belongs to a local physical object; his TAKE needs its actual move by ID or a separate source');
                return;
            }
        }
        const takenStock = outcome.booked?.campTakes;
        if (takenStock?.some(t => (t.at === holder.loc || holder.entity === 'pc') && sameGoods(s.objects[t.id]?.name, d.name))) {
            reject(d, 'engine_booked', 'the identified camp object was already taken this turn'); return;
        }
        if (camp && holder.loc && !campGroundAllowed(d, holder.loc)) {
            reject(d, 'camp_stock', 'no new freely accessible camp object established at the confirmed location'); return;
        }
        if (holder.entity && holder.entity !== 'pc') {
            const units = Number.isInteger(d.qty) && d.qty > 0 ? d.qty : 1;
            const g = purchaseOf(d.name, holder.entity, units);
            if (g) { boughtNames.add(normText(d.name)); handedBought(d, g); return; }
            if (!settling && awaitsPurchase(d.name, holder.entity, units, d.seq)) { pendingSteps.add(d); deferred.push(d); return; }
        }
        const q = d.for_quest ? questRef(d.for_quest) : null;
        // .281 Etappe 9 (F5b Teil A; Fachplan F §3.4 2., ENT-267, ENT-333): a new report of a thing that is already here at
        // this very possession or spot (the same holder with Alaric, or the same place here in the same container) is
        // that thing, never a second one by its name: refused, and its name means that thing for the rest of this reply.
        // Another piece of the name stays possible from another source (in: as for his TAKE above, a named source sets
        // it apart from what a person holds), at another holder, for a quest the known thing is not bound to, from this
        // reply itself, or as his own TAKE of a new thing (U5, above)
        // .281 Gegenreview 1 (ENT-333, Auftrag Etappe 9 "ein legitimes zweites gleichnamiges Stück bleibt möglich"): at a
        // person, the report means the piece that person holds only when this reply hands the thing of that name on
        // (an object.move of {new: name}: Wren hands him her satchel, the one she holds; ENT-358 the actual possession,
        // never a copy); a report that only shows another piece at that person (Hob sets a second skinning knife beside
        // the first) is another piece. Until then the same name at the same person alone refused it
        // .282 K2 (E2-A, ENT-379; GPT-281-E9-03/C.2): a further piece of the name at the same person or spot needs its own
        // evidence: another holder, a real container or way of the place (its feature; free container words are stored for
        // no person and set nothing apart), or a quest the known thing is not bound to. A missing object.move, other words or
        // a higher reported number alone prove no new stock; a second report of it in this same reply is the first piece.
        // Until .281 a person's piece needed a hand-over (handedOn) to count as the known one, and a piece of this reply
        // was never the known one (the lantern "at his belt" twice, the table find twice)
        if (cPath && rulesetOf(s) >= 2 && holder.entity !== 'pc' && (holder.loc ? holder.loc === s.scene.at : s.scene.present.includes(holder.entity))) {
            const label = normText(d.name);
            const from = featureKey(d.in);
            const known = Object.values(s.objects).filter((o) => !o.holder?.consumed && normText(o.name) === label
                && (holder.entity ? o.holder?.entity === holder.entity : o.holder?.loc === holder.loc && featureKey(o.in || o.in_name) === from)
                && (!q || (o.for_quests || []).includes(q.id)));
            if (known.length) {
                objectsNew.set(label, known.length === 1 && (!objectsNew.has(label) || objectsNew.get(label) === known[0].id) ? known[0].id : null); // never last-wins
                snap(d, 'object_identity', `${String(d.name).slice(0, 60)} exists here already (${known.map((o) => o.id).join(', ')}): the line means that thing`);
                return;
            }
        }
        // Patch 7: what lies in a container that is still shut (the locked chest) is not in his hands before it opens
        const box = d.in ? wayFeature(d.in, s.scene.at) : null;
        if (holder.entity === 'pc' && box && s.features[box].status === 'active' && s.features[box].kind === 'obstacle') {
            for (const k of takeStepsFor(d.name)) refusedDuplicateTake.add(k); // .282 K2: and no fallback piece of his TAKE
            reject(d, 'shut_in', `it lies in ${s.features[box].name} (${box}), which is not open yet`); return;
        }
        const id = uniqueObjectId(s, tag, d.name);
        if (holder.entity === 'pc' && ((auth.take || []).length || auth.gather)) grant('player.take');
        // .269 (User19 M8): a thing the reply establishes as a tool or instrument, not made to fight or protect
        // (equipment:false), gets no gear values from a word of its name (the measuring "rod"); null keeps the name rule
        const traits = itemTraits(content, { ...d, balance: true }, s.clock.minute);
        // .282 K7 (§9 Nr. 12, I3-Rest): without a typed answer (equipment null) a word of a weapon or armor makes gear only
        // as the thing's own head noun ("iron sword"), never as a word of another thing ("sword belt", "knife sharpener")
        const named = ` ${normText(String(d.name || '')).replace(/[^a-z-]+/g, ' ').trim()}`;
        const gearHead = (content.gear?.instances?.gear_kinds || []).some((k) => (k.words || []).some((w) => named.endsWith(` ${w}`) || named.endsWith(` ${w}s`)));
        const toolOnly = (d.equipment === false || (d.equipment == null && !gearHead)) && traits.profile?.kind === 'gear';
        emit({ t: 'object.created', d: { object: { id, name: String(d.name).slice(0, 80), kind: d.kind, stack: d.kind === 'resource', qty: d.qty ?? 1, unit: d.unit || null, ...(toolOnly ? { use: 'tool', profile: null } : traits), holder, marks: [], for_quests: q ? [q.id] : [], ...(box ? { in: box } : d.in && holder.loc ? { in_name: String(d.in).slice(0, 80) } : {}), source: { turn: s.turn, how: holder.entity === 'pc' ? (((auth.take || []).length || auth.gather) ? 'taken' : 'world_gift') : 'story', ...(engineDup?.possible ? { possible_duplicate_of: engineDup.possible.ids } : {}) } } } });
        if (campAt() && holder.loc === s.scene.at && !d.in) newlySeen.push(id);
        const key = normText(d.name);
        objectsNew.set(key, objectsNew.has(key) ? null : id); // duplicate labels are ambiguous, never last-wins
    }

    /**
     * User29 P33 (#136; Fachplan §6 P33, GPT-FP08, §16.3): an object line against the engine's fight-end grants of this
     * turn (loot.js engineGrants: special reward, loot; already in his pack or with their carrier).
     * - same_as naming such a grant whose thing it can be (its kind; its name or, for an unnamed vessel, its use; no more
     *   units than granted): that grant, told again. Refused (engine_booked), no second object; its object.move goes too.
     *   A same_as naming nothing granted this turn, or a thing it cannot be, is no evidence (diagnosis same_as_unmatched).
     * - without that reference, a thing of a grant's kind, use and number lying here or put in his hands: its identity is
     *   open. It is not deleted (two real tonics may lie beside the two granted), but it is no second credit to Alaric
     *   (it lies here) and carries possible_duplicate_of: a later take of it is not booked on that claim (commands.js).
     *   A real further find of another number or kind is created as usual; a name the firewall's granted() rule matches
     *   was refused there already (in more units than granted it is another find).
     * @returns {{same?: true, possible?: {ids: string[]}}|null}
     */
    function engineDuplicate(d, holder) {
        const grants = cPath ? engineGrants(s, untold) : [];
        if (!grants.length || (holder.entity && holder.entity !== 'pc')) return null;
        const units = Number(d.qty) || 1;
        const kindOf = (x) => x.kind || 'item';
        const useOf = itemTraits(content, { ...d, balance: true }, s.clock.minute)?.use || null;
        const groups = engineGrantGroups(grants);
        const fits = (g) => kindOf(d) === kindOf(g) && units <= g.qty && (sameGoods(d.name, g.name) || (!!useOf && useOf === g.use));
        if (d.same_as != null) {
            const ref = String(d.same_as).trim();
            const g = groups.find((x) => x.ids.includes(ref));
            if (g && fits(g)) {
                grantedNames.add(normText(d.name));
                reject(d, 'engine_booked', `the engine granted it this turn already: ${g.qty > 1 ? `${g.qty}× ` : ''}${g.name} (${g.ids.join(', ')}), ${g.gone ? 'used up or handed on since' : `already with ${entityLabel(s, grants.find((x) => x.id === ref).holder?.entity || 'pc')}`}; the story telling of it is no second object`);
                return { same: true };
            }
            snap(d, 'same_as_unmatched', `same_as ${ref.slice(0, 60)} names no thing the engine granted this turn that ${String(d.name).slice(0, 40)} can be`);
        }
        const open = groups.find((g) => kindOf(d) === kindOf(g) && units === g.qty && !!useOf && useOf === g.use);
        if (!open) return null;
        snap(d, 'possible_engine_duplicate', `${String(d.name).slice(0, 50)} ×${units} may retell the engine's grant of this turn (${open.qty}× ${open.name}: ${open.ids.join(', ')}): kept where it lies, no credit to Alaric, a take of it is not booked`);
        return { possible: { ids: open.ids } };
    }

    /** The anchor an extractor's field names: its id, its reserved identity, or a key of the one active contract v2 that has it. */
    function anchorRefOf(ref) {
        const x = String(ref).trim();
        if (s.anchors?.[x]) return x;
        const reserved = Object.values(s.anchors || {}).find((a) => a.reserved === x);
        if (reserved) return reserved.id;
        const keyed = [...new Set(Object.values(s.quests).filter((q) => isV2(q) && q.status === 'active' && (q.taker || 'pc') === 'pc' && q.anchors?.[x]).map((q) => q.anchors[x]))];
        return keyed.length === 1 ? keyed[0] : null;
    }
    /** .281 D1a: bind the thing an object.new reports as an anchor's; true when handled (bound, or that thing already). */
    function bindReported(d, holder) {
        const id = anchorRefOf(d.anchor);
        const a = id ? s.anchors[id] : null;
        const label = String(d.name || '').slice(0, 60);
        if (!a || a.kind !== 'object') {
            const fix = `"${label}" is no contract's thing (${String(d.anchor).slice(0, 60)} names none): it stays an ordinary thing of the story.`;
            if (!corrections.includes(fix)) corrections.push(fix);
            return false;
        }
        if (a.bound?.self) {
            // the thing was found before: this report is that thing, never a second one
            const key = normText(d.name);
            objectsNew.set(key, objectsNew.has(key) ? null : a.bound.self.ref);
            reject(d, 'object_identity', `${anchorName(s, a)} was found before (${a.bound.self.ref}); report its actual move by ID`);
            return true;
        }
        // .282 K2 (GPT-281-E12-01/C.4, P1): the thing he finds is his only by the TAKE step that means it (its own words name
        // the contract's thing), never by another TAKE of the reply ("a copper coin"); in a container that is still shut it
        // is neither found in his hands nor bound; the reported thing must be the contract's thing by its name. Without such
        // a TAKE it is found where he is, not taken (a later TAKE of it, in this reply or another, takes it)
        const box = d.in ? wayFeature(d.in, s.scene.at) : null;
        if (box && s.features[box]?.status === 'active' && s.features[box]?.kind === 'obstacle') {
            const fix = `"${label}" lies in ${s.features[box].name} (${box}), which is not open yet: ${anchorName(s, a)} is neither found nor taken.`;
            if (!corrections.includes(fix)) corrections.push(fix);
            for (const k of takeStepsFor(a.spec?.name, d.name)) refusedDuplicateTake.add(k); // no fallback piece of it either
            reject(d, 'shut_in', `it lies in ${s.features[box].name} (${box}), which is not open yet`);
            return true;
        }
        // .282 Gegenreview (area 1, no. 4): by the head of its name ("seal" of the brass survey seal), not by any shared word
        // ("brass buckle") or a word of its description ("family ring")
        const head = keyWords(a.spec?.name || '').at(-1);
        const named = [a.spec?.name, a.spec?.desc].filter(Boolean).join(' ');
        if (named && (head ? !(keyWords(d.name).includes(head) || sameGoods(d.name, a.spec.name)) : !sameWant(d.name, named) && !sameWant(named, d.name))) {
            const fix = `"${label}" is not ${anchorName(s, a)} of the contract (another thing by its name): it stays an ordinary thing of the story.`;
            if (!corrections.includes(fix)) corrections.push(fix);
            return false;
        }
        // Nutzertest D4 (ENT-431): a search of his that failed in this turn found nothing; the story does not find the
        // contract's thing in its place (an explicit search check is not bypassed): neither bound nor an ordinary copy
        if (searchFailedNow(s)) {
            const fix = `"${label}" is not found: his search in this turn found nothing new, so ${anchorName(s, a)} is neither found nor taken in this reply.`;
            if (!corrections.includes(fix)) corrections.push(fix);
            for (const k of takeStepsFor(a.spec?.name, d.name)) refusedDuplicateTake.add(k);
            reject(d, 'search_failed', 'his search in this turn found nothing: the contract\'s thing is not found by the story either');
            return true;
        }
        const takes = holder.entity === 'pc' && (takeStepsFor(a.spec?.name, d.name).some((k) => takeStepsFor(a.spec?.name).includes(k)) || tookHereNow(outcome));
        const where = holder.entity === 'pc' && !takes ? { loc: s.scene.at } : holder;
        if (holder.entity === 'pc' && !takes) foundNotTaken.push(anchorName(s, a));
        const contract = Object.values(s.quests).find((q) => isV2(q) && q.status === 'active' && (q.taker || 'pc') === 'pc' && Object.values(q.anchors || {}).includes(id)) || null;
        const r = bindAnchorEvents(s, id, { how: 'object.new', at: s.scene.at, turn: s.turn, seq: events.length, evidence: d.name, halted: haltedNow(), holder: where, contract });
        if (r.error) {
            const fix = `"${label}" is not ${anchorName(s, a)} of the contract (${r.error}): it stays an ordinary thing of the story.`;
            if (!corrections.includes(fix)) corrections.push(fix);
            return false;
        }
        if (takes) grant('player.take');
        grant('anchor.bind');
        r.events.forEach(emit);
        const key = normText(d.name);
        objectsNew.set(key, objectsNew.has(key) ? null : r.ref);
        return true;
    }

    function objectMove(d, settling = false) {
        const fresh = typeof d.object?.new === 'string' ? normText(d.object.new) : null;
        if (fresh && grantedNames.has(fresh) && !objectsNew.get(fresh)) { reject(d, 'engine_booked', 'the engine granted it this turn already'); return; }
        if (fresh && objectsNew.has(fresh) && !objectsNew.get(fresh)) { reject(d, 'object', 'ambiguous new object name; distinguish the objects'); return; }
        if (fresh && !objectsNew.has(fresh)) {
            if (boughtNames.has(fresh)) { reject(d, 'engine_booked', 'the purchase handed it to him already'); return; }
            if (!settling && deferred.some((x) => x.type === 'object.new' && normText(x.name) === fresh)) { pendingSteps.add(d); deferred.push(d); return; }
        }
        const o = objectRef(d.object);
        const to = holderOf(d.to);
        if (!to) { reject(d, 'object', `unknown receiver ${String(d.to).slice(0, 40)}`); return; }
        // User29 P33 (§16.3): the thing whose identity with the engine's grant is open never reaches him by the story's move
        if (to.entity === 'pc' && (o?.source?.possible_duplicate_of || []).some((id) => s.objects?.[id])) {
            reject(d, 'possible_engine_duplicate', `${o.name} may be the engine's grant ${o.source.possible_duplicate_of.join(', ')}, already his: no second credit on that claim`); return;
        }
        const stock = o || (typeof d.object === 'string' && d.object.startsWith('item.') ? tradeObject(s, content, d.object) : null);
        if (stock && d.qty != null && (!Number.isSafeInteger(d.qty) || d.qty < 1 || d.qty > (stock.qty ?? 1))) {
            reject(d, 'object_quantity', 'only existing whole units can change hands'); return;
        }
        if (!o && cPath && rulesetOf(s) >= 2) {
            const k = conditionals.find(x => !x.done && x.kind === 'give' && x.template && x.object === d.object);
            if (k && reachedFor(k) && (!k.at || k.at === s.scene.at)
                && to.entity && giveReceiver(k) === to.entity && s.scene.present.includes(to.entity)) {
                grant('player.give');
                const done = resolveCommands(s, content, [{ seq: k.seq, type: 'give', object: k.object, qty: k.qty, to: to.entity }], emit, { c: true, msg });
                if (done.resolutions[0]?.status === 'resolved') {
                    k.done = true;
                    emit({ t: 'cmd.completed', d: { seq: k.seq, ok: true, reason: null } });
                }
                return;
            }
        }
        if (!o) { reject(d, 'object', 'unknown object'); return; }
        if (cPath && rulesetOf(s) >= 2 && (o.holder?.consumed || (to.entity === 'pc' && o.holder?.loc && o.holder.loc !== s.scene.at))) {
            reject(d, 'object_source', 'a consumed item or stock left elsewhere cannot be received here'); return;
        }
        if (to.entity === 'pc' && o.holder?.entity && o.holder.entity !== 'pc') {
            const units = d.qty && d.qty < (o.qty ?? 1) ? d.qty : (o.qty ?? 1);
            const g = purchaseOf(o.name, o.holder.entity, units);
            if (g) { handedBought(d, g); return; }
            if (!settling && awaitsPurchase(o.name, o.holder.entity, units, d.seq)) { pendingSteps.add(d); deferred.push(d); return; }
        }
        // Mechanik-Naturtest BUY-01 (M4-F-31010 #10: "Fourteen gold the lot", his coin refused, the reply's own overreach
        // "Alaric buys the lot of pelts and tusks from the trader for fourteen gold, unbooked", and the bundle moved into his
        // pack all the same): from someone's hands, a thing of a purchase the reply itself calls unbooked is that
        // purchase's ware, no gift; it becomes his by buying it
        if (to.entity === 'pc' && o.holder?.entity && o.holder.entity !== 'pc'
            && (answer.deltas || []).some((x) => x?.type === 'overreach' && ['purchase', 'payment'].includes(x.kind) && sameWant(o.name, String(x.what || '')))) {
            reject(d, 'purchase_unbooked', `${o.name} is the ware of a purchase the reply calls unbooked; it becomes his by buying it`);
            return;
        }
        if (cPath && rulesetOf(s) >= 2 && to.entity === 'pc') {
            const giver = o.holder?.entity;
            if (giver === 'pc') { reject(d, 'engine_booked', 'Alaric already holds this object'); return; }
            // Arch-P4 (§4, §13.8): one who was with him when the turn began or is with him now hands it over (the order of
            // places inside one answer is not read); anyone else's hand-over stays open
            if (giver && s.entities[giver]?.kind === 'npc' && !s.scene.present.includes(giver) && !presentAtStart.has(giver)) {
                openP(d, `${entityLabel(s, giver)} was not with him this turn: the hand-over stays open`);
                return;
            }
            // .281 Etappe 5 (Wirtschaftsreview B8, ENT-363): the dead hand nothing over. What a body holds becomes his as
            // a thing on the ground does (commands.js take): by his own take, where the body lies
            if (giver && statusOf(s, giver) === 'dead' && (!s.scene.present.includes(giver) || !(auth.take || []).length)) {
                reject(d, 'pc_inventory', 'what a body holds becomes his only by his own take, where the body lies');
                return;
            }
        }
        // Prototype C (4.3.0-c.6.6.3): the hand-over he set out to make where he went (commands.js give): booked as the story
        // has it change hands, into someone's hands there
        const handOver = o.holder?.entity === 'pc' && conditionals.find((k) => !k.done && k.kind === 'give' && k.object === o.id);
        if (handOver) {
            if (!to.entity || to.entity === 'pc' || !s.scene.present.includes(to.entity) || (handOver.to && handOver.to !== to.entity) || (handOver.toName && giveReceiver(handOver) !== to.entity) || (handOver.at && handOver.at !== s.scene.at) || (rulesetOf(s) >= 2 && !reachedFor(handOver))) { reject(d, 'pc_inventory', 'he hands it over only to the one he went to, there'); return; }
            handOver.done = true;
            grant('player.give');
            transferCargo(s, content, emit, o, to, handOver.qty, handOver.seq);
            emit({ t: 'cmd.completed', d: { seq: handOver.seq, ok: true, reason: null } });
            return;
        }
        // .286 (GPT-OPT-05; C2-s285b T60/T85: the rope he had just taken, reported as {new: "coiled tarred rope"} moved to Maren):
        // what he holds leaves his hands only by his own command (give, drop, sell, use) or a coercion – the firewall's rule
        // (pc_inventory), here on the object the report's words resolve to, also where the report names it as new
        if (o.holder?.entity === 'pc' && to.entity !== 'pc') {
            reject(d, 'pc_inventory', 'what Alaric holds leaves him only through his own command (give, drop, sell, use) or a coercion');
            const fix = 'What Alaric holds stays his unless he gives, drops, sells or uses it himself; nothing of his changed hands in the last reply.';
            if (!corrections.includes(fix)) corrections.push(fix);
            return;
        }
        if (camp && to.entity === 'pc' && o.holder?.loc &&
            (!campAt() || o.holder.loc !== s.scene.at || !Object.values(auth.takeNames || {}).some(n => sameGoods(n, o.name)))) {
            reject(d, 'pc_inventory', 'no matching take of this object at the reached camp'); return;
        }
        // Arch-P5 fix (GPT-P34-01, §13.1 P Besitz): by his own take of THIS thing. Any take of the message used to do ("I take
        // my arrows" let the report move the blanket by the fire into his pack as well); the report's thing must be one a
        // take of this message names (its words, either way), as at a camp above
        if (to.entity === 'pc' && o.holder?.loc && !Object.values(auth.takeNames || {}).some((n) => sameWant(n, o.name) || sameWant(o.name, n))) { reject(d, 'pc_inventory', 'what lies here becomes his only by his own take of it'); return; }
        // D5 (.175): a ware on open sale becomes his by buying it, never by a take or a story move
        const onSale = to.entity === 'pc' ? wareOnSale(s, o) : null;
        if (onSale) { reject(d, 'for_sale', `${o.name} is ${entityLabel(s, onSale.offer.seller)}'s ware for sale (${onSale.offer.id}${onSale.open ? '' : `, ${onSale.offer.status}`}); it becomes his by buying it`); return; }
        // Handel Stufe 0 (Fachplan Handel 11 §3.3, B03): what belongs to someone else (sold, handed in) and lies here is no
        // take of his; its owner's own handover from their hands stays a gift (domain.js clears the owner)
        const owned = to.entity === 'pc' && o.holder?.loc ? foreignOwner(s, o) : null;
        if (owned) { reject(d, 'owned', `${o.name} belongs to ${entityLabel(s, owned)}; it becomes his by buying it back or by their gift, not by a take`); return; }
        const box = o.in ? s.features?.[o.in] : o.in_name && o.holder?.loc ? featureNamed(s, o.holder.loc, o.in_name) : null;
        if (to.entity === 'pc' && box?.status === 'active' && box.kind === 'obstacle') { reject(d, 'shut_in', `it lies in ${box.name} (${box.id}), which is not open yet`); return; }
        const receipts = to.entity === 'pc' ? conditionals.filter(k => k.kind === 'receive' && k.object === o.id && k.from === o.holder?.entity) : [];
        let confirmed;
        if (receipts.length) {
            // The player's TAKE is conditional on a present owner's decision. A volunteered, unrelated gift
            // uses the normal NPC path. A MOVE cannot override an offer the reply says was not taken.
            confirmed = receipts.find(k => !k.done && expected[k.seq]?.taken === true && (d.qty ?? o.qty ?? 1) <= k.qty);
            if (!confirmed) { reject(d, 'handover_unconfirmed', 'the requested handover of this item and quantity was not confirmed'); return; }
        }
        const part = d.qty && d.qty < (o.qty ?? 1) ? d.qty : null;
        // to him: from where it lies, by his own take; from someone's hands, their gift (the firewall's rules)
        if (to.entity === 'pc') grant(o.holder?.loc ? 'player.take' : 'envelope.give');
        emit({ t: 'object.moved', d: { id: o.id, to, ...(part ? { qty: part, split: freeObjectId(s, `${o.id}_${tag}`) } : {}) } });
        if (confirmed) {
            confirmed.done = true;
            emit({t:'cmd.completed',d:{seq:confirmed.seq,ok:true,reason:null}});
        }
        if (fresh && !part) objectsNew.delete(fresh); // this declaration was resolved; a later same-name gift is independent
    }

    /**
     * Patch 3: the amount the story says is the amount (live 18.10.2026: "two silver" reported as 200). The engine reads
     * the words the extractor copied from the reply (said) itself; where they name another sum than the number, the words
     * win and the audit keeps both. Words that are not in the reply are no evidence: then, as without words, the reply's
     * own sums decide (review of c.6.6.11: "nine gold" that the reply never said legitimised 7):
     * - the number is one the reply says (as coin or as a bare number: "two for the bath") -> it stands;
     * - the reply names sums, none of them this one -> no evidence: null, nothing is booked or offered at it (Paket 1C:
     *   with one coin there is no sum one coin unit off it);
     * - the reply names no sum at all ("presses a few coins into his hand") -> the extractor's number stands: the story
     *   left the amount to the engine's reading, and the booking event keeps it.
     */
    // Legacy paths only (Build .142): private-quest campaigns (wages, rewards) and the pre-planner path. On the planner
    // path trade prices and gifts are read by finance_evidence against the model's assigned words, never by this ladder.
    function evidenced(gold, said, d) {
        if (typeof said === 'string' && said.trim()) {
            const flatSaid = normText(said).replace(/[^a-z0-9]+/g, ' ').trim();
            const inReply = !prose || normText(prose).replace(/[^a-z0-9]+/g, ' ').includes(flatSaid);
            const v = inReply ? goldFromWords(said) : null;
            if (v !== null) {
                if (v !== gold) emit({ t: 'note', d: { kind: 'amount.corrected', seq: d?.seq ?? 0, type: d?.type ?? null, reported_gold: gold, said: String(said).slice(0, 60), gold: v } });
                return v;
            }
            if (!inReply) emit({ t: 'note', d: { kind: 'amount.unproven', seq: d?.seq ?? 0, type: d?.type ?? null, reported_gold: gold, said: String(said).slice(0, 60), why: 'the words are not in the reply' } });
        }
        if (!prose || !Number.isInteger(gold)) return gold;
        const stated = goldMentions(prose);
        return stated.includes(gold) || numbersIn(prose).has(gold) || !stated.length ? gold : null;
    }

    /** Fulfil current consent against known stock at the chronological shop visit, not from priced:true. */
    function settleCanonicalPurchases() {
        const missing = [];
        if (!explicitTravel || !cPath || rulesetOf(s) < 2) return missing;
        const was = step;
        step = { kind: 'conditional' };
        try {
            for (const dec of s.decisions.filter(x => x.kind === 'purchase' && x.turn === s.turn)) {
                if (!Number.isInteger(dec.max_gold) && !dec.any_price) {
                    missing.push({ dec, why: 'no agreed price or price limit' }); continue;
                }
                const matches = Object.values(s.offers).filter(o => o.canon && o.stock === 'manuals'
                    && o.status === 'open' && o.at === dec.at && o.at === s.scene.at && (!dec.seller || dec.seller === o.seller))
                    .map(o => ({ o, lines: purchaseLines(dec.what, o.lines) })).filter(x => x.lines.length);
                const match = matches.length === 1 ? matches[0] : null;
                // .185 (Z1.3; natural batch 13.11.2026: every failed conditional purchase read "no single valid canonical
                // offer at the reached shop", the reason of the Guild's manuals): the reason of this purchase
                const shop = Object.values(s.offers).some(o => o.canon && o.stock === 'manuals' && o.at === dec.at);
                const refusedOffer = rejected.find(x => x.type === 'offer');
                let why = match ? offerAvailability(s, match.o) : shop ? 'no single valid canonical offer at the reached shop'
                    : refusedOffer ? `the seller's price was not recorded (${String(refusedOffer.why).slice(0, 100)})`
                        : 'the seller named no binding total for it in this reply (one total with its coin word, such as "four gold")';
                const pick = match && !why ? pickLines(match.o, match.lines.map(l => l.id), dec.qty ?? null) : null;
                if (pick) why = pick.error || (pick.clarify ? 'the quantity or goods need clarification' : null);
                if (pick && !why) {
                    why = bookPurchase(s, buyEmit, { offer: match.o, picks: pick.picks, gold: pick.gold, content, consent: dec, treatNow: false,
                        objectId: name => uniqueObjectId(s, tag, name) }).error || null;
                    if (why === 'not enough coin') why = shortfallText(pick.gold, s.entities.pc.sheet.gold);
                    if (!why) {
                        for (const p of pick.picks) bought.push({ what: p.line.what, units: p.units, seller: match.o.seller, left: p.units });
                        counterparts.add(match.o.seller);
                        emit({ t: 'decision.closed', d: { id: dec.id, status: 'accepted' } });
                        emit({ t: 'cmd.completed', d: { seq: dec.seq, ok: true } });
                        continue;
                    }
                }
                missing.push({ dec, why });
            }
        } finally { step = was; }
        return missing;
    }

    /** An offer, and then the hand-overs that waited for it: refused when its purchase booked them, else as told. */
    function offer(d) {
        offerLines(d);
        settleDeferred();
    }

    function settleDeferred() {
        const was = step;
        for (const x of deferred.splice(0)) {
            step = { kind: 'delta', type: x.type, seq: x.seq ?? 0, granted: new Set() };
            pendingSteps.delete(x);
            if (x.type === 'object.new') objectNew(x, true);
            else objectMove(x, true);
            acceptStep(x);
        }
        step = was;
    }

    function offerLines(d) {
        const seller = idOf(d.seller);
        // Naturtest KR2-04: a seller this reply brought in and its move left behind offers him at the place he reached: they
        // are with him there – the engine's own reading of the reply's lines, as at the arrival (admitPresence: the dead, a
        // companion waiting elsewhere, one bound in a fight stay)
        if (seller && leftByMove.get(seller) === s.scene.at && !s.scene.present.includes(seller)) {
            const was = step; step = { kind: 'engine' };
            try { admitPresence(seller, { seq: d.seq ?? 0, type: 'person' }); } finally { step = was; }
        }
        if (!seller || seller === 'pc' || !s.scene.present.includes(seller)) { reject(d, 'offer', `the seller ${String(d.seller).slice(0, 40)} is not present`); return; }
        // Handel Stufe 2 (Fachplan Handel 11 §2.2): Gewerbe und Ort des Verkäufers für priceOf (Faktoren, anfangs neutral)
        const market = { trade: tradeOf(s, seller, content), region: settlementSize(s, content) };
        // Patch 8.1 (live 21.10.2026 10:17: the watchman's own "entry, 10 cp" was paid and no pass followed): at a Living
        // Dungeon's gate, entry is sold only by the gate's own fee, the engine's; his other wares (a torch) stand
        const gateRoot = cPath ? trueDungeonOf(s, s.scene.at) : null;
        const entry = gateRoot && livingOf(s, gateRoot) && !insideOf(s, gateRoot) ? d.lines.filter((l) => entryLine(s, gateRoot, l)) : [];
        if (entry.length) {
            reject({ ...d, lines: entry }, 'gate_fee', `entry to ${placeName(s, gateRoot)} is the gate's own (the engine's), never an offer of the story`);
            const g = gateState(s, content, gateRoot) || {};
            const terms = g.fee ? `its fee is ${g.fee} gold, the gate's own offer (${gateOfferId(gateRoot)})` : g.waived ? `its fee is waived for his contract "${g.waived.title}"` : g.pass ? 'he has paid it already' : 'it asks no fee';
            const correction = `Entry to ${placeName(s, gateRoot)} is fixed by the engine at its gate: ${terms}. No one sells another entry or names another price for it; the entry offered in the last reply was not recorded.`;
            if (!corrections.includes(correction)) corrections.push(correction);
            if (entry.length === d.lines.length) return;
            d = { ...d, lines: d.lines.filter((l) => !entry.includes(l)) };
        }
        // A service price is not permission to reverse an employer's wage into a purchase.
        // Use the existing private quest path; completion/payment still need their normal world evidence.
        const provider = /\bI(?:'ll| will) (?:guard|watch|protect|work)\b/i.test(prose);
        const employee = !provider && /\b(?:you (?:keep|stand|guard|watch|work)|I (?:want|need) (?:eyes|you)|you(?:'re| are) worth more|(?:pay|hire) you)\b/i.test(prose);
        // .187 (P1): a task Alaric is to do for the seller's side, paid by them (src/v4/trade.js paidWorkLine), is no
        // service he buys, whatever the rest of the reply says
        const work = d.lines.filter(l => (employee && l.kind === 'service' && l.service === 'other'
            && /\b(?:keep(?:ing)?|guard(?:ing)?|watch(?:ing)?|work(?:ing)?|shift)\b/i.test(l.what)) || paidWorkLine(l) === 'work');
        if (work.length && !privateQuestsOf(s)) {
            reject({ ...d, lines: work }, 'work_not_purchase', 'the NPC offers work to Alaric, not a service he buys; record the request/terms as facts');
            const correction = `${entityLabel(s, seller)} offers Alaric pay for work (${work.map((l) => String(l.what).slice(0, 60)).join('; ')}); it is nothing he buys, and accepting it costs him nothing. His pay changes hands only when it is handed over to him.`;
            if (!corrections.includes(correction)) corrections.push(correction);
        }
        for (const l of privateQuestsOf(s) ? work : []) {
            const title = String(l.what).slice(0, 80);
            if (!Object.values(s.quests).some(q => q.kind === 'private' && q.giver === seller && q.title === title && ['offered','active'].includes(q.status))) {
                questOffer({ giver: seller, title, reward_gold: evidenced(l.price_gold, l.said, d), objectives: [l.what], proof: [] });
            }
        }
        d = { ...d, lines: d.lines.filter(l => !work.includes(l)) };
        if (!d.lines.length) return;
        if (cPath && rulesetOf(s) >= 2) {
            const unsupported = d.lines.filter(l => trainingOfferWhy(s, content, seller, l));
            for (const line of unsupported) {
                const why = trainingOfferWhy(s, content, seller, line);
                reject({ ...d, lines: [line] }, 'training_offer', why);
                system.push(`NOT OFFERED — ${line.what}: ${why}. No payment or progress is booked.`);
                corrections.push(`No executable training offer was recorded for ${line.what}: ${why}. Only engine-booked learning is gained.`);
            }
            d = { ...d, lines: d.lines.filter(l => !unsupported.includes(l)) };
            if (!d.lines.length) return;
            const advice = d.lines.filter(l => offerAdvice(l.kind === 'service' ? l.what : '', l.said, entityLabel(s, seller), l.kind === 'service' ? Object.values(s.places) : [], s.scene.at, prose));
            if (advice.length) reject({ ...d, lines: advice }, 'offer', 'third-party advice is not this speaker’s binding offer; keep it as information');
            d = { ...d, lines: d.lines.filter(l => !advice.includes(l)) };
            if (!d.lines.length) return;
        }
        const reversed = cPath && rulesetOf(s) >= 2 ? saleOfferLines(s, seller, d.lines) : [];
        if (reversed.length) {
            reject({ ...d, lines: reversed }, 'trade_direction', 'this is a current sale-only exchange; report a buyer’s bid, not a PC purchase offer');
            corrections.push('No purchase was offered for the PC’s sale goods. Quote the buyer’s price as a bid against the held object ids. Nothing has changed hands.');
            d = { ...d, lines: d.lines.filter(l => !reversed.includes(l)) };
            if (!d.lines.length) return;
        }
        // OR282-C01: his own open purchase here (a BUY with its limit, the decision the booking below answers) names the
        // lot he asked this seller to price. A reported line that is that lot (trade.js purchaseLines), where a standing
        // position is not, answers his order: it neither reprices that position nor falls under its price ("loft, stew
        // and bread for two" against the loft alone). Any other report of the same position keeps S13 as before
        const orders = s.decisions.filter((x) => x.kind === 'purchase' && (x.max_gold !== null || x.any_price) && x.at === s.scene.at && (!x.seller || x.seller === seller));
        const ordered = (a, b) => orders.some((x) => purchaseLines(x.what, [a]).length > 0 && purchaseLines(x.what, [b]).length === 0);
        // the position a newly reported line (a) is of a standing one (b)
        const sameArticle = (a,b) => a.profile?.kind === 'gear' || b.profile?.kind === 'gear'
            ? normText(a.what) === normText(b.what)
            : sameWant(a.what,b.what) && sameWant(b.what,a.what) && !ordered(a, b);
        // Build .142 (§3.3, §6.1): every line carries its terms (dealTerms) on the planner path; the price of a line is
        // the one its own words carry, never a coin amount found elsewhere in the reply. A line whose figures disagree,
        // or whose words carry no price at all, is not recorded (the story is told so); a line with a price that does
        // not bind (conditional, or unconfirmed) is recorded as information that cannot be bought.
        // Build .281 (Wirtschaftsreview S1): the constant switch "terms = true" and its three dead branches are gone.
        const quoted = (l) => { const at = typeof l.said === 'string' ? findQuote(prose, l.said) : { state: 'missing' };
            const q = priceEvidence(l.pricing, { source: prose, content, units: l.qty ?? 1, reported: l.price_gold, within: at.state === 'found' ? at : null, goods: [l.what], ownCurrency: true });
            return q.state === 'verified' ? q.gold : null; };
        const priced = d.lines.map(line => {
            // Arch-P5 fix (GPT-P34-04): a standard ware the report left without quality (and without base, or with the one
            // its name says) is read from its own name (items.js standardGearFields): a missing field never makes a
            // standard ware creative. A quality given without a base stays refused, as since .133 (d133_gear)
            const std = line.kind === 'goods' && line.equipment !== false && line.quality == null ? standardGearFields(content, line.what) : null;
            const l = std && (line.base == null || line.base === std.base) ? { ...line, base: std.base, quality: std.quality } : line;
            const named = l.kind === 'goods' ? itemProfile(content, {name:l.what, balance:true, effect:l.effect, teaches:l.teaches}) : null;
            const regular = l.kind === 'goods' && l.equipment !== false && (l.base != null || l.equipment === true || named?.kind === 'gear');
            // Arch-Paket 4 (Fachplan §13.2.3, GPT-W-01): equipment with neither a GEAR MARKET base nor a quality (a valid
            // base or category alone included) is creative equipment: the default profile of its category (items.js
            // creativeGearProfile), at the price the story names (no engine price, no minimum, values never by it). A base
            // or quality given and not supported stays refused; an E piece named by its words keeps its shared profile
            const higherNamed = named?.rank !== 'F' && named?.kind === 'gear' && !line.base && !line.quality;
            let creative = null;
            const said = regular && !higherNamed ? quoted(l) : null;
            if (regular && !higherNamed) {
                const existing = openOffers(s).filter(o=>!o.bid && o.seller===seller).flatMap(o=>o.lines).find(x=>normText(l.what) === normText(x.what) && (x.qty??1)===(l.qty??1) && x.price_gold===said);
                if(existing) return {...existing,engine_price:true};
                const profile = gearOfferProfile(content,l);
                if (!profile && l.quality == null) creative = creativeGearProfile(content, l);
                if (!profile && !creative) { reject({...d,lines:[l]}, 'gear_offer', 'regular equipment requires a supported base and quality'); return null; }
            }
            if (regular && !higherNamed && !creative) {
                const profile = gearOfferProfile(content,l);
                // A fresh F listing follows the canonical retail rules. A witnessed new
                // price for the exact existing article is a counteroffer, at this site only.
                // Handel Stufe 1.2 (Fachplan Handel 11 HF2-A; GPT-Korrektur 4): auf dem Planner-Pfad ist der Preis fest, auch wenn
                // die Erzählung feilscht; der erzählte Betrag wird told (unten), kein Gegenangebot mehr
                const revised = !cPath && Number.isSafeInteger(said) && said > 0 && openOffers(s).some(o=>
                    !o.bid && o.seller === seller && o.at === s.scene.at && o.lines.some(x=>
                        x.profile?.kind === 'gear' && x.profile.rank === profile.rank && x.profile.quality === profile.quality
                        && normText(x.what) === normText(l.what) && (x.qty ?? 1) === (l.qty ?? 1)));
                if (profile.rank !== 'F' || revised) {
                    const terms = dealTerms(l, {units:l.qty ?? 1, reported:l.price_gold});
                    return {...l, profile, revised, raw_line:l, raw_price:l.price_gold, price_gold:terms.price, terms:terms.terms, condition:terms.condition, evidence:terms.evidence, why:terms.why};
                }
                const price_gold = priceOf(content, profile, market) * (l.qty ?? 1);
                // the engine's price needs no words; whether the seller offers it now still does
                const t = dealTerms(l, { units: l.qty ?? 1, reported: l.price_gold, enginePrice: price_gold });
                return {...l, what:gearOfferName(profile), appearance:l.what, profile, price_gold, engine_price:true, price_changed: said !== price_gold, told_gold: said ?? l.price_gold,
                    terms: t.terms, condition: t.condition, evidence: t.evidence, why: t.why};
            }
            // Handel Stufe 2 (Fachplan Handel 11 §7.3; HF1 c, HF3-A): ein Tabellendienst oder eine Tabellenware hat ihren
            // Richtpreis als Engine-Preis, wie F-Ausrüstung ihren Marktpreis; der Preis braucht keine Worte, das Angebot
            // schon. Ein erzählter anderer Betrag ist told (unten: Preisschild, Z3)
            const table = cPath && rulesetOf(s) >= 2 && !regular && !creative && !named ? tableKey(content, l) : null;
            const each = table ? priceOf(content, table, market) : null;
            if (Number.isSafeInteger(each)) {
                const told = quoted(l) ?? l.price_gold;
                const t = dealTerms(l, { units: l.qty ?? 1, reported: l.price_gold, enginePrice: each * (l.qty ?? 1) });
                return { ...l, raw_line: l, raw_price: l.price_gold, price_gold: each * (l.qty ?? 1), table, told_gold: told,
                    terms: t.terms, condition: t.condition, evidence: t.evidence, why: t.why };
            }
            const t = dealTerms(l, { units: l.qty ?? 1, reported: l.price_gold });
            const own = creative ? { profile: creative, creative: true } : {};
            if (t.contradicted) return { ...l, ...own, raw_line: l, raw_price: l.price_gold, price_gold: null, why: t.why };
            return { ...l, ...own, raw_line: l, raw_price: l.price_gold, price_gold: t.price, terms: t.terms, condition: t.condition, evidence: t.evidence, why: t.why };
        }).filter(Boolean);
        // a price the reply does not carry is not offered (review of c.6.6.11); the seller's other lines stand
        const unproven = priced.filter(l => l.price_gold === null && Number.isInteger(l.raw_price));
        if (unproven.length) {
            reject({ ...d, lines: unproven.map(l=>l.raw_line) }, 'offer', 'a price the reply does not name');
            const correction = `No price was recorded for ${unproven.map((l) => `${String(l.what).slice(0, 40)}${l.why ? ` (${l.why})` : ''}`).join(', ')}: the last reply does not carry such a price. A price stands only as the story names it.`;
            if (!corrections.includes(correction)) corrections.push(correction);
            // Build .144 (S2): a firm price is one total for exactly the goods; say plainly what is missing
            priceOpen(entityLabel(s, seller), unproven.map((l) => unitsText(l.what, l.qty ?? 1)).join(', '), 'sell');
        }
        for (const l of priced.filter(l => !unproven.includes(l) && l.terms && l.terms !== 'firm')) {
            system.push(`NOT A BINDING OFFER — ${l.what}${Number.isInteger(l.price_gold) ? ` (${l.price_gold} gold)` : ''}: ${l.why}. It cannot be bought yet.`);
            const correction = `${entityLabel(s, seller)}'s price for ${String(l.what).slice(0, 60)} is not binding: ${l.why}. Nothing was bought; a purchase needs a binding offer and Alaric's acceptance.`;
            if (!corrections.includes(correction)) corrections.push(correction);
        }
        // Patch 7.1: what the extractor reports of a line is its words, kind, amount and price; the goods' own values are
        // the engine's, fixed now with the offer. Ordinary F-balance gear also gets its retail price here;
        // historical and other goods keep flexible prices with an advisory audit.
        const correctedPrices = new Set();
        const toldLines = [];
        let lines = priced.filter((l) => !unproven.includes(l)).map((l, i) => {
            const line = { id: `l${i + 1}`, what: l.what, ...(l.engine_price ? {base:l.base,quality:l.quality,appearance:l.appearance} : {}), kind: l.kind, service: l.service ?? null, qty: l.qty ?? 1, price_gold: l.price_gold, ...(l.said !== undefined ? { said: l.said } : {}),
                ...(l.terms ? { terms: l.terms, condition: l.condition ?? null, evidence: l.evidence, ...(Number.isInteger(l.raw_price) && l.raw_price !== l.price_gold ? { reported_gold: l.raw_price } : {}) } : {}) };
            // Handel Stufe 2: die Tabellenzeile trägt ihren Schlüssel (src table); ein erzählter anderer Betrag wird told
            if (l.table) {
                Object.assign(line, { key: l.table, src: 'table' });
                if (Number.isInteger(l.told_gold) && l.told_gold !== line.price_gold) { correctedPrices.add(line.id); toldLines.push({ line, told: l.told_gold }); }
            }
            // Patch 7.2: a restorative's kind as the extractor gave it (effect), checked by itemProfile (a consumable at all)
            // Patch 9C-2b: a Skill Stone or a manual by what the reply says it teaches (fixed with the line)
            let profile = l.profile || (line.kind === 'goods' ? itemProfile(content, { name: line.what, balance: true, effect: l.effect ?? null, teaches: l.teaches ?? null }) : null);
            if (cPath && rulesetOf(s) >= 2 && line.kind === 'goods') {
                const why = l.engine_price ? null : gearOfferWhy(content, l, profile);
                if (why) {
                    reject({ ...d, lines: [l] }, 'gear_offer', why);
                    system.push(`NOT OFFERED AS EQUIPMENT — ${line.what}: ${why}. No coin was spent.`);
                    corrections.push(`${line.what} was not recorded as combat equipment: ${why}. Offer a supported weapon, armor or offhand item; decoration has no combat stats.`);
                    return null;
                }
                if (l.equipment === false && profile?.kind === 'gear') profile = null;
                line.equipment = profile?.kind === 'gear';
                if (!profile) return { ...line, profile: null };
            }
            if (!profile) return line;
            // Handel Stufe 1.2 (Fachplan Handel 11 §3.1, R3; HF1 a/b): Heil- und Stärkungsware hat ihren Katalogwert als
            // Engine-Preis wie F-Ausrüstung ihren Marktpreis; ein erzählter anderer Betrag ändert ihn nicht
            // Handel Stufe 2: beide über priceOf (eine Preisquelle je Schlüssel, Faktoren und Effektaufschlag)
            const restoreEach = cPath && rulesetOf(s) >= 2 && profile.kind === 'restore' && !l.creative ? priceOf(content, profile, market) : null;
            const retail = cPath && profile.rank === 'F' && !l.creative && !l.revised ? (profile.kind === 'gear' ? priceOf(content, profile, market) : null) ?? restoreEach : restoreEach;
            // Repeating an existing bargain never silently reprices that stored contract.
            const existing = openOffers(s).filter(o => !o.bid && o.seller === seller).flatMap(o => o.lines)
                .find(x => sameArticle(line,x)
                    && x.price_gold === line.price_gold && (x.qty ?? 1) === line.qty);
            const key = Number.isInteger(retail) || l.engine_price ? wareKey(content, profile) : null;
            if (key) Object.assign(line, { key, src: 'engine' });
            if (l.price_changed || (Number.isInteger(retail) && !existing && line.price_gold !== retail * line.qty)) {
                correctedPrices.add(line.id);
                // Handel Stufe 1.2/1.9 (Fachplan Handel 11 §3.1, §3.2 Z3; GPT-Korrektur 4): der erzählte Betrag bleibt als
                // told festgehalten (auch erzähltes Feilschen), der Engine-Preis gilt; eine Zusage auf diese Zeile im
                // nächsten Zug bucht nicht, sie bekommt das Preisschild mit Knopf (commands.js offer.accept)
                const told = l.price_changed ? l.told_gold : line.price_gold;
                line.price_gold = retail * line.qty;
                if (Number.isInteger(told) && told !== line.price_gold) toldLines.push({ line, told });
            }
            const audit = priceAudit(content, profile, line.price_gold, line.qty);
            return { ...line, profile, ...(l.creative ? {creative:true} : {}), ...(audit ? { audit } : {}) };
        }).filter(Boolean);
        // Handel Stufe 1.2 (Fachplan Handel 11 §3.1 Regel 2–4; GPT-Korrektur 1): je Händler und Warenschlüssel eine offene
        // Zeile. Eine erzählte Zeile für einen Schlüssel, den dieser Händler hier schon offen hat, wird keine zweite; ihr
        // Betrag ist nur told. Der Schlüssel ist die Klasse; die Richtung (Gebot) und die Objekt-ID bleiben getrennt
        const standing = openOffers(s).filter((o) => !o.bid && !o.canon && o.seller === seller && o.at === s.scene.at)
            .flatMap((o) => o.lines.map((x) => ({ ...x, key: x.key ?? (o.stock && x.profile ? wareKey(content, x.profile) : null) }))
                .filter((x) => x.key && (x.terms ?? 'firm') === 'firm').map((x) => ({ offer: o.id, line: x })));
        const standingOf = (l) => (l.key ? standing.find((x) => x.line.key === l.key) : null);
        for (const { line, told } of toldLines) {
            const at = standingOf(line);
            const target = at?.line || line;
            const each = Math.round(target.price_gold / Math.max(1, target.qty ?? 1));
            reject({ seq: d.seq ?? 0, type: 'offer', seller, what: target.what, key: target.key, qty: line.qty, told_gold: told, price_gold: each * line.qty, ...(at ? { offer: at.offer, line: at.line.id } : {}) },
                'price_told', `the reply named ${told} gold for ${unitsText(target.what, line.qty)}; the engine's price is ${each * line.qty} gold and stays`);
            const correction = `${entityLabel(s, seller)} sells ${target.what} at the engine's fixed price, ${formatGold(each)} each; the ${told} gold the story named (or haggled) does not apply. Tell that price if the story names one.`;
            if (!corrections.includes(correction)) corrections.push(correction);
            // Nutzertest N1-T-41004 #10: eine bedingte Zeile hat ihre Notiz NOT A BINDING OFFER; kein Preisschild daneben
            if ((target.terms ?? 'firm') === 'firm') system.push(`PREISSCHILD — ${entityLabel(s, seller)} · ${unitsText(target.what, line.qty)} · ${each * line.qty} Gold (erzählt: ${told} Gold; es gilt der Engine-Preis)`);
        }
        // dieselbe Ware zweimal in einer Erzählung („ihr eigener Trank, der vom Fuhrmann“, beide derselbe Katalogtrank) ist
        // eine Zeile, die erste Nennung, zum Engine-Preis; der Betrag der zweiten ist told (oben). Keine Summe der Mengen:
        // eine Zusage ohne Menge nimmt das ganze Los einer Zeile (trade.js pickLines), aus einem Trank würden zwei
        const firstOf = new Set();
        lines = lines.filter((l) => {
            if (standingOf(l)) return false;
            if (!l.key || (l.terms ?? 'firm') !== 'firm') return true;
            if (firstOf.has(l.key)) return false;
            firstOf.add(l.key);
            return true;
        });
        if (!lines.length) return;
        // Paket 1D (Fachplan §13.2.3, ENT-417): a service he has paid this seller for and is still owed (trade.js
        // paidServices), reported again (the same service: every key word of one name in the other's), is that paid claim,
        // not a new offer of it: told again it is not bought twice. Arch-Paket 2 (GPT-P1-03): the claim lasts past the
        // encounter; a line his own words this turn (or his open order of this seller) ask for another one of is a new
        // position, marked `anew` for the booking boundary (trade.js claimAgainWhy)
        const claims = paidServices(s, seller);
        const asked = [s.last?.input || '', ...orders.map((x) => x.what || '')].join('. ');
        // Mechanik-Naturtest GELD-03 (M3-R-32053 #37): a meal he is owed (trade.js paidServices: the breakfast paid with his
        // bed) is also the meal line the price check below reads as its position (sameArticle), in whatever words: until then
        // "the one gold we said" for "pottage and toasted yesterday's bread" priced the paid "bread and pottage in the
        // morning" anew, and "the breakfast I paid for" bought it a second time
        const claimOf = (l) => (l.kind === 'service' ? claims.find((x) => sameGoods(l.what, x.line.what)) : null)
            || (l.kind === 'service' || l.service === 'meal' ? claims.find((x) => x.service === 'meal' && sameArticle(l, x.line)) : null);
        const claimed = lines.filter((l) => claimOf(l) && !askedAnew(asked, l.what));
        if (claimed.length) {
            system.push(`PAID ALREADY — ${claimed.map((l) => claimText(s, claimOf(l), entityLabel(s, seller))).join('; ')}; it is not offered or paid again. A new one is offered when he asks for another.`);
            lines = lines.filter((l) => !claimed.includes(l));
            if (!lines.length) return;
        }
        lines = lines.map((l) => (claimOf(l) ? { ...l, anew: true } : l));
        // Mechanik-Naturtest PAIR-01 (M4-A-31002 #13): "the mutton stew and a mug of the cider — five gold the pair" was
        // planned as the cider bought at once (1 gold) and the stew ordered within five; Bess's "Five gold the pair, stew
        // and cider" became a line that answered the order, and the cider was paid twice. A reported line that takes in a
        // ware he bought from this seller in this message is not offered as it stands, neither charged twice nor cut down
        // by the engine's arithmetic: the seller names one total for what is still unpaid (as for a paid bed, trade.js
        // paidAgainWhy)
        const paidNow = boughtNow(seller);
        const twice = (l) => paidNow.find((b) => takesIn(l.what, b) && !askedAnew(`${l.what}. ${asked}`, b));
        const again = lines.filter((l) => twice(l));
        if (again.length) {
            for (const l of again) {
                const why = `${l.what}${Number.isInteger(l.price_gold) ? ` for ${l.price_gold} gold` : ''} takes in ${twice(l)}, which he bought from ${entityLabel(s, seller)} in this message and paid already: it is not offered as it stands, nothing was booked and nothing taken off. The seller names one total in coin for what is still unpaid`;
                system.push(`NOT OFFERED — ${why}.`);
                if (!corrections.includes(`NOT OFFERED — ${why}.`)) corrections.push(`NOT OFFERED — ${why}.`);
            }
            lines = lines.filter((l) => !again.includes(l));
            if (!lines.length) return;
        }
        // OR282-C01 (GPT §15.2): the answer to his order that takes in a standing service position of this seller (that
        // position's words, read as the same position were it not for his order) is that service and more: "loft, stew
        // and bread for two" takes in the loft. Where the reported line names no service kind of its own (other or none),
        // it carries the one kind of the position(s) it takes in, so that what he bought is what the engine knows (the
        // paid bed: trade.js paidLodging, pulse.js pauseSafety). Its price and words stay the line's own
        for (const l of lines.filter((x) => x.kind === 'service' && (!x.service || x.service === 'other'))) {
            const kinds = new Set(openOffers(s).filter((o) => !o.bid && !o.canon && o.seller === seller).flatMap((o) => o.lines)
                .filter((x) => x.kind === 'service' && x.service && x.service !== 'other' && sameWant(l.what, x.what) && sameWant(x.what, l.what) && ordered(l, x))
                .map((x) => x.service));
            if (kinds.size === 1) l.service = [...kinds][0];
        }
        // the seller's latest price for the same thing stands: an open offer of theirs for it closes (one price at a
        // time, as for a buyer's bid); an unchanged one stays and is not offered twice
        // Build .142: the same terms are part of "the same price"; an unconfirmed new report never closes a standing offer
        const same = openOffers(s).filter((o) => !o.bid && !o.canon && o.seller === seller && o.lines.some((x) => lines.some((l) => sameArticle(l,x))));
        const twin = (l, x) => normText(l.what) === normText(x.what) && x.price_gold === l.price_gold && (x.qty ?? 1) === (l.qty ?? 1) && (x.terms ?? 'firm') === (l.terms ?? 'firm');
        const unchanged = (l) => same.some((o) => o.lines.some((x) => twin(l, x)));
        if (same.length && lines.every(unchanged)) return;
        // the standing positions a line reported again unchanged is: they stay, whatever other line of this report shares a word
        const kept = new Set(same.flatMap((o) => o.lines.filter((x) => lines.some((l) => twin(l, x))).map((x) => `${o.id}|${x.id}`)));
        // .282 K6 (GPT-281-E5-07): a position reported again unchanged stays the position it is (its id, what is sold of it);
        // only the new or newly priced ones are offered (until .281 the water bottle reported beside the bread came back
        // whole, its two sold units forgotten)
        lines = lines.filter((l) => !unchanged(l));
        // Nutzertest D2 (ENT-429, variant B): a seller may change an offer and its price, also within one encounter; a new
        // price replaces the position it prices (below). What binds is his own accepted purchase: the engine books it at the
        // price he accepted (offer.accept, buy within his limit, a card) and never charges more without his new decision.
        // Removed: the encounter binding "PRICE STANDS" (.282 K6 S13, ENT-376/383) and its word-similarity repairs
        // (Mechanik-Naturtest PRICE-01 listsMore, PRICE-02 closest, HAN-05 notice)
        // .281 Etappe 5 (Wirtschaftsreview B5; ENT-354, ENT-360): a new price replaces exactly the positions it prices
        // anew; the seller's other positions stay on offer (until .281 the whole offer closed)
        for (const o of same) closeLines(s, emit, o.id, o.lines.filter((x) => !kept.has(`${o.id}|${x.id}`) && lines.some((l) => (l.terms ?? 'firm') !== 'unverified' && sameArticle(l, x))).map((x) => x.id), 'repriced');
        // K2 (.175): a line for a thing the story already shows here or in the seller's hands names that object
        const taken = new Set(); // .178 (P3): one displayed thing is named by one line of the offer
        for (const l of lines) { const shown = displayedWare(s, l, { seller, at: s.scene.at, taken }); if (shown) { l.object = shown; taken.add(shown); } }
        const id = `offer.t${tag}.${Object.keys(s.offers).length + 1}`;
        emit({ t: 'offer.created', d: { offer: { id, seller, at: s.scene.at, status: 'open', canon: false, turn: s.turn, lines } } });
        // a purchase Alaric agreed to in advance, within his limit (buy with max_gold or any_price), in the number he named
        const requests = s.decisions.filter((x) => (!explicitTravel || x.turn === s.turn) && x.kind === 'purchase' && (x.max_gold !== null || x.any_price) && x.at === s.scene.at && (!x.seller || x.seller === seller)).sort((a, b) => b.turn - a.turn || (b.seq || 0) - (a.seq || 0));
        const handled = [];
        for (const dec of requests) {
            if (handled.some(d => samePurchaseRequest(dec, d, seller))) {
                emit({ t: 'decision.closed', d: { id: dec.id, status: 'expired' } });
                continue;
            }
            handled.push(dec);
            const o = s.offers[id];
            if (!dec.seller) {
                const candidates = fw.accept.filter(x => x.type === 'offer' && x.lines?.some(l => purchaseLines(dec.what, [l]).length));
                if (new Set(candidates.map(x => String(x.seller))).size > 1) continue;
            }
            if (o.status !== 'open') continue;
            // Build .142: his consent in advance buys only what binds (a firm line); his limit makes nothing binding
            const binding = o.lines.filter((l) => (l.terms ?? 'firm') === 'firm');
            const lines = cPath && rulesetOf(s) >= 2 ? purchaseLines(dec.what, binding) : wantedLines(dec.what, o.lines);
            if (!lines.length) continue;
            const pick = pickLines(o, lines.map((l) => l.id), dec.qty ?? null);
            if (pick.clarify || pick.error) { system.push(`NOT BOUGHT — ${pick.error || `which of ${pick.clarify.join(' or ')} he wants ${dec.qty} of is open`}`); continue; }
            if (pick.picks.some(p => correctedPrices.has(p.line.id)) && !Number.isInteger(dec.max_gold)) {
                system.push('NOT BOUGHT — the gear price was corrected. Review the displayed offer and accept it explicitly.');
                emit({ t: 'decision.closed', d: { id: dec.id, status: 'expired' } });
                continue;
            }
            const price = pick.gold;
            const what = pick.picks.map((p) => unitsText(p.line.what, p.units)).join(', ');
            const coin = s.entities.pc.sheet.gold;
            if ((!dec.any_price && !Number.isInteger(dec.max_gold)) || (Number.isInteger(dec.max_gold) && price > dec.max_gold)) { system.push(`NOT BOUGHT — ${what}: ${price} gold is above his limit of ${dec.max_gold} gold`); emit({ t: 'decision.closed', d: { id: dec.id, status: 'too_expensive' } }); continue; }
            if (coin < price) { system.push(`NOT BOUGHT — ${what}: ${shortfallText(price, coin)}`); emit({ t: 'decision.closed', d: { id: dec.id, status: 'no_coin' } }); continue; }
            grant('player.buy');
            const booked = bookPurchase(s, buyEmit, { offer: o, picks: pick.picks, gold: price, objectId: (name) => uniqueObjectId(s, tag, name), content, consent: dec, treatNow: false });
            if (booked.error) {
                system.push(`NOT BOUGHT — ${booked.error === 'not enough coin' ? `${what}: ${shortfallText(price, s.entities.pc.sheet.gold)}` : booked.error}`);
                if (booked.clarify && !corrections.includes(`NOT BOUGHT — ${booked.error}.`)) corrections.push(`NOT BOUGHT — ${booked.error}.`);
                continue;
            }
            for (const p of pick.picks.filter((x) => x.line.kind === 'goods')) bought.push({ what: p.line.what, units: p.units, seller, left: p.units });
            counterparts.add(seller);
            emit({ t: 'decision.closed', d: { id: dec.id, status: 'accepted' } });
            emit({ t: 'cmd.completed', d: { seq: dec.seq, ok: true } });
            boughtAfter(what, price, seller);
        }
    }

    /** PAIR-01: what his own steps of this message bought from this seller (an offer.accept the engine resolved): its words. */
    function boughtNow(seller) {
        const done = new Set((outcome.resolutions || []).filter((r) => r.type === 'offer.accept' && r.status === 'resolved').map((r) => r.seq));
        return (planned || []).filter((c) => c?.type === 'offer.accept' && done.has(c.seq) && state.offers?.[c.offer]?.seller === seller && !state.offers[c.offer].bid)
            .flatMap((c) => { const o = state.offers[c.offer]; return [...(o.lines || []), ...(o.settled || [])].filter((l) => !c.lines?.length || c.lines.includes(l.id)).map((l) => l.what); });
    }
    /**
     * PAIR-01: a line of several things (and, with, plus, a comma: trade.js paidAgainWhy's reading) one of which is that ware:
     * the head of one of its parts (the last key word before of/from/for) is the ware's own head. A service on the ware
     * ("sharpening the longsword") or a thing for it ("a scabbard for the longsword and a whetstone") is none.
     */
    function takesIn(what, ware) {
        const head = (t) => keyWords(` ${normText(String(t || '')).replace(/[^a-z0-9]+/g, ' ')} `.split(/\b(?:of|from|for)\b/)[0]).at(-1);
        const own = head(String(ware || '').split(/\b(?:with)\b|,/i)[0]);
        const parts = normText(String(what || '')).split(/\b(?:and|with|plus)\b|,|&/).filter((x) => keyWords(x).length);
        return !!own && parts.length > 1 && parts.some((x) => head(x) === own);
    }

    // .185 (Z2; GPT E-1): a purchase he agreed to in advance is booked here, after the reply; the player sees it at once,
    // the next reply knows it is done (the narrator showed no hand-over in this one)
    function boughtAfter(what, price, seller) {
        system.push(`BOUGHT — ${what} for ${price} gold from ${entityLabel(s, seller)} (booked after the reply, within the price he had agreed to)`);
        const fact = `BOUGHT AFTER THE LAST REPLY — Alaric paid ${entityLabel(s, seller)} ${price} gold for ${what} (the engine booked it after that reply, within the price he had agreed to): it is done. Show the hand-over now if the last reply did not; he pays nothing more for it and does not buy it again.`;
        if (!corrections.includes(fact)) corrections.push(fact);
    }

    /**
     * Prototype C (4.3.0-c.6.6.5): someone names what they would pay Alaric for things he holds (live 15.10.2026: "eight
     * silver for the lot" became an offer to SELL him his own parts). The bid names his things by id and the units of
     * each, and one price for all of them; nothing changes hands until his own acceptance (commands.js offer.accept).
     * A changed bid replaces an overlapping lot; independent goods keep their bids.
     */
    /**
     * Build .142 (finance consolidation §3, §4.2, §6.1): what binds of a reported price. The model says whether the
     * other side makes a binding offer now (phase firm), names an open condition (conditional, condition) or is
     * unclear, and which words carry the price (pricing). The engine checks only those words (finance_evidence) and a
     * strong open-condition word next to them, which can only take the binding away. Result: firm (binding, with its
     * price), conditional (information with its condition), unverified (information; the report or its words do not
     * carry a binding price) or contradicted (the assigned figures disagree: not stored). A gear line's price is the
     * engine's own (enginePrice) and needs no words; its binding still needs the report and the words around it.
     */
    /**
     * Build .144 (S2, plan §6): a price the engine cannot record is no dead end. The player sees what is missing (the
     * one total for exactly these goods); the narrator is told that whoever means to deal names that total – a price
     * per piece, part prices or "done" without the sum bind nothing. No automatic price, no repair call.
     */
    function priceOpen(party, goods, side) {
        const line = `PRICE OPEN — ${party} for ${goods}: no binding total was named. Nothing was ${side === 'buy' ? 'sold' : 'bought'}; ask for the total price of exactly these goods.`;
        if (!system.includes(line)) system.push(line);
        const correction = `PRICE CONTRACT: ${party} named no binding total for ${goods}. If ${party} means to ${side} them, ${party} says one total in coin for exactly these goods (for example "fifty-six gold for the fourteen plates"); a price per piece, part prices or agreeing without saying the sum bind nothing.`;
        if (!corrections.includes(correction)) corrections.push(correction);
    }
    function dealTerms(x, { units = 1, reported = null, enginePrice = null, goods = [],
        saidAt = commercialAnchor(prose, x.said, x.pricing) } = {}) {
        const phase = ['firm', 'conditional', 'unclear'].includes(x.phase) ? x.phase : 'unclear';
        const condition = typeof x.condition === 'string' && x.condition.trim() ? x.condition.trim().slice(0, 160) : null;
        const within = saidAt.state === 'found' ? saidAt : null;
        let ev = Number.isInteger(enginePrice)
            ? { state: 'verified', gold: enginePrice, reason: 'engine_price', source: null }
            : priceEvidence(x.pricing, { source: prose, units, reported, within, goods: [...goods, x.what].filter(Boolean), ownCurrency: true });
        // Nutzertest D3 (ENT-430, variant B): where the strict reading finds no single amount, the reported price binds as
        // the reply says it in gold (finance_evidence.reportedPrice); its contradictions (another coin, a price per piece
        // as the lot's total) stay none. The price is never derived beyond the number the report gives
        if (ev.state === 'missing' && Number.isInteger(reported) && saidAt.state !== 'contradicted') {
            const r = reportedPrice(prose, reported, { within, said: typeof x.said === 'string' ? x.said : null, units, goods: [...goods, x.what].filter(Boolean), bid: saidAt.bid || null });
            if (r.state !== 'missing') ev = { ...r, reported_gold: reported, reported_mismatch: false };
        }
        const anchor = ev.source?.money?.[0] || ev.source?.ranges?.[0] || within;
        const marker = anchor ? openConditionNear(prose, anchor.start, anchor.end, within) : null;
        const evidence = { source_reference: { message: msg, text_hash: hash32(prose) }, ranges: [...(within ? [{ start: within.start, end: within.end }] : []), ...(ev.source?.ranges || [])].slice(0, 4),
            basis: Number.isInteger(enginePrice) ? 'engine' : x.pricing?.basis ?? 'unknown', derived_gold: ev.state === 'verified' ? ev.gold : null, reason: saidAt.reason ?? ev.reason ?? null };
        if (saidAt.state === 'contradicted') return { contradicted: true, why: 'its evidence mixes speakers or conflicting prices', evidence };
        if (ev.state === 'contradicted') return { contradicted: true, why: `the price words do not add up (${ev.reason})`, evidence };
        // §3.1/§3.3: a reported number that differs from its price words is no price: the words were given another role
        // (his till, another article). Paket 1C: with one coin there is no conversion of coin words to correct
        if (ev.state === 'verified' && ev.reported_mismatch)
            return { contradicted: true, why: `the reported ${reported} gold is not what its price words carry (${ev.gold} gold)`, evidence };
        const price = ev.state === 'verified' ? ev.gold : null;
        if (phase === 'conditional' || condition) return { terms: 'conditional', price, condition: condition || 'a condition the reply names', evidence, why: `it is conditional: ${condition || 'an open condition'}` };
        if (phase === 'firm' && price !== null && !marker) return { terms: 'firm', price, condition: null, evidence, why: null };
        const why = phase !== 'firm' ? 'the report does not say that this offer binds now'
            : price === null ? `the reply's words do not carry this price (${ev.reason})` : `the reply names an open condition ("${marker}")`;
        return { terms: 'unverified', price, condition: null, evidence, why };
    }

    /**
     * User28 U28-15: the stack of his that a bid line means although it names a piece someone else holds, or null. Only
     * his own open sale here proves it: that buyer, a stack of his of the same loot stack as the piece named (loot.js
     * lootStackOf, never a mere name), exactly the units of the line, and no other line of this bid naming it or using
     * that sale. One such sale, else none (no guess between two).
     */
    function chosenSale(buyer, o, l, assigned, named) {
        const stack = lootStackOf(o);
        if (!stack || !Number.isInteger(l.qty)) return null;
        const fits = (s.decisions || []).filter((x) => x.kind === 'sale' && x.seller === buyer && x.at === s.scene.at && x.qty === l.qty
            && typeof x.object === 'string' && !assigned.has(x.id) && !named.has(x.object))
            .map((x) => ({ decision: x, object: tradeObject(s, content, x.object) }))
            .filter((x) => x.object?.holder?.entity === 'pc' && (x.object.qty ?? 1) >= l.qty && lootStackOf(x.object) === stack);
        return fits.length === 1 ? fits[0] : null;
    }
    /** U28-15: a bid that is not recorded is told, to the player (System) and to the next reply (correction), with why. */
    function bidRefused(buyer, d, why) {
        const party = entityLabel(s, buyer);
        const line = `BID NOT RECORDED — ${party}${Number.isInteger(d.price_gold) ? ` (${d.price_gold} gold)` : ''}: ${why}. Nothing was sold; Alaric still holds his goods and his coin is unchanged. To sell, ask ${party} again for a bid on exactly what he offers.`;
        if (!system.includes(line)) system.push(line);
        const correction = `No bid was recorded for the goods ${party} priced: ${why}. Nothing was sold; Alaric still holds them and his coin is unchanged.`;
        if (!corrections.includes(correction)) corrections.push(correction);
    }

    /**
     * User30 .289 A3: his goods a buyer here has before her as this reply begins – the lines of her bids here open then
     * and his sale steps to her this turn – as far as he still holds them (object → {object, what, qty}), or null.
     * GPT-U30-01 (GPT-Codereview): an earlier bid of hers belongs to the lot only where it is for goods of this price
     * (the same lot priced anew, C30-A3 M196); a bid of hers for other goods is a package of its own and stays one, as
     * a sale step of an earlier turn does.
     */
    function lotOnTable(buyer, named) {
        const made = new Set(events.filter((e) => e.t === 'offer.created').map((e) => e.d.offer.id));
        const closed = new Set(events.filter((e) => e.t === 'offer.closed').map((e) => e.d.id));
        const bids = Object.values(s.offers || {}).filter((o) => o.bid && o.seller === buyer && o.at === s.scene.at && !made.has(o.id)
            && (o.status === 'open' || closed.has(o.id)) && (o.lines || []).some((l) => named.some((n) => n.object === tradeObject(s, content, l.object)?.id)));
        const steps = (s.decisions || []).filter((x) => x.kind === 'sale' && x.seller === buyer && x.at === s.scene.at && x.turn === s.turn && typeof x.object === 'string');
        const lot = new Map();
        for (const x of [...bids.flatMap((o) => o.lines || []), ...steps]) {
            const o = tradeObject(s, content, x.object);
            if (!o || o.holder?.entity !== 'pc') continue;
            const qty = Math.min(o.qty ?? 1, Math.max(lot.get(o.id)?.qty || 0, x.qty ?? 1));
            lot.set(o.id, { object: o.id, what: o.name, qty });
        }
        return lot.size ? lot : null;
    }
    /** User30 .289 A3: do these words name any goods he holds (then "the whole lot of pelts" is the pelts, not all of it)? */
    function namesGoods(text) {
        const words = new Set(normText(text).replace(/[^a-z0-9 ]+/g, ' ').split(/\s+/).map((w) => w.replace(/s$/, '')));
        return heldBy(s, 'pc').some((o) => { const h = keyWords(o.name).at(-1)?.replace(/s$/, ''); return !!h && words.has(h); });
    }
    /**
     * Prototype C (4.3.0-c.6.6.5): someone names what they would pay Alaric for things he holds (live 15.10.2026: "eight
     * silver for the lot" became an offer to SELL him his own parts). The bid names his things by id and the units of
     * each, and one price for all of them; nothing changes hands until his own acceptance (commands.js offer.accept).
     * Build .142: the bid stores its terms (dealTerms); only a firm bid can be accepted or sold under his consent in
     * advance. A firm or conditional new bid replaces an overlapping lot; an unverified report never closes a firm one.
     */
    function bid(d) {
        const buyer = idOf(d.buyer);
        if (!buyer || buyer === 'pc' || !s.scene.present.includes(buyer)) { reject(d, 'offer', `the buyer ${String(d.buyer).slice(0, 40)} is not present`); return; }
        if (cPath && rulesetOf(s) >= 2 && offerAdvice('', d.said, entityLabel(s, buyer), [], s.scene.at, prose)) {
            reject(d, 'offer', 'third-party price advice is not this speaker’s bid'); return;
        }
        const lines = [];
        const given = [];
        // User28 U28-15 (T68/T69): the bid named the wolf parts by the ids of the first ones, sold to this very buyer; his
        // open sales here name the stacks he chose. A line is that stack only where one open sale of his proves it.
        const assigned = new Set();
        const named = new Set((d.lines || []).map((l) => l.object).filter((x) => typeof x === 'string'));
        for (const l of d.lines || []) {
            let o = typeof l.object === 'string' ? tradeObject(s, content, l.object) : objectRef(l.object);
            const chosen = o && o.holder?.entity !== 'pc' ? chosenSale(buyer, o, l, assigned, named) : null;
            if (chosen) {
                assigned.add(chosen.decision.id);
                emit({ t: 'note', d: { kind: 'bid.object.assigned', seq: d.seq ?? 0, buyer, named: o.id, object: chosen.object.id, decision: chosen.decision.id, qty: l.qty } });
                o = chosen.object;
            }
            if (!o || o.holder?.entity !== 'pc') {
                reject(d, 'offer', `a bid is for things Alaric holds (${JSON.stringify(l.object).slice(0, 60)} is not his)`);
                bidRefused(buyer, d, o ? `${o.name} [${o.id}] is not his${o.holder?.entity ? ` (${entityLabel(s, o.holder.entity)} holds it)` : ''}` : `${JSON.stringify(l.object).slice(0, 60)} is nothing he holds`);
                return;
            }
            const have = lines.find((x) => x.object === o.id);
            const units = Number.isInteger(l.qty) && l.qty > 0 ? l.qty : (o.qty ?? 1);
            given.push({ qty: units });
            let qty = (have?.qty || 0) + units;
            if (!explicitTravel) qty = Math.min(qty, o.qty ?? 1);
            if (qty > (o.qty ?? 1)) {
                reject(d, 'offer', 'the bid exceeds the held quantity');
                bidRefused(buyer, d, `it counts ${qty} ${o.name} and he holds ${o.qty ?? 1}`);
                return;
            }
            if (have) have.qty = qty;
            else lines.push({ id: `l${lines.length + 1}`, what: o.name, kind: 'goods', service: null, object: o.id, qty, price_gold: null });
        }
        if (!lines.length || !Number.isInteger(d.price_gold)) { reject(d, 'offer', 'a bid names his things and one price'); return; }
        // User30 .289 A3 (C30-A3 M196: "leave the whole lot with me and I'll go to thirty-nine" came with 9 of the 11 goods on
        // the counter): a price for the whole lot that names no goods of its own is for all his goods the buyer has before
        // her (lotOnTable), never silently for part of them. Only where the lines are part of that lot; anything else
        // stays as the report names it
        const table = WHOLE_LOT_SAID.test(`${d.said ?? ''} ${d.pricing?.quote ?? ''}`) && !namesGoods(`${d.said ?? ''} ${d.pricing?.quote ?? ''}`) ? lotOnTable(buyer, lines) : null;
        if (table && lines.every((l) => (table.get(l.object)?.qty ?? 0) >= l.qty)
            && (table.size > lines.length || lines.some((l) => table.get(l.object).qty > l.qty))) {
            emit({ t: 'note', d: { kind: 'bid.lot.completed', seq: d.seq ?? 0, buyer, named: lines.map((l) => `${l.object}×${l.qty}`), lot: [...table.values()].map((x) => `${x.object}×${x.qty}`) } });
            lines.splice(0, lines.length, ...[...table.values()].map((x, i) => ({ id: `l${i + 1}`, what: x.what, kind: 'goods', service: null, object: x.object, qty: x.qty, price_gold: null })));
        }
        // User30 .289 A3 (C30-A3 M196: condition "the skeleton bones and dust stay with Alaric" on the price for the pelts,
        // fangs, hides and tusks): which of his goods are no part of the lot is the lot's scope, no open condition
        if (typeof d.condition === 'string' && d.condition.trim() && lotDelimitation(d.condition,
            heldBy(s, 'pc').filter((o) => !lines.some((l) => l.object === o.id)).map((o) => o.name), lines.map((l) => l.what))) {
            emit({ t: 'note', d: { kind: 'bid.condition.delimits', seq: d.seq ?? 0, buyer, condition: d.condition.slice(0, 160) } });
            d = { ...d, condition: null, phase: d.phase === 'conditional' ? 'firm' : d.phase };
        }
        // Build .138: stacks of the same goods share the unit rate; each line keeps its own object and units
        const names = lines.map(l => l.what);
        const saidAt = bidAnchor(prose, d, s, content, { buyer, goods: names });
        let t = dealTerms(d, { units: rateUnits(lines, (id) => tradeObject(s, content, id)), reported: d.price_gold, goods: names, saidAt });
        const goods = lines.map(l => unitsText(l.what, l.qty)).join(', ');
        // Handel Stufe 1.5 (Fachplan Handel 11 §7.2, R3; GPT-Korrektur 4): kauft dieser Käufer alle Posten zur Engine-Zeile
        // (ankaufGold), wird das erzählte Gebot nicht erfasst: es gilt der Ankaufspreis, der erzählte Betrag ist told
        // (nur wo das Gebot sonst fest und bindend erfasst würde; ein bedingtes oder unbelegtes bleibt, was es war: nichts Bindendes)
        const ankauf = cPath && !t.contradicted && Number.isSafeInteger(t.price) && t.terms === 'firm' ? lines.map((l) => ankaufGold(s, content, buyer, l.object, l.qty)) : [];
        if (ankauf.length && ankauf.every(Number.isSafeInteger)) {
            const sum = ankauf.reduce((n, x) => n + x, 0);
            const said = Number.isSafeInteger(t.price) ? t.price : d.price_gold;
            if (Number.isSafeInteger(said) && said !== sum) {
                reject({ seq: d.seq ?? 0, type: 'bid', seller: buyer, bid: true, objects: lines.map((l) => l.object), what: goods, told_gold: said, price_gold: sum },
                    'price_told', `the reply named ${said} gold for ${goods}; the engine buys at ${sum} gold`);
                corrections.push(`${entityLabel(s, buyer)} buys ${goods} at the engine's fixed price, ${formatGold(sum)}; the ${said} gold the story named does not apply. Tell that price if the story names one.`);
                system.push(`PREISSCHILD — ${entityLabel(s, buyer)} kauft ${goods} · ${sum} Gold (erzählt: ${said} Gold; es gilt der Engine-Preis)`);
            }
            t = { ...t, price: sum };
        }
        if (t.contradicted) {
            reject(d, 'offer', `the bid of ${d.price_gold} gold is not recorded: ${t.why}`);
            corrections.push(`No bid was recorded for ${goods}: ${t.why}. Nothing was sold; Alaric still holds them and his coin is unchanged.`);
            return;
        }
        if (t.price === null) {
            reject(d, 'offer', `${d.price_gold} gold is no sum the reply carries (${t.evidence.reason})`);
            corrections.push(`No bid was recorded for ${goods}: the last reply's words do not carry the price ${d.price_gold} gold. Nothing was sold; Alaric still holds them and his coin is unchanged.`);
            priceOpen(entityLabel(s, buyer), goods, 'buy');
            return;
        }
        if (t.price !== d.price_gold) emit({ t: 'note', d: { kind: 'amount.corrected', seq: d.seq ?? 0, type: 'bid', reported_gold: d.price_gold, said: String(d.said ?? '').slice(0, 60), gold: t.price } });
        // A changed binding price replaces the entire overlapping lot, never an unrelated bid. User30 .289 A3 (C30-A3 M196:
        // "the whole lot at thirty-nine, or the flesh side at forty-two" closed the first at once): the bids of one reply
        // are alternatives that stand together; only a later reply replaces them
        const madeNow = new Set(events.filter((e) => e.t === 'offer.created').map((e) => e.d.offer.id));
        if (t.terms !== 'unverified') for (const old of openOffers(s).filter(x => x.bid && x.seller === buyer && !madeNow.has(x.id)
            && x.lines.some(l => lines.some(n => n.object === l.object)))) emit({ t: 'offer.closed', d: { id: old.id, status: 'expired' } });
        const id = `offer.t${tag}.${Object.keys(s.offers).length + 1}`;
        emit({ t: 'offer.created', d: { offer: { id, seller: buyer, bid: true, at: s.scene.at, status: 'open', canon: false, turn: s.turn, price_gold: t.price, lines,
            terms: t.terms, condition: t.condition, ...(t.price !== d.price_gold ? { reported_gold: d.price_gold } : {}), evidence: t.evidence } } });
        counterparts.add(buyer);
        if (t.terms !== 'firm') {
            system.push(`NOT A BINDING BID — ${entityLabel(s, buyer)} for ${goods} (${t.price} gold): ${t.why}. Nothing was sold.`);
            corrections.push(`${entityLabel(s, buyer)}'s bid for ${goods} is not binding: ${t.why}. Nothing was sold; Alaric still holds the goods and his coin is unchanged. A sale needs a binding price from the buyer and Alaric's acceptance.`);
            return;
        }
        if (explicitTravel) {
            const price = t.price;
            const consents = lines.map(l => s.decisions.find(x => x.kind === 'sale' && x.turn === s.turn && x.at === s.scene.at
                && (!x.seller || x.seller === buyer) && x.object === l.object && x.qty === l.qty && Number.isInteger(x.min_gold)));
            const ambiguous = fw.accept.filter(x => x.type === 'bid' && x.lines?.some(l => lines.some(y => y.object === l.object)));
            if (consents.some(x => !x) || (consents.some(x => !x.seller) && new Set(ambiguous.map(x => String(x.buyer))).size > 1)
                || price < consents.reduce((sum, x) => sum + x.min_gold, 0)) return;
            grant('player.sell');
            const result = bookSale(s, emit, { offer: s.offers[id], buyer, gold: price, what: goods,
                items: lines.map(l => ({ ref: l.object, units: l.qty, splitId: `${l.object}_${tag}_${d.seq}` })),
                floor: consents.reduce((sum, x) => sum + x.min_gold, 0) });
            if (result.error) { reject(d, 'sale', result.error); return; }
            emit({ t: 'offer.closed', d: { id, status: 'accepted' } });
            for (const dec of consents) {
                emit({ t: 'decision.closed', d: { id: dec.id, status: 'sold' } });
                emit({ t: 'cmd.completed', d: { seq: dec.seq, ok: true } });
            }
        }
    }

    function coerce(d) {
        const by = idOf(d.by);
        if (!by || by === 'pc' || !s.scene.present.includes(by)) {
            reject(d, 'coerce', 'the one who takes it is not here');
            // 4.3.0-c.6.6.5 (live 15.10.2026: "the south gate took its usual toll of one copper", booked by nobody): the
            // story must not go on as if it was paid
            if (d.gold) {
                const correction = `Alaric's purse did not change: the ${d.gold} gold ${d.kind} of ${String(d.by).slice(0, 60)} in the last reply was not paid (nobody who could take it was there). Do not refer to it as paid; a toll or fee is paid only when the engine books it.`;
                if (!corrections.includes(correction)) corrections.push(correction);
            }
            return;
        }
        const counterpart = openOffers(s).some((o) => o.seller === by) || events.some((e) => e.t === 'transaction.completed' && e.d.seller === by);
        if (counterpart) { reject(d, 'coerce', 'the other side of a sale or an open offer cannot coerce (a sale is never a confiscation)'); return; }
        if (!d.because) { reject(d, 'coerce', 'coercion needs a because'); return; }
        // PULSE package A: someone this reply brought in takes nothing of his in the same reply (robbery, fine or
        // confiscation): they demand it, he decides; an authority or robber already here keeps the envelope's rules
        if (pulse?.governs && (bornHere.has(by) || pulseArrivedNpcs.has(by))) {
            reject(d, 'pulse_take', `${by} is new in this reply: a ${d.kind} is demanded, not taken`);
            const correction = `Nothing was taken from Alaric in the last reply: ${entityLabel(s, by)} only arrived then; the ${d.kind} is a demand he has not answered yet (his coin and things are as they were).`;
            if (!corrections.includes(correction)) corrections.push(correction);
            return;
        }
        // taking Alaric's coin or things is the engine's (money is hard state): who may take what is the World Envelope's
        // (src/v4/envelope.js): a fine or confiscation needs an authority, a robbery a hostile robber (or a fight)
        const may = mayTake(s, by, d.kind);
        if (!may.ok) { reject(d, 'coerce', may.why); return; }
        grant('envelope.take');
        const sheet = s.entities.pc.sheet;
        if (d.gold) {
            const gold = Math.min(d.gold, sheet.gold);
            if (gold > 0) emit(coinMove(s, { id: 'pc', delta: -gold, why: `${d.kind} by ${entityLabel(s, by)}: ${String(d.because).slice(0, 80)}`, base: sheet.gold }));
        }
        if (d.object) {
            const o = objectRef(d.object) || heldBy(s, 'pc').find((x) => normText(x.name).includes(normText(d.object)));
            if (o && o.holder?.entity === 'pc') emit({ t: 'object.moved', d: { id: o.id, to: { entity: by } } });
        }
        system.push(`${d.kind.toUpperCase()} — ${entityLabel(s, by)}: ${String(d.because).slice(0, 120)}`);
    }

    function questRef(ref) {
        if (typeof ref === 'string') return s.quests[ref] || null;
        if (ref && typeof ref.new === 'string') return Object.values(s.quests).find((q) => normText(q.title) === normText(ref.new)) || null;
        return null;
    }

    function questOffer(d) {
        if (!privateQuestsOf(s)) { reject(d, 'private_quests_disabled', 'record the NPC request as ordinary world facts, not a formal quest'); return; }
        const titleAt = normText(prose).indexOf(normText(d.title));
        const around = titleAt < 0 ? '' : prose.slice(Math.max(0, titleAt - 100), titleAt + String(d.title).length + 30);
        if (cPath && /\b(?:official guild|guild contract|on the (?:guild )?board|board listing)\b/i.test(around)) {
            overreach('guild_listing', d.title); return;
        }
        const giver = idOf(d.giver);
        let id = `quest.${slug(d.title) || 'job'}`;
        for (let k = 2; s.quests[id]; k++) id = `quest.${slug(d.title)}_${k}`;
        emit({ t: 'quest.created', d: { quest: {
            id, title: String(d.title).slice(0, 80), kind: 'private', giver: giver && giver !== 'pc' ? giver : null, client: null, rank: null,
            payout_gold: d.reward_gold ?? null, reward: d.reward_gold !== null && d.reward_gold !== undefined ? `${d.reward_gold} gold` : null,
            objectives: (d.objectives || []).map((o, i) => ({ id: `o${i + 1}`, what: String(o).slice(0, 160), status: 'open' })),
            proof: (d.proof || []).map((p, i) => ({ id: `p${i + 1}`, kind: 'note', what: String(p).slice(0, 120) })),
            status: 'offered', taker: null, history: [{ turn: s.turn, minute: s.clock.minute, status: 'offered' }], details: [], notes: [], schedule: { starts_at: null, deadline: null },
            source: { giver: giver || null, turn: s.turn },
        } } });
    }

    function overreach(kind, what) {
        emit({ t: 'overreach.noted', d: { kind, what: String(what).slice(0, 160) } });
        system.push(`NOT APPLIED — ${String(what).slice(0, 160)} (Alaric had not decided that)`);
        const c = kind === 'guild_listing'
            ? 'Official Guild contracts come only from the board the engine shows; the contract the last reply showed does not exist.'
            : `Your last reply had Alaric decide something he had not decided (${String(what).slice(0, 120)}); it did not happen. Alaric decides only what PLAYER ACTIONS list.`;
        if (!corrections.includes(c)) corrections.push(c);
    }

    /**
     * Mechanikrunde N9 B (ENT-425): a sale of his (sell step k: the thing, its units, the buyer here, his lowest price)
     * that the reply tells as agreed at a price that price allows, without the buyer's bid line the engine books a sale
     * by: his confirmation card (route "sale"), never a booking. "#pay <id>" sells exactly this through bookSale, which
     * checks the buyer here, the thing still his and his price again (native_pay.js); the card lapses with his next action
     * or a change of place. No price in the report, or one below his: no card (the reason as before).
     */
    function saleCard(k, e) {
        const dec = s.decisions.find((x) => x.kind === 'sale' && String(x.seq) === String(k) && x.turn === s.turn);
        if (dec && lotCards.has(dec.object)) return true;
        const price = Number.isInteger(e.price_gold) ? e.price_gold : null;
        if (!dec || !price || price < 0 || (Number.isInteger(dec.min_gold) && price < dec.min_gold)) return false;
        const buyer = dec.seller;
        if (!buyer || !s.scene.present.includes(buyer) || statusOf(s, buyer) === 'dead') return false;
        const n = saleUnits(s, dec.object, dec.qty ?? null);
        if (n.error) return false;
        // Nutzertest D3 (ENT-430; M3-M-32059-T1 #76/#77: "thirty-one gold … for the shed skin, the five fangs and the three
        // sacs", one SELL of the skin, the reply handing over all three for 31: the card sold the skin alone for the lot's
        // total): the told price is the lot's that this reply hands to the same buyer – his other sale steps to that buyer
        // in this message and his things the reply moves to the buyer (refused as story moves). The card names the whole
        // lot; "#pay" sells exactly it for that one total, or nothing
        const items = [{ object: dec.object, units: n.units, what: dec.what }];
        const addItem = (object, qty, what) => {
            const o = object && s.objects[object];
            if (!o || o.holder?.entity !== 'pc' || items.some((x) => x.object === object)) return;
            const m = saleUnits(s, object, Number.isInteger(qty) && qty > 0 ? qty : null);
            if (!m.error) items.push({ object, units: m.units, what: what || o.name });
        };
        // a sale step the reply prices on its own (b18-rogue #196: plates 138 gold, claws 15 gold) is its own card; one told
        // with the same total, or with none, belongs to this lot (b16-rogue-sale #80: pelts and fangs, 17 gold for everything)
        const ownPrice = (x) => { const o = expected?.[String(x.seq)]; return o?.sold === true && Number.isInteger(o.price_gold) && o.price_gold !== price; };
        for (const x of s.decisions.filter((x) => x.kind === 'sale' && x.turn === s.turn && x.seller === buyer && x !== dec && String(x.seq) !== String(k) && !ownPrice(x))) addItem(x.object, x.qty, x.what);
        for (const x of events.filter((x) => x.t === 'delta.rejected' && x.d.rule === 'pc_inventory' && x.d.item?.type === 'object.move' && idOf(x.d.item.to) === buyer))
            addItem(objectRef(x.d.item.object)?.id ?? x.d.item.object, x.d.item.qty);
        const id = `dec.pay.t${s.turn}.s${k}`;
        const what = items.map((x) => unitsText(x.what, x.units)).join(', ');
        for (const x of items) lotCards.add(x.object);
        emit({ t: 'decision.opened', d: { decision: { id, kind: 'payment', state: 'needs_confirmation', route: 'sale', seller: buyer, at: s.scene.at, amount_gold: price, what,
            object: dec.object, units: n.units, floor: Number.isInteger(dec.min_gold) ? dec.min_gold : null, ...(items.length > 1 ? { items: items.map((x) => ({ object: x.object, units: x.units })) } : {}),
            turn: s.turn, source: { message: msg, seq: Number(k), input_hash: null } } } });
        cardLines.set(id, { open: `SALE CARD — NOT SOLD YET: ${what} to ${entityLabel(s, buyer)} for ${price} gold, as the reply tells it; the engine books a sale only by an accepted bid. To sell exactly this, send on its own: #pay ${id}`,
            lapsed: `SALE CARD LAPSED — ${what} to ${entityLabel(s, buyer)} for ${price} gold, as the reply tells it, was not sold: he is no longer where it was made. Nothing changed hands.` });
        return true;
    }

    function sale(k, e) {
        const dec = s.decisions.find((x) => x.kind === 'sale' && String(x.seq) === String(k) && x.turn === s.turn);
        if (!dec) return;
        if (e.sold !== true) return;
        const price = Number.isInteger(e.price_gold) ? e.price_gold : null;
        if (dec.min_gold === null || dec.min_gold === undefined || price === null || price < dec.min_gold) {
            overreach('other', `the reply sold ${dec.what}${price !== null ? ` for ${price} gold` : ''} although Alaric had not agreed to that price`);
            return;
        }
        const buyer = dec.seller || null;
        // exactly the units he offered, as far as they are still his at this step; the rest of a stack stays his
        const n = saleUnits(s, dec.object, dec.qty ?? null);
        if (n.error) {
            system.push(`NOT SOLD — ${dec.what}: ${n.error}`);
            emit({ t: 'decision.closed', d: { id: dec.id, status: 'not_held' } });
            return;
        }
        const booked = bookSale(s, emit, { ref: dec.object, units: n.units, buyer, gold: price, what: unitsText(dec.what, n.units), splitId: `${dec.object}_${tag}`, floor: dec.min_gold });
        if (booked.error) { system.push(`NOT SOLD — ${dec.what}: ${booked.error}`); return; }
        emit({ t: 'decision.closed', d: { id: dec.id, status: 'sold' } });
        emit({ t: 'cmd.completed', d: { seq: dec.seq, ok: true } });
    }
}

/** Exact physical names among objects present at this scene, including held articles. */
function namedLocalObjects(s, name) {
    const label = normText(name);
    return label ? Object.values(s.objects).filter(o => normText(o.name) === label
        && (o.holder?.loc === s.scene.at || s.scene.present.includes(o.holder?.entity))) : [];
}
/**
 * .281 Etappe 9 (F5b, Wirtschaftsreview U5, ENT-333): the things here a TAKE of a new thing by this name could be: on the
 * ground here or in the hands of someone here, never what he holds himself (he cannot take what he holds; a second room
 * key from the anvil beside his own is another key, legitimately of the same name).
 */
function takeSources(s, name) {
    return namedLocalObjects(s, name).filter((o) => o.holder?.entity !== 'pc');
}

/** The words that name a want or an offer's line ("a bed for the night" ~ "bed in the Guild dormitory"). */
// Arch-Paket 2: defined in trade.js (paid service claims read them there too)
export { keyWords };
// .282 GPT-282-R1: a pledge in the speaker's own first-person words (a commitment, also to prevent something)
const STANCE_PLEDGE = /\b(?:i|we)\s+(?:will|shall|am going to|are going to|won'?t)\b|\b(?:i|we)'ll\b|\b(?:i|we)(?:\s+am|\s+are|'m|'re)\s+with\b|\brefus(?:es|ed|e)?\s+to\s+(?:let|allow)\b/i;
export const sameWant = (want, what) => { const k = keyWords(what); return keyWords(want).some((w) => k.includes(w)); };
/** The same goods: one name's key words are all the other's ("Lesser Spark Stone" ~ "Lesser Spark Stone (minor …)"). */
export const sameGoods = sameWords;
/**
 * 4.3.0-c.6.6.48 (live 23.10.2026: "Lesser Spark Stone" shares "stone" with every stone of the cabinet): the lines a want
 * means, those that are exactly those goods where any are, else every line sharing a word with it (as before)
 */
export const wantedLines = (want, lines) => { const near = lines.filter((l) => sameWant(want, l.what)); const exact = near.filter((l) => sameGoods(want, l.what)); return exact.length ? exact : near; };

function uniqueEntityId(s, base) {
    let id = `npc.${slug(base) || 'unnamed'}`;
    for (let n = 2; s.entities[id]; n++) id = `npc.${slug(base) || 'unnamed'}_${n}`;
    return id;
}

/** "obj.t<reply index>.<name>" (the P0/S3 ids: obj.t16.marshmint), unique. */
function uniqueObjectId(s, tag, name) {
    return freeObjectId(s, `obj.t${tag}.${slug(name) || 'thing'}`);
}

/** A missing extractor answer: nothing of the reply was recorded (plan §3.4); the audit and the next block say so. */
export function extractionFailedEvents(error, ms = null) {
    return [{ t: 'extract.failed', d: { error: String(error || 'unknown').slice(0, 200), ms } }];
}

export { HALL_NAME, REGISTRATION_OFFER, membership, deriveCharacter };

/** 4.3.0-c.6.6.53: is a creature the reply brings one of the kinds a Living Dungeon's levels hold (anchor or species)? */
function dungeonKind(living, d) {
    const words = (x) => (Array.isArray(x) ? x : [x]).filter(Boolean).map((w) => String(w).toLowerCase());
    const slots = Object.values(living.floors || {}).flatMap((f) => f.slots || []);
    const anchors = new Set(slots.flatMap((x) => words(x.anchor)));
    const species = new Set(slots.flatMap((x) => words(x.species)));
    return anchors.has(String(d.anchor || '').toLowerCase()) || species.has(String(d.species || '').toLowerCase());
}
