import { findIndividual, quarryTrail, reportedQuarry } from './quarry.js';
import { bodyDiscoveries } from './body_discovery.js';
import { formatCoin } from '../economy.js';
import { recordWork, vestQuest } from '../party_rewards.js';
import { following, partyDecision, bindPartyEquipment } from '../party.js';
import { campInspection, campObjects, vacantSite, atObserver, visibleSupply, uncoveredSupply } from './camp.js';
import { encounterHumanLevel } from '../npcgen.js';
import { floorRefusal, namedLevel, goesFrom, otherEnd, isRoom } from './dungeon.js';
import { placeParent, placeIdentity, placeKey, samePlace, localKind } from './place_refs.js';
import { resolvePlaceRef, usualPersonNamed } from './place_book.js';
import { journeySection, sectionReport, firstSection, allowedArrival, stepsOf, reportedEndpoints, stepEvidence, reportPlaces, gateAlias, approachOf, storedAuth, localEnd, localStepFor, settlementArea, marksOf, boundMark, scopeOf, inScope, placeSide, stepCondition, approachEnd, atApproachEnd, thresholdBar, sceneRelation, standsAtMark } from './movement.js';
import { reportedContinuation } from './travel_continuation.js';
import { placeTrade, businessOf, tradeOpenNow, workOf } from './settlement.js';
import { sectionsOf, sectionId } from './sections.js';
import { sceneSteps, localSceneDelta, unreportedWays } from './scene_effects.js';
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
import { coinFromWords, coinMentions, numbersIn } from '../economy.js';
import { trainingOfferWhy } from './growth.js';
import { travelManaEvent } from './commands.js';
import { deriveCharacter } from '../derived.js';
import { reportToEvents, makeResolver, isGroup, GROUP_WORDS, heardNamePart } from '../delta.js';
import { sceneHandle } from './scene_handles.js';
// .279 (K1.2): the predicates of a name (.280 W4: one list, knowledge.js NAME_PREDICATE)
import { truth, entityLabel, setFactEvents, statusOf, normPredicate, knows, anchorPredicate, sharedBefore, sharedDevelopment, stanceShown, deniesOrRefuses, socialSince, shownBy, REGARD_FACETS, pcNamePart, pcNamesKnown, heldDocument, spokeBeforeLeaving, documentReading, NAME_PREDICATE, writtenAsName } from '../knowledge.js';
import { perceiveAll, selfIntro, episode, openCommitted, materialise } from '../engine.js';
import { firewall, pcWound, pcActIn, contractFactNote } from './firewall.js';
import { stripOwned, wrongClaim, ownershipViolation, stateRegions, effectViolation } from './ownership.js';
import { mayOpenFight, mayTake, attackCommitted } from './envelope.js';
import { soughtMatch, CAUSE_SHORT, motifOf, huntOwed } from './pulse.js';
import { hintUsed } from './hint_slot.js';
import {
    PLACE_PARENTS, HALL_NAME, lineage, guildDestination, hallOf, otherGuildPlace, hallOfSettlement, settlementOf, sameSettlement, placeName, contracts, heldBy, openOffers, membership, isLooseCoin, today, namesKind, SERVICE_ROLE, collectivePerson,
    progressKey, sameKinds, kindOf, populationAt, validEncounterLevels, realmOf, encounterArea,
} from './domain.js';
import { creatureContract } from './population.js';
import { completeContract, settlementSplit, contractReady, contractSettlement, reportEvents, owedObjects, abandonContract, acceptContract, REGISTRATION_OFFER, countShort, tallyText, isHunt, statusCorrection, slipMarks, listingsGone, impossibleEvents } from './guild.js';
import { latchEvents, isHalt, goalState } from './objectives.js';
import { bindAnchorEvents, anchorName } from './anchors.js';
import { isV2, objectiveAnchor } from './contract_terms.js';
import { paidWorkLine, tradeObject, pickLines, bookPurchase, bookSale, saleUnits, unitsText, offerAdvice, purchaseLines, samePurchaseRequest, saleOfferLines, offerAvailability, rateUnits, displayedWare, wareOnSale, shortfallText, bidAnchor, closeLines } from './trade.js';
import { commercialAnchor, findQuote, priceEvidence, openConditionNear, moneyLiteral, countedReceipt, clauseOf } from './finance_evidence.js';
import { reportPlace, knownByName, reportedTarget, visitEvents, boardPlaceEvents } from './known.js';
import { reachedEvents, setIntentEvents } from './intents.js';
import { featureNamed, featureEvent, applySpring, featuresAt, placeState } from './features.js';
import { complexOf, dungeonOf, trueDungeonOf, classified, rankText, linkBetween, sameWay, linksAt, wayBetween, roomByName, roomKnown, markEvents, newLink, linkEvent, levelVia, blockerOf, visited } from './dungeon.js';
import { freeObjectId, itemTraits, itemProfile, priceAudit, gearRetailPrice, gearOfferProfile, gearOfferName, gearOfferWhy, openEquipmentStock } from './items.js';
import { groupMembers, groupWords as groupWordsOf, resolveRef, resolvePersonRef } from './identity.js';
import { combatTruth, stripFalseDeaths } from './combat_truth.js';
import { anchorFor, speciesAnchor, templateFor, npcTemplate, rulesetOf } from '../content.js';
import { entranceOf, sealRefusal, gateCheck, gateState, entryGroup, gateOfferId, entryLine, aheadEvents, clearDone, livingOf, floorAt, slotMet, resolved, nextSlot, witnessedOccupants, thresholdSlot, slotForNew, resolvedSlotNamed, slotEntityEvents, establishEvents, syncEvents, insideOf, instanceOf } from './living.js';
import { refusedCreatureInThread, unbookedDungeonThreat } from './run9_evidence.js';
import { jobOf, paymentJob, recordJobWork } from './private_jobs.js';
import { overheardWords, forcedRelocation, visualDetail, narratedEvent, narratedSummary, narratedPresence, namingClauses } from './narration_evidence.js';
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
export function assertOwnership(on = true) { OWNERSHIP_ASSERT = !!on; }

// the kind a story handle starts with ("npc.drossell_shopkeeper"), never a name
const HANDLE_PREFIX = new Set(['npc', 'person', 'creature', 'mon']);
// the words that end a person's name or role in a description ("clerk at the Walk", "steward of the weirs")
const RELATION_WORDS = new Set(['of', 'at', 'in', 'on', 'with', 'by', 'from', 'near', 'behind', 'beside', 'to', 'for', 'who', 'that']);
// a local sign-off made a condition ("must inspect and sign before payment", "will sign once …")
const SIGN_OFF = /\b(?:sign(?:s|ed|ing)?|signature|countersign\w*|inspect\w*|confirm\w*|vouch\w*|witness\w*|verif\w*)\b/i;
const REQUIRE = /\b(?:must|required?|requires|need(?:s|ed)?|before|until|unless|only|once)\b/i;

/** The firewall's view of the state after the player's turn (src/v4/firewall.js FirewallContext). */
/** Natural batch on .191: the kind of a refused creature.new (its species, body plan and count) for the thread guard. */
const refusedKind = (d) => ({ species: d?.species || null, anchor: d?.anchor || null, count: Number.isInteger(d?.count) ? d.count : 1 });
/** The reasons a later step of the message waits on another (ui/model/turn_changes.js HALT): no way of its own refused. */
const HELD_BEFORE = new Set(['walk stopped', 'rest interrupted', 'arrival pending']);
/** Fachplan Reise/Ort/Szene L10: the class of an arrival's refusal by its rule (and the engine's own reason text). */
export function endClass(rule, why = '') {
    if (rule === 'combat') return 'combat';
    if (rule === 'road_halt') return 'halt';
    if (rule === 'no_go') return 'not_chosen';
    if (rule === 'schema' || rule === 'place') return 'unclear';
    if (rule === 'passage') return /\bbarred\b|\bfee\b|capacity|\bfull\b|\bsealed\b|\bclosed\b|\blocked\b|not got past|did not go in/i.test(String(why || '')) ? 'blocked' : 'way';
    return 'unconfirmed';
}
/** The creatures the engine holds in this scene: present now, or slain here (the thread guard must not mistake them). */
const sceneCreatures = (s) => Object.values(s.entities || {}).filter((e) => e.kind === 'creature' && (s.scene.present.includes(e.id) || (e.at || e.location) === s.scene.at))
    .map((e) => ({ species: e.species || null, anchor: e.anchor || e.profile?.anchor || null }));

export function firewallContext(s, content, chronicle = null, excludedFoes = []) {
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
        contracts: contracts(s).map((q) => ({ id: q.id, title: q.title, payout_cp: q.payout_cp ?? null, client: q.client || null, status: q.status, ...(q.terms_v ? { terms_v: q.terms_v } : {}) })),
        booked: o.booked || { registration: false, grants: [], turnIns: [], accepted: [] },
        // Fachplan Reise/Ort/Szene §6.1 B (E1): the authority to arrive anywhere is a step of his own, a way (gos) or a local
        // step (local); where it may end is the step's (the arrive case below), a search alone is no longer a free pass
        // (a record from before the local steps keeps its search as the pass it was)
        auth: { go: !!(auth.gos || []).length || !!auth.go || !!(auth.local || []).length, roam: !!auth.roam && !auth.local, take: !!(auth.take || []).length, gather: !!auth.gather, forced: false },
        heldByPc: (ref) => s.objects?.[ref]?.holder?.entity === 'pc' || (typeof ref === 'string' && ref.startsWith('item.') && !!s.entities.pc.sheet.inventory[ref.slice(5)]),
        // Prototype C (4.3.0-c.6.6.3): what he set out to hand over where he went in this turn (commands.js give)
        // Historical Rule-1 lodging semantics only; current campaigns require an authorized room move.
        // .190 (D3): a step within the same building is his go; paying for a bed is not going to it, buying bread is no
        // way into the back room, nearness never moves him. Ruleset 1 keeps its room exception as it was
        lodgedHere: rulesetOf(s) < 2 ? (s.services || []).some(x => x.service === 'lodging' && x.at === s.scene.at && s.clock.minute - (x.minute ?? 0) <= 1440)
            // review of .190 (G3): a rest booked and a room held do not say he goes there ("I rest downstairs; I stay
            // here"); the engine cannot tell it from his words without a word list, so under ruleset 2 going to his room
            // is his go (planner rule 7e), never an exception of the firewall
            : false,
        roomOfHere: ref => {
            if (rulesetOf(s) < 2) return ref?.new ? ref.new.parent === s.scene.at && (!ref.new.kind || ['interior', 'room', 'site'].includes(ref.new.kind)) : typeof ref === 'string' && s.places[ref]?.parent === s.scene.at;
            // the room or bed he paid for, inside the building he is in (its complex): never another room of it (a private
            // office), another house, the street or a new travel target
            const home = complexOf(s, s.scene.at);
            if (!home || settlementOf(s, home) === home) return false;
            const parent = ref?.new ? (ref.new.parent == null ? s.scene.at : typeof ref.new.parent === 'string' ? ref.new.parent : null) : null;
            if (ref?.new) return ref.new.kind === 'interior' && LODGING_WORDS.test(normText(ref.new.name || '')) && !!parent && !!s.places[parent] && complexOf(s, parent) === home;
            return typeof ref === 'string' && s.places[ref]?.kind === 'interior' && LODGING_WORDS.test(normText(s.places[ref].name || '')) && complexOf(s, ref) === home && !dungeonOf(s, ref);
        },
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
        canon: { feeCp: content.rules.guild.registration_fee_cp, guildRanks: content.rules.guild.ranks, powerRanks: content.rules.ranks.order },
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

// ------------------------------------------------------------------------------------------------ places
/** Resolve a place ref; {new: {name, kind, parent}} creates it (the same name under the same parent is the same place). */
function resolvePlace(s, ref, emit, depth = 0, { c = false, reported = false } = {}) {
    if (typeof ref === 'string') return s.places[ref] ? { id: ref } : { error: `unknown place ${ref}` };
    let n = ref?.new;
    if (!n || typeof n !== 'object' || !n.name) return { error: 'a place needs an id or {new: {name, kind, parent}}' };
    if (depth > 1) return { error: 'at most one level of new parents' };
    const town = typeof n.parent === 'string' ? settlementOf(s, n.parent) : settlementOf(s, s.scene.at);
    const hall = guildDestination(s, n.name, town, { allowNew: c && rulesetOf(s) >= 2 });
    if (hall?.id || hall?.error) return hall;
    const parent = n.parent === null || n.parent === undefined ? { id: s.scene.at } : resolvePlace(s, n.parent, emit, depth + 1, { c, reported });
    if (parent.error) return parent;
    // .190 (place book): a place he knows, under its own name or a closer one, is that place wherever the reply hangs it
    // ("the Tannery Rows behind the Ashbridge tanneries" under Ashbridge is the visited site in the realm, .188 Rogue
    // #76/#82); two of them are a question. Rooms keep their own parent (two cellars of two houses are two rooms)
    if (c && ['site', 'settlement', 'wilderness'].includes(n.kind)) {
        const known = resolvePlaceRef(s, { new: { name: n.name, kind: n.kind } }, { from: parent.id });
        if (known.ambiguous) return { error: `more than one known place "${String(n.name).slice(0, 60)}": ${known.ambiguous.join(', ')}; name it by its id` };
    }
    let pid = parent.id;
    // .286 (OPT G1, place_refs.js localKind): open country hung in a place of a settlement is an open site there
    const kind0 = localKind(s, n.kind, pid, c);
    if (kind0 !== n.kind) n = { ...n, kind: kind0 };
    // a kind that cannot lie in its parent climbs to the first ancestor where it can (a hamlet named inside a site of
    // the town lies in the realm or region, not in the site). Prototype C (4.3.0-c.6): the wild has insides too, a den,
    // a cave, a chamber (live 04.10.2026 16:35: "Boar den chamber" refused in the Root-Hollow)
    // (4.3.0-c.6.6) and a site out in the open (a waystation on the road, a ford) lies in the realm itself
    pid = placeParent(s, n.kind, pid, c);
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
    if (same) return { id: same };
    let id = `${pid.startsWith('loc.') ? pid : 'loc'}.${slug(n.name) || 'place'}`;
    for (let k = 2; s.places[id]; k++) id = `${pid.startsWith('loc.') ? pid : 'loc'}.${slug(n.name)}_${k}`;
    const p = s.places[pid];
    emit({ t: 'place.created', d: { place: { id, name: String(n.name).slice(0, 80), kind: n.kind, parent: pid, realm: p?.realm ?? null, tags: [], by: 'reply', created: { turn: s.turn, minute: s.clock.minute }, ...(reported ? { known: 'reported', reports: [] } : {}), ...(dun && Number.isInteger(n.level) ? { level: n.level } : {}) } } });
    return { id };
}

const p0 = (s, pid) => s.places[pid]?.realm ?? null;

/** The content or V4 settlement a node belongs to: the scene's "location" for the V3 views (HUD, lore, facts). */
function locationOf(s, id) {
    return settlementOf(s, id) || s.places[id]?.realm || s.scene.location;
}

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
const PROMISED_OR_PAST = /\b(?:promis(?:e|es|ed)\s+to\s+|(?:will|would|could|might)\s+|(?:i|he|she|they)['’]ll\s+)(?:give|pay|hand|pass|put|transfer)\b|\b(?:already|previously)\s+(?:gave|paid|handed|passed|put|transferred)\b/i;
const LODGING_WORDS = /\b(?:rooms?|beds?|bunks?|cots?|berths?|lodgings?|quarters)\b/;
// Hessa's occupation and first descriptor "null")
const NO_ROLE = /^\s*(?:null|none|undefined|n\/a)?\s*$/i;
const roleless = (d) => d?.type === 'person.new' && typeof d.role === 'string' && NO_ROLE.test(d.role);
function noRoleWords(answer) {
    if (!Array.isArray(answer?.deltas) || !answer.deltas.some(roleless)) return answer;
    return { ...answer, deltas: answer.deltas.map((d) => (roleless(d) ? { ...d, role: null } : d)) };
}

export function applyWorld(state, content, answer, { msg = null, prose = '', chronicle = null, invalid = [], planned = [] } = {}) {
    // .285 (Fachplan Reise/Ort/Szene §3.5/§4.4 I3, E2): an arrival at a Dungeon's gate X gave by words, not by the gate's id (at or
    // realizes), is counted (extract.applied moves.gate_alias). E4a: the I3 diagnosis "bound without its id" – by the gate's names
    // on his way in (the fallback E4a keeps, §6.2) or by the receipt of his way back out to it (movement.js reportPlaces, gateAlias)
    const moves = {};
    // .286 the open movement authority (content/rules.json movement.authority "open"; tested as variant C of the A/B/C, ABC2 and
    // OPT comparisons, main: recherche/AVERETH_OPT_REISEKONTINUITAET.md): where his turn has a movement step of his own, a
    // reported arrival stands where the report puts him. The checks of which end his step may take (allowedArrival, localEnd, the
    // continuation adapter's frames, the camp approach) are still computed, as diagnosis only (extract.applied c_open,
    // moves.c_open). Binding stay: place identity (reportPlaces, resolvePlaceRef) and one new place per step (a place he only
    // passed on the way: R4, T13), his own limit (an approach the planner chose: up to it, not into it; movement.js `own`),
    // a known third settlement (neither where he stood nor where his ways go: a journey of its own), mechanical obstacles
    // (wayRefused: barred thresholds, seals, gates; a closed business), every end in or out of a Dungeon (its parts, its gate),
    // the PULSE halt, combat, a step's own condition (after, guide: a deferred walk) and the firewall's
    // no_go (no step of his own). Any other setting: the rule of .285, every such check refuses.
    const openMoves = content?.rules?.movement?.authority === 'open';
    const cOpen = [];
    /** Whether the open authority lets the arrival `d` at `to` stand against the end check's refusal `no` (noted as diagnosis). */
    const opensEnd = (d, no, to) => {
        if (!openMoves || !no || no.passed || no.own) return false;
        // a refusal without a class of its own has the one the turn end gives it (endClass): a closed or barred way stays blocked
        const why = String(typeof no === 'string' ? no : no.why || '');
        const cls = (typeof no === 'object' && no.cls) || endClass('passage', why);
        if (['condition', 'blocked'].includes(cls)) return false;
        const inDungeon = (id) => typeof id === 'string' && !!s.places[id] && !!(dungeonOf(s, id) || trueDungeonOf(s, id));
        if (inDungeon(to) || inDungeon(s.scene.at) || (no.gate && trueDungeonOf(s, no.gate) === no.gate)) return false;
        // a known settlement that is neither the one he stood in nor one his ways go to is a journey of its own (its road, its
        // PULSE): there the check stays binding – an extractor's wrong id or a story that carried him off is no step of his
        // (no override of the comparison runs went into such a third town)
        const town = typeof to === 'string' && s.places[to] ? settlementOf(s, to) : null;
        if (town && state.places?.[town] && town !== settlementOf(state, startAt) && town !== settlementOf(s, s.scene.at)
            && !(auth.gos || []).some((g) => typeof g.to === 'string' && s.places[g.to] && settlementOf(s, g.to) === town)) return false;
        cOpen.push({ seq: d?.seq ?? 0, to: typeof to === 'string' ? to : null, cls, why: why.slice(0, 240) });
        moves.c_open = (moves.c_open || 0) + 1;
        return true;
    };
    /** The arrival opensEnd let pass is refused after all (its step's condition): no override to count (review K4, finding 8). */
    const unOpen = () => { cOpen.pop(); moves.c_open -= 1; if (!moves.c_open) delete moves.c_open; };
    answer = noRoleWords(reportPlaces(answer, state, invalid, content, moves));
    // .269 (User19 M12): a free fact about a Guild contract becomes a note of that contract (firewall.js contractFactNote)
    const contractNotes = [];
    if (Array.isArray(answer?.deltas)) {
        const fctx = firewallContext(state, content, chronicle);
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
    // GPT-K-01 (K1): it settles when an observer's actual visit with him ends (he moves on, the observer walks off, the
    // reply ends), from what that visit holds: the awareness booked there, a pending engine stealth check at that place,
    // and for one who walks off, an unaware report of the same stay (seeing). Someone else leaving ends no one's visit.
    const perceive = (leaving = null) => { const was = step; step = { kind: 'engine' }; try { perceiveAll(s, emit, { ...seeing(leaving), leaving }); } finally { step = was; } };
    // who parted from Alaric in this reply, and where: left behind at the place he moved on from, or walked off (null: not
    // waiting anywhere he could come back to) – the steps' own events
    const parted = new Map();
    const stayParted = new Set(); // ... during his current stay
    let cursor = -1; // the step of the reply being applied (steps, below)
    const settledAt = []; // .282 K3: the contracts settled on arriving at a hall in this reply (their report, below)
    // .282 K4: who goes and who comes in this reply as a whole (the plan's hearing reads them, not the delta order)
    const leavesInReply = new Set((answer?.deltas || []).filter((x) => x?.type === 'leave' && typeof x.who === 'string').map((x) => x.who));
    const entersInReply = new Set((answer?.deltas || []).filter((x) => (x?.type === 'enter' || (x?.type === 'person.new' && x.present === true)) && typeof (x.who || x.ref) === 'string').map((x) => x.who || x.ref));
    const companyAt = new Map(); // .282 K3: who went with him at each move of this reply (emit below, latch)
    const metAtArrival = new Set(); // .286 (OPT A3): who the report has "with" him at the place the world keeps them (companions)
    // .286 (OPT A1, narrow): someone booked at this place or at a place above or within it (never a whole settlement, region or
    // realm above it: the town is no meeting point) may be met here again. .287 (GPT-U26-05): the one place relation of World
    // (movement.js sceneRelation), here in every direction
    const nearHere = (at) => !!sceneRelation(s, content, at);
    // .287 (GPT-U26-05): the scene a report gives a step lies where he is when it is his place or the open ground around it
    // (movement.js sceneRelation `scene`): the creature at the pool of the verge he searches is met at his culvert, at its
    // band; no one moves. Only where no arrival of this reply is unconfirmed at that step (caller): after a refused or
    // missing arrival the place told is the one he did not reach
    const inScene = (ref) => sceneMatches(ref) || (typeof ref === 'string' && !!sceneRelation(s, content, ref)?.scene);
    let companyMove = null;
    const emit = (e) => {
        if (dice.n !== s.rng.n) e.rng_to = dice.n;
        const checked = OWNERSHIP_ASSERT && step.kind === 'delta';
        const before = checked ? stateRegions(s) : null;
        if (OWNERSHIP_ASSERT) {
            const why = ownershipViolation(step, e, s);
            if (why) throw new Error(`Decision Ownership: ${why}`);
        }
        const entering = e.t === 'scene.entered' && knownAbsentAtStart.has(e.d.id) && !s.scene.present.includes(e.d.id);
        if (e.t === 'scene.moved' && e.d.reset_present) { for (const id of s.scene.present) if (id !== 'pc') parted.set(id, s.scene.at); stayParted.clear(); }
        else if (e.t === 'scene.left' && s.scene.present.includes(e.d.id)) { parted.set(e.d.id, null); stayParted.add(e.d.id); }
        applyEvent(s, e);
        if (checked) {
            const why = effectViolation(step, e, before, stateRegions(s));
            if (why) throw new Error(`Decision Ownership: ${why}`);
        }
        if (entering && s.scene.present.includes(e.d.id) && statusOf(s, e.d.id) !== 'dead') {
            reenteredNpcs.add(e.d.id);
            if (!boundAtStart.has(e.d.id)) pulseArrivedNpcs.add(e.d.id);
        }
        events.push(e);
        // .282 K3 (GPT-281-E12-04): who went with him at each move of this reply – the members following and present
        // after it, as they come in with him, until the next move or the next change of the party (a member leaves, joins,
        // dies): the work of an objective the move meets is theirs, never of a group that is with him later (latch)
        if (e.t === 'scene.moved') companyMove = events.length - 1;
        else if (['party.member', 'entity.status', 'scene.left'].includes(e.t)) companyMove = null;
        if (companyMove !== null && s.party) companyAt.set(companyMove, following(s).map((m) => m.who));
    };
    const uncertainObject = name => (s.scene.unplaced_objects || []).some(other => sameGoods(name, other));
    const rejected = [];
    const corrections = [];
    // .269: for a contract Alaric has not taken, the next reply hears its actual state with the converted note
    for (const n of contractNotes) {
        const q = s.quests?.[n.quest];
        if (q && ['listed', 'offered'].includes(q.status) && !corrections.includes(statusCorrection(q))) corrections.push(statusCorrection(q));
    }
    const system = [];
    const reject = (d, rule, why) => {
        if (rule === 'scene_context' && d.type === 'person.new' && d.ref && !s.scene.present.includes(d.ref)) blockedPeople.add(normText(d.ref));
        // .190 (N2): a refused arrival keeps where the reply claimed he got to, for the player's NOT ARRIVED line
        const to = d?.type === 'arrive' ? (typeof d.at === 'string' ? d.at : d.at?.new?.name ? { name: String(d.at.new.name).slice(0, 80) } : null) : null;
        rejected.push({ seq: d?.seq ?? 0, type: d?.type ?? 'expected', rule, why, ...(to ? { to } : {}) });
        emit({ t: 'delta.rejected', d: { item: d, rule, reason: why } });
    };
    // the arrivals of this reply in story order, applied or refused (an escort's readiness, quest.ready below)
    const travel = [];
    // K2: guild.branch deltas whose evidence names no staff, decided once the reply's people stand
    const branchesOwed = [];
    // .285 (§3.5/2, V6): the seq of an arrival cut short in this reply – at the gate, at a barred threshold's outside, at the
    // place his approach went up to, out of the inside his trade walk did not end in; what it told behind the cut falls (§5.3)
    let cutAt = null;
    const refusedArrival = (d) => {
        if (d?.type !== 'arrive') return;
        // Repeating the actual site for an intra-scene approach cannot make
        // observations at that site depend on a failed change of location.
        if (authApproach && !auth.gos?.length && !d.forced_by && d.at === s.scene.at) return;
        travel.push({seq:d.seq ?? 0, ok:false, away:leavesHere(d.at)});
    };
    const outcome = s.last?.outcome || {};
    // E4a: a player turn stored before E4a reads its way out with his search as its step (movement.js storedAuth: a reader of
    // stored records, no engine path); every other record as it is
    const auth = storedAuth(outcome.auth || {});
    // Fachplan Reise/Ort/Szene §3.1/§6.2 (E4a): his approach of the turn, one reading (movement.js approachOf) – the local step on
    // the planner path of Ruleset 2, else the approach a campaign of Ruleset 1 or Runtime V4-A or an older record keeps
    const authApproach = approachOf(auth);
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
    const place = (ref) => resolvePlace(s, ref, emit, 0, { c: cPath });
    // Patch 8 (13A): an arrival at a Dungeon's gate by any of its names (the ruined chapel above the Old Crown Catacombs)
    // is at the Dungeon itself, its way in: never a room of it, never a new place beside it
    const arrivalPlace = (ref) => {
        const gate = cPath ? gateAlias(state, ref, answer) || entranceOf(s, content, ref) : null;
        if (gate) return { id: gate };
        // .190 (place book): the known place this turn's GO set off for, told with other words, is that place
        if (cPath && ref?.new?.name) {
            const known = resolvePlaceRef(s, { new: { name: ref.new.name } }, { from: s.scene.at });
            if (known.existing && (authApproach || (auth.gos || []).some((g) => g.to === known.existing))) return { id: known.existing };
        }
        // .190 (B1): no level of its own from the reply's words here; a new room's level is the topology's (levelVia
        // with the Dungeon's levels), a level its name gives that does not exist is refused where it is made
        return place(ref);
    };
    const expected = answer.expected || {};
    const steps = sceneSteps(answer.deltas, s.scene.at, s, content, explicitTravel);
    const finalArrival = steps.findLast(x => x.d.type === 'arrive')?.d.seq ?? -Infinity;
    // Fachplan Reise/Ort/Szene §5.1/§5.3 (E1, B3): a step's own place first; the reply's global scene stands only in a
    // reply that reports no arrival of his (a remote observation, the engine's own stop on the road): once the reply
    // reports one, booked or refused, what has no place of its own is at the place he has reached, and after a refused
    // arrival it falls with that place – the global scene saves nothing of it.
    // E4a (§5.1 strictly, §6.2): one reading of the global scene for every place-deciding read in World – the place of a step
    // (sceneOf), whom a PULSE leg meets at its start (atStart), the place that names the engine's stop on the road, the
    // standpoint: in a reply of the planner path of Ruleset 2 that reports an arrival it decides no place (null)
    const arrivalReported = [...(answer.deltas || []), ...invalid.map((x) => x?.delta)].some((x) => x?.type === 'arrive');
    const globalScene = explicitTravel && arrivalReported ? null : answer.scene;
    const sceneOf = d => cPath && rulesetOf(s) >= 2
        ? (d?.type === 'person.new' ? d.at : null) ?? d?.scene ?? (!explicitTravel || d?.seq >= finalArrival ? globalScene : null) : null;
    const tag = msg !== null && msg !== undefined ? msg : s.turn;

    // Preserve the historical Rule-1 first-contact exception; Rule 2 checks every reached Dungeon.
    const livingBefore = new Set(Object.keys(s.dungeons || {}));
    // Establish the Dungeon already reached; arrivals later in this reply are handled before their creatures below.
    if (cPath) syncEvents(s, content, emit);

    // 1. authority first: what the story may not decide is never applied
    const excludedFoes = [];
    // Build .107 (audit of .106: any non-empty forced_by moved Alaric without a GO): an involuntary relocation stands
    // only on a narrated clause of the reply that shows it happening (src/v4/narration_evidence.js); else the arrive
    // has no cause and the firewall's GO rule applies to it. The extractor's delta itself stays as it reported it.
    const unprovenForced = new Map();
    // Build .108: it moves Alaric himself, and a destination the sentence tells is the arrival's place (its own name; an
    // enclosing place only when that is all the story names): the places' recorded names, no reading of the story
    const placeNames = (ref) => {
        let id = typeof ref === 'string' ? (ref === 'here' ? s.scene.at : ref) : typeof ref?.new?.parent === 'string' ? ref.new.parent : null;
        const target = typeof ref === 'string' ? [s.places[id]?.name] : [ref?.new?.name];
        if (typeof ref === 'string') id = s.places[id]?.parent;
        const above = [];
        for (let i = 0; id && s.places[id] && i < 6; i++, id = s.places[id].parent) above.push(s.places[id].name);
        return { target: target.filter(Boolean), above: above.filter(Boolean) };
    };
    if (cPath) for (const d of Array.isArray(answer.deltas) ? answer.deltas : []) {
        if (d?.type !== 'arrive' || !String(d.forced_by || '').trim()) continue;
        const ev = forcedRelocation(prose, d.forced_by, { self: [s.entities.pc?.name, 'Alaric'].filter(Boolean), ...placeNames(d.at) });
        if (!ev.ok) unprovenForced.set(d, ev.why);
    }
    const continuation = explicitTravel ? reportedContinuation(s, content, answer, prose) : null;
    const fw = firewall(answer.deltas, { ...firewallContext(s, content, chronicle, excludedFoes), unprovenForced, continuation:continuation?.delta });
    const privateMode = cPath && rulesetOf(s) >= 2 && privateQuestsOf(s);
    const acceptanceOnly = privateMode && outcome.resolutions?.length > 0 && outcome.resolutions.every(r => r.type === 'quest.accept');
    const inventedWorkTime = acceptanceOnly && fw.accept.some(d => d.type === 'quest.close' && d.status === 'completed'
        && jobOf(s, d.quest) && !jobOf(s, d.quest).work);
    for (const x of fw.reject) { reject(x.delta, x.rule, x.why); refusedArrival(x.delta); }
    // Prototype C (4.3.0-c.6.6.3): what of Alaric's the story moved to someone else without his hand-over (quest.ready below)
    const refusedMoves = new Set(fw.reject.filter((x) => x.rule === 'pc_inventory' && x.delta?.type === 'object.move').map((x) => objectRef(x.delta.object)?.id).filter(Boolean));
    const acceptedSteps = new Set();
    const pendingSteps = new Set(); // queued is not yet accepted evidence
    const settlements = []; // existing delayed quest checks and wages, plus their dependent claims
    let blockedJobs = new Set();
    const pendingSeq = seq => [...pendingSteps].some(d => String(d.seq) === String(seq));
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
    const acceptStep = d => {
        if (!pendingSteps.has(d) && !rejected.some(x => x.seq === d.seq && x.type === d.type)) acceptedSteps.add(String(d.seq));
    };
    let refusedScene = false;
    let sceneUnreached = null; // K6a: the first refused step of a scene not reached (its place then)
    let standAlias = null; // E4a (the adapter's localDetail): the reply's reference of a new place inside where he is, named as the furniture of his frame
    let stopAlias = null; // .270 (G2): the reply's reference of the place the engine's road stop became
    let leg = null; // .281 (GPT-280-01): the one leg of this reply, derived once below (before the reply's steps)
    // .281 Etappe 12 Teil B (D1a; Fachplan D §8.1, GPT-D-01): where in this reply's events a halt was booked (the stop of a
    // halted leg); the latch of the contracts' objectives reads this reply's events in order up to it (objectives.js),
    // run before every step that depends on it (the turn-in on arriving at a hall, the deferred turn-in, the slip marks)
    let haltIndex = null;
    const haltedNow = () => haltIndex !== null || events.some(isHalt);
    const latch = () => {
        const prev = step;
        step = { kind: 'engine' };
        for (const e of latchEvents(s, events, { haltAt: haltIndex })) {
            emit(e);
            // .281 Etappe 12 Teil C (D1a; Fachplan D §10.1): a latched objective is work of Alaric and of the members of
            // his party actually with him (following, present, alive), its source its performance key (party_rewards.js)
            const q = s.quests[e.d.id];
            if (s.party && q?.latched?.[e.d.objective]) recordWork(s, emit, q, e.d.perf, ['pc', ...(companyAt.get(e.d.seq) ?? following(s).map((m) => m.who))]);
        }
        step = prev;
    };
    const sceneMatches = ref => ref === 'here' || gateAlias(state, ref, answer) === s.scene.at
        || (stopAlias && stopAlias.id === s.scene.at && JSON.stringify(ref) === stopAlias.key)
        || (standAlias?.at === s.scene.at && samePlace(s,ref,standAlias.ref,content))
        || samePlace(s, ref, s.scene.at, content);
    // User24 (Fachplan §1.3/§1.4, ENT-400; E4a §3.2): his way out into the settlement with his search there (exit + search) ends
    // out in the settlement – the settlement itself, a street or square of it – or inside a business there that is open now
    // (movement.js stepsAllow with tradeEnd below); any other place inside it is the cut out into the settlement (§3.5/2).
    // walkedOut: where such a way was cut back to, and where in the prose the place he did not get into is told (the standpoint)
    let walkedOut = null;
    // Fachplan Reise/Ort/Szene §3.2 (P1, E2): a place is a business by the reply's own report, read over the whole reply
    // before the place is made: the trade of a keeper of the record there (placeTrade, a positive sign only), a trade or
    // shop word of its name, a person the reply brings in there with a trade or a trader's role (also one introduced after
    // the arrival; the role, never the looks), a known person it has there (enter, met at the end of his step) by the work
    // the story gave them (workOf), an offer made there. Any business will do (N2); a private house is none. The content's
    // words only
    const businessAt = (id, d, step = null) => {
        const p = s.places[id];
        if (!p) return null;
        const sign = placeTrade(s, content, id) || businessOf(content, p.name);
        if (sign) return sign;
        const next = (answer.deltas || []).find((x) => x?.type === 'arrive' && (x.seq ?? 0) > (d.seq ?? 0));
        const after = (x) => (x.seq ?? 0) > (d.seq ?? 0) && (!next || (x.seq ?? 0) < (next.seq ?? 0));
        const there = (x) => (x.at != null ? samePlace(s, x.at, id, content) || JSON.stringify(x.at) === JSON.stringify(d.at)
            : after(x) && x.present !== false);
        const known = (ref) => {
            const e = s.entities[mapRef(ref, { returning: true })];
            return e?.kind === 'npc' && e.status !== 'dead' ? workOf(s, e).map((w) => businessOf(content, w)).find(Boolean) || null : null;
        };
        for (const x of answer.deltas || []) {
            if (x?.type === 'person.new' && there(x)) { const b = businessOf(content, x.role); if (b) return b; }
            if (x?.type === 'enter' && after(x)) { const b = known(x.who); if (b) return b; }
            if ((x?.type === 'offer' || x?.type === 'bid') && after(x)) return 'shop';
        }
        for (const m of (step != null && expected[String(step)]?.met) || []) { const b = known(m?.who); if (b) return b; }
        return null;
    };
    // an end inside a business of his search (P1, N2): a business by the report (businessAt), open now (the opening of its
    // trade); that he is inside it is the report's own arrival there (E4a: X rule §3.6/1, in place of reading the prose and the
    // reply's global scene – metInside of before); null when it may, else why not
    const businessEnd = (id, d, step = null) => {
        const name = placeName(s, id);
        const trade = businessAt(id, d, step);
        return !trade ? `${name} is no business` : !tradeOpenNow(s, trade) ? `${name} is closed now` : null;
    };
    // E4a (§3.2): the end of his way out with his search (exit + search) inside the place he went out into, for the movement
    // proof (movement.js stepsAllow `trade`): null where it may end there, else why not and its class (L10: a closed business
    // is barred, a place that is none is not where his way goes)
    const tradeEnd = (d) => (id, g) => { const why = businessEnd(id, d, g.seq); return why ? { why, cls: endClass('passage', why) } : null; };
    // §3.9 (E4a): his approach of the form of before that carries his search for a trade (commands.js tradeWalk: a go.to {scene}
    // that names the settlement around the building, beside the search) is his way out with it – the step its arrival is proven
    // against (exit + search out into that settlement), the adapter's arrival (reportedContinuation, trade) until E4b
    const approachWalk = authApproach?.search && !(auth.gos || []).length && settlementOf(s, authApproach.at)
        ? { ...authApproach, to: settlementOf(s, authApproach.at), relation: 'exit', mode: 'local', enter: null, scope: null } : null;
    const otherShop = (id, d, fresh, steps) => {
        const p = s.places[id], town = settlementOf(s, startAt);
        if (!p || !town || settlementOf(s, id) !== town || (p.kind === 'site' && (p.open === true || (fresh && d.open === true))) || !placeTrade(s, content, id)) return null;
        if (steps.some((g) => g.to && (g.to === id || lineage(s, id).includes(g.to)))) return null;
        const g = steps.find((x) => x.to && s.places[x.to] && s.places[x.to].kind !== 'settlement' && settlementOf(s, x.to) === town && !lineage(s, x.to).includes(id));
        return g ? `${placeName(s, id)} is another shop than ${placeName(s, g.to)}, where he set out for` : null;
    };
    const readied = []; // the contracts this reply made READY (their open deliveries are told after the deltas)
    // .187 (P2; natural batch 14.11.2026, Warrior #117–#121 on .186: the narrator kept Alaric at the gate the engine had
    // refused, twice, past "he remains where he was"): the stay is said with its places – where he is, and the place
    // the reply put him that he never reached, with whoever is there
    const STAY = 'Alaric did not voluntarily travel in the last reply, and no external event moved him; he remains where he was.';
    const refusedAt = fw.reject.filter((x) => x.rule === 'no_go').map((x) => x.delta?.at).find(Boolean);
    // a place he is in already (the town around the hall he stands in) is no place he failed to reach
    const nested = typeof refusedAt === 'string' && s.places[refusedAt] && lineage(s, s.scene.at).includes(refusedAt);
    const refusedName = nested ? null : typeof refusedAt === 'string' ? (s.places[refusedAt] ? placeName(s, refusedAt) : null) : refusedAt?.new?.name ? String(refusedAt.new.name).slice(0, 60) : null;
    // User24 (Fachplan §1.4): a way of his own the engine authorized (his local approach) is no involuntary stay: the
    // correction names where he is booked and the arrival it could not confirm, never "did not voluntarily travel"
    const ownWay = authApproach && (outcome.resolutions || []).some((r) => r.seq === authApproach.seq && r.type === 'go' && r.status === 'authorized') ? authApproach : null;
    const stayFix = (name = refusedName) => `${ownWay ? `Alaric set out by his own choice in the last reply (step ${ownWay.seq}: ${String(ownWay.focus).slice(0, 80)}), but the arrival it told is not confirmed; he remains where he was.` : STAY} He is still at ${placeName(s, s.scene.at)}${name && name !== placeName(s, s.scene.at) ? `; he has not reached ${name}, and what the last reply had happen to him there did not happen` : ''}. The next reply continues at ${placeName(s, s.scene.at)}, whatever the last one told; ${ownWay ? 'he goes on from there by his own next step' : 'he gets anywhere else only by going there himself'}.`;
    corrections.push(...fw.corrections.map((c) => (c === STAY ? stayFix() : c)));
    // the other side of a trade the engine books this turn: a sale's buyer, a seller he paid exactly (coin.gift below)
    const counterparts = new Set([...(outcome.booked?.sellers || []), ...s.decisions.filter((x) => x.kind === 'sale' && x.turn === s.turn).map((x) => x.seller || '*')]);
    // Build .142: the money ranges of gifts booked in this reply (one handover pays once)
    const giftRanges = [];

    // 2. world deltas in story order, each against the state at its step
    const blockedPeople = new Set(); // only a rejected person.new and its dependent claims in this reply
    // Package C (.132): the refs of a creature.new this reply could not book (and its numbered members): a later hostile,
    // position, aware, intent or fact under such a ref is refused, never resolved to another creature already here
    const blockedCreatures = new Set();
    // natural batch on .191 (Warrior T70): what each refused creature.new was, for a thread that would keep it here
    const refusedCreatures = fw.reject.filter((x) => x.delta?.type === 'creature.new').map((x) => refusedKind(x.delta));
    const blockCreature = (d) => {
        refusedCreatures.push(refusedKind(d));
        const ref = normText(d?.ref || '');
        if (!ref) return;
        blockedCreatures.add(ref);
        for (let i = 1; i <= Math.min(12, d.count || 1); i++) blockedCreatures.add(`${ref} ${i}`);
    };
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
    // .281 GR1 (ENT-358): what a purchase booked in this reply handed him (bookPurchase, the one booking boundary) came
    // to him by that purchase, never by a TAKE: no USE waiting for a TAKE uses it, and it is no arrival of his TAKE
    const boughtIds = new Set();
    const buyEmit = (e) => {
        if (e.t === 'object.moved' && e.d.to?.entity === 'pc') boughtIds.add(e.d.split || e.d.id);
        if (e.t === 'object.created' && e.d.object.holder?.entity === 'pc') boughtIds.add(e.d.object.id);
        emit(e);
    };
    const boughtNames = new Set(); // a refused object.new's name: its object.move {new: name} goes with it
    const claimedSources = new Map(); // an identified find awaiting its physical obstacle in this reply
    const deferred = []; // the hand-overs waiting for the offer of this answer that his purchase decision may take
    const purchaseOf = (name, from, units) => bought.find((g) => g.left > 0 && g.seller === from && g.left === units && sameGoods(name, g.what)) || null;
    const awaitsPurchase = (name, from, units, seq) => cPath
        && s.decisions.some((x) => x.kind === 'purchase' && (x.max_cp !== null || x.any_price) && x.at === s.scene.at && (!x.seller || x.seller === from) && sameWant(x.what, name))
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
    const returnedFoes = new Set(); // the existing occupants admitted on this visit
    const namedHere = new Set(); // Patch 4: the creatures an entry of this answer named (new, returning or named again)
    const cap = s.encounter ? content.rules.time.combat_cap_min : auth.timeCap ?? content.rules.time.default_cap_min;
    // Prototype C (auth.c): the minutes the engine already booked for this turn's activities count as used; the
    // extractor's time for the same span is not booked again (its minutes cover the booked ones first)
    const booked = auth.c ? auth.booked_min || 0 : 0;
    let bookedLeft = booked;
    let timeUsed = booked;
    let travelMinutes = 0;
    let lastRoadLeg = null;
    let pendingRoadTime = [];
    const actions = (outcome.resolutions || []).filter(r => ['resolved','authorized'].includes(r.status));
    const activities = actions.filter(r => r.type === 'activity');
    const roadSpan = d => d.during === 'travel' || (d.during == null && !activities.length && !booked);
    // Older reports may consistently give the duration just after each arrival.
    // Recognize that unambiguous ordering as well as the current time-then-arrive format.
    const legSteps = steps.map(({d}) => d).filter(d => d.type === 'arrive' || (d.type === 'time' && roadSpan(d)));
    const reportedArrivals = legSteps.filter(d => d.type === 'arrive');
    const timeAfterArrival = reportedArrivals.length > 1 && legSteps.length === 2 * reportedArrivals.length
        && legSteps.every((d,i) => d.type === (i % 2 ? 'time' : 'arrive'));
    const journeyTime = explicitTravel && !s.encounter && (auth.gos || []).length > 0;
    function bookRoadTime(minutes, travellers) {
        if (!minutes) return;
        const owner = step;
        step = {kind:'engine'};
        emit({ t:'time.advanced', d:{ minutes, why:'travel', travellers } });
        for (const who of travellers) {
            const recovery = travelManaEvent(s,content,minutes,who);
            if (recovery) emit(recovery);
        }
        step = owner;
        travelMinutes += minutes;
        timeUsed += minutes;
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
    let separateDestination = null;
    let stealthAt = null; // actual voluntary arrival of this GO, never a forced relocation
    // Fachplan Reise/Ort/Szene §6.1 B (E1): the local step whose arrival is being booked; its followers go with him
    // (bookArrival). localBooked: the place a local step's arrival was booked at (no minimum travel time, §4.7; a
    // sneaking approach's check there)
    let localRoute = null;
    let localBooked = null;
    let arrivedHall = null;
    let sceneEpoch = 0;
    const deskVisits = new Map();
    const endpoints = reportedEndpoints(answer, state, content, invalid);
    // Fachplan Reise/Ort/Szene §4.2 (E2, R2/P2): the way (GO step) each arrival belongs to, from evidence only
    // (movement.js stepEvidence); per arrival its window of ways. An arrival several ways of the window take stands only
    // when every one of them takes it, and credits none of them (no goal, receipt or condition; whom not every one brings
    // stays, named in the turn end)
    const evidence = explicitTravel ? stepEvidence(state, content, answer, stepsOf(state, auth.gos), endpoints) : new Map();
    let arrivalWindow = null, arrivalAmbiguous = null, lastWay = -1, uncreditedAt = null;
    const ambiguousWays = new Set();
    const droppedWith = [];
    const ambiguousArrivals = [];
    const missingArrival = explicitTravel && !reportedArrivals.length &&
        (auth.gos || []).some(g => expected[g.seq]?.arrived === true);
    const implicitGap = unreportedWays(auth.gos || [], evidence);
    const visits = new Map(); // arrival sequence → scene epoch actually reached, even if a passenger was refused
    const reachedGoals = new Map(); // GO seq → actual accepted place
    const deniedPresence = new Set();
    const arrivals = new Set();
    const arrivalManner = () => {
        const reached = g => (g.to && arrivals.has(g.to)) || (g.intent && s.intents[g.intent]?.status === 'done')
            || (!g.to && g.newName && arrivals.has(placeIdentity(s, { new: { name: g.newName, kind: 'site' } })));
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
        const r = resolveRef(s, content, ref, { scope: d.scope ?? null, evidence: d.evidence ?? null, prose, groups, refs, single: mapRef });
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
    // GPT-K-01 (K1, replaces c.6.6's reply-wide set): who does not see him when a visit ends. A pending engine stealth check
    // at its actual place holds everyone there until it settles. Who walks off is held by an unaware report of the same stay
    // (the rest of this stay's steps, up to his next arrival), so their order there does not decide; an awareness the
    // engine refuses (a wary observer) holds no one, nor does a report of another stay or another place.
    let stealthSettled = false;
    const wary = (who) => { const w = s.entities[who]?.wary; return !!w && s.clock.minute - (w.minute ?? 0) < (content.rules.combat?.wary_min ?? 360); };
    const seeing = (leaving = null) => {
        const unaware = new Set(!stealthSettled && stealthGo && stealthAt === s.scene.at ? s.scene.present : []);
        if (leaving && !wary(leaving)) for (const row of steps.slice(cursor + 1)) {
            if (row.d?.type === 'arrive' || row.arrival) break;
            if (row.d?.type !== 'aware' || row.d.level !== 'unaware' || !allowed.has(row.d)) continue;
            const ids = resolveRef(s, content, row.d.who, { scope: row.d.scope ?? null, evidence: row.d.evidence ?? null, prose, groups, refs, single: mapRef }).ids;
            if (ids.includes(leaving)) { unaware.add(leaving); break; }
        }
        return { unaware };
    };
    // the World Envelope at this step (docs/ARCHITECTURE_GEN35.md §2.3): may this actor turn on Alaric of its own accord?
    const envelopeAllows = (id, d) => {
        if (typeof id !== 'string' || !s.entities[id] || !['npc', 'creature'].includes(s.entities[id].kind)) { grant('envelope.fight'); return true; } // the V3 rules refuse unknown attackers
        // PULSE package A (src/v4/pulse.js, plan §6 A): in a turn PULSE governs, nobody the reply brings in turns on him
        // unless the turn's window is open for DANGER (then one group) - on a leg as anywhere else. First the contact he
        // actively sought this turn (an authorized GO or a successful search, §5.8), at the place he actually reached:
        // it follows the envelope as ever, before any road or window rule. Whoever was there before is not touched.
        if (pulse?.governs && (bornHere.has(id) || pulseArrivedNpcs.has(id)) && !s.encounter && !aheadBorn.has(id)) {
            const reached = (pulse.sought_at || []).filter(x => lineage(s, s.scene.at).includes(x.at) && (x.search != null
                ? conditionals.some(k => k.kind === 'search' && k.seq === x.search && k.done) : reachedGoals.has(String(x.go))));
            if (!soughtMatch(s, content, [...(pulse.sought || []), ...(pulse.hunts || []), ...reached], id)) {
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
        const all = String(prose || ''), at = all.indexOf(String(d.evidence));
        const parts = all.split(/(?<=[.!?])\s+/);
        let pos = 0, k = -1;
        for (let i = 0; i < parts.length; i++) { if (at >= pos && at < pos + parts[i].length + 1) { k = i; break; } pos += parts[i].length + 1; }
        const around = (k < 0 ? deed : parts.slice(Math.max(0, k - 1), k + 2).join(' ')).replace(/’/g, "'");
        // the others here: an attack of theirs on one of them is no attack on him (his side excepted)
        const others = s.scene.present.filter((x) => x !== who && x !== 'pc' && !side.includes(x)).flatMap((x) => [s.entities[x]?.name, sceneHandle(s, content, x)]).filter(Boolean);
        const attacks = labels.length > 0 && attackCommitted(around, null, labels, others);
        if (d.kind === 'hostile' && !attacks)
            return `${entityLabel(s, who)}: the evidence shows no attack of theirs (a look, a word, a threat or a raised weapon is no hostile deed that may open violence)`;
        const fightsForHim = labels.length > 0 && attackCommitted(around, null, labels, []) && !/\b(?:at|on|into|toward|towards)\s+(?:alaric|him)\b/i.test(around);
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
    const v3 = (report, d, foundBody = false) => {
        calls += 1;
        const r = reportToEvents(report, s, content, { msg, prose, foundBody, idTag: `d${d?.seq ?? 0}${calls > 1 ? `_${calls}` : ''}` });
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
    const newEntity = (d, kind, { slot = null, sightAt = null } = {}) => {
        // Patch 8 (src/v4/living.js): a creature of an encounter the engine placed ahead is that encounter, its slot of
        // this cycle (its ref, else its kind where he went on); one of a slot already resolved (the boss he killed) is
        // not brought back by the story
        // 4.3.0-c.6.6.24 (livetest 21.10.2026: "restless skeleton" on the rat body plan, Bite and pelts): a species the
        // content names by one of its body plan's own words ("skeleton") is that body plan, whatever anchor came with it,
        // unless the given anchor's words name the species too
        // Package C (.132): on the planner path every new creature states its population (or independent) and its life
        // stage; World validates them at the place of the event (a remote sighting: the place its scene names, else
        // none) by the parser's rule, after the one repair the parser could ask for. A creature whose statement is
        // still invalid is not booked, and neither is anything said under its ref later in this reply
        let contract = null;
        if (kind === 'creature' && cPath && rulesetOf(s) >= 2) {
            const named = d.scene != null && d.scene !== 'here' ? placeKey(s, d.scene, content) : null;
            const at = d.present === false ? (s.places[named] ? named : null) : s.scene.at;
            contract = creatureContract(s, content, at, d);
            if (contract.why) {
                reject(d, 'population', contract.why);
                blockCreature(d);
                const fix = `The ${d.species || d.ref} of the last reply ${(d.count || 1) > 1 ? 'were' : 'was'} not booked: the engine could not tell which population ${(d.count || 1) > 1 ? 'they belong' : 'it belongs'} to or how old ${(d.count || 1) > 1 ? 'they are' : 'it is'}. Nothing of ${(d.count || 1) > 1 ? 'them' : 'it'} acts, attacks or can be fought until the story establishes ${(d.count || 1) > 1 ? 'them' : 'it'} again.`;
                if (!corrections.includes(fix)) corrections.push(fix);
                return [];
            }
            const anchor = contract.anchor ? content.anchors.get(contract.anchor) : speciesAnchor(content, d.species, d.anchor);
            if (anchor) d = { ...d, anchor: anchor.id };
        } else if (kind === 'creature' && d.species) {
            const population = !trueDungeonOf(s, s.scene.at) && d.present !== false
                ? populationAt(s, s.scene.at, d, content, { matchAnchor: false }) : null;
            const anchor = population ? content.anchors.get(population.population.anchor) : speciesAnchor(content, d.species, d.anchor);
            if (anchor) d = { ...d, anchor: anchor.id };
        } else if (kind === 'creature' && d.species) {
            const named = anchorFor(content, d.species);
            const given = content.anchors.get(d.anchor);
            // Patch 8: the more specific name decides ("goblin shaman" is the caster, not the goblin its words also name)
            const said = (a) => Math.max(0, ...a.aliases.filter((x) => anchorFor({ anchorAliases: [[normText(x), a.id]], anchors: content.anchors }, d.species)).map((x) => normText(x).length));
            const fits = given && named && said(given) >= said(named);
            if (named && named.id !== d.anchor && !fits) d = { ...d, anchor: named.id };
        }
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
                blockCreature(d);
                const fix = `${dead.slot.name ? dead.slot.name : `The ${dead.slot.species}s`} of level ${dead.floor} ${dead.slot.count > 1 ? 'are' : 'is'} defeated (the engine's); nothing takes ${dead.slot.count > 1 ? 'their' : 'its'} place until the Dungeon renews.`;
                if (!corrections.includes(fix)) corrections.push(fix);
                return [];
            }
            hit = slotForNew(s, content, d, s.scene.at, prose, returnedFoes);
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
                if (s.scene.present.includes(id)) {
                    if (returnedFoes.has(id) && d.band && d.band !== s.scene.positions[id]?.band)
                        emit({ t: 'scene.position', d: { id, band: d.band } });
                    return true;
                }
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
                blockCreature(d);
                const fix = `The ${d.species || d.ref} of the last reply is no foe here: in ${name} only the engine adds foes (its DUNGEON lines). It is not there as one: nothing of it acts, attacks or can be fought. Its imagined keys add no gate requirement; use the existing Dungeon seal and booked objects.`;
                if (!corrections.includes(fix)) corrections.push(fix);
                return [];
            }
        }
        if (hit) d = { ...d, ref: hit.slot.ref, species: hit.slot.species, anchor: hit.slot.anchor, count: hit.slot.count, stronger: null, more: true };
        // A large group of skittish animals (their body-plan's temperament: a flock, a herd, a flight of birds) that nobody
        // set on Alaric is the scene's background, one fact, not a dozen combat profiles (live 30.09.2026: twelve penned
        // sheep). A pack of aggressive, defensive or cautious creatures stays individual, whatever its size, and so do
        // the animals an active contract is to attack or defeat (the rats of a cellar job); one animal singled out later
        // is a creature.new of its own.
        const anchor = kind === 'creature' ? content.anchors.get(d.anchor) : null;
        // 4.3.0-c.6.6.24: on the planner path a background group is one the reply shows as no foe (threat: false), not one
        // of a "skittish" body plan
        const background = cPath ? d.threat === false : anchor?.temperament === 'skittish';
        if (background && d.count > 4 && !hunted(d, anchor) && !s.encounter && !hostileRefs.has(normText(d.ref))) {
            setFactEvents(s, { s: s.scene.at, p: 'background_fauna', o: `${d.count} ${d.species}`, source: { kind: 'narration', msg }, importance: 0.3 }).forEach(emit);
            return [];
        }
        // One animal of a kind that left this area alive, and no other of its kind: the story shows it coming back, not
        // a second one (live 30.09.2026 14:56: the big bog strider withdrew into the reeds and returned as "Bog
        // Strider D" while the first stayed alive in the state). Two or more such animals stay a question for the story.
        // Patch 5 (review of c.6.6.13): "this area" is the very place it was left at (entity.left), never the settlement or
        // realm it shares with another place (the wolf of one cave is not the wolf of the next cave in Duskreach); at a
        // place of its own it is still there later (Patch 4: the quarry wolf after hours), on the open road only nearby
        const leftHere = (e) => e.kind === 'creature' && statusOf(s, e.id) !== 'dead' && !e.expired && !s.scene.present.includes(e.id) && e.left?.at === s.scene.at
            && (s.places[s.scene.at]?.kind === 'realm' ? nearby(e) : true);
        // Patch 6 (the Patch 5 edge): "another one" (more true) is never the one he left here
        if (kind === 'creature' && (d.count || 1) === 1 && d.present !== false && d.more !== true) {
            const same = Object.values(s.entities).filter((e) => leftHere(e)
                && normText(e.species || '') === normText(d.species || '') && (e.anchor || e.profile?.anchor) === d.anchor);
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
        const count = kind === 'creature' ? Math.max(1, Math.min(12, d.count || 1)) : 1;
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
            blockCreature(d);
            const correction = `The engine holds ${here.map((id) => sceneHandle(s, content, id)).join(', ')} here; the ${count > 1 ? `${count} ` : ''}${d.species} of the last reply ${count > 1 ? 'were' : 'was'} not added: it could not tell ${which}. If others came, the story shows them arriving; if not, it names those here.`;
            if (!corrections.includes(correction)) corrections.push(correction);
            return [];
        }
        // Patch 5: none of this kind here, but a group of it he left at this very place a short while ago (nearby): the
        // story showing that kind here again means them, hurt as they were, never unhurt copies; only those beyond them
        // are new. Fewer than they are, or two groups of them: which is the story's to say, nothing is picked
        const back = kind === 'creature' && !here.length && d.present !== false && d.more !== true && !(s.encounter && hostileRefs.has(normText(d.ref)))
            ? Object.values(s.entities).filter((e) => nearby(e) && anchorOf(e) === d.anchor && normText(e.species || '') === normText(d.species || '')).map((e) => e.id) : [];
        if (back.length && (count < back.length || new Set(back.map((id) => s.entities[id].group || id)).size > 1)) {
            reject(d, 'group_unclear', `${count} ${d.species}: ${back.length} of this kind were left here a short while ago; the reply does not say which`);
            blockCreature(d);
            const correction = `${back.map((id) => sceneHandle(s, content, id)).join(', ')} ${back.length > 1 ? 'were' : 'was'} left here a short while ago; the ${count > 1 ? `${count} ` : ''}${d.species} of the last reply ${count > 1 ? 'were' : 'was'} not added: the engine could not tell which of them ${count > 1 ? 'they are' : 'it is'}. If the story shows them again, it shows all of them; if others came, they are others.`;
            if (!corrections.includes(correction)) corrections.push(correction);
            return [];
        }
        const pool = own.length ? (d.more === true ? [] : own) : here.length ? (d.more === false ? here : []) : back;
        const again = d.stronger === true && !pool.some((id) => s.entities[id].variation === 'strong') ? [] : pool.slice(0, count);
        // .277 (User21 R2-06): one group may stand spread over the bands (the ghoul on the spoil-heap at SHORT, the one in the
        // trench at MEDIUM): bands gives each individual's own distance, in order (one per individual, else all at band)
        const spread = kind === 'creature' && Array.isArray(d.bands) && d.bands.length === count && count > 1
            && d.bands.every((b) => ['ENGAGED', 'SHORT', 'MEDIUM', 'LONG'].includes(b)) ? d.bands : null;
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
            entries.push(kind === 'npc'
                ? { ref, kind: 'npc', name: d.name || undefined, anonymous: !d.name, desc: [...(d.role ? [d.role] : []), ...(d.desc || [])], traits: (d.desc || []).join(', '), band: d.band || undefined, ...(d.newcomer ? { newcomer: true } : {}) }
                : { ref, present: d.present !== false, kind: 'creature', name: undefined, species: d.species, anchor: d.anchor, desc: sightAt ? [d.desc[i-1]] : spread && d.desc?.length === count ? [d.desc[i - 1]] : d.desc || [], band: bandOf(i) });
        }
        const joins = kind === 'creature' && d.present !== false && s.encounter && hostileRefs.has(normText(d.ref));
        if (joins) grant('envelope.fight'); // introduced by this reply: an ambush or a reinforcement is the world's move
        const r = entries.length ? v3({ new: entries, ...(joins ? { combat: entries.map((e) => ({ by: e.ref })) } : {}) }, d) : { events: [], accepted: [] };
        if (joins) joinedByNew.add(normText(d.ref));
        const created = r.events.filter((e) => e.t === 'entity.created').map((e) => e.d.entity.id).filter((id) => !before.has(id));
        if (d.present !== false) for (const id of created) bornHere.add(id);
        if (d.present !== false) comesUnseen(d, created);
        const known = r.accepted.map((a) => /^known (\S+) \(not duplicated\)$/.exec(a)?.[1]).filter(Boolean);
        const ids = [...again, ...created, ...known];
        // Package C: the validated membership and life stage, fixed with the individual and independent of its level
        if (contract && d.individual_rank && !contract.population && d.count === 1 && contract.life_stage === 'adult'
            && !hit && !trueDungeonOf(s, s.scene.at) && d.population === 'independent') {
            const band = content.rules.ranks.bands.find(b => b.rank === d.individual_rank);
            if (band) for (const id of created) {
                const level = encounterHumanLevel({level:band}, null, `${s.rng.seed}|${id}`);
                emit({t:'entity.updated', d:{id, set:{level}}});
            }
        }
        if (contract) for (const id of created) emit({ t: 'entity.updated', d: { id, set: { life_stage: contract.life_stage || 'adult', ...(contract.population ? { population_at: contract.population } : {}) } } });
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
        // final review of Patch 7.1: the knot they stand in only when the reply shows them packed close (cluster); a group
        // brought in together is one group, not one knot (src/v4/scene_handles.js clusterOf); "apart" is none (src/delta.js)
        // a group spread over the bands stands in no knot (.277 R2-06)
        const knot = typeof d.cluster === 'string' && d.cluster.trim() && !(spread && new Set(spread).size > 1) ? d.cluster : null;
        if (knot) {
            const placed = ids.filter((id) => s.scene.present.includes(id) && s.scene.positions?.[id] && !s.encounter?.combatants?.[id]);
            if (placed.length) v3({ position: placed.map((who) => ({ who, band: s.scene.positions[who].band, cover: s.scene.positions[who].cover || undefined, cluster: knot })) }, d);
        }
        // the group's ref in this reply (a hostile after it) is the whole group here, its newcomers with it
        if (own.length) groups.set(normText(d.ref), s.scene.present.filter((id) => s.entities[id]?.group === group && statusOf(s, id) !== 'dead'));
        if (ids.length) refs.set(normText(d.ref), ids[0]);
        // Scene relevance is ephemeral; an important person is not automatically an enemy.
        // The NPC identity persists, but relevance and explicit threat expire when the scene ends.
        if (cPath && kind === 'npc' && d.present !== false && d.relevant === true) {
            for (const id of ids) emit({ t: 'scene.tactical', d: { id, relevant: true, threat: d.threat === true } });
        }
        if (d.name && ids.length) refs.set(normText(d.name), ids[0]);
        if (count > 1 && !own.length) groups.set(normText(d.ref), ids);
        // who the person is shows on their card (occupation), as text: the V3 fact rule would read "Guild clerk" as a
        // reference to the clerk himself
        if (kind === 'npc' && d.role && created.length && !truth(s, created[0], 'occupation').length) occupation(created[0], d.role);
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

    // New C reports move only through explicit arrive deltas.
    // Historical non-C/Ruleset-1 reports retain their previous Expected interpretation.
    const explicitArrival = fw.accept.some((d) => d.type === 'arrive');
    const implicitArrivals = [];
    if (!explicitTravel && !explicitArrival && !s.encounter) {
        let onWay = false; // review of Hotfix 7.2.1: after a leg he reached, one he did not reach ends the way
        for (const [k, type] of Object.entries(outcome.expected_keys || {}).sort((a, b) => Number(a[0]) - Number(b[0]))) {
            if (type !== 'go') continue;
            const e = expected[k];
            if (!e || e.arrived !== true) { if (onWay) break; continue; }
            onWay = true;
            implicitArrivals.push({k, e});
        }
    }
    const applyExpected = () => {
        const next = implicitArrivals.shift();
        if (!next) return;
        const previousStep = step;
        step = { kind: 'engine' };
        const { k, e } = next;
        const go = (auth.gos || []).find((g) => String(g.seq) === String(k));
        const at = viaStop(arrivalPlace(reportedTarget(s, auth, expected, e.at, k, sceneOf()) || e.at || go?.to || null));
        if (!at.error && at.id !== s.scene.at && !wayRefused(at.id, { seq: Number(k), type: 'expected' })) {
            const party = companions(e.with, { seq: Number(k), type: 'expected' });
            perceive();
            arriveThrough(at.id, party);
            travel.push({ seq: 0, ok: true });
        }
        step = previousStep;
    };
    const hasEarlierScene = !explicitArrival && (answer.deltas || []).some(d => localSceneDelta(d) && d.scene != null && sceneMatches(d.scene));
    if (!hasEarlierScene) while (implicitArrivals.length) applyExpected();

    // Prototype C: an unfinished GO can take hours without reaching where it was going: the extractor rightly reports no
    // arrival at a lighthouse only seen from the road, yet Alaric is no longer in the Guild hall he set off from (live
    // 10.10.2026). 4.3.0-c.6.6.2: where he is instead is the smallest existing place that holds the way: the realm's
    // road when he set off for a known place outside his settlement, on an established journey or for hours toward
    // somewhere new; his settlement, out of the building, when he spent the time looking for something in it ("look for
    // an inn"). Whoever travels with him (the story's answer, the journey's companion) comes along; no waypoint is made.
    // 4.3.0-c.6.6.3: decided from the answer before its deltas, so whom he meets on the road is met on the road, not
    // remembered at the shop he left (live 11.10.2026: the Reed Flats boy "first saw him at Chandler's Row")
    const narrated = fw.accept.filter((d) => d.type === 'time').reduce((n, d) => n + (Number(d.minutes) || 0), 0);
    const roadMinutes = Math.min(Math.max(0, narrated - booked), Math.max(0, cap - booked));
    const arrivesAnyway = explicitArrival || Object.entries(outcome.expected_keys || {}).some(([k, type]) => type === 'go' && expected[k]?.arrived === true);
    let transit = null;
    // §3.5/2 rule 1: the place a reported arrival of his ways in this reply booked him at (never the engine's own points)
    let toldAt = null;
    // Patch 7: inside a dungeon he is where he was until the story has him arrive somewhere (no road to put him on)
    if (!explicitTravel && cPath && !arrivesAnyway && !s.encounter && !dungeonOf(s, startAt) && auth.timeCap > content.rules.time.default_cap_min
        && roadMinutes >= content.rules.time.engine_clock.go_min_elsewhere
        && (auth.gos || []).length > 0 && s.scene.at === startAt) {
        const destination = (auth.gos || []).at(-1);
        const home = settlementOf(s, startAt);
        const realm = s.places[startAt]?.realm || s.places[s.scene.location]?.realm;
        const far = destination.to ? !sameSettlement(s, startAt, destination.to)
            : !!destination.journey || !home || roadMinutes > content.rules.time.default_cap_min;
        const via = far ? (s.places[realm]?.kind === 'realm' ? realm : null) : destination.to ? null : home;
        // Patch 5: a further leg on the road he is already on moves on as well (diagnosis of Patch 5: the two wolves he
        // left standing, and the two he killed, were still around him four hours of walking later); whoever travels with
        // him comes along, the rest stays where it was
        const further = far && via === startAt && s.places[startAt]?.kind === 'realm';
        if (via && (via !== startAt || further)) {
            const said = expected[String(destination.seq)]?.with;
            const party = [...new Set([...(destination.with || []), ...(Array.isArray(said) ? said.map(idOf) : [])])]
                .filter((id) => id && id !== 'pc' && s.scene.present.includes(id) && s.entities[id]?.status !== 'dead');
            perceive();
            bookArrival(via, party);
            transit = via;
            if (far) emit({ t: 'scene.moved', d: { place: `On the way to ${destination.journey || destination.name || destination.newName || 'the destination'}` } });
            // Patch 5: he set off for somewhere new and unnamed and is out on the road without having found it: what he
            // went to find is his goal now, a journey he can go on with (src/v4/intents.js seek), never a place yet
            if (far && destination.newName && !destination.to && !destination.journey && !destination.intent) {
                const quote = (outcome.resolutions || []).find((r) => r.seq === destination.seq)?.quote || null;
                setIntentEvents(s, { goal: `find ${destination.newName}`, seek: destination.newName, quote, why: 'he set off to find it' }).events.forEach(emit);
            }
        }
    }
    // Build .181 (P2-2, batch 12./13.11.2026 Rogue T32/T36, Mage T44): the one stop the engine itself orders on a
    // ruleset-2 journey. .101 moves him only at an explicit arrive, and a missing arrive alone still moves nobody. But
    // an OPEN PULSE window on a leg he was authorized to take tells the story "It is a real stop short of <there>"
    // (pulse.js lineFor): when the reply then reports no arrive at all and no arrival of any GO, he is on the road of
    // the land he set out in (its realm, the existing place an explicit report would name). The stop is booked in story
    // order: what the reply puts expressly at the place he set out from happened before he left; the first local step
    // of anywhere else (here, the road) is on the road, so whom he meets there is met there and not at the hall he
    // left; with no such step, at the end of the deltas. Who travels with him comes along (the GO's journey charge, the
    // extractor's expected.<seq>.with), the rest stays where it was. Never his destination: no arrival, no travel time,
    // no goal, delivery or turn-in at the stop (transit). A closed window, a scene or pause window, no authorized GO, a
    // fight, a reported arrive or a start on the realm's road itself keep .180's handling.
    // A pause on a local leg remains at its last confirmed place; a local lane never becomes the realm road.
    // .280 (Fable F3, V4): the window belongs to its own leg: the step PULSE halted (go.halt), else the first step of the
    // message out on the land; it begins where the step before it ended (a local step into the Guild hall first, then
    // the leg). Window, start, stop and the point on the way are all read from that one leg
    // .281 (GPT-280-01, Fable V4/W7, ENT-311/313): that leg is one value, derived once for this reply: its step (go), where
    // it begins (start), its target (to) and the name the road is told by (toward), the extractor's "with" of that step,
    // and its PULSE window (the realm road; halt or passing event) with what is still to book (pending) and where it was
    // booked (booked). The group, the halt, the point on the way and its evidence, the arrival at the stop, the
    // correction, the diagnosis and the goal to go on with read this value, never the message's last step or the
    // "with" of every step. .281 Etappe 3 (ENT-349): the way order inside a Dungeon (its sections, encounters and traps)
    // is decided once by the GO handler; its first real stop is carried on that step (go.stop, as a trap's since D9) and
    // read here by viaStop, the same for a step inside the Dungeon and for the way out of it before this leg.
    const goSteps = (auth.gos || []).length ? stepsOf(s, auth.gos) : [];
    const startOf = (i) => (i > 0 && typeof auth.gos[i - 1]?.to === 'string' && s.places[auth.gos[i - 1].to] ? auth.gos[i - 1].to : startAt);
    // .282 K8 (GPT-281-E2-03): whether the step before step i is told as reached in this reply (its expected arrival, or an
    // arrival there): only then is the leg's start a place he stood at; else no halt group and no point on the way of it
    const startReached = (i) => i <= 0 || startOf(i) === startAt || expected[String(auth.gos[i - 1]?.seq)]?.arrived === true
        || (answer.deltas || []).some((x) => x?.type === 'arrive' && typeof x.at === 'string' && samePlace(s, x.at, startOf(i), content));
    const outOnLand = (g, i) => !['local', 'within'].includes(g.mode) && !(dungeonOf(s, startOf(i)) && dungeonOf(s, startOf(i)) === g.enter?.dungeon);
    leg = (() => {
        const halted = goSteps.findIndex((g) => g.halt === 'road');
        // .281 GR1 (ENT-311): the step whose window PULSE decided (auth.pulse.leg); a record without it (before .281) keeps
        // the first step out on the land. Until then a step before it that claimed no window (wild place to wild place)
        // was taken for the leg: its point on the way, its target and its group instead of those of the leg PULSE decided
        const decided = pulse?.exposure === 'travel' && Number.isInteger(pulse.leg) ? (auth.gos || []).findIndex((g) => (g.seq ?? 0) === pulse.leg) : -1;
        const index = halted >= 0 ? halted : decided >= 0 ? decided : goSteps.findIndex(outOnLand);
        const go = index >= 0 ? auth.gos[index] : null;
        const start = index >= 0 ? startOf(index) : startAt;
        // .278 B1 (1A, U1, ENT-57/134, GPT-B-01/02): the window of the leg is a HALT (pulse.halt: a real danger or a
        // blocking obstacle) or a PASSING event (pulse.passing). A halt stops him on the road however the reply goes on: an
        // arrival beyond it is refused ('road_halt', as a trap's stop, D9). A passing event happens at a point on the way,
        // booked before the first step the reply tells there, and the arrival at the target stays his to make in the same
        // reply. A record from before .278 (no halt field) keeps .181: every open travel window is a stop when no arrival
        // is reported.
        const travelWindow = explicitTravel && pulse?.exposure === 'travel' && pulse.open === true;
        // A PULSE stop on a local trip belongs to the town shared by its endpoints. No
        // new window is rolled. Passage, Dungeon steps and a claimed arrival keep their own rules.
        const town = travelWindow && go?.mode === 'local' && go.halt === 'road'
            && pulse.halt === true && pulse.leg === go.seq && expected[String(go.seq)]?.arrived === false
            && !dungeonOf(s, start) && !dungeonOf(s, go.to) && sameSettlement(s, start, go.to)
            ? settlementOf(s, start) : null;
        const origin = town && scopeOf(s, content, start);
        const staysInside = origin?.kind === 'building' && lineage(s, go.to).includes(origin.id);
        const localTown = town && !staysInside && !thresholdBar(s, content, start, town) ? town : null;
        const window = localTown || (index >= 0 && outOnLand(goSteps[index], index) && travelWindow ? realmOf(s, start) : null);
        const usable = !!window && window !== start && (!!localTown || s.places[window]?.kind === 'realm') && !auth.gos.some((g) => g.to === window);
        const said = go ? expected[String(go.seq)]?.with : null;
        return {
            index, go, seq: go?.seq ?? 0, start, to: go?.to ?? null,
            toward: go ? go.journey || go.name || go.newName || 'the destination' : null,
            with: Array.isArray(said) ? said : [],
            halted: go?.halt === 'road', window, localTown, usable, halt: !!window && pulse.halt === true,
            pending: { stop: false, passing: false },
            booked: { stop: null, passing: null }, // the place the halt stopped him at; the point the passing event happened at
        };
    })();
    // an arrival the reply reports at the leg's start, by a step before the leg, is not the leg's arrival
    const legBefore = (seq) => leg.index > 0 && (answer.deltas || []).some((x) => x?.type === 'arrive' && (x.seq ?? 0) === seq && typeof x.at === 'string' && samePlace(s, x.at, leg.start, content));
    leg.pending.stop = !!leg.window && leg.usable && startReached(leg.index) && (leg.halt || (pulse.halt === undefined && !invalid.some(x => x.delta?.type === 'arrive') && !(answer.deltas || []).some((d) => d?.type === 'arrive') && !arrivesAnyway));
    leg.pending.passing = leg.usable && startReached(leg.index) && pulse.passing === true;
    const presentAtStart = new Set(s.scene.present);
    const atStart = (d) => { const at = (d.type === 'person.new' ? d.at : null) ?? d.scene ?? globalScene; return at != null && at !== 'here' && (samePlace(s, at, startAt, content) || samePlace(s, at, leg.start, content)); };
    // .270 (G2, main: recherche/AVERETH_G2G3_SZENENAUTORITAET_ENTSCHEIDUNG.md): the stop the engine reserved for an open
    // travel PULSE window (.181) is the place the first local step of the reply off the start names for it, when that
    // place is out on the land of the road: a known place the movement proof (.190 allowedArrival) lets this step end at
    // short of its target, or a new site or wild place in that realm. Created only then; anything else (no place named,
    // a place in a town, a Dungeon or a room, the target itself, an unknown id) keeps .181's stop on the realm road. The
    // reply's later steps told at that reference are at that stop.
    const stopPlaceFor = (ref, arrival) => {
        const road = leg.window;
        if (!cPath || ref == null || ref === 'here') return road;
        if (leg.localTown) {
            // The town is the coarse stop. Give a reported open midpoint its own identity only
            // when the arrival quotes the reply and the reference names a new place on this leg.
            // A broad realm parent supplies no authority to leave town (CM-285 T57).
            const n = ref?.new;
            if (!n || !arrival?.open || arrival.forced_by || (arrival.step != null && arrival.step !== leg.seq)
                || (arrival.step == null && goSteps.length !== 1) || !['site', 'wilderness'].includes(n.kind)
                || (n.parent != null && n.parent !== road && n.parent !== realmOf(s, road))
                || findQuote(prose, arrival.evidence).state !== 'found'
                || placeIdentity(s, ref, content) || !resolvePlaceRef(s, { new: n.name }, { from: leg.start }).new) return road;
            const at = place({ new: { name: n.name, kind: 'site', parent: road } });
            if (!at.id) return road;
            stopAlias = { key: JSON.stringify(ref), id: at.id };
            return at.id;
        }
        const open = (id) => id && id !== leg.to && id !== startAt && id !== leg.start && !isRoom(s, id) && !dungeonOf(s, id) && !settlementOf(s, id) && realmOf(s, id) === road;
        let id = null;
        if (typeof ref === 'string') {
            id = s.places[ref] && open(ref) && !allowedArrival(s, goSteps, ref) ? ref : null;
        } else if (ref?.new && typeof ref.new === 'object' && ['site', 'wilderness'].includes(ref.new.kind)
            && (ref.new.parent == null ? road : placeIdentity(s, ref.new.parent, content)) === road) {
            const n = { ...ref.new, parent: road };
            const known = placeIdentity(s, { new: n }, content);
            if (known) id = open(known) ? known : null;
            else { const p = place({ new: n }); id = !p.error && open(p.id) ? p.id : null; }
        }
        if (!id) return road;
        stopAlias = { key: JSON.stringify(ref), id };
        return id;
    };
    // Fable W7: the halt and the point of a passing event are booked by one function, from the leg. Who goes with him
    // there: the charge and the "with" of the leg's own step (.181) and its followers unless he goes alone (.278; arrive
    // with the leg as its route). The pending mark is spent only where the leg begins: a step told before he got there
    // (the local step before the leg not confirmed yet) books nothing and keeps the halt for the leg; a fight drops it
    const bookLegPoint = (kind, ref = null, arrival = null) => {
        if (s.encounter) { leg.pending[kind] = false; return; }
        if (s.scene.at !== leg.start) return;
        leg.pending[kind] = false;
        if (kind === 'stop' && haltIndex === null) haltIndex = events.length; // .281 D1a: nothing latches at or after the halt
        const previousStep = step;
        step = { kind: 'engine' };
        // .286 (OPT A4; C2-s285b T147: Doret and Frike, who joined him on the way, gone at the road's halt): who joins or follows
        // him in this reply walks the road with him to the halt, as the leg's own "with" does – only one the engine's own party
        // rules take: already following him by this reply's booked decision, or whose party decision of this reply they accept
        // (partyDecision on a copy: the quoted, addressed answer to his open offer); with him at the start, not waiting or gone.
        // A raw report is no consent (GPT-OPT-03)
        const joiners = (answer?.deltas || []).filter((x) => x?.type === 'party' && ['accept', 'follow'].includes(x.act) && typeof x.who === 'string')
            .filter((x) => { const id = idOf(x.who); return id && !leg.with.includes(id) && s.entities[id]?.kind === 'npc' && state.scene.present.includes(id) && s.scene.present.includes(id)
                && statusOf(s, id) !== 'dead' && cPath && rulesetOf(s) >= 2
                && (following(s).some((m) => m.who === id) || (!s.party?.members?.[id] && !!partyDecision(clone(s), content, { ...x, who: id }, prose, id, () => {}, contractReady)?.done)); })
            .map((x) => idOf(x.who));
        const party = companions([...leg.with, ...new Set(joiners)], { seq: leg.seq, type: 'expected' }, [leg.go]);
        perceive();
        const at = stopPlaceFor(ref, arrival);
        // Only the confirmed arrival owns travel time reported for that delta.
        const localSeq = leg.localTown && stopAlias?.id === at ? arrival?.seq : null;
        bookArrival(at, party, true, leg.go, localSeq);
        transit = at;
        leg.booked[kind] = at;
        emit({ t: 'scene.moved', d: { place: `On the way to ${leg.toward}` } });
        step = previousStep;
    };
    // .278 B1 (1A, GPT-B-01): what the reply tells of the passing event is on the way only by evidence: a step told at
    // a place that is not the start, a newcomer of this reply (the window's own), a known person who was not with him at
    // the start. A farewell to someone still at the start, or a step with no place of its own, stays where it was told;
    // its position in the reply alone moves nothing
    const passingEvidence = (d) => {
        if (!localSceneDelta(d) || atStart(d)) return false;
        const at = sceneOf(d);
        // .279 (GPT-278-02): a step told at his target is there, not on the way (.281: the leg's target, not the last step's)
        if (at != null && at !== 'here') return !(typeof at === 'string' && leg.to && samePlace(s, at, leg.to, content));
        // .280 (Fable F5, ENT-309): a newcomer is placed by the report, not by words of the way: its own place (at,
        // scene: the start, the target, the road; above) decides; with none it is the window's, met on the way while he
        // has not arrived (its step comes before the leg's arrival: a step told after it is at the target). A clerk he
        // meets at the hall before he sets out is reported there (extractor rule 44)
        if (['person.new', 'creature.new'].includes(d.type)) return d.present !== false && !(d.type === 'person.new' && d.ref && presentAtStart.has(idOf(d.ref)));
        if (d.type === 'enter') { const id = idOf(d.who); return !!id && !presentAtStart.has(id); }
        return false;
    };

    // Fachplan Reise/Ort/Szene §4.2 (E1): the local step an arrival belongs to – the step it names (arrive.step), the one local
    // step of the message, else its search (a way of the message, gos, keeps its own proof)
    const localSteps = Array.isArray(auth.local) ? auth.local : [];
    const localStepOf = (d) => localStepFor({ local: localSteps }, d);
    // §4.2 (E3, review round 2): in a message that also has ways (gos), an arrival is his local reach's or entry's where the report
    // gives that step (arrive.step, rule 1) or the place realizes its anchor (rule 3) – its ends are that step's (localEnd), with
    // its anchor's binding and its receipt; every other arrival keeps the proof of the ways (movement.js localStepFor, also I5's)
    const localOf = (d) => localStepFor(auth, d);
    // R4: one new place of its own per local step, its end – a later new place of the same step not bound to an anchor
    // that could itself be its end (§3.5/1: the last allowed arrival stands; one inside, or of another area, is no end)
    const couldEnd = (x, step) => {
        const n = x.at?.new;
        if (!n || typeof n !== 'object' || ['interior', 'settlement', 'realm', 'region', 'wilderness'].includes(n.kind)) return false;
        // a place that exists already (back to the road by its name) is no new place of the step (R4: further arrivals at
        // existing places are booked as they are)
        if (n.name && resolvePlaceRef(s, { new: { name: n.name } }, { from: step.at }).existing) return false;
        const parent = typeof n.parent === 'string' && s.places[n.parent] ? n.parent : null;
        return !parent || parent === step.at || inScope(s, scopeOf(s, content, step.at), parent) || parent === scopeOf(s, content, step.at).realm;
    };
    const laterNewPlace = (d, step) => (answer.deltas || []).some((x) => x !== d && x?.type === 'arrive' && (x.seq ?? 0) > (d.seq ?? 0)
        && !String(x.forced_by || '').trim() && x.at && typeof x.at === 'object' && x.at.new && typeof x.realizes !== 'string' && localOf(x) === step && couldEnd(x, step));

    // E3 (§4.6/6): who of an arrival's companions (arrive.with) is with him to go along – the evidence a guided step needs
    const going = (d) => (Array.isArray(d?.with) ? d.with : []).map((ref) => idOf(ref)).filter((id) => id && s.scene.present.includes(id));
    // the condition is the step's (L9): met once an arrival of it carried its evidence, its later arrivals in this report stand
    // on that (the street with the prerequisite told, then the shop)
    const condMet = new Set();
    const condition = (g, d) => {
        if ((!g?.after && !g?.guide) || condMet.has(String(g.seq))) return null;
        const no = stepCondition(s, g, d, prose, going(d), (id) => entityLabel(s, id));
        if (!no) condMet.add(String(g.seq));
        return no;
    };
    // E3 (§4.6/6, review round 2): a leg whose step waits for a prerequisite or a guide is one he set out on only where an arrival
    // of that step in this report carries its evidence (stepCondition, as condition() reads it). Without it nothing of the road
    // is booked for it – no halt or passing point, in the reply's order or at its end: what the reply tells without a place of
    // its own stays where he was (§5.1), and an arrival beyond the halt meets its step's condition as any arrival (class condition)
    const legWaits = !!(leg.go?.after || leg.go?.guide) && !(answer.deltas || []).some((x) => x?.type === 'arrive' && !String(x.forced_by || '').trim()
        && (evidence.get(x)?.steps || [String(leg.seq)]).includes(String(leg.seq)) && !stepCondition(s, leg.go, x, prose, going(x), (id) => entityLabel(s, id)));
    if (legWaits) { leg.pending.stop = false; leg.pending.passing = false; }
    // the anchor a new place of a local step realizes: the one the reply names (an open anchor of the area), else the step's
    const realizing = (step, realizes, named) => {
        const open = marksOf(s, content, step.at).map((x) => x.id);
        if (typeof realizes === 'string' && open.includes(realizes)) return step.mark && step.mark !== realizes ? { other: realizes } : { id: realizes };
        const mark = boundMark(s, content, step, named);
        return mark ? { id: mark } : null;
    };
    const bodies = bodyDiscoveries(fw.accept, prose);
    const allowed = new Set(fw.accept);
    // Apply schema rejections at their place in the same chronology as World rejections.
    const rejectedSteps = invalid.slice().sort((a,b) => (a.delta?.seq || 0)-(b.delta?.seq || 0));
    function rejectThrough(seq) {
        while (rejectedSteps.length && (Number(rejectedSteps[0].delta?.seq) || 0) <= seq) {
            const {delta,why} = rejectedSteps.shift();
            reject(delta, 'schema', why);
            refusedArrival(delta);
            if (delta?.type === 'object.new' && typeof delta.name === 'string') {
                objectsNew.set(normText(delta.name),null);
                for (const [k,name] of Object.entries(auth.takeNames || {}))
                    if (normText(name) === normText(delta.name)) refusedDuplicateTake.add(k);
            }
            if (delta?.type === 'object.move' && typeof delta.object === 'string') refusedMoves.add(delta.object);
            if (delta?.type === 'person.new' && typeof delta.ref === 'string') blockedPeople.add(normText(delta.ref));
            if (delta?.type === 'creature.new' && typeof delta.ref === 'string') blockCreature(delta);
        }
    }
    for (const [index, {d, arrival, subject}] of steps.entries()) {
        cursor = index;
        rejectThrough(d.seq);
        if (!allowed.has(d)) continue;
        arrivalWindow = null; arrivalAmbiguous = null;
        const subjectRef = subject && normText(subject.ref);
        if (arrival && visits.get(arrival.seq) !== sceneEpoch) {
            reject(d, 'scene_context', 'the place of this observation was not reached');
            continue;
        }
        if (subjectRef && (!acceptedSteps.has(String(subject.seq)) || !refs.has(subjectRef))) {
            reject(d, subject.type === 'person.new' ? 'npc_continuity' : 'creature_continuity', 'the reported subject is not available here');
            continue;
        }
        let overheard = null;
        let openedPassingVisit = false;
        const nextScene = d.scene ?? globalScene;
        // .270 (G2): only someone met there or the reply's own setting names the stop's place (a rumour, a fact or a
        // sighting told with another place names none)
        // .280 (Fable F5): whom the report places at the start (at, scene) is met there before he left, halt or not
        if (leg.pending.stop && localSceneDelta(d) && !atStart(d)) bookLegPoint('stop', ['person.new', 'creature.new'].includes(d.type) || sceneOf(d) === globalScene ? sceneOf(d) : null);
        else if (leg.pending.passing && s.scene.at === leg.start && passingEvidence(d)) {
            bookLegPoint('passing', ['person.new', 'creature.new'].includes(d.type) || sceneOf(d) === globalScene || (sceneOf(d) != null && sceneOf(d) !== 'here') ? sceneOf(d) : null);
            openedPassingVisit = !!leg.booked.passing && leg.booked.passing === s.scene.at;
        }
        if (implicitArrivals.length && d.type !== 'arrive' && nextScene != null && nextScene !== 'here') {
            const next = implicitArrivals[0];
            const ref = next?.e.at || (auth.gos || []).find(g => String(g.seq) === String(next?.k))?.to;
            if (next && JSON.stringify(ref) === JSON.stringify(nextScene)) applyExpected();
        }
        step = { kind: 'delta', type: d.type, seq: d.seq ?? 0, granted: new Set() };
        // Authority is checked again at the actual story step: earlier deltas may have changed its context.
        const stepFw = firewall([d], { ...firewallContext(s, content, chronicle, excludedFoes), unprovenForced, continuation: s.scene.at === startAt ? continuation?.delta : null });
        if (!stepFw.accept.length) {
            for (const x of stepFw.reject) { reject(x.delta, x.rule, x.why); refusedArrival(x.delta); if (x.delta?.type === 'creature.new') blockCreature(x.delta); }
            for (const x of stepFw.corrections.map((c) => (c === STAY && ownWay ? stayFix(null) : c))) if (!corrections.includes(x)) corrections.push(x);
            continue;
        }
        const claim = ['quest.detail', 'quest.progress', 'quest.ready', 'quest.close'].includes(d.type) ? questRef(d.quest) : null;
        if (!privateQuestsOf(s) && (d.type === 'quest.offer' || (claim && !questVisible(s, claim)))) {
            reject(d, 'private_quests_disabled', 'NPC help uses ordinary facts, threads and memories; only Guild contracts are formal quests');
            continue;
        }
        const people = [d.s, d.who, d.from, d.by, d.holder, d.seller, d.buyer].flat().filter(x => typeof x === 'string');
        // Build .107: a story line naming a present person is that person's (a refused name of theirs blocks no memory)
        const blockedStory = ['memory', 'thread'].includes(d.type) && [...blockedPeople].some(ref => {
            const id = idOf(ref);
            const name = s.entities[id]?.name;
            return name && !s.scene.present.includes(id) && (` ${normText(d.text || '')} `).includes(` ${normText(name)} `);
        });
        if (d.type !== 'creature.new' && people.some(x => blockedCreatures.has(normText(x)))) {
            reject(d, 'creature_continuity', 'dependent claim about a creature this reply could not book');
            continue;
        }
        if (d.type !== 'enter' && d.type !== 'person.new' && (blockedStory || people.some(x => blockedPeople.has(normText(x)) || blockedPeople.has(normText(idOf(x) || ''))))) {
            reject(d, 'npc_continuity', 'dependent claim about a rejected person reintroduction');
            continue;
        }
        const lastTravel = travel.filter(x => x.seq < d.seq).sort((a,b) => a.seq-b.seq).at(-1);
        const unplaced = sceneOf(d) == null || sceneOf(d) === 'here';
        const confirmedSubject = subjectRef && s.scene.present.includes(refs.get(subjectRef));
        const unresolved = missingArrival || lastTravel?.ok === false || lastTravel?.cut;
        if (explicitTravel && localSceneDelta(d) && unplaced && !arrival && !confirmedSubject
            && (unresolved || (!openedPassingVisit && implicitGap(d.seq, travel, s) && !(leg.booked.stop && leg.booked.stop === s.scene.at)))) {
            // Quill #86: a missing subsequent way does not invalidate contact with a known
            // person already at the exact visit both the arrival and the report identify.
            const who = {enter:d.who, offer:d.seller, fact:d.s}[d.type];
            const localContact = !unresolved && answer.scene === s.scene.at && visits.get(lastTravel?.seq) === sceneEpoch
                && s.entities[who]?.kind === 'npc' && s.scene.present.includes(who);
            // A heard rumor neither puts the speaker here nor makes its contents a fact. The
            // reported setting has to be this actual arrival; no claimed or blocked next visit can supply it.
            if (!unresolved && d.type === 'thread' && d.kind === 'rumor' && d.status === 'open' && !d.id && !d.reporter && !d.who?.length && !d.recall_at && !d.resolution
                && answer.scene && answer.scene !== 'here' && sceneMatches(answer.scene) && visits.get(lastTravel?.seq) === sceneEpoch) {
                const remaining = (auth.gos || []).filter(g => !reachedGoals.has(String(g.seq)));
                if (remaining.length && remaining.every(g => expected[g.seq]?.arrived === false && !(g.to && thresholdBar(s, content, s.scene.at, g.to))))
                    overheard = overheardWords(prose, d.text, s.entities.pc.name);
            }
            if (!localContact && !overheard) {
                refusedScene = true;
                reject(d, 'scene_context', 'ambiguous local scene after an unconfirmed arrival');
                continue;
            }
        }
        const origin = sceneOf(d);
        const remote = ['person.new', 'creature.new'].includes(d.type) && d.present === false;
        // .287 (GPT-U26-05): the open ground around his place is his scene, unless an arrival of this reply before the step is
        // unconfirmed (then the place told is the one he did not reach, as the cascade above)
        const unconfirmed = unresolved && !arrival;
        const atScene = ref => unconfirmed ? sceneMatches(ref) : inScene(ref);
        const conflictingPlace = d.type === 'person.new' && d.at != null && d.scene != null && !atScene(d.scene);
        if (cPath && rulesetOf(s) >= 2 && origin != null && !remote
            && !['time', 'arrive', 'overreach', 'place.reported', 'dungeon', 'guild.branch'].includes(d.type) && (!atScene(origin) || conflictingPlace)) {
            refusedScene = true;
            reject(d, 'scene_context', 'the narrative setting is not the location reached at this step');
            // K6a (pilot 01 B7, .177): the correction names where he is at the end of this reply (written once, below),
            // not where he stood at this step: a later arrival of the same reply moved him (T61 → T62 "remains at the
            // Woolpack" beside a header at the crossroads)
            if (!sceneUnreached) sceneUnreached = { at: s.scene.at, index: corrections.length };
            continue;
        }
        if (cPath && rulesetOf(s) >= 2 && ['quest.ready', 'quest.progress', 'quest.close'].includes(d.type)
            && ((refusedScene && !d.depends_on?.length) || d.depends_on?.some(seq => (!acceptedSteps.has(String(seq)) && !pendingSeq(seq))
                || Number(seq) >= d.seq || (answer.deltas.filter(source => String(source.seq) === String(seq)).length + invalid.filter(x => String(x.delta?.seq) === String(seq)).length) !== 1))) {
            reject(d, 'quest_dependency', 'a cited supporting step was not accepted before this quest claim');
            continue;
        }
        const atBefore = s.scene.at;
        switch (d.type) {
            case 'time': {
                if (inventedWorkTime) { reject(d, 'private_work', 'accepting a job does not authorize its narrated working time'); break; }
                const next = reportedArrivals.find(a => a.seq > d.seq);
                const previous = reportedArrivals.findLast(a => a.seq < d.seq);
                const atLast = lastRoadLeg && lastRoadLeg.seq === (previous?.seq ?? null);
                const scoped = atLast && !lastRoadLeg.measured && d.scene && d.scene !== 'here' && samePlace(s,d.scene,lastRoadLeg.at,content);
                const end = scoped || (timeAfterArrival && atLast) ? null : next?.seq ?? null;
                // Legacy time has no activity tag. A span already accounted for cannot authorize
                // another anonymous duration after that arrival.
                const alreadyMeasured = d.during == null && end == null && atLast && lastRoadLeg.measured;
                const onRoad = journeyTime && roadSpan(d) && !alreadyMeasured;
                const separateSpan = d.during === 'event' || (onRoad && d.during === 'travel');
                const covered = separateSpan ? 0 : Math.min(bookedLeft, d.minutes);
                bookedLeft -= covered;
                const lost = separateSpan ? 0 : Math.min(cutLeft, d.minutes - covered);
                cutLeft -= lost;
                if (lost) reject(d, 'rest_cut', `${lost} min of the ${pulse.interrupt.of_min} min ${pulse.interrupt.kind} the engine cut short after ${pulse.interrupt.after_min} min are not booked`);
                const want = d.minutes - covered - lost;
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
                    && !/\b(?:alaric|he|we|they)\s+(?:slept|rested|waited|stayed)\b/i.test(d.evidence)
                    && narratedEvent(prose,d.evidence).ok;
                if (explicitTravel && d.during === 'event' && !eventTime) {
                    reject(d, 'time_authority', 'Event minutes need an open event and a narrated delay.');
                    break;
                }
                const incidental = content.rules.time.engine_clock.go_min_same_settlement;
                // Fachplan Reise/Ort/Szene §4.7 (N1, V4): the minutes told for his local step (an approach, a search) are the
                // reply's time within the turn's frame, never a reason to refuse them; no minimum is added for such a way
                // (the time of an activity the engine booked before the reply stays its own: no minutes beyond it)
                const localWay = localSteps.length > 0 && !booked && want <= content.rules.time.default_cap_min;
                if (explicitTravel && want > 0 && !s.encounter && !onRoad && !timedAction && !ordinaryAction && !localWay &&
                    (d.during === 'travel' || (want > incidental && !(want <= cap && eventTime)))) {
                    reject(d, 'time_authority', 'No chosen activity or established event accounts for this elapsed time.');
                    break;
                }
                const reserved = pendingRoadTime.reduce((n,x) => n + (x.end == null || x.end >= d.seq ? x.minutes : 0), 0);
                const room = Math.max(0, cap - timeUsed - reserved);
                const m = Math.min(want, room);
                if (m < want) reject(d, 'time_cap', `${d.minutes} min exceed what this turn allows (${cap} min${auth.go ? '' : ' without travel or an activity'}); ${m} applied`);
                if (m > 0 && onRoad) {
                    // A continued journey can advance along the same realm road without crossing a node.
                    const movement = d.evidence && /\b(?:he|alaric|the party|they)\s+(?:walked|rode|travelled|traveled|followed|continued|crossed|advanced|covered|marched|hiked|went)\b/i.test(d.evidence)
                        && narratedEvent(prose, d.evidence).ok;
                    // Minutes reported before an arrival belong to that crossing. A time explicitly
                    // filed at the previous destination may instead describe the just-completed leg.
                    const unfinished = auth.gos.findLast(g => expected[g.seq]?.arrived === false);
                    const partial = unfinished && ['travel','local'].includes(unfinished.mode) && !dungeonOf(s,s.scene.at)
                        && d.during === 'travel' && movement;
                    const continuing = s.places[s.scene.at]?.kind === 'realm' && actions.some(r => r.type === 'journey.continue')
                        && (movement || /\b(?:an? (?:hour|day) on|further along|walk(?:ed|s) on|continu(?:ed|es) along)\b/i.test(prose));
                    if (end != null) pendingRoadTime.push({minutes:m, delta:d, end});
                    else if (atLast && (scoped || !unfinished || auth.gos.length === 1 || transit === lastRoadLeg.at)) {
                        bookRoadTime(m,lastRoadLeg.travellers);
                        lastRoadLeg.measured = true;
                    }
                    else if (partial || continuing) bookRoadTime(m,['pc', ...following(s).map(member => member.who)]);
                    else pendingRoadTime.push({minutes:m, delta:d, end:null});
                } else if (m > 0) {
                    emit({ t:'time.advanced', d:{ minutes:m, why:eventTime ? 'event' : 'narration' } });
                    timeUsed += m;
                }
                break;
            }
            case 'arrive': {
                if (s.encounter) { reject(d, 'combat', 'no travel while combat is ACTIVE'); refusedArrival(d); break; }
                // §4.2 (E3, review round 2): beside ways, the arrival of his local reach or entry (localOf) is that step's alone
                const ownLocal = explicitTravel && (auth.gos || []).length && !(String(d.forced_by || '').trim() && !unprovenForced.has(d)) ? localOf(d) : null;
                // §4.2 (P2): the ways this arrival may belong to – the evidenced one, else those story order leaves it, never
                // one before a way an earlier arrival of the reply was found to be
                const ev = ownLocal ? null : evidence.get(d);
                if (ev) {
                    const ways = (auth.gos || []).map((g) => String(g.seq));
                    const later = ev.steps.filter((k) => ways.indexOf(k) >= lastWay);
                    arrivalWindow = new Set(ev.positive || !later.length ? ev.steps : later);
                }
                // .278 B1 (1A, GPT-B-02): past a halt on the road he gets nowhere in this reply; the first place the reply
                // names out on the road (not the target, a town, a Dungeon or a room) is the stop itself.
                // .279 (GPT-278-01): the halt belongs to the step PULSE interrupted (go.halt, set where its window was
                // decided): no arrival at its target or beyond, also when he already stood on the road (then no new point
                // on the way is needed: he stays where it met him). A place an earlier step of the message reached before
                // it, and a move the story forces on him, stand
                // .281: the halted step is the leg (it is chosen first); its earlier steps are those before it
                // .282 K8 (GPT-281-E2-01): only an arrival there before the halt (none booked yet in this reply); a return
                // there after the halt is a step beyond it
                const reachedBefore = leg.halted && !leg.booked.stop && haltIndex === null && (auth.gos || []).some((g) => (g.seq ?? 0) < leg.seq && g.to && typeof d.at === 'string' && samePlace(s, d.at, g.to, content));
                // .282 K8 (GPT-281-E2-02): a move the story forces on him is one only with its evidence (forcedHere below)
                const forcedNow = !!String(d.forced_by || '').trim() && !unprovenForced.has(d);
                // the road he already stands on is no step beyond the halt
                const staying = typeof d.at === 'string' && samePlace(s, d.at, s.scene.at, content);
                // .280 (Fable F1): the halt's own report: the road of the window, or the point on it the halt booked, is
                // where the halt stopped him (the extractor's rule: "report that actual stop"), no arrival beyond it
                // .281 (GPT-280-02): only that: the halt's own place by its id, or by the very reference that made it (its
                // alias, a new place of this reply); any other place is an arrival beyond the halt, also after a named stop
                const onTheStop = (ref) => !!leg.window && (typeof ref === 'string'
                    ? (samePlace(s, ref, leg.window, content) && (!leg.localTown || leg.booked.stop === leg.window)) || (!!leg.booked.stop && samePlace(s, ref, leg.booked.stop, content))
                    : !!leg.booked.stop && stopAlias?.id === leg.booked.stop && JSON.stringify(ref) === stopAlias.key);
                // E3 (review round 2): a leg that waits for what its step did not show never set out – no halt on its road
                const halted = ((leg.halt && leg.usable) || leg.halted) && !staying && !legWaits;
                // the stop already booked (someone met there first), reported again: he is there
                if ((leg.halt || leg.halted) && staying && leg.booked.stop && onTheStop(d.at) && !forcedNow) { travel.push({ seq: d.seq ?? 0, ok: true }); break; }
                if (halted && !reachedBefore && !forcedNow && !(ownLocal && ownLocal.seq < leg.seq)) {
                    if (leg.pending.stop) bookLegPoint('stop', d.at, d);
                    if (leg.booked.stop && onTheStop(d.at)) { travel.push({ seq: d.seq ?? 0, ok: true }); break; }
                    const dest = leg.go;
                    reject(d, 'road_halt', `the engine's halt on the road (PULSE) stopped him short of ${dest?.name || 'his target'}: no arrival beyond it in this reply`);
                    const fix = `Alaric did not reach ${dest?.name || 'his target'} in the last reply: what met him on the road stopped him there (the engine's PULSE halt). He is on the road (${placeName(s, s.scene.at)}); what he does next is his decision.`;
                    if (!corrections.includes(fix)) corrections.push(fix);
                    travel.push({ seq: d.seq ?? 0, ok: false, away: true });
                    break;
                }
                const ref = explicitTravel ? d.at : reportedTarget(s, auth, expected, d.at, null, sceneOf(d)) || onward(d.at);
                const away = leavesHere(ref);
                // .190 (A2): a place this report would make is made only once the arrival is allowed (no orphans)
                const mark = events.length;
                const unmake = () => {
                    const made = events.slice(mark);
                    const created = made.filter(e => e.t === 'place.created' || e.t === 'link.set');
                    if (!created.length) return;
                    events.splice(mark, made.length, ...made.filter(e => !created.includes(e)));
                    for (const e of created) if (e.t === 'place.created') delete s.places[e.d.place.id]; else delete s.links[e.d.link.id];
                };
                // .190 (B5): in a Living Dungeon the part he reaches is the section his step previewed (made now, named by
                // this report); a room the story makes there is none
                const gate = explicitTravel && gateAlias(state, ref, answer);
                const part = gate ? {id:gate} : explicitTravel ? sectionArrival(ref) : null;
                if (part?.refuse) { reject(d, 'passage', part.refuse); const fix = `Alaric is still in ${placeName(s, s.scene.at)}: ${part.refuse}.`; if (!corrections.includes(fix)) corrections.push(fix); travel.push({ seq: d.seq ?? 0, ok: false, away }); break; }
                let at = part?.id ? { id: part.id } : viaStop(arrivalPlace(ref));
                // I3 diagnosis (moves.gate_alias, E4a: "bound without its id"): the gate reached by the report's own way back out
                // (gateAlias) or by other words than its id and its own name (an entrance's or the gate's name of the content)
                if (explicitTravel && (gate || (!part && at.id && typeof ref !== 'string' && trueDungeonOf(s, at.id) === at.id
                    && normText(ref?.new?.name || ref?.new || '') !== normText(s.places[at.id].name)))) moves.gate_alias = (moves.gate_alias || 0) + 1;
                if (at.error) { unmake(); reject(d, 'place', at.error); travel.push({ seq: d.seq ?? 0, ok: false, away }); break; }
                // R3b (UI-1, User20): the minutes the reply gave the way beyond the engine's stop are not the walk to the
                // stop; the minutes before it and the turn's minimum travel time stay as they were (no time per room)
                if (at.cut) for (const x of pendingRoadTime.filter((y) => y.end === d.seq)) {
                    reject(x.delta, 'past_stop', `${x.minutes} min told for the way beyond ${placeName(s, at.id)}, where the walk stopped`);
                    pendingRoadTime = pendingRoadTime.filter((y) => y !== x);
                }
                // Fachplan Reise/Ort/Szene §6.2 (E1, E4a): the arrival the continuation adapter matched to his approach of the form of
                // before (the place his own words named, told as reached) is that local step's alone – it ends where the local
                // resolver takes it (below; movement.js localEnd): the sign's place he went up to, whatever the reply called it (L10),
                // or a place of his settlement his words name, never an inside (E1 deviation 3, until E4b; in place of these limits)
                const approachMatched = continuation?.delta === d && !!continuation.choice?.approach && !continuation.choice.trade
                    && localSteps.some((x) => x.relation === 'approach');
                // E4a (§6.2 Rückbauregel, a deviation until E4b): the adapter's other frames (following him, a room he paid for, a
                // piece of furniture, being carried or led, a travel frame of before) keep these limits – they are those frames'
                // only ends (no foreign site, no Living Dungeon) and go with them in E4b; they write nothing (bookArrival books).
                // So does an approach that is no local step (review removal-3/continuity-1): a campaign of Ruleset 1 or Runtime V4-A
                // and a record stored before E1 (auth.approach only), whose LOCAL APPROACH line the narrator read – a place of the
                // settlement he is in (settlementArea, in place of localReach), else no other place in this reply
                if (continuation?.delta === d && at.id !== s.scene.at && !continuation.choice.trade && !approachMatched) {
                    // OR282-B03/C05, §3.3: never into or out of a true Dungeon or a population's land (scopeOf)
                    const restricted = id => ['dungeon', 'habitat'].includes(scopeOf(s, content, id).kind);
                    const chosenTarget = continuation.choice.to;
                    const nearby = lineage(s, at.id).some(id => ['site','interior'].includes(s.places[id]?.kind)
                        && lineage(s, s.scene.at).includes(id));
                    const town = continuation.choice.approach ? settlementArea(s, content, s.scene.at) : null;
                    if ((continuation.choice.approach && (!town || settlementOf(s, at.id) !== town))
                        || ((!chosenTarget || continuation.choice.lodging || continuation.choice.within) && !nearby) || restricted(s.scene.at) || restricted(at.id) || !realmOf(s, s.scene.at)
                        || realmOf(s, s.scene.at) !== realmOf(s, at.id) || ['realm','region','settlement'].includes(s.places[at.id]?.kind)
                        || (settlementOf(s, at.id) && settlementOf(s, at.id) !== settlementOf(s, s.scene.at))) {
                        if (!opensEnd(d, { why: 'this route requires a travel action', cls: 'frame' }, at.id)) { unmake(); reject(d, 'passage', 'this route requires a travel action'); refusedArrival(d); break; }
                    }
                }
                if (camp?.approach && !ownLocal && auth.gos?.length === 1 && at.id !== camp.origin &&
                    (s.places[at.id]?.parent !== camp.origin || normText(s.places[at.id]?.name) !== normText(camp.name))) {
                    if (!opensEnd(d, { why: 'this camp approach reaches only the nearby site he inspected', cls: 'camp' }, at.id)) { unmake(); reject(d, 'passage', 'this camp approach reaches only the nearby site he inspected'); refusedArrival(d); break; }
                }
                if (at.id === s.scene.at && !(explicitTravel && s.places[at.id]?.kind === 'realm' && auth.gos?.length)) {
                    const k = goStepAt(at.id);
                    if (k != null && !d.forced_by) reachedGoals.set(k,at.id);
                    // Two descriptions of the same stop can bracket the companions'
                    // arrival. Keep the time attached to this leg and its original party.
                    if (!d.forced_by && lastRoadLeg?.at === at.id) lastRoadLeg.seq = d.seq;
                    travel.push({ seq:d.seq, ok:true, ...(cutAt === (d.seq ?? 0) ? { cut: true } : {}) }); break;
                }
                const forcedHere = !!String(d.forced_by || '').trim() && !unprovenForced.has(d);
                // Fachplan Reise/Ort/Szene §3.2/§4.3 (E1): an arrival of his local step (an approach, a search) ends where that
                // step may end (movement.js localEnd): in its area; outside for an approach, at the place of the anchor it goes
                // to; a find of his search out in the open; one new place of its own per step (R4). A way (gos) keeps its proof
                const localStep = explicitTravel && !forcedHere && (continuation?.delta !== d || approachMatched) ? ((auth.gos || []).length ? ownLocal : localStepOf(d)) : null;
                // the local step this arrival ends (its followers, its time, a sneaking approach's check), also the approach the
                // adapter matched it to
                const localOwner = localStep;
                // E4a (the adapter's localDetail, a deviation until E4b, §6.2 Rückbauregel): in the adapter's frame of a piece of
                // furniture he moves to within the place (ordinaryChoice `within`), a place this report makes directly inside where
                // he is, named exactly as that furniture (articles aside), is his standpoint – no place of its own, no refusal, he
                // stays; the reply's references to it are his place in this reply (sceneMatches). Never for his local step's focus
                // (review continuity-0): by X rule §3.6/1 an interior the report has him arrive at is one he is inside – the cellar he
                // went up to, the records room he slipped into – and its ends are the step's (localEnd: limit, chosen; §5.3)
                const standFocus = continuation?.delta === d && continuation.choice?.within ? continuation.choice.to : null;
                const bare = (t) => normText(String(t || '')).replace(/[^\p{L}\p{N}']+/gu, ' ').trim().replace(/^(?:a|an|the|my) /, '');
                const made = s.places[at.id];
                if (typeof standFocus === 'string' && made?.kind === 'interior' && made.parent === s.scene.at && bare(standFocus)
                    && events.slice(mark).some((e) => e.t === 'place.created' && e.d.place.id === at.id) && bare(made.name) === bare(standFocus)) {
                    unmake();
                    standAlias = { at: s.scene.at, ref };
                    travel.push({ seq: d.seq ?? 0, ok: true });
                    break;
                }
                if (localStep) {
                    const fresh = events.slice(mark).some((e) => e.t === 'place.created' && e.d.place.id === at.id);
                    // E3 (§3.2 reach/enter): an inside whose place out in the open this same report makes (the den behind the mouth
                    // he found): that outside place is the anchor's, the inside behind its threshold his end – made with this
                    // arrival, or earlier in the report (its first stop, the way in it told)
                    const reaching = ['reach', 'enter'].includes(localStep.relation);
                    const parentFresh = reaching && events.some((e) => e.t === 'place.created' && e.d.place.id === s.places[at.id]?.parent);
                    const named = d.at?.new?.name || null;
                    // §3.4 (E3, review round 2): the report says this place realizes his step's own open anchor – its place, also where
                    // an earlier report made it and left it bound to nothing (bound once: a place bound to something is not rebound)
                    const marked = reaching && !!localStep.mark && d.realizes === localStep.mark;
                    const binding = fresh || parentFresh || (marked && !s.places[at.id]?.realizes) ? realizing(localStep, d.realizes, named) : null;
                    // §3.5/§3.6 (E2): the side of a site this arrival makes is the reply's open mark where it gives one (arrive.open),
                    // as on the trade walk; without it the kind and the settlement decide (placeSide)
                    const open = fresh && d.open === true && s.places[at.id]?.kind === 'site';
                    // §3.2 R1/P1 (E2): his search for a trade on open ground may end inside an open business of the settlement the reply
                    // shows him in (any trade, N2); a private house, a closed shop or a building seen from outside is no end of it
                    const business = localStep.search?.trades && !open && placeSide(s, content, at.id) === 'inside' && inScope(s, scopeOf(s, content, localStep.at || s.scene.at), at.id, { fresh });
                    const shut = business ? businessEnd(at.id, d, localStep.seq) : null;
                    let no = binding?.other ? { why: `${named || placeName(s, at.id)} is another shown place than the one he chose`, cls: 'chosen' }
                        : fresh && !binding && laterNewPlace(d, localStep) ? { why: `${named || placeName(s, at.id)} lay on his way; a step makes one new place, its end`, cls: 'identity', passed: true }
                            // a closed business is barred (as on the trade walk, endClass); a house that is none is not what he chose
                            : business ? (shut ? { why: shut, cls: endClass('passage', shut) === 'blocked' ? 'blocked' : 'chosen' } : null)
                                : localEnd(s, content, localStep, at.id, { fresh, realizes: binding?.id || null, named, open, parentFresh, marked })
                                    // §4.6/6 (E3): a step the planner bound to a prerequisite or a guide arrives only with its evidence
                                    || condition(localStep, d);
                    // .286 open authority: the end of his own step is where the report puts him (opensEnd: what stays binding) –
                    // except an approach the planner chose for his words: up to a standpoint and no further is his own limit (own)
                    if (no && typeof no === 'object' && localStep.relation === 'approach' && localStep.chosen) no = { ...no, own: true };
                    if (opensEnd(d, no, at.id)) { no = condition(localStep, d); if (no) unOpen(); }
                    // §3.5/2 (V6): his approach went up to a place whose inside the reply took him into: where that place is the
                    // outside of the inside's threshold, exists already and his approach may end there, he is there
                    let door = no?.cls === 'limit' && narratedEvent(prose, d.evidence || '').ok
                        ? linksAt(s, at.id).map((l) => otherEnd(l, at.id)).find((x) => x !== s.scene.at && state.places[x] && placeSide(s, content, x) === 'outside' && !localEnd(s, content, localStep, x, {})) : null;
                    // §4.6/6 (E3, review round 2): the door is an arrival of his step – only with its prerequisite or guide
                    const held = door ? condition(localStep, d) : null;
                    if (held) { no = held; door = null; }
                    if (no && door) {
                        unmake();
                        reject(d, 'passage', no.why);
                        rejected.at(-1).cls = no.cls;
                        const fix = `Alaric is at ${placeName(s, door)}: ${no.why}; he did not go in.`;
                        if (!corrections.includes(fix)) corrections.push(fix);
                        at = { id: door };
                        cutAt = d.seq ?? 0;
                    } else if (no) {
                        unmake();
                        reject(d, 'passage', no.why);
                        rejected.at(-1).cls = no.cls;
                        travel.push({ seq: d.seq ?? 0, ok: false, away });
                        break;
                    }
                    // the anchor goes to the place out in the open the inside opens onto only on his way to it (reach, enter) and
                    // never against the report's own realizes on this arrival (§3.4; his search keeps E2's binding)
                    const onFront = parentFresh && placeSide(s, content, at.id) === 'inside' && d.realizes !== binding?.id;
                    if (!door && binding?.id && !Object.values(s.places).some((p) => p.realizes === binding.id)) emit({ t: 'place.updated', d: { id: onFront ? s.places[at.id].parent : at.id, set: { realizes: binding.id } } });
                }
                // .190 (A2): the movement proof – the place his step may end at, decided by the GO, not by the reply (an arrival
                // of his local step has its own ends, above: §4.2, E3 review round 2)
                if (explicitTravel && !localStep) {
                    const fresh = events.slice(mark).some((e) => e.t === 'place.created' && e.d.place.id === at.id);
                    // E4a (§3.9): the arrival the adapter took for his approach of before with his search is that way out's (approachWalk)
                    const steps = approachWalk && continuation?.delta === d && continuation.choice?.trade ? [approachWalk] : stepsOf(s, auth.gos);
                    // E4a: the otherShop rule holds for every way (a way out with his search goes to the settlement itself, which
                    // it never refuses); a way out with his search ends inside a business that is open (tradeEnd)
                    const ends = { fresh, forced: forcedHere, reached: (k) => expected[k]?.arrived === true &&
                        !reportedArrivals.some(later => later.seq > d.seq && samePlace(s,later.at,endpoints.get(String(k)),content)),
                        shop: { start: startAt, open: d.open, content }, content, open: d.open, trade: tradeEnd(d) };
                    // §4.2/§4.3 d (E2, P2): the ends of the way this arrival belongs to: the evidenced way; else the one way of
                    // its window that takes it; several that all take it: it stands, crediting none; not all: no arrival. A
                    // way none takes: as before (its reason, the gate it stops at)
                    const ev = evidence.get(d);
                    const ways = steps.map((g) => String(g.seq));
                    let window = steps.filter((g) => arrivalWindow?.has(String(g.seq)));
                    let no;
                    if (ev?.positive && window.length) {
                        no = allowedArrival(s, window, at.id, ends);
                        // evidence naming a way whose ends do not take this place is the report's slip, no reason (L9, L10):
                        // the ways story order leaves decide as for an arrival without evidence
                        if (no && !no.gate) { no = undefined; window = steps.filter((g) => ways.indexOf(String(g.seq)) >= lastWay); }
                    }
                    if (no !== undefined) { /* the evidenced way decided */ }
                    else if (forcedHere || !ev || !window.length) no = allowedArrival(s, steps, at.id, ends);
                    else {
                        const taking = window.filter((g) => !allowedArrival(s, [g], at.id, ends));
                        if (taking.length === 1) { arrivalWindow = new Set([String(taking[0].seq)]); no = null; }
                        else if (taking.length > 1 && taking.length === window.length) { arrivalAmbiguous = taking.map((g) => String(g.seq)); no = null; }
                        else if (taking.length > 1) no = { why: `it is not clear which of his ways took him to ${placeName(s, at.id)}, and not every one of them goes there` };
                        else no = allowedArrival(s, steps, at.id, ends);
                    }
                    // §4.6/6 (E3): where every way this arrival may belong to waits for a prerequisite or a guide (the planner's after,
                    // guide) and none has its evidence in the report, it does not stand
                    if (!no && !forcedHere) {
                        const owners = steps.filter((g) => (arrivalAmbiguous ? arrivalAmbiguous.includes(String(g.seq)) : !arrivalWindow || arrivalWindow.has(String(g.seq)))
                            && !allowedArrival(s, [g], at.id, ends));
                        const unmet = owners.map((g) => condition(g, d));
                        if (owners.length && unmet.every(Boolean)) no = unmet[0];
                    }
                    // .286 open authority: the end of his way is where the report puts him (opensEnd: what stays binding)
                    if (opensEnd(d, no, at.id)) {
                        // the ways this arrival may belong to keep their condition: where every one of them waits for it unshown, he stays
                        const owners = steps.filter((g) => !arrivalWindow || arrivalWindow.has(String(g.seq)));
                        const unmet = forcedHere ? [] : owners.map((g) => condition(g, d));
                        no = owners.length && unmet.length && unmet.every(Boolean) ? unmet[0] : null;
                        if (no) unOpen();
                    }
                    // past the gate of a step that ends at it: he did reach the gate (the way in is his next step)
                    // .285 (Fachplan Reise/Ort/Szene §3.5/2, V6, A11): also inside a Living Dungeon whose gate turns him back (its fee,
                    // how many are inside, who may enter) on a step whose way goes through that gate from outside: he did reach the gate
                    const shut = !no && !forcedHere ? gateRefusal(at.id) : null;
                    const root = shut ? trueDungeonOf(s, at.id) : null;
                    let gate = no?.gate && s.places[no.gate] && s.scene.at !== no.gate ? no.gate
                        : shut && s.scene.at !== root && steps.some((g) => g.enter?.root === root) ? root : null;
                    if (gate && gate === no?.gate && !forcedHere) {
                        // the steps whose end this cut is (the front of an approach, the place an exit goes out into)
                        const cutBy = steps.filter((g) => allowedArrival(s, [g], at.id, ends)?.gate === gate);
                        // §4.6/6 (E3, review round 2): a cut books him as an arrival of its step – only with that step's prerequisite
                        // or guide; without it he stays where he was, refused for the condition as an arrival it would allow
                        const unmet = cutBy.map((g) => condition(g, d));
                        if (cutBy.length && unmet.every(Boolean)) { no = unmet[0]; gate = null; }
                        // §3.5/2 rule 1 before rule 2 (review round 2): where an earlier arrival of this reply already has him at an end
                        // of the planner's exit or approach out in the open (Tanner's Row), a later one past its limit leaves him there.
                        // Final check of E3: only a reported arrival counts (toldAt), never the engine's own point of a PULSE leg
                        // (a passing on the road does not stop his way, pulse.js); there rule 2 books the front
                        else if (s.scene.at !== startAt && s.scene.at === toldAt && cutBy.some((g) => ['exit', 'approach'].includes(g.relation) && !g.enter?.root && !allowedArrival(s, [g], s.scene.at, { content, trade: ends.trade }))) gate = null;
                    }
                    if (gate) {
                        const why = no?.why || shut;
                        // the part the reply told him in, by its name (a section this reply made goes again with the cut)
                        const told = events.slice(mark).some((e) => e.t === 'place.created' && e.d.place.id === at.id) ? placeName(s, at.id) : null;
                        unmake();
                        reject(d, 'passage', why);
                        if (no?.cls) rejected.at(-1).cls = no.cls;
                        if (told && typeof rejected.at(-1).to === 'string') rejected.at(-1).to = { name: told };
                        const fix = `Alaric is at ${placeName(s, gate)}: ${why}; he did not go in.`;
                        if (!corrections.includes(fix)) corrections.push(fix);
                        at = { id: gate };
                        cutAt = d.seq ?? 0;
                        // E4a: his way out with his search cut back to the settlement (the standpoint below keeps only what the reply
                        // told before the place he did not get into)
                        if (steps.some((g) => g.search && g.to === gate)) walkedOut = { at: gate, before: findQuote(prose, d.evidence || '').start };
                    } else if (no) {
                        unmake();
                        reject(d, 'passage', no.why);
                        if (no.cls) rejected.at(-1).cls = no.cls;
                        const fix = `Alaric is still in ${placeName(s, s.scene.at)}: ${no.why}; he did not get there.`;
                        if (!corrections.includes(fix)) corrections.push(fix);
                        travel.push({ seq: d.seq ?? 0, ok: false, away });
                        break;
                    }
                }
                // §3.5/2 (V6): barred at the threshold of a place on his way: he is at its outside when that is an end of his
                // way the reply's own arrival there tells (he got to the door), not where he was
                const told = typeof d.evidence === 'string' && narratedEvent(prose, d.evidence).ok;
                const barred = wayRefused(at.id, d, { forced: forcedHere, cut: !told ? null : (outside) => openMoves || (localOwner
                    ? !localEnd(s, content, localOwner, outside, {})
                    : explicitTravel && !allowedArrival(s, stepsOf(s, auth.gos).filter((g) => !arrivalWindow || arrivalWindow.has(String(g.seq))), outside, { reached: () => false })) });
                if (barred?.cut) {
                    unmake();
                    const fix = `Alaric is at ${placeName(s, barred.cut)}: ${barred.why}; he did not go in.`;
                    if (!corrections.includes(fix)) corrections.push(fix);
                    at = { id: barred.cut };
                    cutAt = d.seq ?? 0;
                } else if (barred) { unmake(); travel.push({ seq: d.seq ?? 0, ok: false, away }); break; }
                // .278 B1 (1C, D5-A): a new site of a settlement this arrival made keeps the reply's open mark (arrive.open)
                if (typeof d.open === 'boolean' && s.places[at.id]?.kind === 'site' && s.places[at.id].open === undefined
                    && events.slice(mark).some((e) => e.t === 'place.created' && e.d.place.id === at.id)) emit({ t: 'place.updated', d: { id: at.id, set: { open: d.open } } });
                // .282 K8 (GPT-281-E2-04): the charge of the step this arrival ends (or of the leg on the way), never of every
                // step of the message: a stretch together, then alone, takes nobody along on the second
                const ends = !forcedHere && !localStep ? goStepAt(at.id) : null;
                // .282 Gegenreview (area 3, no. 3): an escort charge that sets out with him (a later step's along) comes along
                // from the first arrival on ("we walk to the guild hall and set off with Mira")
                const along = (auth.gos || []).filter((g) => g.along && ends != null && Number(g.seq) > Number(ends));
                let party;
                if (arrivalAmbiguous && !forcedHere) {
                    // §4.2/6 (P2): each way brings whom it brings (its followers unless he goes alone, its charges); only whom
                    // every way of the arrival brings comes along; one the reply took along that not every way brings stays
                    const told = companions(d.with, d, []);
                    const brings = (g) => {
                        const own = companions(null, d, [g]);
                        const followers = following(s).filter((m) => (g.followers || []).includes(m.who)).map((m) => m.who);
                        return new Set(g.solo ? [...told, ...own].filter((w) => !(g.followers || []).includes(w)) : [...told, ...own, ...followers]);
                    };
                    const sets = (auth.gos || []).filter((g) => arrivalAmbiguous.includes(String(g.seq))).map(brings);
                    party = [...sets[0]].filter((w) => sets.every((x) => x.has(w)));
                    for (const w of told) if (!party.includes(w) && !droppedWith.includes(w)) droppedWith.push(w);
                    for (const k of arrivalAmbiguous) ambiguousWays.add(k);
                    ambiguousArrivals.push({ seq: d.seq ?? 0, ways: arrivalAmbiguous.map(Number) });
                } else party = companions(d.with, d, ends != null ? [...(auth.gos || []).filter((g) => String(g.seq) === String(ends)), ...along] : leg.go && !localStep ? [leg.go] : [], at.id);
                perceive();
                localRoute = localOwner;
                arriveThrough(at.id, party, !forcedHere);
                // .286 (OPT A3): who was already at this place comes into the scene with his arrival, as the recorded state allows
                // (only where he actually is now: an arrival cut short of their place leaves them there, the claim refused as before)
                for (const id of [...metAtArrival]) {
                    metAtArrival.delete(id);
                    if (s.scene.present.includes(id)) continue;
                    if (s.entities[id]?.at === s.scene.at) admitPresence(id, d);
                    else reject(d, 'world_rule', `arrive.with: ${id} was not with Alaric`);
                }
                if (!forcedHere && !localStep) toldAt = s.scene.at;
                localRoute = null;
                if (localOwner) localBooked = s.scene.at;
                // E3: a local reach or entry answers its receipt as a way does (expected.<seq>.arrived)
                if (localOwner && outcome.expected_keys?.[String(localOwner.seq)] === 'go') reachedGoals.set(String(localOwner.seq), s.scene.at);
                uncreditedAt = arrivalAmbiguous && !forcedHere ? s.scene.at : null;
                if (arrivalWindow && !forcedHere) { const ways = (auth.gos || []).map((g) => String(g.seq)); lastWay = Math.max(lastWay, Math.min(...(arrivalAmbiguous || [...arrivalWindow]).map((k) => ways.indexOf(k)))); }
                if (camp) {
                    const separateGo = !d.forced_by && at.id !== camp.origin && !nearbyCamp() && auth.gos?.some(g =>
                        g.to === at.id || (!g.to && g.newName && normText(g.newName) === normText(s.places[at.id]?.name)));
                    separateDestination = separateGo ? at.id : null;
                }
                // NPC E2-A (R1): the known people this GO step's arrival shows here
                if (explicitTravel) {
                    const k = !forcedHere && !localStep ? goStepAt(at.id) : null;
                    if (k !== null) {
                        reachedGoals.set(k, at.id);
                        for (const m of expected[k]?.met || [])
                            admitPresence(m.who, {seq:Number(k),type:'expected',met:m});
                    }
                }
                stealthGo = String(d.forced_by || '').trim() ? null : arrivalManner();
                stealthAt = stealthGo ? s.scene.at : null;
                if (explicitTravel && s.places[at.id]?.kind === 'realm') {
                    // .281 (GPT-280-01): the step he is out on the road for is the leg, not the message's last step
                    const go = leg.go;
                    if (go?.newName && !go.to && !go.journey && !go.intent) {
                        const quote = (outcome.resolutions || []).find(r => r.seq === go.seq)?.quote || null;
                        grant('player.goal');
                        setIntentEvents(s, { goal: `find ${go.newName}`, seek: go.newName, quote, why: 'he set off to find it' }).events.forEach(emit);
                    }
                }
                // Historical non-C/Ruleset-1 reports retain their Expected follow-up legs.
                if (!explicitTravel) {
                    for (const k of laterLegs(at.id)) {
                        const go = (auth.gos || []).find((g) => String(g.seq) === String(k));
                        const next = viaStop(arrivalPlace(reportedTarget(s, auth, expected, expected[k].at, k, sceneOf()) || expected[k].at || go?.to || null));
                        if (next.error || next.id === s.scene.at || wayRefused(next.id, { seq: k, type: 'expected' })) break;
                        perceive();
                        arriveThrough(next.id, party);
                    }
                }
                // §3.5/4 (5.3): behind an arrival cut short (cutAt: the gate, a barred threshold, the place his approach went up to, out
                // of a trade walk's inside), what the reply told without a place of its own was told there, not where he is
                travel.push({ seq: d.seq ?? 0, ok: true, ...(cutAt === (d.seq ?? 0) ? { cut: true } : {}) });
                break;
            }
            case 'person.new': {
                if (bodies.has(d)) { discoverBody(d, 'npc'); break; }
                // NPC E2-A (R3): one person per person.new; a group is scene colour until one of them acts
                if (cPath && rulesetOf(s) >= 2 && collectivePerson(d.role, d.desc, d.name)) {
                    blockedPeople.add(normText(d.ref || ''));
                    reject(d, 'collective_person', 'a group of people is scene colour, not one person; when one of them acts, that one is a person.new of their own');
                    break;
                }
                // .281 Etappe 9 (F5b, ENT-323): a newcomer the report distinguishes from the one known person of this
                // name (distinct_from) is a new person of their own; no later step binds them to that one by the name
                let newcomer = false;
                if (cPath && rulesetOf(s) >= 2) {
                    const name = normText(d.name || '');
                    const explicit = s.entities[d.ref]?.kind === 'npc' ? s.entities[d.ref] : null;
                    // .281 Etappe 9 (F5b Teil A; Fachplan F §3.4, F-P5/ENT-323, ENT-333; Fable/Forschung F: "Dole" for Dole
                    // Merrow became npc.dole_2 on her return): the one person the name means (identity.js resolvePersonRef):
                    // the whole name, or the call name or surname of the one person Alaric has met who bears it; several
                    // and none of them here is no one (a question, never a third person); never name knowledge
                    // .282 K5 (E1-B, ENT-378, delta-1.21): distinct_from names one person or several
                    const distinctIds = (Array.isArray(d.distinct_from) ? d.distinct_from : [d.distinct_from]).filter((x) => typeof x === 'string' && x.trim())
                        .map((x) => (s.entities[x] ? x : idOf(x))).filter(Boolean);
                    const distinctId = distinctIds[0] ?? null;
                    const named = !explicit && name ? resolvePersonRef(s, d.name, { distinctFrom: distinctIds }) : null;
                    const known = explicit || (named?.existing ? s.entities[named.existing] : null);
                    const extensions = Object.values(s.entities).filter(e => e.kind === 'npc' && e.name
                        && name.startsWith(`${normText(e.name)} `));
                    const distinct = extensions.length >= 1 && extensions.every((e) => distinctIds.includes(e.id));
                    newcomer = !!named?.distinct || distinct;
                    // Build .107: only the refused reference is blocked, and the known person only while absent (a
                    // refused reintroduction must not make them here); a present person keeps their own claims of this reply
                    const here = (id) => !!s.entities[id] && s.scene.present.includes(id);
                    const refusePerson = (rule, why, ids = []) => {
                        for (const ref of [d.ref, d.name, ...ids].filter((x) => x && !here(x))) blockedPeople.add(normText(ref));
                        reject(d, rule, why);
                        corrections.push(`${why}. Preserve the known person's recorded history. A fuller name uses person.named; an actual new return uses enter, without requiring Alaric to travel. Do not repeat an already resolved predicament.`);
                    };
                    if (named?.ambiguous) {
                        refusePerson('npc_identity', `The name ${d.name} may mean ${named.ambiguous.join(' or ')}; name the one meant by id (enter for an actual return), or distinguish a newcomer from all of them with distinct_from [${named.ambiguous.join(', ')}]${named.remaining?.length ? ` (not yet excluded: ${named.remaining.join(', ')})` : ''}`, named.ambiguous);
                        break;
                    }
                    if (!known && extensions.length && !distinct) {
                        refusePerson('npc_identity', `The name ${d.name} may extend an existing identity; establish the same person with person.named or explicitly distinguish the newcomer with distinct_from`, extensions.map(e => e.id));
                        break;
                    }
                    if (known) {
                        // a call name or surname of the known person is that person, never an expansion of their name
                        if (d.name && name !== normText(known.name || '') && !named?.short) {
                            refusePerson('npc_identity', `${known.id} already exists; use person.named for a controlled name expansion`, [known.id]);
                            break;
                        }
                        refs.set(normText(d.ref), known.id);
                        if (d.present !== false && !s.scene.present.includes(known.id)) {
                            if (known.at === s.scene.at && statusOf(s, known.id) !== 'dead')
                                v3({ enter: [known.id] }, d);
                            // .286 (OPT A1, narrow; CM-s285 T103/T104: the barmaid of the inn reported as new in its tap room): a known
                            // person the reply shows here again, reported with their known id or name, has come back – their return,
                            // never a second person, the recorded state still deciding whether they may be here (admitPresence: the
                            // dead, one waiting elsewhere in his party, one bound to a fight elsewhere); nothing of the report's
                            // description is taken over. Only where the world keeps them: booked at this place or a place above or
                            // within it. Elsewhere the refusal stays: a reported "return" from another place of the town or farther is
                            // the reintroduction the product refuses (ENT-323, protect107, Run 13/14, npc209); their typed return is enter
                            else if (statusOf(s, known.id) !== 'dead' && nearHere(known.at)) admitPresence(known.id, d);
                            else refusePerson('npc_continuity', `${known.id} is a known absent person, not a new introduction`, [known.id]);
                        }
                        break;
                    }
                }

                // Prototype C (4.3.0-c.6): a place's service people stay who they are (live 04.10.2026 16:35: back at
                // the Guild desk, a third "Guild desk clerk" was stored): an unnamed newcomer in the role of the one
                // person Alaric left at this place in it is that person. Anyone else unnamed whom nothing else of this
                // answer deals with is scene colour (a gate guard, a mailed man at the board), kept until it matters
                if (cPath && !d.name) {
                    if (SERVICE_ROLE.test(String(d.role || ''))) {
                        const same = d.present !== false ? keptHere(d) : null;
                        if (same) {
                            emit({ t: 'scene.entered', d: { id: same, band: d.band || 'SHORT' } });
                            refs.set(normText(d.ref), same);
                            break;
                        }
                    } else if (!d.relevant && !(answer.deltas || []).some((x) => x && x.seq !== d.seq && JSON.stringify(x).includes(String(d.ref)))) {
                        reject(d, 'ambient', 'scene colour: an unnamed person nothing else of the reply deals with is not kept; the story brings them back when they matter');
                        break;
                    }
                }
                // 4.3.0-c.6.6.48: the one person here known without a name whose handle holds this name is that person,
                // now named (as person.named), never a second one of that name
                const unnamed = cPath && d.name && d.present !== false ? ownNamed(String(d.name)) : null;
                // .282 Gegenreview (area 2, no. 1): distinct_from as one id or a list (delta-1.21) on every path
                if (unnamed && !s.entities[unnamed].name && !excludedBy(d).includes(unnamed)) {
                    const name = String(d.name).trim().slice(0, 60);
                    emit({ t: 'entity.updated', d: { id: unnamed, set: { name, known_name: name } } });
                    refs.set(normText(d.ref), unnamed);
                    refs.set(normText(name), unnamed);
                    break;
                }
                if (d.present === false) {
                    // someone the reply mentions who is elsewhere: exists, not here, not met (P0/S3 E3, Ossler)
                    const known = newcomer ? null : idOf(d.name || d.ref);
                    if (known && s.entities[known]) { refs.set(normText(d.ref), known); break; }
                    let where = null;
                    if (d.at) {
                        const p = stopAlias && JSON.stringify(d.at) === stopAlias.key ? { id: stopAlias.id } : place(d.at);
                        if (!p.error) where = p.id;
                    }
                    // .190 place book: the known person of that place by a shorter name stays who he is
                    const usual = cPath && d.name && where && !newcomer ? usualPersonNamed(s, String(d.name), where) : null;
                    if (usual) { refs.set(normText(d.ref), usual); refs.set(normText(d.name), usual); break; }
                    const id = uniqueEntityId(s, d.name || d.role || d.ref);
                    bornHere.add(id);
                    const descriptors = [...new Set([...(d.role ? [d.role] : []), ...(d.desc || []), d.ref].map((x) => String(x).toLowerCase().slice(0, 40)))];
                    const traits = (d.desc || []).join(', ').slice(0, 240);
                    // Patch 9A review: under ruleset 2 a person established elsewhere gets the template of their role as
                    // anyone met here does (a bandit, a hedge mage), fixed now; a legacy campaign keeps 'commoner'
                    const template = rulesetOf(s) >= 2 ? templateFor(content, [...descriptors, traits].join(' '), rulesetOf(s))?.id || 'commoner' : 'commoner';
                    emit({ t: 'entity.created', d: { entity: { id, kind: 'npc', name: d.name ? String(d.name).slice(0, 60) : null, descriptors, traits, status: 'alive', location: where ? locationOf(s, where) : s.scene.location, at: where, created: { turn: s.turn, minute: s.clock.minute }, source: { kind: 'narration', msg }, card: {}, template, ...(d.individual_rank === 'E' && rulesetOf(s) >= 2 ? experiencedPerson(id) : {}) } } });
                    refs.set(normText(d.ref), id);
                    if (d.name) refs.set(normText(d.name), id);
                    if (d.role) occupation(id, d.role);
                    armedFact(id, d.armed);
                    break;
                }
                newEntity(newcomer ? { ...d, newcomer: true } : d, 'npc');
                break;
            }
            case 'person.named': {
                // a person known without a name whom the story now names (live 30.09.2026: the anonymous wool cart
                // driver became a second person "Dren"): the same entity, now with its name
                const bound = idOf(d.who, { callName: false });
                const id = bound || idOf(d.who);
                const e = id && id !== 'pc' ? s.entities[id] : null;
                const name = String(d.name || '').trim().slice(0, 60);
                if (!e || e.kind !== 'npc' || !name) { reject(d, 'world_rule', 'person.named: no such known person'); break; }
                if (e.name && normText(e.name) !== normText(name) && !normText(name).startsWith(`${normText(e.name)} `)) {
                    reject(d, 'world_rule', `${id} is already named ${e.name}`);
                    break;
                }
                // .281 Gegenreview 1 (ENT-323, Kanon §2 Namenswissen): a person found by a call name or surname (identity.js
                // resolvePersonRef) is identity only, never a source of her name: the name Alaric knows of her grows by the
                // source model alone (the words of it he knew or this reply and his message say: delta.js heardNamePart);
                // until then he "knew" the reported fuller name, also when the reply said none of it
                // .282 K5 (GR1 rest): bound by id too: the id finds the person, the source model alone gives the name
                const knownName = heardNamePart(name, (e.known_name == null ? e.name : e.known_name) || '', `${prose}\n${s.last?.input || ''}`);
                if (normText(e.name || '') !== normText(name)) emit({ t: 'entity.updated', d: { id, set: { name, known_name: knownName, descriptors: [name.toLowerCase()] } } });
                refs.set(normText(name), id);
                break;
            }
            case 'creature.new': {
                const failed = (s.searches || []).find(c => c.turn === s.turn && c.at === s.scene.at && !c.success && c.quarry?.goal === 'individual');
                if (failed && !pulse?.open && d.present !== false && d.population === failed.quarry.population && !s.scene.present.includes(idOf(d.ref))) {
                    reject(d, 'hunt_contact', 'the failed search did not bring a new animal here');
                    blockCreature(d);
                    break;
                }
                const quarry = outcome.search_checks?.find(c => c.result?.kind === 'contact' && c.at === s.scene.at);
                const animal = quarry && s.entities[quarry.result.ref];
                if (animal && s.scene.present.includes(animal.id) && (d.ref === animal.id || d.population === animal.population_at
                    || normText(d.species) === normText(animal.species))) {
                    const identity = creatureContract(s, content, s.scene.at, d);
                    const referred = idOf(d.ref);
                    if (bodies.has(d) || d.present === false || identity.why || identity.population !== animal.population_at || d.count !== 1 || d.more
                        || d.life_stage !== animal.life_stage || normText(d.species) !== normText(animal.species)
                        || (s.entities[referred] && referred !== animal.id)) {
                        reject(d, 'hunt_contact', 'the resolved search already identified one particular animal here');
                        blockCreature(d);
                    } else {
                        refs.set(normText(d.ref), animal.id);
                        namedHere.add(animal.id);
                    }
                    break;
                }
                if (bodies.has(d)) { discoverBody(d, 'creature'); break; }
                const interior = trueDungeonOf(s,s.scene.at);
                const reserved = thresholdSlot(s);
                // An across report can identify the reserved group by its ref, or
                // by its independent population and matching body plan at this approach.
                // The slot below verifies the actual individuals, count and quoted view.
                const threshold = reserved && (d.ref === reserved.ref ||
                    (d.across && d.population === 'independent' && reserved.anchor === d.anchor));
                const root = interior || (threshold ? s.scene.approaching : null);
                const dungeon = livingOf(s,root);
                if (d.across == null || !dungeon) {
                    if (d.ref && d.ref === thresholdSlot(s)?.ref) {
                        reject(d, 'dungeon_sight', 'The reserved encounter needs a witnessed sighting before entry.');
                        blockCreature(d);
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
                const cues = (d.desc || []).map(label => visualDetail(prose,label));
                if (!slot || slot.role !== 'minion' || slot.taken || resolved(s,slot) || slot.anchor !== d.anchor
                    || slot.at || d.count !== (slot.entities.length ? slot.entities.filter(id => statusOf(s,id) !== 'dead').length : slot.count)
                    || !d.present || !d.band || !narratedEvent(prose,d.across).ok || cues.length !== d.count
                    || cues.some(label => !label) || new Set(cues.map(normText)).size !== d.count) {
                    reject(d,'dungeon_sight','A threshold sighting needs a view of identifiable individuals of the entrance encounter and their actual distance.');
                    blockCreature(d);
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
                break;
            }
            case 'leave': {
                const who = mapRef(d.who);
                if (typeof who === 'string') perceive(who);
                v3({ leave: [who] }, d);
                // who walks off is not waiting at this place when Alaric comes back
                if (s.entities[who]?.at && !s.scene.present.includes(who)) emit({ t: 'entity.updated', d: { id: who, set: { at: null } } });
                // Patch 5: a creature that goes off stays in the area it left for a while (newEntity: the same one again)
                const creature = s.entities[who];
                if (creature?.kind === 'creature' && !s.scene.present.includes(who)) {
                    const left = { at: creature.sight_at || s.scene.at, minute: s.clock.minute, turn: s.turn, leg: false };
                    if (creature.slot) left.standing = false; // it walked away; this is only its last sighting
                    emit({ t: 'entity.updated', d: { id: who, set: { left } } });
                }
                break;
            }
            case 'position': {
                // Patch 5 (the Patch 4 gap): a group's ref moves each living member of it here, as aware, intent and
                // hostile do ("the east pair closes in"), never only the first; one creature's own ref moves that one
                // Patch 7.2B: a group's ref moves all of it only with scope all
                const r = whoOf(d, d.who);
                if (r.kind === 'unclear') break;
                const ids = r.ids.filter(who => !explicitTravel || s.entities[who]?.kind !== 'npc' || admitPresence(who, d));
                if (!ids.length) break;
                v3({ position: ids.map((who) => ({ who, band: d.band, cover: d.cover || undefined, ...(d.cluster ? { cluster: d.cluster } : {}) })) }, d);
                break;
            }
            case 'aware':
                // 4.3.0-c.6.6: a group's ref (creature.new count > 1) means each of them (live 07.10.2026: "kobold_small_a"
                // unaware reached only the first of the two small kobolds); its own Ambush awareness, not perception's
                // Patch 4: one that fought him (or watched his fight) a short while ago has not lost track of him because the
                // story says so: no Ambush from it (rules.combat.wary_min); his own stealth check is the engine's way
                // GPT-K-01 (K1): one who walked off during this stay is spoken of for that stay (their first sight, seeing):
                // the report brings nobody back
                const ids = whoOf(d, d.who).ids;
                const gone = ids.filter((who) => stayParted.has(who) && !s.scene.present.includes(who));
                const whos = ids.filter(who => !gone.includes(who) && (!explicitTravel || s.entities[who]?.kind !== 'npc' || admitPresence(who, d))); // Patch 7.2B: a group only with scope all
                const stillWary = d.level === 'unaware' ? [...whos, ...gone].filter(wary) : [];
                if (stillWary.length) {
                    reject({ ...d, who: stillWary.length === whos.length + gone.length ? d.who : stillWary }, 'engine_owned', `${stillWary.map((x) => entityLabel(s, x)).join(', ')} fought Alaric or watched his fight a short while ago and is still aware of him`);
                    const correction = `${stillWary.map((x) => entityLabel(s, x)).join(', ')} did not lose track of Alaric: ${stillWary.length > 1 ? 'they' : 'it'} fought him or watched his fight a short while ago and ${stillWary.length > 1 ? 'are' : 'is'} still aware of him. Only his own stealth catches ${stillWary.length > 1 ? 'them' : 'it'} unaware.`;
                    if (!corrections.includes(correction)) corrections.push(correction);
                }
                if (!whos.length) break;
                const left = whos.filter((who) => !stillWary.includes(who));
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
                const other = new Set(fw.accept.filter((x) => x.type === 'intent' && x.intent !== 'attack').flatMap((x) => resolveRef(s, content, x.who, { scope: x.scope ?? null, evidence: x.evidence ?? null, prose, groups, refs, single: mapRef }).ids));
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
                const individual = s.entities[subject];
                const life = normText(d.o);
                if (['npc', 'creature'].includes(individual?.kind) && normPredicate(d.p) === 'status' && ['dead', 'alive'].includes(life)) {
                    // Historical saves can carry death in the status fact alone. Preserve either booked form.
                    const recordedLife = statusOf(s, subject) === 'dead' ? 'dead' : individual.status;
                    if (recordedLife !== life) {
                        reject(d, 'entity_life', 'a free status fact cannot kill or revive an existing individual');
                        break;
                    }
                }
                if (d.p === 'share_terms' && s.entities[subject]?.kind==='npc' && s.party?.members[subject]) {
                    reject(d,'party_agreement','Only a booked party agreement establishes binding shares.'); break;
                }
                if (pcNameOnNpc(subject, d.p, d.o)) { reject(d, 'identity_subject', `"${String(d.o).slice(0, 40)}" is Alaric's name, not ${entityLabel(s, subject)}'s`); break; }
                // An encounter/group reference is not an individual Entity (Run 9).
                if (missingEntityRef(subject)) {
                    reject(d, /^mon\./i.test(subject) ? 'group_fact' : 'entity_fact', `fact subject ${subject} is not a known entity`);
                    break;
                }
                const object = typeof d.o === 'string' ? makeResolver(s, refs, content)(d.o, { exact: true }) || d.o : d.o;
                if (missingEntityRef(object)) {
                    reject(d, 'entity_fact', `fact object ${object} is not a known entity`);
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
                    const no = anchorRefusal(s, subject, anchorP, object, anchored);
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
                    reject(d, 'entity_fact', 'learning cannot reference an unknown NPC or creature');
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
                if (pcNameOnNpc(subject, d.p, d.o)) { reject(d, 'identity_subject', `"${String(d.o).slice(0, 40)}" is Alaric's name, not ${entityLabel(s, subject)}'s: what someone learns of him is about pc`); break; }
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
                v3({ attitude: [{ who, kind: d.kind, why: d.why, evidence: d.evidence }] }, d);
                break;
            }
            case 'memory': {
                // a memory keeps the moment, never the engine's state as a second truth (Decision Ownership): a clause
                // that states a contract's status, a payout, Quest XP, Guild rank or membership goes; the rest stays
                // Patch 3 (review): nor an act of his he did not choose (the fact firewall's pc_decision, in a memory's words:
                // "Alaric hunted and roasted wood pigeons" on a road he only travelled); what he did stays
                const fw = firewallContext(s, content, chronicle, excludedFoes);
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
                // natural batch on .191 (Warrior T70, main: testrun_10b/npc-20261115-103140Z/GEGENREVIEW_OPUS.md): a
                // thread of any kind that keeps a creature this reply could not book here or acting now ("… as the
                // two spear-goblins advanced") is refused; an update so refused leaves the thread as it was (the
                // hooting it told before). Sounds, traces, reports and creatures the engine booked stay.
                if (d.status !== 'resolved' && d.kind !== 'rumor' && refusedCreatureInThread(d.text, refusedCreatures, sceneCreatures(s))) {
                    reject(d, 'creature_continuity', 'a thread keeping a creature this reply could not book as here or acting now');
                    break;
                }
                // A refused Dungeon foe must not persist as an objective threat in Here.
                if (d.kind === 'threat' && d.status !== 'resolved' && unbookedDungeonThreat(d.text, excludedFoes)) {
                    reject(d, 'dungeon_foe_thread', 'unbooked Dungeon creatures cannot be stored as a current threat');
                    const fix = 'The described Dungeon creatures were not booked as present foes. A reported sighting is not a current attackable encounter.';
                    if (!corrections.includes(fix)) corrections.push(fix);
                    break;
                }
                // Patch 2: an id from the catalog's THREADS updates or resolves that thread (src/threads.js)
                // Patch 7.2C: no death the engine has not booked, in its text or its resolution; a rumour is someone's claim
                const rumour = d.kind === 'rumor';
                const text = rumour ? { text: overheard || d.text, refused: [] } : trueDeaths(d.text);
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
                // World establishes a staffed institution; its desk mechanics remain engine-owned.
                const proof = narratedEvent(prose, d.evidence);
                if (!cPath || rulesetOf(s) < 2 || !proof.ok) {
                    reject(d, 'guild_branch', proof.why || 'an operating staffed Guild branch must be established in the narration');
                    break;
                }
                const at = resolvePlace(s, d.place, emit, 0, { c: true, reported: true });
                const town = !at.error && settlementOf(s, at.id);
                const place = s.places[at.id];
                if (!town || !['site', 'interior'].includes(place?.kind) || dungeonOf(s, at.id) || otherGuildPlace(s, at.id)
                    || !/\bguild\b/i.test(`${place.name} ${d.evidence}`)) {
                    reject(d, 'guild_branch', at.error || 'a branch needs an identified Guild premises in a canonical settlement');
                    break;
                }
                // K2: the evidence names its staff, or the staff are the Guild desk's people the reply has here (decided
                // once the reply's people stand, below): who staffs a branch is the world's, not a word of the quote
                if (/\b(?:clerk|registrar|receptionist|staffed|operating)\b/i.test(d.evidence || '')) establishBranch(at.id);
                else branchesOwed.push({ d, id: at.id });
                break;
            }
            case 'place.reported': {
                // .190 (B5): the parts of a Living Dungeon are the engine's sections; a part told of is no place
                const told = livingPartTold(d.place);
                if (told) { reject(d, 'dungeon_way', told); break; }
                // Patch 2: a place someone tells of, a map shows or a rumour names: a known place by report, not a
                // place in the world as the story has shown it (src/v4/known.js)
                const r = reportPlace(s, d, emit, { by: d.by ? idOf(d.by) || null : null, place: (ref) => resolvePlace(s, ref, emit, 0, { c: cPath, reported: true }) });
                if (r.error) reject(d, 'place', r.error);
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
                if (byId && !local) { reject(d, 'elsewhere', `${byId.id} is a feature of ${placeName(s, byId.at)}, not of ${placeName(s, here)}; not copied`); break; }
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
                if (there) { reject(d, 'elsewhere', `${there.id} is a feature of ${placeName(s, there.at)}, not of ${placeName(s, here)}; not copied`); break; }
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
            case 'area':
                areaClass(d);
                break;
            case 'dungeon':
                dungeonClass(d);
                break;
            case 'recover': {
                const who = idOf(d.who) || 'pc';
                if(s.party?.members?.[who]) {
                    const paid=s.services?.find(v=>v.patient===who && v.service==='healing' && v.turn===s.turn &&
                        v.at===s.scene.at && v.id && !v.fulfilled);
                    const name=normText(s.entities[who].name);
                    const action=prose.split(/[.!?\n]/).find(line=>{
                        const target=normText(line).match(/\b(?:treats?|treated|heals?|healed|bandages?|bandaged|dresses|dressed|binds) (.+)/)?.[1];
                        return (target===name || target?.startsWith(name+' ') || target?.startsWith(name+"'s")) &&
                            narratedEvent(prose,line.trim(),{minWords:2}).ok;
                    });
                    if (!paid || !action || !s.scene.present.includes(who) || s.encounter) {
                        reject(d,'party_recovery','Only booked personal recovery changes a party profile.');break;
                    }
                    const r=v3({recover:[{who,...d.hp?{hp:d.hp}:{},...d.sta?{sta:d.sta}:{},why:'paid treatment '+paid.id}]},d);
                    if (r.events.some(e=>e.t==='resource.changed')) emit({t:'service.fulfilled',d:{id:paid.id,patient:who}});
                    break;
                }
                const serviced = (s.services || []).some((x) => x.turn === s.turn && !x.patient && ['lodging', 'healing', 'meal'].includes(x.service));
                if (who === 'pc' && !auth.rest && !serviced) { reject(d, 'recover', 'Alaric recovers only while resting or sleeping, or with lodging or healing he paid for'); break; }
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
                    const correction = `Alaric's purse did not change: the ${d.cp} cp from ${String(d.from).slice(0, 60)} in the last reply were not booked (${refusal.fix}).`;
                    if (!corrections.includes(correction)) corrections.push(correction);
                    break;
                }
                const coin = s.entities.pc.sheet.coin_cp;
                const cp = evidenced(d.cp, d.said, d);
                if (cp === null) {
                    reject(d, 'coin', `${d.cp} cp is no sum the reply names`);
                    const correction = `Alaric's purse did not change: the ${d.cp} cp from ${String(d.from).slice(0, 60)} in the last reply were not booked (the reply names no such sum).`;
                    if (!corrections.includes(correction)) corrections.push(correction);
                    break;
                }
                const wage = privateMode ? paymentJob(s, d, from, fw.accept.filter(x => x.type === 'quest.close' && x.status === 'completed').map(x => x.quest)) : null;
                if (wage) { deferSettlement(d, () => finishPayment(d, wage, from, cp), wage.job?.id); break; }
                grant('envelope.give');
                emit({ t: 'coin.changed', d: { id: 'pc', value: coin + cp, delta: cp, why: `${from ? entityLabel(s, from) : d.from}: ${String(d.why || 'a gift').slice(0, 80)}` } });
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
                if (deaths.refused.length && !deaths.text) { reject(d, 'engine_owned_combat', `a quest note of deaths the engine has not booked (${deaths.refused.map((x) => x.why).join('; ')})`); break; }
                let note = deaths.text;
                if (q.kind === 'guild_contract') {
                    // the one free-text rule of the Decision Ownership (src/v4/ownership.js), with the hunt's sign-off
                    const hunt = isHunt(q, content);
                    const delivery = cPath && rulesetOf(s) >= 2 && deliveryObjectives(q).length > 0;
                    const cut = stripOwned(note, { store: 'note', quest: q, extra: clause =>
                        (hunt && SIGN_OFF.test(clause) && REQUIRE.test(clause))
                        || (delivery && additionalContainerReturn(q, clause)) });
                    if (cut.claims.some((c) => wrongClaim(c, q)) && !corrections.includes(statusCorrection(q))) corrections.push(statusCorrection(q));
                    if (hunt && cut.other.length) {
                        // Prototype C (4.3.0-c.6): its contract slip shows the outcome; trophies are loot
                        const correction = cPath ? `"${q.title}" is a hunt contract: the Guild pays it at a Guild hall once its contract slip shows the outcome READY; no local inspection, witness, signature or trophy is required.`
                            : `"${q.title}" is a hunt contract: the Guild pays it on the trophies of the kills brought to a Guild hall; no local inspection, witness or signature is required.`;
                        if (!corrections.includes(correction)) corrections.push(correction);
                    }
                    if (delivery && cut.other.length) {
                        corrections.push(`"${q.title}": the original delivery destination and terms are unchanged. No additional return duty was booked.`);
                    }
                    if (!cut.kept.length) { reject(d, cut.other.length || cut.altered.length ? 'guild_quest_detail' : 'engine_owned_detail', 'a Guild contract note keeps the story; its status, payout, XP, rank and (for a hunt) the proof are the engine\'s'); break; }
                    note = cut.kept.join(' ');
                }
                emit({ t: 'quest.detailed', d: { id: q.id, note, schedule: d.schedule ? String(d.schedule).slice(0, 80) : null } });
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
        if (acceptedSteps.has(String(d.seq)) && ['arrive', 'enter', 'person.new'].includes(d.type)) settleCanonicalPurchases();
        if (d.type === 'arrive' && travel.some(t => t.seq === d.seq && t.ok && !t.cut) && sceneMatches(d.at)) visits.set(d.seq, sceneEpoch);
        if (acceptedSteps.has(String(d.seq)) && d.type === 'arrive' && s.scene.at !== atBefore) refusedScene = false;
    }
    rejectThrough(Infinity);
    // a hand-over whose offer never came to be (refused) stands as the story told it
    settleDeferred();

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

    // .181 (P2-2): the engine's road stop of a reply whose every local step was at the place he set out from (E3: a leg that
    // waits for what its step did not show keeps no point on the way: legWaits above)
    if (leg.pending.stop) bookLegPoint('stop');
    // .278 B1 (1A, GPT-B-01): a passing event and no arrival reported: he set off and is on the way, not back at the
    // place he left (never at his target: no arrival is made up)
    if (leg.pending.passing && s.scene.at === leg.start && !travel.some((t) => t.ok && t.seq !== undefined && !legBefore(t.seq))) bookLegPoint('passing');
    // .280 (Fable F2): a passing event and he is still on the way at the end of the reply: the leg's known target stays
    // his goal, to take up again or to leave for anything else (a halt sets it where its window is decided)
    const legTo = leg.to;
    if (leg.booked.passing && s.scene.at === leg.booked.passing && !auth.journey && typeof legTo === 'string' && s.places[legTo] && s.places[legTo].kind !== 'realm') {
        const previousStep = step;
        step = { kind: 'engine' };
        setIntentEvents(s, { goal: `reach ${placeName(s, legTo)}`, place: legTo, quote: leg.go.quote || null, why: 'he set off for it' }).events.forEach(emit);
        step = previousStep;
    }

    // Resolve delayed acquisition before checking this reply's delivery claims.
    while (implicitArrivals.length) applyExpected();

    // 3. what the extractor answered about the player's commands
    step = { kind: 'expected' };
    // E3 (§3.2, L10: standpoint or place is never alone a reason): his local reach or entry to a focus nothing identifies (no
    // mark) that the report has reached (expected.<seq>.arrived) and that booked no place of its own ended where he was, at it:
    // its receipt is answered – review round 2: every such step, also where a later step took him on. Its standpoint is booked
    // as an approach's (below) for the last of them only, where he still stands at its place and no arrival moved or was refused
    // .287 (GPT-U26-07): also his reach to an anchor of the open scene he is in (movement.js standsAtMark)
    const reachedHere = explicitTravel && !s.encounter ? (auth.local || []).filter((x) => ['reach', 'enter'].includes(x.relation) && (!x.mark || standsAtMark(s, content, x)) && typeof x.focus === 'string'
        && outcome.expected_keys?.[String(x.seq)] === 'go' && expected[String(x.seq)]?.arrived === true && !reachedGoals.has(String(x.seq))) : [];
    for (const x of reachedHere) reachedGoals.set(String(x.seq), x.at || startAt);
    const lastHere = reachedHere.at(-1);
    const reachStand = lastHere && (lastHere.at || startAt) === s.scene.at && !localBooked && !travel.some((t) => !t.ok)
        && !events.some((e) => e.t === 'scene.moved' && e.d?.at) ? lastHere : null;
    // E3 (§3.2/§3.7, review round 2): an approach he chose to a building whose planned end (approachEnd: its front or a place out in
    // the open within it, or where he is when the building he is in holds it) is where he stood and still stands ended as he chose
    // – no goal of the turn end, its receipt answered without an arrive (a refused way in keeps its own line); no arrival of it
    // brings anyone to him (met, below)
    const stoodAtEnd = new Set();
    if (explicitTravel && !s.encounter && s.scene.at === startAt) for (const g of auth.gos || []) {
        const end = approachEnd(s, content, g, startAt);
        if (end && atApproachEnd(s, content, end, startAt) && !reachedGoals.has(String(g.seq))) { reachedGoals.set(String(g.seq), startAt); stoodAtEnd.add(String(g.seq)); }
    }
    // ... and he stands at its door where the report has him reach it (arrived), where it ended and he still is, nothing refused
    // and nothing waited for (§4.6/6: a standpoint is no arrival evidence)
    const doorStep = explicitTravel && !s.encounter && !travel.some((t) => !t.ok) ? (auth.gos || []).find((g) => !g.after && !g.guide && approachEnd(s, content, g, startAt)
        && reachedGoals.get(String(g.seq)) === s.scene.at && expected[String(g.seq)]?.arrived === true) || null : null;
    let standpoint = null;
    for (const [k, type] of Object.entries(outcome.expected_keys || {})) {
        const e = expected[k];
        if (!e) continue;
        if (type === 'approach' && String(authApproach?.seq) === k) standpoint = e.standpoint;
        if (explicitTravel && type === 'go' && e.arrived === true && !reachedGoals.has(k) && !ambiguousWays.has(k)) {
            reject({ seq: Number(k), type: 'expected' }, 'arrival_evidence', 'reported arrival has no corresponding arrive delta; movement was not booked');
            corrections.push('An arrival was reported without its arrive event. Use the confirmed location; no implicit travel was booked.');
        }
        if (!explicitTravel && type === 'go' && e.arrived === true && !arrived && !s.encounter) {
            // the arrival the story showed without an arrive delta: where the answer says, else where he set off to
            const go = (auth.gos || []).find((g) => String(g.seq) === String(k));
            const at = viaStop(arrivalPlace(reportedTarget(s, auth, expected, e.at, k, sceneOf()) || e.at || go?.to || null));
            if (!at.error && at.id !== s.scene.at && !wayRefused(at.id, { seq: Number(k), type: 'expected' })) {
                const party = companions(e.with, { seq: Number(k), type: 'expected' });
                perceive();
                arriveThrough(at.id, party);
            }
        }
        if (type === 'activity' && !timeUsed && Number.isInteger(e.minutes) && e.minutes > 0) {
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
            if (name && explicitTravel && uncertainObject(name)) {
                reject({ seq: Number(k), type: 'expected' }, 'object_identity', 'the previous report did not locate this object here; a TAKE receipt needs an actual local source');
                continue;
            }
            // A bare confirmation cannot override a refused duplicate declaration. A genuinely new find
            // with no catalog conflict still uses the established fallback (e.g. the boards from the woodpile).
            // .281 Etappe 9 (U5): what he already holds is no source of a TAKE of a new thing (takeSources)
            if (name && cPath && rulesetOf(s) >= 2 && (refusedDuplicateTake.has(k) || (s.scene.at === state.scene.at && takeSources(state, name).length) || recoverClaims(name).length)) {
                if (!refusedDuplicateTake.has(k)) reject({ seq: Number(k), type: 'expected' }, 'object_identity', 'TAKE needs a physical source for this identified object; the receipt establishes no new copy');
            } else if (name && !isLooseCoin(name)) {
                // .281 Etappe 5 (B15, ENT-358): as many as his TAKE step took (commands.js take: auth.takeQty), and the
                // object is that step's own (the USE that waits for it reads it, below)
                const units = Number.isSafeInteger(auth.takeQty?.[k]) && auth.takeQty[k] > 1 ? auth.takeQty[k] : 1;
                const id = uniqueObjectId(s, tag, name);
                emit({ t: 'object.created', d: { object: { id, name, kind: 'item', stack: false, qty: units, unit: null, ...itemTraits(content, { name, balance: true }, s.clock.minute), holder: { entity: 'pc' }, marks: [], for_quests: [], source: { turn: s.turn, how: 'taken' } } } });
                takenByStep.set(String(k), id);
            }
        }
        if ((type === 'buy' || type === 'pay') && e.taken_anyway === true) overreach(type === 'buy' ? 'purchase' : 'payment', `the reply had Alaric ${type === 'buy' ? 'take or use what he had not bought' : 'pay'} although he had not agreed`);
        if ((type === 'buy' || type === 'pay') && e.priced === true) {
            for (const dec of s.decisions.filter((x) => x.seq === Number(k) && x.turn === s.turn && !x.priced)) emit({ t: 'decision.opened', d: { decision: { ...dec, priced: true } } });
        }
        if (type === 'sell' && !explicitTravel) sale(k, e);
        if (type === 'sell' && explicitTravel && e.sold && !events.some(x => x.t === 'transaction.completed' && x.d.to === 'pc')) {
            reject({ seq: Number(k), type: 'expected' }, 'sale_evidence', 'a sale summary cannot pay without an accepted matching bid');
        }
    }

    // Patch 5: a goal with no place (seek) is done where the extractor reports the GO for it arrived: the place the story
    // had him find. A place only named or seen on the way is no arrival
    if (arrived && arrived !== transit) {
        for (const g of auth.gos || []) {
            if (expected[String(g.seq)]?.arrived !== true) continue;
            const i = Object.values(s.intents || {}).find((x) => x.status === 'active' && x.seek && !x.place && (x.id === g.intent || (!g.to && normText(x.seek) === normText(g.newName || ''))));
            const found = explicitTravel ? reachedGoals.get(String(g.seq)) : arrived;
            if (i && found) emit({ t: 'intent.set', d: { intent: { ...i, place: found, status: 'done', updated: { turn: s.turn, minute: s.clock.minute }, why: `he found it: ${placeName(s, found)}` } } });
        }
    }

    // Prototype C: a real journey to another place takes time; without the story's own minutes a small fixed one
    // (rules.time.engine_clock), never 0. Only the minutes beyond the booked activities count as travel.
    // 4.3.0-c.6.6.2: the long one only where the way crosses a settlement's bounds (into or out of a town, from one to
    // another); a short move within the wilds (the next bend of a wolf trail) is local like one within a town
    for (const entry of pendingRoadTime) {
        // A confirmed approach within the current site can spend incidental scene time.
        const stayedHere = auth.gos?.some(g => {
            const reply = expected[g.seq];
            return reply?.arrived && (explicitTravel ? reportedArrivals.some(d => d.at === startAt && travel.some(t => t.ok && t.seq === d.seq)) && samePlace(s,endpoints.get(String(g.seq)),startAt,content) : reply.at && samePlace(s,reply.at,startAt,content)) && s.scene.at === startAt;
        });
        if (stayedHere && entry.delta.during == null && entry.minutes <= content.rules.time.engine_clock.go_min_same_settlement) {
            emit({ t:'time.advanced', d:{minutes:entry.minutes, why:'narration'} });
            timeUsed += entry.minutes;
            continue;
        }
        reject(entry.delta, 'travel_time', 'No travelled leg was established for these minutes.');
    }
    // Fachplan Reise/Ort/Szene §4.7 (N1, V4): an arrival of his local step takes the minutes the reply told, no minimum
    if (auth.c && arrived && arrived !== startAt && arrived !== transit && !continuation?.choice?.lodging && !(localBooked && localBooked === arrived)) {
        const t = content.rules.time.engine_clock;
        const continuationAtGoal = state.scene.approaching === arrived && auth.gos?.some(g => g.to === arrived);
        const floor = continuationAtGoal ? 0 : settlementOf(s, startAt) === settlementOf(s, arrived) ? t.go_min_same_settlement : t.go_min_elsewhere;
        if (journeyTime && lastRoadLeg) {
            bookRoadTime(Math.max(0, floor-travelMinutes),lastRoadLeg.travellers);
        } else {
            const travelled = timeUsed - booked;
            if (travelled < floor) { emit({ t: 'time.advanced', d: { minutes: floor - travelled, why: 'travel' } }); timeUsed += floor - travelled; }
        }
    }
    // .287 (GPT-287-02), K1 (GPT-K-02): a hunt he searched in this turn takes time even where the reply told none – the
    // engine's incidental minimum after it (pulse.js huntOwed, the same rule as for a reply the world never received)
    if (auth.c) {
        const m = huntOwed(s, content, { used: timeUsed, cap });
        if (m > 0) { emit({ t: 'time.advanced', d: { minutes: m, why: 'search' } }); timeUsed += m; }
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
            else if (ids.length) corrections.push(`ENGINE ENCOUNTER — ${sl.name ? sl.name : `${sl.count} ${sl.species}${sl.count > 1 ? 's' : ''}`} ${sl.count > 1 ? 'are' : 'is'} here in ${placeName(s, freshPart)} (the engine placed ${sl.count > 1 ? 'them' : 'it'} for this part of level ${a.floor}): the next reply shows ${sl.count > 1 ? 'them' : 'it'} at once.`);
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
    // The ordinary, accepted local place + present staff data also establish a branch. The optional
    // guild.branch delta remains useful for remote premises; omitting it cannot break a real local visit.
    // K2: the staff are the present people of the Guild desk (their role is the world's structured role), and the reply
    // shows one of them as a person here like any other (narratedPresence, Build .107): a narrated clause that names
    // them by a name, role or look of theirs and tells something besides – judged on that clause, not on a whole sentence
    // and not only by a job title ("a woman behind a counter was sorting contract slips" is the clerk the report
    // introduced). Hearsay, a future, a denial or quoted words show nobody. Another guild's premises is never a branch.
    if (cPath && rulesetOf(s) >= 2 && !hallOf(s, s.scene.at)) {
        const premises = lineage(s, s.scene.at).find(id => ['site', 'interior'].includes(s.places[id].kind)
            && /\bguild\b.*\b(?:hall|house|office|branch|desk|counter|reception)\b/i.test(s.places[id].name || '') && !otherGuildPlace(s, id));
        const staff = s.scene.present.filter(id => {
            const e = s.entities[id], occupation = truth(s, id, 'occupation')[0]?.o;
            // V3 introductions keep the structured role as their first descriptor. Older occupation
            // deltas sometimes resolved "clerk" to that NPC's own id instead of a literal profession.
            const role = occupation && !s.entities[occupation] ? occupation : e?.descriptors?.[0];
            return e?.kind === 'npc' && statusOf(s, id) !== 'dead' && (!e.at || e.at === s.scene.at)
                && /^(?:(?:adventurers['’]?\s+)?guild\s+)?(?:clerk|registrar|receptionist)$/i.test(String(role || '').trim());
        });
        const shown = staff.some((id) => {
            const e = s.entities[id];
            const labels = [e.name, e.known_name, truth(s, id, 'occupation')[0]?.o, ...(e.descriptors || [])].filter((x) => typeof x === 'string' && x.trim());
            return namingClauses(prose, labels).some((clause) => narratedPresence(prose, clause, labels).ok);
        });
        // a reply that tells the desk unmanned ("no clerk at the counter") establishes nothing
        const unmanned = /\bno\s+(?:\w+[ -]){0,2}(?:clerk|registrar|receptionist)\b/i.test(String(prose));
        // .286: a hall the story put in place of the Guild hall he set out for, in another settlement, stands as a place of
        // the story only; its people do not make it a branch (the hall of his own step stays the one he goes to)
        const sought = (auth.gos || []).filter((g) => typeof g.to === 'string' && s.places[g.to] && hallOf(s, g.to)).map((g) => settlementOf(s, g.to));
        const substitute = premises && sought.length > 0 && !sought.includes(settlementOf(s, premises));
        if (premises && shown && !unmanned && !substitute && settlementOf(s, premises) && !dungeonOf(s, premises)) establishBranch(premises);
    }
    // K2: a guild.branch whose evidence did not name its staff stands only if the premises now is a branch
    for (const { d, id } of branchesOwed) if (!hallOf(s, id)) reject(d, 'guild_branch', 'an operating staffed Guild branch must be established in the narration: its evidence names no staff and no clerk of the Guild desk is here');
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
        if (r.ok) system.push(`TURNED IN — ${q.title}: the Guild paid ${r.pay} cp.${settlementSplit(s, content, q, r)}`);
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
        if (type !== 'go' || (reachedGoals.has(k) && !stoodAtEnd.has(k)) || !Array.isArray(expected[k]?.met)) continue;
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
    if (cPath) impossibleEvents(s, content, emit);
    if (cPath) slipMarks(s, content, emit);
    // Arrival resets visibility as always. Only now, after this room's complete population (including
    // the Living Dungeon fallback), can the existing opposed Stealth check resolve this one GO.
    const approach = authApproach;
    // .269 (User19 T9): a standpoint joined from several narrated clauses counts when every part is narrated in order
    // (narratedSummary); a standpoint that is not taken over is diagnosed instead of dropped silently
    const reached = typeof standpoint === 'string' && standpoint.length <= 400 ? narratedSummary(prose, standpoint) : null;
    // User24 (Fachplan §1.4): on his way out into the settlement with his search there (E4a: his approach of before carrying
    // the search, approachWalk) his standpoint is one out there: kept where his arrival out in the settlement is booked (on a
    // way cut short there, only one the reply tells before the place he did not get into), never at the place he set out
    // from, and not over a shop he is inside. E4a (§5.1): the reply's global scene speaks against it only where it decides a
    // place (globalScene: not in a reply of Ruleset 2 that reports an arrival)
    const walk = approachWalk ? { town: approachWalk.to } : null;
    const outThere = !!walk && s.scene.at === walk.town && s.scene.at !== approach.at;
    const before = (q) => { const f = findQuote(prose, q); return f.state === 'found' && f.end <= walkedOut.before; };
    const local = approach && (walk ? outThere : approach.at === s.scene.at) && !s.encounter && typeof standpoint === 'string'
        && standpoint.length <= 400 && !travel.some(t => !t.ok) && reached?.ok
        && (walkedOut ? reached.parts.every(before) : globalScene == null || sceneMatches(globalScene));
    if (approach && typeof standpoint === 'string' && !local && !s.encounter && approach.at === s.scene.at) {
        reject({ seq: approach.seq, type: 'expected', standpoint: standpoint.slice(0, 160) }, 'standpoint_evidence',
            standpoint.length > 400 ? 'standpoint longer than one narrated clause' : walk ? `his way out into ${placeName(s, walk.town)} was not confirmed by an arrival there: no standpoint out there is kept at ${placeName(s, s.scene.at)}`
                : reached && !reached.ok ? reached.why : 'standpoint reported for another scene or a travel step that was not confirmed');
        const fix = `Alaric is still at ${placeName(s, s.scene.at)}: the last reply's way out into ${walk ? placeName(s, walk.town) : ''} is not confirmed by an arrival there, and where it showed him out there is not where he stands. The next reply continues at ${placeName(s, s.scene.at)}; he goes on out by his own next step.`;
        if (walk && !corrections.includes(fix)) corrections.push(fix);
    }
    // E3 (§3.2): his reach or entry to a focus he got to where he is (reachStand) changes his standpoint as an approach does:
    // to the focus he went to (a go receipt carries no standpoint of its own); of two such steps the later one's
    const stood = reachStand && !s.encounter && (!local || reachStand.seq > approach.seq) ? reachStand : null;
    // review round 2 (§3.7): his approach to a building that ended at it – the door the line had him stand at, unless a later
    // standpoint of the message replaces it
    const door = doorStep && !(stood && stood.seq > doorStep.seq) && !(local && approach.seq > doorStep.seq) ? doorStep : null;
    const standStep = door || stood || (local ? approach : null);
    if (standStep) {
        emit({t:'scene.focus', d:{text:door ? `the door of ${placeName(s, door.to)}` : stood ? String(stood.focus).slice(0, 400) : standpoint}});
        for (const id of [...s.scene.present]) if (s.entities[id]?.sight_at && !namedHere.has(id)) {
            emit({t:'scene.left',d:{id}});
        }
    }
    // Query only the evidence produced at this visit; a separate way or an
    // unexecuted destination search cannot grant a discovery at the starting place.
    const quarryChecks = (outcome.search_checks || []).filter(c => c.quarry && c.success && !c.result);
    if (quarryChecks.length === 1 && outcome.search_checks.length === 1) {
        const c = quarryChecks[0];
        const held = conditionals.find(k => k.kind === 'search' && k.seq === c.seq);
        const here = s.scene.at === c.at && (held ? held.done : !(auth.gos || []).length);
        if (here && !travel.some(x => !x.ok || x.cut)) {
            const since = events.findLastIndex(e => e.t === 'scene.moved' && e.d.at);
            const visit = events.slice(since + 1);
            const observed = reportedQuarry(s, content, c.quarry, visit);
            const singleWay = held && (auth.gos || []).length === 1 && reachedGoals.get(String(auth.gos[0].seq)) === c.at;
            const followed = local && approach?.mark && approach.seq < c.seq && !(auth.gos || []).length
                && s.threads[approach.mark]?.kind === 'sign' && c.quarry.goal === 'individual';
            const result = observed || (singleWay ? findIndividual(s, content, c.quarry, dice, emit)
                : followed ? quarryTrail(s, c.quarry, emit) : null);
            if (result) emit({ t:'search.quarry', d:{ seq:c.seq, turn:s.turn, at:c.at, result } });
        }
    }

    const localStealth = !!standStep && standStep.stealth && s.scene.present.some(id => id !== 'pc' && statusOf(s,id) !== 'dead');
    // Fachplan Reise/Ort/Szene §6.1 B (E1): his sneaking approach booked at the place it went to is checked there as a
    // sneaking way is at its end (the opposed Stealth check, observer awareness)
    // E3: as his sneaking reach or entry of something here (a local way the planner chose)
    const sneaking = approach?.stealth ? approach : (auth.local || []).find((x) => x.stealth && ['reach', 'enter'].includes(x.relation)) || null;
    const approachArrived = !!sneaking && !!localBooked && localBooked === s.scene.at && s.scene.at !== startAt && !s.encounter;
    const arrivedStealth = (stealthGo && stealthAt === s.scene.at && s.scene.at !== startAt && s.scene.at !== transit && !s.encounter) || approachArrived;
    if (localStealth || arrivedStealth) {
        const r = bookStealth(s, content, dice, emit, { what: localStealth ? 'local stealth' : 'arrival stealth', at: s.scene.at, turn: s.turn, seq: localStealth ? standStep.seq : approachArrived ? sneaking.seq : stealthGo.seq });
        stealthSettled = true;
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
            ...(pulse.exposure === 'travel' && pulse.passing ? { passing_point: leg.booked.passing, arrived_after_passing: !!leg.booked.passing && !!arrived && arrived !== leg.booked.passing && s.scene.at === arrived } : {}),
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
    if (sceneUnreached) {
        const now = placeName(s, s.scene.at);
        const correction = s.scene.at === sceneUnreached.at
            ? `Alaric remains at ${now}. The other scene was not reached: its people, objects and quest outcomes were not booked here. Continue from the canonical location; do not invent a completed journey.`
            : `Part of the last reply took place in a scene the engine did not book: its people, objects and quest outcomes there were not recorded. Alaric is at ${now}; continue from there.`;
        if (!corrections.includes(correction)) corrections.splice(Math.min(sceneUnreached.index, corrections.length), 0, correction);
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
    return { events, rejected, corrections, system, opened, state: s, arrivedHall, end: turnEnd(), ...(Object.keys(moves).length ? { moves } : {}), ...(cOpen.length ? { cOpen } : {}) };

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
        const at = (to) => to === here || moved.includes(to);
        const inside = (to) => at(to) || (moved.length > 0 && line.includes(to));
        const missed = [];
        const seen = new Set();
        const add = (to, cls, why, told, reached, extra = {}) => {
            if (to == null || to === 'here' || (typeof to === 'string' ? reached(to) : named(to?.name || to?.new?.name))) return;
            const name = typeof to === 'string' ? (s.places[to] ? placeName(s, to) : null) : String(to.name || to.new?.name || '').slice(0, 80);
            const key = typeof to === 'string' ? to : `name:${normText(name || '')}`;
            if (!name || seen.has(key)) return;
            seen.add(key);
            missed.push({ to: typeof to === 'string' ? to : null, name, cls, ...(why ? { why: String(why).slice(0, 200) } : {}), told, ...extra });
        };
        const steps = [...(auth.gos || [])];
        // a way's goal not reached: at the stop of that way (a trap, an encounter, the road's halt) that halt, once the reply
        // has him there (until then a trap's stop is the engine's secret, GPR1); else his arrival is not confirmed
        const legHalt = (g) => !!leg?.go && String(leg.go.seq) === String(g?.seq) && (leg.halt || leg.halted) && !!leg.booked?.stop && here === leg.booked.stop;
        const goalClass = (g) => ((g?.stop && here === g.stop) || legHalt(g) ? 'halt' : 'unconfirmed');
        const goalOf = (g) => (g?.to && s.places[g.to] ? g.to : (g?.name || g?.newName) ? { name: g.name || g.newName } : null);
        // (1) every arrival the reply reported that was not booked
        // V7/T9 (E2): an arrival at the goal of a way of his that did not happen because the attempt it built on failed is
        // barred there (the obstacle stopped him), not a place he did not choose
        const heldBy = (to) => typeof to === 'string' && (outcome.resolutions || []).some((r) => r.type === 'go' && r.status === 'refused'
            && /^needs step \d+$/.test(r.reason || '') && (planned || []).find((c) => c.seq === r.seq)?.to === to
            && (planned || []).find((c) => `needs step ${c.seq}` === r.reason)?.type === 'attempt');
        for (const x of rejected) if (x.type === 'arrive') add(x.to, x.cls || (x.rule === 'no_go' && heldBy(x.to) ? 'blocked' : endClass(x.rule, x.why)), x.why, true, at);
        // (2) a receipt: a known place he is not at; a new place only when the reply booked no arrival at all (its name
        // alone is never a reason, L10); a way's arrival without credit: its known goal he is not at, a new goal only
        // when nothing was booked (several new places for one new goal are no credit, P2, but no deviation either)
        for (const [k, e] of Object.entries(expected)) {
            const g = steps.find((x) => String(x.seq) === String(k));
            if (e?.at) {
                if (typeof e.at === 'string') add(e.at, goalClass(g), null, true, inside);
                else if (!moved.length && (e.at?.new?.name || e.at?.name)) add({ name: e.at.new?.name || e.at.name }, 'unconfirmed', null, true, inside);
            } else if (e?.arrived === true && g && !reachedGoals.has(String(k))) {
                const goal = goalOf(g);
                if (typeof goal === 'string' || !moved.length) add(goal, goalClass(g), null, true, inside);
            }
        }
        // (3) the goal of each way of his without a booked end, in the order of the message: his ways (gos) – a known goal,
        // and the new goal of his first way when the reply booked nothing – and a later way the engine refused before the
        // reply: a walk the hidden stop refused reads as one not reached until the reply has him at that stop (GPR1), a
        // later walk refused or left open for a reason of its own reads the same. Where the reply booked him on his way
        // (partial: he got as far as here), a goal still ahead is no deviation of the story: the card names it, nothing else
        const haltAt = (outcome.conditionals || []).find((c) => c.kind === 'spring' && c.success === false)?.at ?? null;
        const firstGo = Math.min(...steps.map((g) => g.seq).filter(Number.isInteger));
        // (a way his search for a trade may take, R1, is no goal he set out for: staying where he is ends it too)
        // E3 (§4.9 source 3, T14): a way that waited for a prerequisite or a guide keeps its goal as any way does – a reply that
        // told the arrival the report left out is never silent; its refused arrival keeps its own class (condition, source 1).
        // A local way to something shown (reach, enter with its anchor) has that as its goal, as a way to a place has
        const goals = steps.filter((g) => !reachedGoals.has(String(g.seq)) && !g.journey && !(g.search && g.search.seq === g.seq) && (g.to ? s.places[g.to] && s.scene.approaching !== g.to : !moved.length && g.seq === firstGo && (g.name || g.newName)))
            .map((g) => ({ seq: g.seq, to: goalOf(g), cls: goalClass(g) }));
        for (const g of auth.local || []) if (['reach', 'enter'].includes(g.relation) && g.mark && !localBooked && !reachedGoals.has(String(g.seq)))
            goals.push({ seq: g.seq, to: { name: g.focus }, cls: 'unconfirmed' });
        for (const r of outcome.resolutions || []) {
            if (r.type !== 'go' || !['refused', 'clarify'].includes(r.status) || !Number.isInteger(r.seq)) continue;
            const stopped = r.reason === 'walk stopped';
            if (stopped ? !!haltAt && here === haltAt : !(r.seq > firstGo && !HELD_BEFORE.has(r.reason))) continue;
            const to = (planned || []).find((c) => c.seq === r.seq)?.to;
            if (typeof to === 'string' && s.places[to]) goals.push({ seq: r.seq, to, cls: 'unconfirmed' });
        }
        for (const x of goals.sort((a, b) => a.seq - b.seq)) if (x.to !== startAt) add(x.to, x.cls, null, false, inside, moved.length ? { partial: here } : {});
        const dropped = {};
        for (const x of rejected) if (x.rule === 'scene_context') dropped[x.type] = (dropped[x.type] || 0) + 1;
        // §4.9/§4.2 (P2): whom the reply took along to an arrival not every way of which brings them (they stayed)
        const left = droppedWith.filter((w) => !s.scene.present.includes(w)).map((w) => s.entities[w]?.name || entityLabel(s, w));
        if (left.length) dropped.with = left;
        return { at: here, atName: placeName(s, here), focus: s.scene.focus || null, missed, ...(Object.keys(dropped).length ? { dropped } : {}),
            ...(ambiguousArrivals.length ? { ambiguous: ambiguousArrivals } : {}) };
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

    function finishPayment(d, { job: q, error }, from, cp) {
        const why = error || (!q.work || q.status !== 'completed' || blockedJobs.has(q.id) ? 'job is not completed through authorized work'
            : q.payment ? 'the agreed wages were already paid'
            : q.giver && from !== q.giver ? 'only this job\'s giver pays its wages'
            : q.payout_cp != null && q.payout_cp !== cp ? 'payment differs from the agreed job reward' : null);
        if (why) { reject(d, 'private_payment', why); corrections.push(`No private-job wages were booked: ${why}. Independent genuine gifts remain possible; never rename unpaid wages as a gift.`); return; }
        grant('envelope.give');
        emit({ t: 'coin.changed', d: { id: 'pc', value: s.entities.pc.sheet.coin_cp + cp, delta: cp, why: `Private job: ${q.title}` } });
        emit({ t: 'transaction.completed', d: { to: 'pc', from, cp, job: q.id, for: q.title, at: s.scene.at } });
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
        // an escort or delivery is ready where it arrives: a reply whose journey the engine refused has not
        // taken it there (live 30.09.2026: Millbrook refused, the escort "ready" in the same reply). What
        // counts is the story before this claim: a refused journey away with no arrival applied before it.
        // A refused step inside the place he is in (the factor leads him into her wool hall) or a refused move
        // after an applied arrival (review of 4.1.0) does not undo where the engine has him.
        const before = travel.filter((t) => t.seq < (d.seq ?? 0));
        if (before.some((t) => !t.ok && t.away) && !before.some((t) => t.ok) && (q.objectives || []).some((o) => ['ESCORT', 'DELIVER'].includes(o.verb))) {
            reject(d, 'quest_dependency', 'the escort/delivery destination was not canonically reached in this reply; readiness cannot depend on the refused arrival');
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

    /**
     * Prototype C (4.3.0-c.6): the person in this role Alaric met at this place and left there (entity.at): the only one,
     * or of several the one the newcomer's description alone matches (the clerk "with spectacles"); else nobody
     */
    // A body's first discovery uses the ordinary identity allocator without entering the living
    // encounter, population, materialisation, kill or loot paths. A later sighting can only
    // reveal the same body where its own record places it.
    function discoverBody(d, kind) {
        const refuse = why => {
            reject(d, 'body_discovery', why);
            if (kind === 'creature') blockCreature(d);
            else if (!s.scene.present.includes(idOf(d.ref))) blockedPeople.add(normText(d.ref));
        };
        if (!bodies.get(d) || d.present !== true || s.encounter || d.across || d.unseen || d.threat || (d.count || 1) !== 1) {
            refuse('the report does not establish one already dead individual at the confirmed scene');
            return;
        }
        const named = kind === 'npc' && d.name ? resolvePersonRef(s, d.name) : null;
        const byRef = idOf(d.ref) || Object.values(s.entities).find(e => e.source?.found_dead && e.source_ref === d.ref)?.id;
        if (named?.ambiguous || (byRef && named?.existing && byRef !== named.existing)) {
            refuse('the reported body has no unique identity');
            return;
        }
        const known = s.entities[byRef || named?.existing];
        if (known) {
            if (known.kind !== kind || known.status !== 'dead' || (!s.scene.present.includes(known.id) && known.at !== s.scene.at)) {
                refuse('an existing individual cannot be killed or relocated by a discovery');
                return;
            }
            refs.set(normText(d.ref), known.id);
            if (!known.source?.found_dead && !s.scene.present.includes(known.id)) emit({ t:'scene.entered', d:{id:known.id} });
            return;
        }
        const entry = kind === 'npc'
            ? {ref:d.ref,kind,name:d.name || undefined,anonymous:!d.name,desc:[d.role,...(d.desc || [])],traits:(d.desc || []).join(', ')}
            : {ref:d.ref,kind,species:d.species,anchor:d.anchor,desc:d.desc || []};
        const result = v3({new:[{ ...entry, present:false }]}, d, true);
        const entity = result.events.find(event => event.t === 'entity.created')?.d.entity;
        if (entity) refs.set(normText(d.ref), entity.id);
    }

    /** A known person's entry into the scene (enter, and E2-A met): the V3 entry, the .158 desk witness, their place. */
    function enterKnown(who, d) {
        v3({ enter: [who] }, d);
        if (s.scene.present.includes(who)) {
            if (s.entities[who]?.kind === 'npc' && s.entities[who].at !== s.scene.at)
                emit({ t: 'entity.updated', d: { id: who, set: { at: s.scene.at } } });
            for (const ref of [...blockedPeople]) if (idOf(ref) === who) blockedPeople.delete(ref);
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
            reject(d, 'npc_presence', `The recorded state does not permit ${who} here.`);
            deniedPresence.add(who);
            return false;
        }
        // GPT-K-01 (K1; was the destination-stealth case alone): whom he left behind where he moved on from in this reply,
        // or who walked off in it, an observation of this reply (aware, position) does not bring here: their return is an
        // arrival or entry the reply reports (enter, met). Back at the very place he left them, they are still there.
        // Everyone else stays where they were (Patchnote .181, .286).
        if ((d.type === 'aware' || d.type === 'position') && parted.has(who) && parted.get(who) !== s.scene.at && !s.scene.present.includes(who)) {
            reject(d, 'npc_presence', `${who} stayed where Alaric parted from them in this reply; an observation does not bring them here, only a reported arrival or entry.`);
            deniedPresence.add(who);
            return false;
        }
        if (!s.scene.present.includes(who)) enterKnown(who, d);
        return s.scene.present.includes(who);
    }

    /** The GO step an actual arrival at this place answers (the first not yet met one, by its place). */
    function goStepAt(id) {
        // §4.2 (P2): only the way this arrival belongs to (its window), only one; an ambiguous arrival credits none
        if (arrivalAmbiguous) return null;
        // E3 (§3.2): a way out (exit) reached what it went out into at any place of it (the street of the town); E4a: also a way
        // out with his search, at the end it took (a street, a business: the end its step allowed, movement.js stepsAllow)
        const out = (k) => (auth.gos || []).some((g) => String(g.seq) === k && g.relation === 'exit' && typeof g.to === 'string' && lineage(s, id).includes(g.to));
        // E3 (§3.2/§3.7, review round 2): an approach he chose to a building reached what he chose at its planned end – its front,
        // or a place out in the open within it (the street at its door)
        const front = (k) => (auth.gos || []).some((g) => String(g.seq) === k && atApproachEnd(s, content, approachEnd(s, content, g, startAt), id));
        const goal = (keys) => keys.filter(k => !reachedGoals.has(k)).sort((a, b) => Number(a) - Number(b)).filter((k) => {
            const endpoint = endpoints.get(k);
            return endpoint && (typeof endpoint === 'string' ? endpoint === id || out(k) || front(k) : samePlace(s,id,endpoint,content));
        });
        if (!arrivalWindow) return goal([...endpoints.keys()])[0] ?? null;
        // the way of this arrival whose goal it is; where the report's own evidence named another way, the one way (story
        // order from the last one on) whose goal this place is (rule 3)
        let hits = goal([...endpoints.keys()].filter((k) => arrivalWindow.has(k)));
        if (!hits.length) { const ways = (auth.gos || []).map((g) => String(g.seq)); hits = goal([...endpoints.keys()].filter((k) => ways.indexOf(k) >= lastWay)); }
        return hits.length === 1 ? hits[0] : null;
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

    /** .282 (delta-1.21): the known people a person.new says it is not – one id or a list, by id or by a reference. */
    function excludedBy(d) {
        return (Array.isArray(d?.distinct_from) ? d.distinct_from : [d?.distinct_from]).filter((x) => typeof x === 'string' && x.trim())
            .map((x) => (s.entities[x] ? x : idOf(x))).filter(Boolean);
    }

    function keptHere(d) {
        const headOf = (x) => { const w = normText(x).split(' '); const end = w.findIndex((y) => RELATION_WORDS.has(y)); return (end < 0 ? w : w.slice(0, end)).at(-1); };
        const want = headOf(d.role);
        if (!want) return null;
        // NPC E2-A (R4): never the person the answer says this one is not, never a historical group entity
        const kept = Object.values(s.entities).filter((e) => e.kind === 'npc' && e.at === s.scene.at && !s.scene.present.includes(e.id) && statusOf(s, e.id) !== 'dead'
            && !(cPath && rulesetOf(s) >= 2 && (excludedBy(d).includes(e.id) || isGroupPerson(e)))
            && [truth(s, e.id, 'occupation')[0]?.o, ...(e.descriptors || [])].filter(Boolean).some((x) => headOf(x) === want));
        if (kept.length < 2) return kept[0]?.id || null;
        const roleWords = new Set(normText(d.role).split(' '));
        const words = (x) => new Set(normText(x).split(/[^a-z]+/).filter((w) => w.length > 3 && !roleWords.has(w)));
        const told = words((d.desc || []).join(' '));
        const score = kept.map((e) => [...words([e.traits, ...(e.descriptors || [])].join(' '))].filter((w) => told.has(w)).length);
        const best = Math.max(...score);
        return best > 0 && score.filter((x) => x === best).length === 1 ? kept[score.indexOf(best)].id : null;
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
            if (!e || !['npc', 'creature'].includes(e.kind) || e.status === 'dead') { reject(d, 'world_rule', `arrive.with: unknown person ${String(ref).slice(0, 40)}`); continue; }
            // .286 (OPT A3; Berrin the cooper, the Thornden scribe, the hostess, the Guild clerk): someone the report has "with" him
            // at the place the world keeps them (their recorded place is this destination) did not travel with him – they are
            // there when he arrives (admitPresence after the arrival: the dead, one waiting elsewhere in his party, one bound
            // to a fight elsewhere stay as they are)
            if (!s.scene.present.includes(id) && dest && e.kind === 'npc' && e.at === dest) { metAtArrival.add(id); continue; }
            if (!s.scene.present.includes(id)) { reject(d, 'world_rule', `arrive.with: ${id} was not with Alaric`); continue; }
            if (['wait','left'].includes(s.party?.members?.[id]?.mode)) { reject(d,'party_wait','Not travelling with Alaric.'); continue; }
            if (!out.includes(id)) out.push(id);
        }
        return [...new Set(out)];
    }

    /**
     * 4.3.0-c.6.6: a new place he reaches after this reply has taken him out of the settlement it began in does not lie
     * in that settlement (live 07.10.2026: "arrive Thornwick", then "arrive Thornwick chapel infirmary" in a chapel the
     * extractor parented to Ashbridge, the town he had left). Its stated parent there becomes where he is now. Prototype C.
     */
    function onward(ref) {
        const from = settlementOf(s, startAt);
        const now = settlementOf(s, s.scene.at);
        if (!cPath || !from || now === from || !ref || typeof ref !== 'object') return ref;
        const fix = (r) => {
            const n = r?.new;
            if (!n || typeof n !== 'object' || ['realm', 'region', 'wilderness', 'settlement'].includes(n.kind)) return r;
            if (n.parent && typeof n.parent === 'object') return { new: { ...n, parent: fix(n.parent) } };
            if (typeof n.parent === 'string' && s.places[n.parent] && settlementOf(s, n.parent) === from) return { new: { ...n, parent: now || s.scene.at } };
            return r;
        };
        return fix(ref);
    }

    /**
     * Would an arrival take Alaric away from where he is: out of his settlement, or, outside one, away from his place?
     * A new site or room with no parent, or with a parent here, is a step inside (the story's "she led him into the
     * wool hall"); a new settlement, region or wilderness is always away.
     */
    function leavesHere(ref) {
        const here = settlementOf(s, s.scene.at) || s.scene.at;
        const inside = (id) => typeof id === 'string' && !!s.places[id] && (settlementOf(s, id) || id) === here;
        if (typeof ref === 'string') return !inside(ref);
        const n = ref?.new;
        if (!n || typeof n !== 'object') return true;
        if (!['district', 'site', 'interior'].includes(n.kind)) return true;
        if (n.parent === null || n.parent === undefined) return false;
        return typeof n.parent === 'string' ? !inside(n.parent) : leavesHere(n.parent);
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
        const literal = (w) => moneyLiteral(prose, money.quote, { content, currencyQuote: money.currency_quote ?? null, within: w });
        const near = money && within ? literal(within) : null;
        let ev = near || { state: 'missing', reason: 'no_action_anchor', source: null };
        if (ev.state === 'incomplete' && within && narratedEvent(prose, money.quote).ok) {
            const takes = (outcome.resolutions || []).filter(r => r.type === 'take' && r.status === 'authorized' && auth.takeNames?.[r.seq]);
            if (takes.length === 1) ev = countedReceipt(prose, money, within, content,
                { quote: takes[0].quote, object: auth.takeNames[takes[0].seq] }) || ev;
        }
        const at = ev.source?.ranges?.[0] || null;
        // the record identity of a gift stays its reported handover (said), as before: the same money words or the same
        // amount from the same giver alone are no repetition (§7.2)
        const giftId = `gift.${tag}.${hash32(`${from || d.from}|${normText(d.said || money?.quote || '').replace(/[^a-z0-9]+/g, ' ').trim()}`)}`;
        const refuse = (rule, why, fix) => {
            reject(d, rule, why);
            const correction = `Alaric's purse did not change: the ${d.cp} cp from ${String(d.from).slice(0, 60)} in the last reply were not booked (${fix}).`;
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
        if (ev.state !== 'verified' || notNow)
            return refuse('coin_evidence', ev.state === 'incomplete' ? 'the handed-over amount is not complete in the reply' : 'a gift needs the exact words of a current handover with its full amount; promises, recounts and invented quotes do not pay', 'the reply does not show this amount handed over now');
        if (from === 'pc') { reject(d, 'coin', 'Alaric does not gift himself coin'); return; }
        if (at && giftRanges.some(r => r.start < at.end && at.start < r.end)) return refuse('coin_already_received', 'the same handover is reported twice in this reply', 'it is the same handover as another report');
        const refusal = coinRefusal(d, from);
        if (refusal) return refuse(refusal.rule, refusal.why, refusal.fix);
        const cp = ev.cp;
        if (cp !== d.cp) emit({ t: 'note', d: { kind: 'amount.corrected', seq: d.seq, type: d.type, reported_cp: d.cp, said: String(money.quote).slice(0, 60), cp } });
        if (at) giftRanges.push(at);
        grant('envelope.give');
        const coin = s.entities.pc.sheet.coin_cp;
        emit({ t: 'coin.changed', d: { id: 'pc', value: coin + cp, delta: cp, why: `${from ? entityLabel(s, from) : d.from}: ${String(d.why || 'a gift').slice(0, 80)}` } });
        emit({ t: 'transaction.completed', d: { to: 'pc', from: from || String(d.from), cp, at: s.scene.at, gift: { id: giftId, said: String(money.quote).slice(0, 300), why: String(d.why || 'a gift').slice(0, 120) } } });
    }

    function coinRefusal(d, from) {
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
        if (paidSale) return { rule: 'engine_booked', why: `sale proceeds come only through an accepted bid; the sale credited here (${String(paidSale.for).slice(0, 80)}, ${paidSale.cp} cp) is not paid again`, fix: `only the sale of ${String(paidSale.for).slice(0, 80)} was credited (${paidSale.cp} cp); a recount is not another handover, and anything else is not sold until its bid is accepted` };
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
        if (giver?.kind === 'npc' && statusOf(s, from) !== 'dead' && s.scene.present.includes(from)) {
            // The same reply cannot use a death the engine refused as the source of a voluntary handover.
            // The firewall can reject a later step before World reaches it; only prior claims concern this gift.
            const disputed = events.some(event => {
                if (event.t !== 'delta.rejected' || !['entity_life', 'engine_owned_fact'].includes(event.d.rule)) return false;
                const claim = event.d.item;
                return claim?.type === 'fact' && claim.seq < d.seq && normPredicate(claim.p) === 'status'
                    && normText(claim.o) === 'dead' && idOf(claim.s) === from;
            });
            if (disputed) return { rule: 'pc_inventory', why: 'the report identifies this giver as dead and cannot establish their voluntary handover', fix: 'this report did not establish a handover by that living person' };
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
    /** Hotfix 7.2.1: the GO legs after the one that reached `id`, each reported arrived, in order; none when no leg names it. */
    function laterLegs(id) {
        const all = Object.entries(outcome.expected_keys || {}).filter(([, type]) => type === 'go').map(([k]) => Number(k)).sort((a, b) => a - b);
        const to = (k) => [expected[k]?.at, (auth.gos || []).find((g) => String(g.seq) === String(k))?.to];
        const reached = all.filter((k) => expected[k]?.arrived === true && to(k).includes(id));
        if (!reached.length) return [];
        // the way goes leg by leg: one not reached ends it, whatever a later leg reports
        const out = [];
        for (const k of all.filter((x) => x > Math.max(...reached))) {
            if (expected[k]?.arrived !== true) break;
            out.push(k);
        }
        return out;
    }

    function viaStop(at) {
        const stop = (auth.gos || []).map((g) => g.stop).find(Boolean);
        if (at.error || !stop || at.id === stop || s.scene.at === stop) return at;
        // cut: the place the report named beyond the stop (R3b: its told minutes are refused)
        return wayBetween(s, s.scene.at, at.id).path?.includes(stop) ? { id: stop, cut: at.id } : at;
    }

    function wayRefused(to, d, { forced = false, cut = null } = {}) {
        const from = s.scene.at;
        if (to === from) return null;
        if (!dungeonOf(s, from) && !dungeonOf(s, to)) {
            // Fachplan Reise/Ort/Szene §3.5/§4.6.2 (E2): a place inside a building he is not in is reached through its
            // threshold; a threshold barred from outside is a way out of that outside place into its inside (movement.js
            // thresholdBar, the rule moved there unchanged with .286, GPT-286-01). Where the barred threshold's outside lies
            // on his chosen way and he is not there yet, the way is cut short there (§3.5/2, V6: cut(outside) says whether
            // it may end there)
            const bar = forced ? null : thresholdBar(s, content, from, to);
            if (!bar) return null;
            const why = `the way to ${placeName(s, to)} is barred by ${bar.bar.name} (${bar.bar.id}), which he has not got past`;
            const outside = otherEnd(bar.link, bar.id);
            reject(d, 'passage', why);
            if (cut && outside !== from && state.places[outside] && placeSide(s, content, outside) === 'outside' && cut(outside)) return { why, cut: outside };
            const fix = `Alaric is still in ${placeName(s, from)}: ${why}; he did not get there.`;
            if (!corrections.includes(fix)) corrections.push(fix);
            return why;
        }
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
        // a room of another dungeon only where he set out for that dungeon (no jump from one ruin into another's room);
        // .190: under ruleset 2 the movement proof decides this before the way (movement.js allowedArrival)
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
    /** .190 (B5): the section this turn's step previews (sections.js), made at his confirmed arrival; {refuse} for a room
     * the story makes in a Living Dungeon; null where the arrival is no arrival in a Living Dungeon */
    function sectionArrival(ref) {
        if (oldSteps) return null;
        // the step's preview he goes on from here (a second step of the message goes on from the first one's part)
        const previews = (auth.gos || []).map((g) => g.section).filter(Boolean);
        let p = previews.find((x) => x.from === s.scene.at && !s.places[x.id]) || previews.find((x) => !s.places[x.id]) || previews.at(-1) || null;
        if (!p && typeof ref === 'string' && !s.places[ref]) {
            const leg = stepsOf(s,auth.gos).find(g => journeySection(s,g) === ref);
            if (leg) p = {id:ref,root:leg.to,from:leg.to,level:1,k:1,down:false,name:'part 1 of level 1'};
        }
        const n = ref && typeof ref === 'object' && ref.new && typeof ref.new === 'object' ? ref.new : null;
        const parent = n ? (typeof n.parent === 'string' && s.places[n.parent] ? n.parent : n.parent == null ? s.scene.at : null) : null;
        const root = p?.root || (parent ? trueDungeonOf(s, parent) : null);
        if (!livingOf(s, root)) return null;
        const inside = n && ['interior', 'site'].includes(n.kind) && parent && trueDungeonOf(s, parent) === root;
        if (inside && s.scene.at === root && p?.from === root &&
            expected[(auth.gos || []).find(g=>g.section?.id === p.id)?.seq]?.arrived === false)
            return {id:root};
        if (!p && inside && trueDungeonOf(s, s.scene.at) !== root) {
            // from outside: a step to the Dungeon by its name goes in through its gate (the gate check is the way's) into
            // its first part; a step that names the gate ends there, and no step for it is a room elsewhere (movement.js)
            const step = stepsOf(s, auth.gos).find((g) => g.enter?.root === root);
            if (!step || step.enter.gate || roomByName(s, root, n, s.scene.at)) return null;
            const first = firstSection(s, root);
            if (s.places[first]) return { id: first };
            p = { id: first, root, level: 1, k: 1, from: root, down: false, name: 'part 1 of level 1' };
        }
        if (p && sectionReport(s,root,p.id,ref)) {
            if (!s.places[p.id]) {
                const told = n?.name ? String(n.name).trim().slice(0, 80) : '';
                // named once by this report; a name that says another level is not the engine's part
                const named = namedLevel(told);
                const name = told && (named == null || named === p.level) ? told : p.name;
                emit({ t: 'place.created', d: { place: { id: p.id, name, kind: 'interior', parent: p.root, realm: s.places[p.root]?.realm ?? null, tags: [], by: 'dungeon', level: p.level, section: p.k, created: { turn: s.turn, minute: s.clock.minute } } } });
                emit(linkEvent(newLink(s, { a: p.from, b: p.id, how: 'dungeon', by: 'dungeon', both: true, dir: p.down ? 'down' : null, name: p.down ? 'the way down' : null })));
            }
            return { id: p.id };
        }
        // a part he knows that his step goes to, told in other words: that part (named once, never renamed)
        if (inside && !p) {
            if (roomByName(s, root, n, s.scene.at)) return null;
            const known = stepsOf(s, auth.gos).map((g) => g.to).find((id) => id && id !== root && s.places[id] && trueDungeonOf(s, id) === root);
            if (known) return { id: known };
        }
        // at the gate, not going in: a place told as the Dungeon's is the gate he stands at (its watch-house, its yard)
        if (inside && s.scene.at === root) {
            system.push(`AT THE GATE — ${String(n.name).slice(0, 60)} is at the gate of ${s.places[root].name}: he is there; its parts are reached only by going in.`);
            return { id: root };
        }
        if (inside) return { refuse: `${n.name} is no part of ${s.places[root].name}: its parts are the engine's, reached by going on, back, down or out` };
        return null;
    }
    /** .190 (B5): why a place told of is no place: a part of a Living Dungeon, or null. */
    function livingPartTold(ref) {
        const n = ref?.new && typeof ref.new === 'object' ? ref.new : null;
        if (!explicitTravel || oldSteps || !n || !['interior', 'site'].includes(n.kind)) return null;
        const parent = typeof n.parent === 'string' && s.places[n.parent] ? n.parent : n.parent == null ? s.scene.at : null;
        const root = parent ? trueDungeonOf(s, parent) : null;
        return livingOf(s, root) && parent ? `the parts of ${s.places[root].name} are the engine's sections, reached by going on; one told of is no place` : null;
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
        const target = go.to || placeIdentity(s, endpoints.get(String(go.seq)), content, { c: true });
        if (target) return hallOf(s, target) === hall;
        return guildDestination(s, go.newName || go.name, town, { allowNew: true })?.id === hall;
    }

    /** Both explicit branch evidence and accepted local staff use the same persistent place identity. */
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
        return g?.refuse || (g?.fee ? `${g.keeper} has not let him past the gate: the entry fee (${g.fee} cp) is not paid` : null);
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
        const into = arrived && made(arrived) && (d.to === arrived || normText(d.to?.new?.name || d.to?.new || '') === normText(s.places[arrived]?.name || ''));
        const a0 = d.from === null || d.from === undefined ? { id: into ? s.scene.history?.at(-1) || startAt : s.scene.at } : place(d.from);
        if (a0.error) { reject(d, 'place', a0.error); return; }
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
        if (b0.error) { reject(d, 'place', b0.error); return; }
        const dun = dungeonOf(s, a0.id) || dungeonOf(s, b0.id);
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

    /** Classification fixes world defaults, never arrival, population replacement or existing creatures. */
    function areaClass(d) {
        const levels = [d.min_level, d.max_level];
        if (rulesetOf(s) < 2 || !validEncounterLevels(content, levels)
            || !['seen', 'guild'].includes(d.how) || !d.evidence?.trim() || !prose.includes(d.evidence)) {
            reject(d, 'area', `a fixed ${content.outdoorRanks} area needs a supported level window and the reply’s actual seen/Guild evidence`); return;
        }
        const at = d.place == null ? { id: s.scene.at } : place(d.place);
        const p = s.places[at.id];
        if (!p || !['region', 'wilderness', 'site'].includes(p.kind) || trueDungeonOf(s, at.id)
            || (d.how === 'seen' && !lineage(s, s.scene.at).includes(at.id))
            || (d.how === 'guild' && !normText(d.evidence).includes(normText(p.name).replace(/^the /, '')))) {
            reject(d, 'area', 'classify an outdoor area actually reached, or established by Guild knowledge; never a town or true Dungeon'); return;
        }
        if (p.encounter_levels && p.encounter_levels.some((v, i) => v !== levels[i])) {
            reject(d, 'world_canon', `${p.name} keeps its established area levels ${p.encounter_levels.join('–')}`); return;
        }
        if (!p.encounter_levels) emit({ t: 'place.updated', d: { id: at.id, set: { encounter_levels: levels } } });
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
            reject(d, 'place', 'a new Dungeon room needs its Dungeon parent; the current building is not its implied root');
            return;
        }
        const at = d.place === null || d.place === undefined ? { id: s.scene.at } : place(d.place);
        if (at.error) { reject(d, 'place', at.error); return; }
        const root = trueDungeonOf(s, at.id) || complexOf(s, at.id) || (['wilderness', 'site', 'interior'].includes(s.places[at.id]?.kind) ? at.id : null);
        if (!root) { reject(d, 'world_rule', 'a Dungeon is a cave, ruin or site of its own, not a settlement or a land'); return; }
        const order = content.rules.ranks.order;
        const [lo, hi] = [d.rank_min || d.rank_max, d.rank_max || d.rank_min].sort((a, b) => order.indexOf(a) - order.indexOf(b));
        const r = classified(s.places[root].dungeon, { theme: d.theme, rank: lo ? { min: lo, max: hi } : null, level: d.level, control: d.control, how: d.how }, s.turn, s.places[root].by);
        if (r.conflicts.length) {
            const c = s.places[root].dungeon;
            const was = r.conflicts.map((k) => (k === 'rank' ? `Rank ${rankText(c.rank)}` : k.startsWith('level:') ? `level ${k.slice(6)} Rank ${rankText(c.levels[k.slice(6)])}` : `${k} "${c[k]}"`)).join(', ');
            reject(d, 'world_canon', `${s.places[root].name}: ${was} as established; a Dungeon does not change with the telling`);
            const fix = `${s.places[root].name} stays as established: ${was}.`;
            if (!corrections.includes(fix)) corrections.push(fix);
        }
        if (d.how !== 'rumor') markEvents(s, root).forEach(emit);
        if (JSON.stringify(r.next) !== JSON.stringify(s.places[root].dungeon || null)) emit({ t: 'place.updated', d: { id: root, set: { dungeon: r.next } } });
    }

    // Fachplan Reise/Ort/Szene §4.5 (E1): the one writer of his position – every arrival of this reply (a step's end, the
    // PULSE stop on the road, a forced move, a cut-short way) is booked here and only here (scene.moved with a place)
    function bookArrival(id, party = [], voluntary = true, route = null, reportSeq = null) {
        const returning = voluntary && s.scene.history?.at(-1) === id &&
            sameSettlement(s, s.scene.at, id) && !trueDungeonOf(s, id) &&
            !trueDungeonOf(s, s.scene.at);
        // .277 (K1.4): a step into a Dungeon's part names that part as its section (its "to" stays empty)
        // .281 (GPT-280-01, ENT-313): the step whose followers go with him (and stay when he goes alone): at a point on the
        // way of the leg, the leg itself (route); else the step that goes to this place; else, at the leg's own arrival at a
        // place its words did not name yet (a new place, a goal, a journey's end: its reported endpoint), the leg
        const routes=route ? [route].filter(go=>go.followers) : arrivalAmbiguous ? [] : (auth.gos || []).filter(go=>(go.to===id || go.section?.id===id) && go.followers);
        if (!route && !routes.length && leg?.go?.followers && step?.type==='arrive' && goStepAt(id)===String(leg.seq)) routes.push(leg.go);
        // Fachplan Reise/Ort/Szene §6.2 (E2, E4a: the step's own search): his way out with his search (exit + search: R1, or the
        // GO form) takes its followers to every end it books in the settlement it goes out into (a street, a business), as a way
        // to its goal does; alone, they stay. His approach of before with the search brings its own (the adapter's arrival, next)
        if (!route && !routes.length && !arrivalAmbiguous && step?.type === 'arrive') {
            const walk = (auth.gos || []).find((g) => g.relation === 'exit' && g.search && g.followers && typeof g.to === 'string' && lineage(s, id).includes(g.to));
            if (walk) routes.push(walk);
        }
        if (continuation?.choice?.approach && step.type==='arrive' && continuation.delta.seq===step.seq && authApproach?.followers) routes.push(authApproach);
        // Fachplan Reise/Ort/Szene §6.1 B (E1): the followers of his local step (an approach, a search) go with him to where
        // it ends, and stay when he goes alone, as on a way of his (local[].followers)
        if (!route && !routes.length && localRoute?.followers?.length) routes.push(localRoute);
        if (voluntary && routes.length===1) {
            const route=routes[0];
            const companions=following(s).filter(m=>route.followers.includes(m.who)).map(m=>m.who);
            party=route.solo ? party.filter(who=>!route.followers.includes(who))
                : [...new Set([...party,...companions])];
        }
        arrivals.add(id);
        if (explicitTravel) deskHandlers();
        sceneEpoch++;
        const town = locationOf(s, id);
        const from = s.scene.at;
        if (!voluntary) lastRoadLeg = null;
        if (id !== from && journeyTime && voluntary) {
            const travellers = ['pc', ...following(s).filter(m => party.includes(m.who)).map(m => m.who)];
            const seq = step?.type === 'arrive' ? step.seq : reportSeq;
            const spans = pendingRoadTime.filter(x => x.end === seq);
            lastRoadLeg = { at:id, seq, travellers, measured:spans.length > 0 };
            if (spans.length) {
                pendingRoadTime = pendingRoadTime.filter(x => x.end !== seq);
                for (const span of spans) bookRoadTime(span.minutes, travellers);
            }
        }
        // Patch 7: whether he knew a way here before he took it (else the way he took is kept). .190 (D1b): walking
        // between two rooms of a building no longer makes it a place explored room by room (only an older save's stays)
        const dun = dungeonOf(s, id);
        const knownWay = dun || dungeonOf(s, from) ? !!wayBetween(s, from, id).path : true;
        // whoever does not come along stays at the place he leaves (entity.at): "the driver" there is that driver again.
        // They are not put back into the scene when he returns: only the story knows whether they are still there (the
        // replay of 30.09.2026 would have had Aldsa waiting at the ford while she was in Millbrook); it brings them in.
        for (const who of s.scene.present) {
            const e = s.entities[who];
            if (who === 'pc' || party.includes(who) || e?.status === 'dead') continue;
            // Patch 5: a living creature he leaves behind stays where it was (entity.left): the story may show the same
            // ones again there, never unhurt copies of them (newEntity)
            if (e?.kind === 'creature') {
                const left = { at: e.sight_at || from, minute: s.clock.minute, turn: s.turn, leg: id === from };
                if (e.slot) left.standing = !s.scene.concealed.includes(who) && !e.sight_at;
                emit({ t: 'entity.updated', d: { id: who, set: { left } } });
            }
            if (e?.kind !== 'npc' || e.at === from) continue;
            emit({ t: 'entity.updated', d: { id: who, set: { at: from } } });
        }
        // one that went off on this stretch of road before (leave) stays behind on it as well
        if (id === from) {
            for (const e of Object.values(s.entities).filter((x) => x.kind === 'creature' && x.left?.at === from && !x.left.leg && !s.scene.present.includes(x.id))) {
                emit({ t: 'entity.updated', d: { id: e.id, set: { left: { ...e.left, turn: s.turn, leg: true } } } });
            }
        }
        const near = cPath ? soughtHere(id, party) : [];
        const fresh = cPath && !!livingOf(s, trueDungeonOf(s, id)) && id !== trueDungeonOf(s, id) && !visited(s, id);
        emit({ t: 'scene.moved', d: { at: id, location: town, place: dun && dun !== id ? `${s.places[dun].name} › ${s.places[id].name}` : placeName(s, id), reset_present: true, ...(cPath ? { track_history: true } : {}) } });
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
        // The known roster tells the narrator exactly who remains here. The same receipt
        // supplies local targets at the ordinary encounter distance until the report places them.
        returnedFoes.clear();
        if (explicitTravel && id !== from && dun && !s.encounter) {
            for (const who of witnessedOccupants(s, dun, id)) {
                returnedFoes.add(who);
                emit({ t: 'scene.entered', d: { id: who, band: 'MEDIUM' } });
            }
        }
        // who travelled with him arrives with him
        for (const who of party) emit({ t: 'scene.entered', d: { id: who, band: 'SHORT' } });
        for (const member of Object.values(s.party?.members || {})) {
            const npc = s.entities[member.who];
            // .281 (ENT-347): a foe of a renewed Dungeon level (expired) is no danger he left a companion with any more
            if (!npc || npc.status === 'dead' || member.lastContact?.danger?.some((foe) => !s.entities[foe]?.expired) ||
                s.scene.present.includes(member.who)) continue;
            const waiting = member.mode === 'wait' && member.at === id;
            // A companion left in the public room is encountered there on the direct return.
            // The saved location and the observed separation must still agree.
            const stayed = returning && member.standard && member.mode === 'follow' &&
                npc.at === id && member.lastSeen?.at === id;
            if (waiting || stayed) emit({t:'scene.entered', d:{id:member.who, band:'SHORT'}});
        }
        // and the creatures he went to in a part of the place he was in are there with him, as he knew them
        for (const n of near) {
            emit({ t: 'scene.entered', d: { id: n.id, band: 'SHORT' } });
            if (n.awareness) emit({ t: 'scene.awareness', d: { id: n.id, level: n.awareness } });
            if (n.relevant || n.threat) emit({ t: 'scene.tactical', d: { id: n.id, relevant: n.relevant, threat: n.threat } });
        }
        arrived = id;
        // Patch 2: a place known only by report is seen now (it, and a reported place it lies in); a goal of his that
        // this place reaches is done (src/v4/intents.js). Nothing else of the report becomes true by it
        for (const e of visitEvents(s, id)) emit(e);
        const reached = reachedEvents(s, id);
        if (reached.length) grant('player.goal');
        for (const e of reached) emit(e);
        // he set off on a quest's journey (a GO while its people were with him) and has left the settlement: it has begun
        const trip = auth.journey && s.quests[auth.journey];
        if (trip?.status === 'active' && !trip.journey && settlementOf(s, from) !== settlementOf(s, id)) emit({ t: 'quest.journey', d: { id: trip.id, at: from } });
        // Prototype C (4.3.0-c.6.6.4): he arrives somewhere with the charge of an escort he took: he is escorting them
        if (cPath && party.length) {
            for (const q of Object.values(s.quests).filter((x) => x.status === 'active' && x.taker === 'pc' && !x.journey && (x.objectives || []).some((o) => o.verb === 'ESCORT'))) {
                const what = (q.objectives || []).filter((o) => o.verb === 'ESCORT').map((o) => normText(o.what || '')).join(' ');
                const charge = party.some((id) => [s.entities[id]?.name, truth(s, id, 'occupation')[0]?.o, ...(s.entities[id]?.descriptors || [])].filter(Boolean).map(normText).some((x) => x.length >= 4 && (what.includes(x) || x.split(' ').some((w) => w.length >= 5 && what.includes(w)))));
                if (charge) emit({ t: 'quest.journey', d: { id: q.id, at: from } });
            }
        }
        // a decision belongs to the place it was opened at: leaving it closes it; one opened in this very turn goes
        // with him ("look for an inn to sleep": the room is bought where he arrives)
        for (const dec of s.decisions.filter((x) => x.at && x.at !== id && x.kind !== 'registration')) {
            // S1 cards belong to their player source and original place, even when opened in this turn.
            // Never reopen one in the arrival's Assistant record or carry its payee to the destination.
            if (dec.kind === 'payment' && dec.route === 'free') emit({ t: 'decision.closed', d: { id: dec.id, status: 'expired' } });
            else if ((!explicitTravel || !['purchase', 'sale'].includes(dec.kind)) && dec.turn === s.turn) emit({ t: 'decision.opened', d: { decision: { ...dec, at: id } } });
            else if (explicitTravel && dec.turn === s.turn && dec.destination && (dec.destination.to === id || (!dec.destination.to && normText(dec.destination.name) === normText(s.places[id]?.name || '')))) emit({ t: 'decision.opened', d: { decision: { ...dec, at: id } } });
            else if (explicitTravel && dec.destination && dec.turn === s.turn) continue;
            else emit({ t: 'decision.closed', d: { id: dec.id, status: 'expired' } });
        }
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
        for (const dec of s.decisions.filter(x => explicitTravel && x.kind === 'purchase' && x.turn === s.turn && !x.at && x.destination?.name)) {
            if (normText(dec.destination.name) === normText(s.places[id]?.name || '')) emit({ t: 'decision.opened', d: { decision: { ...dec, at: id } } });
        }
        const hall = hallOf(s, id);
        if (hall) {
            arrivedHall = hall;
            latch(); // .281 D1a (GPT-D-01): an arrival at a contract's place earlier in this reply counts for the turn-in here
            // §4.2/6 (P2): an arrival no way is credited with settles no condition of a way
            for (const k of conditionals.filter((x) => !x.done && x.condition === 'arrive_guild_hall' && !arrivalAmbiguous)) {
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
                if (r.ok) system.push(`TURNED IN — ${q.title}: the Guild paid ${r.pay} cp.${settlementSplit(s, content, q, r)}`);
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
        if (loc === separateDestination) {
            const scene = sceneOf(d);
            return d.holder === loc || (scene && scene !== 'here' && samePlace(s, scene, loc, content));
        }
        if (!campAt()) return camp.far && loc === camp.origin && atObserver(s.places[loc], d.name, prose);
        if (camp.hidden && outcome.search_checks?.some(r => r.success && r.at === loc) && uncoveredSupply(d, prose)) return true;
        return camp.free && !s.places[loc].camp_stock && campInspection(s, 'inspect the camp')?.free
            && visibleSupply(content, d, prose, vacantSite(state, camp))
            && !Object.values(s.objects).some(o => o.holder?.loc === loc && sameGoods(o.name, d.name));
    }

    function objectNew(d, settling = false) {
        // .281 Etappe 5 (B13, ENT-358): a thing exists at least once, in whole units (delta-1.20: object.new qty >= 1)
        // Refused like a schema error (rejectThrough): no namesake fallback of his TAKE and no move of it by that name
        if (d.qty != null && !(Number.isSafeInteger(d.qty) && d.qty >= 1)) {
            if (typeof d.name === 'string') {
                objectsNew.set(normText(d.name), null);
                for (const [key, name] of Object.entries(auth.takeNames || {})) if (normText(name) === normText(d.name)) refusedDuplicateTake.add(key);
            }
            reject(d, 'object_quantity', 'an object exists at least once, in whole units');
            return;
        }
        const holder = holderOf(d.holder);
        if (!holder) { reject(d, 'object', `unknown holder ${String(d.holder).slice(0, 40)}`); return; }
        const localSource = (d.scene != null && d.scene !== 'here' && inScene(d.scene))
            || d.holder === s.scene.at || (d.in && (s.features[d.in]?.at === s.scene.at || featureNamed(s, s.scene.at, d.in)));
        if (explicitTravel && uncertainObject(d.name)
            && (holder.entity === 'pc' || (holder.loc === s.scene.at && !localSource))) {
            reject(d, 'object_identity', 'this name has an unconfirmed source; establish an object at this actual stop or with its actual local holder before transferring it');
            return;
        }
        if (camp && holder.entity === 'pc' && !(camp.gather || []).some(n => sameGoods(n, d.name))) {
            reject(d, 'pc_inventory', 'a look cannot take an item from the camp'); return;
        }
        const q = d.for_quest ? questRef(d.for_quest) : null;
        if (cPath && rulesetOf(s) >= 2 && (!settling || claimedSources.has(d))) {
            const typed = typeof d.anchor === 'string' && d.anchor.trim();
            // The objective and its report together identify the reserved object. A tool,
            // fragment or other supporting prop can still belong to the same contract.
            const claims = q ? recoverClaims(d.name, [q]) : [];
            if (claims.length) {
                if (claims.length !== 1 || (typed && anchorRefOf(typed) !== claims[0].id))
                    refuseClaim(d, 'the report identifies conflicting recovery objects');
                else bindReported(d, holder, claims[0].id, q, settling);
                return;
            }
            if (!typed && !d.for_quest && holder.entity === 'pc' && !featureKey(d.in) &&
                takeStepsFor(d.name).some(k => recoverClaims(auth.takeNames[k]).some(a => namesRecoveryObject(d.name, a.spec.name)))) {
                // Both model steps could omit the ID: "take a new <target>" followed by a
                // like-named thing in his hands still gives no physical source for that piece.
                refuseClaim(d, 'taking a recovery target needs an identified physical source');
                return;
            }
            if (typed && bindReported(d, holder, anchorRefOf(typed))) return;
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
                reject(d, 'object_identity', 'this name belongs to a local physical object; report its actual move by ID or establish a separate source');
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
                reject(d, 'object_identity', `${String(d.name).slice(0, 60)} exists here already (${known.map((o) => o.id).join(', ')}); report its actual move by ID, or another piece by its own source (in)`);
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
        emit({ t: 'object.created', d: { object: { id, name: String(d.name).slice(0, 80), kind: d.kind, stack: d.kind === 'resource', qty: d.qty ?? 1, unit: d.unit || null, ...(toolOnly ? { use: 'tool', profile: null } : traits), holder, marks: [], for_quests: q ? [q.id] : [], ...(box ? { in: box } : d.in && holder.loc ? { in_name: String(d.in).slice(0, 80) } : {}), source: { turn: s.turn, how: holder.entity === 'pc' ? (((auth.take || []).length || auth.gather) ? 'taken' : 'world_gift') : 'story' } } } });
        if (campAt() && holder.loc === s.scene.at && !d.in) newlySeen.push(id);
        const key = normText(d.name);
        objectsNew.set(key, objectsNew.has(key) ? null : id); // duplicate labels are ambiguous, never last-wins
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
    function recoverClaims(name, quests = Object.values(s.quests).filter(q => q.status === 'active' && (q.taker || 'pc') === 'pc')) {
        const ids = new Set(quests.filter(isV2).flatMap(q => (q.objectives || [])
            .filter(o => o.block === 'RECOVER').map(o => objectiveAnchor(q, o))));
        return [...ids].map(id => s.anchors?.[id]).filter(a =>
            a?.kind === 'object' && namesRecoveryObject(name, a.spec?.name));
    }

    function refuseClaim(d, why) {
        objectsNew.set(normText(d.name), null);
        const keys = takeStepsFor(d.name);
        // Where X describes only one receipt into the player's hands, refusing its identity
        // also refuses that single TAKE's bare receipt, even if P had called it a dark shape.
        const takes = Object.keys(auth.takeNames || {});
        if (!keys.length && d.holder === 'pc' && takes.length === 1 &&
            answer.deltas.filter(x => x.type === 'object.new' && x.holder === 'pc').length === 1) keys.push(takes[0]);
        for (const k of keys) refusedDuplicateTake.add(k);
        reject(d, 'object_identity', why);
        return true;
    }

    /** Resolve an anchor ID or the recovery objective already identified by the report. */
    function bindReported(d, holder, id, claim = null, settling = false) {
        const a = id ? s.anchors[id] : null;
        const label = String(d.name || '').slice(0, 60);
        if (!a || a.kind !== 'object') {
            const fix = `"${label}" is no contract's thing (${String(d.anchor).slice(0, 60)} names none): it stays an ordinary thing of the story.`;
            if (!corrections.includes(fix)) corrections.push(fix);
            return false;
        }
        if (claim && (claim.status !== 'active' || (claim.taker || 'pc') !== 'pc' || (d.qty ?? 1) !== 1 || d.kind !== (a.spec.kind || 'item'))) {
            return refuseClaim(d, 'this report cannot create the unique object of that contract');
        }
        if (a.bound?.self) {
            const object = s.objects[a.bound.self.ref];
            if (claim && !(object && (holder.loc ? object.holder?.loc === holder.loc && holder.loc === s.scene.at :
                object.holder?.entity === holder.entity && s.scene.present.includes(holder.entity)))) {
                return refuseClaim(d, 'the identified object already has a different holder or location');
            }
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
        if (claim && outcome.search_checks?.some(c => c.at === s.scene.at && !c.success)) {
            return refuseClaim(d, 'the search did not establish this recovery object');
        }
        const takes = holder.entity === 'pc' && takeStepsFor(a.spec?.name, d.name).some((k) => takeStepsFor(a.spec?.name).includes(k));
        const where = holder.entity === 'pc' && !takes ? { loc: s.scene.at } : holder;
        if (claim && Object.values(s.objects).some(o => normText(o.name) === normText(d.name) &&
            (where.loc ? o.holder?.loc === where.loc : o.holder?.entity === where.entity))) {
            return refuseClaim(d, 'a physical namesake already occupies this source; its identity needs separate evidence');
        }
        let barrier = null;
        if (claim && d.in && !box && !takes && !outcome.search_checks?.some(c => c.success && c.at === s.scene.at)) {
            // A visible find may be beyond an obstacle. Its physical source and the obstacle's
            // own description must both identify it. Wait for the actual feature booking before
            // the object can be presented as a local physical piece. Never carry it to a later stop.
            if (!settling && holder.loc === s.scene.at && !answer.deltas.some(x => x.seq > d.seq && x.type === 'arrive')) {
                claimedSources.set(d, s.scene.at);
                pendingSteps.add(d);
                deferred.push(d);
                return true;
            }
            const sources = claimedSources.get(d) === s.scene.at ? featuresAt(s, s.scene.at).filter(f =>
                f.kind === 'obstacle' && keyWords(f.name).includes(head) && sameWant(f.name, d.in)) : [];
            if (sources.length !== 1) return refuseClaim(d, 'the reported source is not established as accessible here');
            [barrier] = sources;
        }
        if (claim && where.loc && !barrier && !box && auth.gos?.length &&
            !takeStepsFor(a.spec.name, d.name).length && !outcome.search_checks?.some(c => c.at === where.loc && c.success)) {
            return refuseClaim(d, 'arrival alone does not establish that the recovery object is within reach');
        }
        const contract = claim || Object.values(s.quests).find((q) => isV2(q) && q.status === 'active' && (q.taker || 'pc') === 'pc' && Object.values(q.anchors || {}).includes(id)) || null;
        const r = bindAnchorEvents(s, id, { how: 'object.new', at: s.scene.at, turn: s.turn, seq: events.length, evidence: d.name, halted: haltedNow(), holder: where, container: barrier?.id || null, contract });
        if (r.error) {
            if (claim) return refuseClaim(d, r.error);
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
        if (fresh && objectsNew.has(fresh) && !objectsNew.get(fresh)) { reject(d, 'object', 'ambiguous new object name; distinguish the objects'); return; }
        if (fresh && !objectsNew.has(fresh)) {
            if (boughtNames.has(fresh)) { reject(d, 'engine_booked', 'the purchase handed it to him already'); return; }
            if (!settling && deferred.some((x) => x.type === 'object.new' && normText(x.name) === fresh)) { pendingSteps.add(d); deferred.push(d); return; }
        }
        const o = objectRef(d.object);
        const to = holderOf(d.to);
        if (!to) { reject(d, 'object', `unknown receiver ${String(d.to).slice(0, 40)}`); return; }
        const stock = o || (typeof d.object === 'string' && d.object.startsWith('item.') ? tradeObject(s, content, d.object) : null);
        if (stock && d.qty != null && (!Number.isSafeInteger(d.qty) || d.qty < 1 || d.qty > (stock.qty ?? 1))) {
            reject(d, 'object_quantity', 'only existing whole units can change hands'); return;
        }
        if (!o && cPath && rulesetOf(s) >= 2) {
            const k = conditionals.find(x => !x.done && x.kind === 'give' && x.template && x.object === d.object);
            if (k && arrived && arrived !== transit && uncreditedAt !== s.scene.at && (!k.at || k.at === s.scene.at)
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
        if (cPath && rulesetOf(s) >= 2 && to.entity === 'pc') {
            const giver = o.holder?.entity;
            if (giver === 'pc') { reject(d, 'engine_booked', 'Alaric already holds this object'); return; }
            if (giver && s.entities[giver]?.kind === 'npc' && (!s.scene.present.includes(giver)
                || blockedPeople.has(normText(giver)) || blockedPeople.has(normText(s.entities[giver].name || '')))) {
                reject(d, 'npc_presence', 'an NPC handover needs the giver present at this story step; use enter for an actual arrival');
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
            if (!to.entity || to.entity === 'pc' || !s.scene.present.includes(to.entity) || (handOver.to && handOver.to !== to.entity) || (handOver.toName && giveReceiver(handOver) !== to.entity) || (handOver.at && handOver.at !== s.scene.at) || (rulesetOf(s) >= 2 && (!arrived || arrived === transit || uncreditedAt === s.scene.at))) { reject(d, 'pc_inventory', 'he hands it over only to the one he went to, there'); return; }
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
        if (to.entity === 'pc' && o.holder?.loc && !(auth.take || []).length) { reject(d, 'pc_inventory', 'what lies here becomes his only by his own take'); return; }
        // D5 (.175): a ware on open sale becomes his by buying it, never by a take or a story move
        const onSale = to.entity === 'pc' ? wareOnSale(s, o) : null;
        if (onSale) { reject(d, 'for_sale', `${o.name} is ${entityLabel(s, onSale.offer.seller)}'s ware for sale (${onSale.offer.id}${onSale.open ? '' : `, ${onSale.offer.status}`}); it becomes his by buying it`); return; }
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
     * Patch 3: the amount the story says is the amount (live 18.10.2026: "two silver" reported as 200 cp). The engine
     * reads the words the extractor copied from the reply (said) itself; where they name another sum than the number,
     * the words win and the audit keeps both. Words that are not in the reply are no evidence: then, as without words,
     * the reply's own sums decide (review of c.6.6.11: "nine gold" that the reply never said legitimised 7 cp):
     * - the number is one the reply says (as coin or as a bare number: "two for the bath") -> it stands;
     * - it is exactly one coin unit off the only such sum (200 for "two silver") -> that sum;
     * - the reply names sums, none of them this one -> no evidence: null, nothing is booked or offered at it;
     * - the reply names no sum at all ("presses a few coins into his hand") -> the extractor's number stands: the story
     *   left the amount to the engine's reading, and the booking event keeps it.
     */
    // Legacy paths only (Build .142): private-quest campaigns (wages, rewards) and the pre-planner path. On the planner
    // path trade prices and gifts are read by finance_evidence against the model's assigned words, never by this ladder.
    function evidenced(cp, said, d) {
        if (typeof said === 'string' && said.trim()) {
            const flatSaid = normText(said).replace(/[^a-z0-9]+/g, ' ').trim();
            const inReply = !prose || normText(prose).replace(/[^a-z0-9]+/g, ' ').includes(flatSaid);
            const v = inReply ? coinFromWords(said, content) : null;
            if (v !== null) {
                if (v !== cp) emit({ t: 'note', d: { kind: 'amount.corrected', seq: d?.seq ?? 0, type: d?.type ?? null, reported_cp: cp, said: String(said).slice(0, 60), cp: v } });
                return v;
            }
            if (!inReply) emit({ t: 'note', d: { kind: 'amount.unproven', seq: d?.seq ?? 0, type: d?.type ?? null, reported_cp: cp, said: String(said).slice(0, 60), why: 'the words are not in the reply' } });
        }
        if (!prose || !Number.isInteger(cp)) return cp;
        const stated = coinMentions(prose, content);
        if (stated.includes(cp) || numbersIn(prose).has(cp) || !stated.length) return cp;
        const u = content.rules.currency;
        const factors = [u.copper_per_silver, u.copper_per_silver * u.silver_per_gold];
        const near = [...new Set(stated.filter((v) => factors.some((f) => v * f === cp || cp * f === v)))];
        if (near.length !== 1) return null;
        emit({ t: 'note', d: { kind: 'amount.corrected', seq: d?.seq ?? 0, type: d?.type ?? null, reported_cp: cp, said: null, cp: near[0], why: 'one coin unit off the amount the reply states' } });
        return near[0];
    }

    /** Fulfil current consent against known stock at the chronological shop visit, not from priced:true. */
    function settleCanonicalPurchases() {
        const missing = [];
        if (!explicitTravel || !cPath || rulesetOf(s) < 2) return missing;
        const was = step;
        step = { kind: 'conditional' };
        try {
            for (const dec of s.decisions.filter(x => x.kind === 'purchase' && x.turn === s.turn)) {
                if (!Number.isInteger(dec.max_cp) && !dec.any_price) {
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
                        : 'the seller named no binding total for it in this reply (one total with its coin word, such as "four copper")';
                const pick = match && !why ? pickLines(match.o, match.lines.map(l => l.id), dec.qty ?? null) : null;
                if (pick) why = pick.error || (pick.clarify ? 'the quantity or goods need clarification' : null);
                if (pick && !why) {
                    why = bookPurchase(s, buyEmit, { offer: match.o, picks: pick.picks, cp: pick.cp, content, consent: dec,
                        objectId: name => uniqueObjectId(s, tag, name) }).error || null;
                    if (why === 'not enough coin') why = shortfallText(pick.cp, s.entities.pc.sheet.coin_cp, content);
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
        if (!seller || seller === 'pc' || statusOf(s, seller) === 'dead' || !s.scene.present.includes(seller)) { reject(d, 'offer', `the seller ${String(d.seller).slice(0, 40)} is not present`); return; }
        // Patch 8.1 (live 21.10.2026 10:17: the watchman's own "entry, 10 cp" was paid and no pass followed): at a Living
        // Dungeon's gate, entry is sold only by the gate's own fee, the engine's; his other wares (a torch) stand
        const gateRoot = cPath ? trueDungeonOf(s, s.scene.at) : null;
        const entry = gateRoot && livingOf(s, gateRoot) && !insideOf(s, gateRoot) ? d.lines.filter((l) => entryLine(s, gateRoot, l)) : [];
        if (entry.length) {
            reject({ ...d, lines: entry }, 'gate_fee', `entry to ${placeName(s, gateRoot)} is the gate's own (the engine's), never an offer of the story`);
            const g = gateState(s, content, gateRoot) || {};
            const terms = g.fee ? `its fee is ${g.fee} cp, the gate's own offer (${gateOfferId(gateRoot)})` : g.waived ? `its fee is waived for his contract "${g.waived.title}"` : g.pass ? 'he has paid it already' : 'it asks no fee';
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
                questOffer({ giver: seller, title, reward_cp: evidenced(l.price_cp, l.said, d), objectives: [l.what], proof: [] });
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
        const orders = s.decisions.filter((x) => x.kind === 'purchase' && (x.max_cp !== null || x.any_price) && x.at === s.scene.at && (!x.seller || x.seller === seller));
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
            const q = priceEvidence(l.pricing, { source: prose, content, units: l.qty ?? 1, reported: l.price_cp, within: at.state === 'found' ? at : null, goods: [l.what], ownCurrency: true });
            return q.state === 'verified' ? q.cp : null; };
        const priced = d.lines.map(l => {
            const named = l.kind === 'goods' ? itemProfile(content, {name:l.what, balance:true, effect:l.effect, teaches:l.teaches}) : null;
            const regular = l.kind === 'goods' && l.equipment !== false && (l.base != null || l.equipment === true || (named?.kind === 'gear' && content.gear.instances.market_factors[named.rank])) && (!named?.rank || content.gear.instances.market_factors[named.rank]);
            if (regular && !(named?.rank === 'E' && named.kind === 'gear' && !l.base && !l.quality)) {
                const said = quoted(l);
                const existing = openOffers(s).filter(o=>!o.bid && o.seller===seller).flatMap(o=>o.lines).find(x=>normText(l.what) === normText(x.what) && (x.qty??1)===(l.qty??1) && x.price_cp===said);
                if(existing) return {...existing,engine_price:true};
                const profile = gearOfferProfile(content,l);
                if (!profile) { reject({...d,lines:[l]}, 'gear_offer', 'regular equipment requires a supported base and quality'); return null; }
                if (profile.rank === 'E') {
                    const terms = dealTerms(l, {units:l.qty ?? 1, reported:l.price_cp});
                    return {...l, profile, raw_line:l, raw_price:l.price_cp, price_cp:terms.price, terms:terms.terms, condition:terms.condition, evidence:terms.evidence, why:terms.why};
                }
                const price_cp = gearRetailPrice(content,profile) * (l.qty ?? 1);
                // the engine's price needs no words; whether the seller offers it now still does
                const t = dealTerms(l, { units: l.qty ?? 1, reported: l.price_cp, enginePrice: price_cp });
                return {...l, what:gearOfferName(profile), appearance:l.what, profile, price_cp, engine_price:true, price_changed: said !== price_cp,
                    terms: t.terms, condition: t.condition, evidence: t.evidence, why: t.why};
            }
            const t = dealTerms(l, { units: l.qty ?? 1, reported: l.price_cp, note: { seq: d.seq, type: d.type } });
            if (t.contradicted) return { ...l, raw_line: l, raw_price: l.price_cp, price_cp: null, why: t.why };
            return { ...l, raw_line: l, raw_price: l.price_cp, price_cp: t.price, terms: t.terms, condition: t.condition, evidence: t.evidence, why: t.why };
        }).filter(Boolean);
        // a price the reply does not carry is not offered (review of c.6.6.11); the seller's other lines stand
        const unproven = priced.filter(l => l.price_cp === null && Number.isInteger(l.raw_price));
        if (unproven.length) {
            reject({ ...d, lines: unproven.map(l=>l.raw_line) }, 'offer', 'a price the reply does not name');
            const correction = `No price was recorded for ${unproven.map((l) => `${String(l.what).slice(0, 40)}${l.why ? ` (${l.why})` : ''}`).join(', ')}: the last reply does not carry such a price. A price stands only as the story names it.`;
            if (!corrections.includes(correction)) corrections.push(correction);
            // Build .144 (S2): a firm price is one total for exactly the goods; say plainly what is missing
            priceOpen(entityLabel(s, seller), unproven.map((l) => unitsText(l.what, l.qty ?? 1)).join(', '), 'sell');
        }
        for (const l of priced.filter(l => !unproven.includes(l) && l.terms && l.terms !== 'firm')) {
            system.push(`NOT A BINDING OFFER — ${l.what}${Number.isInteger(l.price_cp) ? ` (${l.price_cp} cp)` : ''}: ${l.why}. It cannot be bought yet.`);
            const correction = `${entityLabel(s, seller)}'s price for ${String(l.what).slice(0, 60)} is not binding: ${l.why}. Nothing was bought; a purchase needs a binding offer and Alaric's acceptance.`;
            if (!corrections.includes(correction)) corrections.push(correction);
        }
        // Patch 7.1: what the extractor reports of a line is its words, kind, amount and price; the goods' own values are
        // the engine's, fixed now with the offer. Ordinary F-balance gear also gets its retail price here;
        // historical and other goods keep flexible prices with an advisory audit.
        const correctedPrices = new Set();
        let lines = priced.filter((l) => !unproven.includes(l)).map((l, i) => {
            const line = { id: `l${i + 1}`, what: l.what, ...(l.engine_price ? {base:l.base,quality:l.quality,appearance:l.appearance} : {}), kind: l.kind, service: l.service ?? null, qty: l.qty ?? 1, price_cp: l.price_cp, ...(l.said !== undefined ? { said: l.said } : {}),
                ...(l.terms ? { terms: l.terms, condition: l.condition ?? null, evidence: l.evidence, ...(Number.isInteger(l.raw_price) && l.raw_price !== l.price_cp ? { reported_cp: l.raw_price } : {}) } : {}) };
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
            const retail = cPath && profile.rank === 'F' ? gearRetailPrice(content, profile) : null;
            // Repeating an existing bargain never silently reprices that stored contract.
            const existing = openOffers(s).filter(o => !o.bid && o.seller === seller).flatMap(o => o.lines)
                .find(x => sameArticle(line,x)
                    && x.price_cp === line.price_cp && (x.qty ?? 1) === line.qty);
            if (l.price_changed || (Number.isInteger(retail) && !existing && line.price_cp !== retail * line.qty)) {
                correctedPrices.add(line.id);
                line.price_cp = retail * line.qty;
                system.push(`PRICE CONFIRMED — ${line.what}: ${line.price_cp} cp for ${line.qty}. The engine price is binding; purchase requires matching consent and a sufficient explicit total limit, or acceptance of this offer.`);
            }
            const audit = priceAudit(content, profile, line.price_cp, line.qty);
            return { ...line, profile, ...(audit ? { audit } : {}) };
        }).filter(Boolean);
        if (!lines.length) return;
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
        const twin = (l, x) => normText(l.what) === normText(x.what) && x.price_cp === l.price_cp && (x.qty ?? 1) === (l.qty ?? 1) && (x.terms ?? 'firm') === (l.terms ?? 'firm');
        const unchanged = (l) => same.some((o) => o.lines.some((x) => twin(l, x)));
        if (same.length && lines.every(unchanged)) return;
        // the standing positions a line reported again unchanged is: they stay, whatever other line of this report shares a word
        const kept = new Set(same.flatMap((o) => o.lines.filter((x) => lines.some((l) => twin(l, x))).map((x) => `${o.id}|${x.id}`)));
        // .282 K6 (GPT-281-E5-07): a position reported again unchanged stays the position it is (its id, what is sold of it);
        // only the new or newly priced ones are offered (until .281 the water bottle reported beside the bread came back
        // whole, its two sold units forgotten)
        lines = lines.filter((l) => !unchanged(l));
        // .282 K6 (S13, ENT-376; GPT-282-03, ENT-383): an offer binds through the encounter it was made in. A seller raising
        // the price of an open position in the same encounter (the seller's social span with him: state.js socialMet; a
        // shared deed or a new trait is none) is not booked, the old price stands; a lower price stays possible, and a
        // later encounter (they met again after a real separation) may price anew. No time limit, no stock economy
        const span = socialSince(s, seller);
        // (a state folded before the social span index: the same visit, the seller here where the offer was made)
        // .282 Gegenreview (area 4, no. 3; GPT-282-03): a rest that renews a long shared stretch (state.js socialRest) is no
        // separation: an offer made in the seller's present presence binds as well
        const presence = s.scene.since?.[seller];
        const binding = (o) => (span != null ? (o.turn ?? -1) >= span || (presence != null && (o.turn ?? -1) >= presence) : s.scene.present.includes(seller) && o.at === s.scene.at);
        const raised = lines.filter((l) => same.some((o) => binding(o) && o.lines.some((x) => sameArticle(l, x) && (l.terms ?? 'firm') !== 'unverified'
            && Number.isInteger(x.price_cp) && Number.isInteger(l.price_cp) && l.price_cp / (l.qty ?? 1) > x.price_cp / (x.qty ?? 1))));
        if (raised.length) {
            for (const l of raised) {
                const was = same.flatMap((o) => o.lines).find((x) => sameArticle(l, x));
                system.push(`PRICE STANDS — ${l.what}: ${was.price_cp} cp for ${was.qty ?? 1}, as offered in this encounter (a raised price of the same seller in the same encounter is not booked).`);
                corrections.push(`${entityLabel(s, seller)} offered ${l.what} at ${was.price_cp} cp in this encounter: that offer stands until they meet again later; the higher price was not booked.`);
            }
            lines = lines.filter((l) => !raised.includes(l));
            if (!lines.length) return;
        }
        // .281 Etappe 5 (Wirtschaftsreview B5; ENT-354, ENT-360): a new price replaces exactly the positions it prices
        // anew; the seller's other positions stay on offer (until .281 the whole offer closed)
        for (const o of same) closeLines(s, emit, o.id, o.lines.filter((x) => !kept.has(`${o.id}|${x.id}`) && lines.some((l) => (l.terms ?? 'firm') !== 'unverified' && sameArticle(l, x))).map((x) => x.id), 'repriced');
        // K2 (.175): a line for a thing the story already shows here or in the seller's hands names that object
        const taken = new Set(); // .178 (P3): one displayed thing is named by one line of the offer
        for (const l of lines) { const shown = displayedWare(s, l, { seller, at: s.scene.at, taken }); if (shown) { l.object = shown; taken.add(shown); } }
        const id = `offer.t${tag}.${Object.keys(s.offers).length + 1}`;
        emit({ t: 'offer.created', d: { offer: { id, seller, at: s.scene.at, status: 'open', canon: false, turn: s.turn, lines } } });
        // a purchase Alaric agreed to in advance, within his limit (buy with max_cp or any_price), in the number he named
        const requests = s.decisions.filter((x) => (!explicitTravel || x.turn === s.turn) && x.kind === 'purchase' && (x.max_cp !== null || x.any_price) && x.at === s.scene.at && (!x.seller || x.seller === seller)).sort((a, b) => b.turn - a.turn || (b.seq || 0) - (a.seq || 0));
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
            if (pick.picks.some(p => correctedPrices.has(p.line.id)) && !Number.isInteger(dec.max_cp)) {
                system.push('NOT BOUGHT — the gear price was corrected. Review the displayed offer and accept it explicitly.');
                emit({ t: 'decision.closed', d: { id: dec.id, status: 'expired' } });
                continue;
            }
            const price = pick.cp;
            const what = pick.picks.map((p) => unitsText(p.line.what, p.units)).join(', ');
            const coin = s.entities.pc.sheet.coin_cp;
            if ((!dec.any_price && !Number.isInteger(dec.max_cp)) || (Number.isInteger(dec.max_cp) && price > dec.max_cp)) { system.push(`NOT BOUGHT — ${what}: ${price} cp is above his limit of ${dec.max_cp} cp`); emit({ t: 'decision.closed', d: { id: dec.id, status: 'too_expensive' } }); continue; }
            if (coin < price) { system.push(`NOT BOUGHT — ${what}: ${shortfallText(price, coin, content)}`); emit({ t: 'decision.closed', d: { id: dec.id, status: 'no_coin' } }); continue; }
            grant('player.buy');
            const booked = bookPurchase(s, buyEmit, { offer: o, picks: pick.picks, cp: price, objectId: (name) => uniqueObjectId(s, tag, name), content, consent: dec });
            if (booked.error) {
                system.push(`NOT BOUGHT — ${booked.error === 'not enough coin' ? `${what}: ${shortfallText(price, s.entities.pc.sheet.coin_cp, content)}` : booked.error}`);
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

    // .185 (Z2; GPT E-1): a purchase he agreed to in advance is booked here, after the reply; the player sees it at once,
    // the next reply knows it is done (the narrator showed no hand-over in this one)
    function boughtAfter(what, price, seller) {
        system.push(`BOUGHT — ${what} for ${price} cp from ${entityLabel(s, seller)} (booked after the reply, within the price he had agreed to)`);
        const fact = `BOUGHT AFTER THE LAST REPLY — Alaric paid ${entityLabel(s, seller)} ${price} cp${price >= 10 ? ' ('+formatCoin(price,content)+')' : ''} for ${what} (the engine booked it after that reply, within the price he had agreed to): it is done. Show the hand-over now if the last reply did not; he pays nothing more for it and does not buy it again.`;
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
        const correction = `PRICE CONTRACT: ${party} named no binding total for ${goods}. If ${party} means to ${side} them, ${party} says one total in coin for exactly these goods (for example "fifty-six copper for the fourteen plates"); a price per piece, part prices or agreeing without saying the sum bind nothing.`;
        if (!corrections.includes(correction)) corrections.push(correction);
    }
    function dealTerms(x, { units = 1, lines = null, reported = null, enginePrice = null, goods = [], note = null,
        saidAt = commercialAnchor(prose, x.said, x.pricing) } = {}) {
        const phase = ['firm', 'conditional', 'unclear'].includes(x.phase) ? x.phase : 'unclear';
        const condition = typeof x.condition === 'string' && x.condition.trim() ? x.condition.trim().slice(0, 160) : null;
        const within = saidAt.state === 'found' ? saidAt : null;
        const ev = Number.isInteger(enginePrice)
            ? { state: 'verified', cp: enginePrice, reason: 'engine_price', source: null }
            : priceEvidence(x.pricing, { source: prose, content, units, lines, reported, within, goods: [...goods, x.what].filter(Boolean), ownCurrency: true });
        const anchor = ev.source?.money?.[0] || ev.source?.ranges?.[0] || within;
        const marker = anchor ? openConditionNear(prose, anchor.start, anchor.end, within) : null;
        const evidence = { source_reference: { message: msg, text_hash: hash32(prose) }, ranges: [...(within ? [{ start: within.start, end: within.end }] : []), ...(ev.source?.ranges || [])].slice(0, 4),
            basis: Number.isInteger(enginePrice) ? 'engine' : x.pricing?.basis ?? 'unknown', derived_cp: ev.state === 'verified' ? ev.cp : null, reason: saidAt.reason ?? ev.reason ?? null };
        if (saidAt.state === 'contradicted') return { contradicted: true, why: 'its evidence mixes speakers or conflicting prices', evidence };
        if (ev.state === 'contradicted') return { contradicted: true, why: `the price words do not add up (${ev.reason})`, evidence };
        // §3.1/§3.3: a report that converted its own coin words wrongly ("two silver, ten copper" reported as 25; "2 silver"
        // as 200) is corrected to the words as before (amount.corrected); a plain copper sum that differs from the number is
        // no conversion – the words were given another role (his till, another article): no price
        const converts = (q) => /\b(?:silver|silvers|gold|golds)\b/i.test(String(q ?? '')) || (x.pricing?.positions || []).some((p) => /\b(?:silver|gold)/i.test(String(p?.quote ?? '')));
        if (ev.state === 'verified' && ev.reported_mismatch && Number.isInteger(reported) && ![10, 100].some((k) => ev.cp * k === reported || reported * k === ev.cp) && !converts(x.pricing?.quote))
            return { contradicted: true, why: `the reported ${reported} cp is not what its price words carry (${ev.cp} cp)`, evidence };
        if (ev.state === 'verified' && ev.reported_mismatch && note)
            emit({ t: 'note', d: { kind: 'amount.corrected', seq: note.seq ?? 0, type: note.type ?? null, reported_cp: reported, said: String(x.pricing?.quote ?? '').slice(0, 60), cp: ev.cp } });
        const price = ev.state === 'verified' ? ev.cp : null;
        if (phase === 'conditional' || condition) return { terms: 'conditional', price, condition: condition || 'a condition the reply names', evidence, why: `it is conditional: ${condition || 'an open condition'}` };
        if (phase === 'firm' && price !== null && !marker) return { terms: 'firm', price, condition: null, evidence, why: null };
        const why = phase !== 'firm' ? 'the report does not say that this offer binds now'
            : price === null ? `the reply's words do not carry this price (${ev.reason})` : `the reply names an open condition ("${marker}")`;
        return { terms: 'unverified', price, condition: null, evidence, why };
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
        for (const l of d.lines || []) {
            const o = typeof l.object === 'string' ? tradeObject(s, content, l.object) : objectRef(l.object);
            if (!o || o.holder?.entity !== 'pc') { reject(d, 'offer', `a bid is for things Alaric holds (${JSON.stringify(l.object).slice(0, 60)} is not his)`); return; }
            const have = lines.find((x) => x.object === o.id);
            const units = Number.isInteger(l.qty) && l.qty > 0 ? l.qty : (o.qty ?? 1);
            given.push({ qty: units });
            let qty = (have?.qty || 0) + units;
            if (!explicitTravel) qty = Math.min(qty, o.qty ?? 1);
            if (qty > (o.qty ?? 1)) { reject(d, 'offer', 'the bid exceeds the held quantity'); return; }
            if (have) have.qty = qty;
            else lines.push({ id: `l${lines.length + 1}`, what: o.name, kind: 'goods', service: null, object: o.id, qty, price_cp: null });
        }
        if (!lines.length || !Number.isInteger(d.price_cp)) { reject(d, 'offer', 'a bid names his things and one price'); return; }
        // Build .138: stacks of the same goods share the unit rate; each line keeps its own object and units
        const names = lines.map(l => l.what);
        const saidAt = bidAnchor(prose, d, s, content, { buyer, goods: names });
        const t = dealTerms(d, { units: rateUnits(lines, (id) => tradeObject(s, content, id)), lines: given, reported: d.price_cp, goods: names, saidAt });
        const goods = lines.map(l => unitsText(l.what, l.qty)).join(', ');
        if (t.contradicted) {
            reject(d, 'offer', `the bid of ${d.price_cp} cp is not recorded: ${t.why}`);
            corrections.push(`No bid was recorded for ${goods}: ${t.why}. Nothing was sold; Alaric still holds them and his coin is unchanged.`);
            return;
        }
        if (t.price === null) {
            reject(d, 'offer', `${d.price_cp} cp is no sum the reply carries (${t.evidence.reason})`);
            corrections.push(`No bid was recorded for ${goods}: the last reply's words do not carry the price ${d.price_cp} cp. Nothing was sold; Alaric still holds them and his coin is unchanged.`);
            priceOpen(entityLabel(s, buyer), goods, 'buy');
            return;
        }
        if (t.price !== d.price_cp) emit({ t: 'note', d: { kind: 'amount.corrected', seq: d.seq ?? 0, type: 'bid', reported_cp: d.price_cp, said: String(d.said ?? '').slice(0, 60), cp: t.price } });
        // A changed binding price replaces the entire overlapping lot, never an unrelated bid.
        if (t.terms !== 'unverified') for (const old of openOffers(s).filter(x => x.bid && x.seller === buyer
            && x.lines.some(l => lines.some(n => n.object === l.object)))) emit({ t: 'offer.closed', d: { id: old.id, status: 'expired' } });
        const id = `offer.t${tag}.${Object.keys(s.offers).length + 1}`;
        emit({ t: 'offer.created', d: { offer: { id, seller: buyer, bid: true, at: s.scene.at, status: 'open', canon: false, turn: s.turn, price_cp: t.price, lines,
            terms: t.terms, condition: t.condition, ...(t.price !== d.price_cp ? { reported_cp: d.price_cp } : {}), evidence: t.evidence } } });
        counterparts.add(buyer);
        if (t.terms !== 'firm') {
            system.push(`NOT A BINDING BID — ${entityLabel(s, buyer)} for ${goods} (${t.price} cp): ${t.why}. Nothing was sold.`);
            corrections.push(`${entityLabel(s, buyer)}'s bid for ${goods} is not binding: ${t.why}. Nothing was sold; Alaric still holds the goods and his coin is unchanged. A sale needs a binding price from the buyer and Alaric's acceptance.`);
            return;
        }
        if (explicitTravel) {
            const price = t.price;
            const consents = lines.map(l => s.decisions.find(x => x.kind === 'sale' && x.turn === s.turn && x.at === s.scene.at
                && (!x.seller || x.seller === buyer) && x.object === l.object && x.qty === l.qty && Number.isInteger(x.min_cp)));
            const ambiguous = fw.accept.filter(x => x.type === 'bid' && x.lines?.some(l => lines.some(y => y.object === l.object)));
            if (consents.some(x => !x) || (consents.some(x => !x.seller) && new Set(ambiguous.map(x => String(x.buyer))).size > 1)
                || price < consents.reduce((sum, x) => sum + x.min_cp, 0)) return;
            grant('player.sell');
            const result = bookSale(s, emit, { offer: s.offers[id], buyer, cp: price, what: goods,
                items: lines.map(l => ({ ref: l.object, units: l.qty, splitId: `${l.object}_${tag}_${d.seq}` })),
                floor: consents.reduce((sum, x) => sum + x.min_cp, 0) });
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
            if (d.coin_cp) {
                const correction = `Alaric's purse did not change: the ${d.coin_cp} cp ${d.kind} of ${String(d.by).slice(0, 60)} in the last reply was not paid (nobody who could take it was there). Do not refer to it as paid; a toll or fee is paid only when the engine books it.`;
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
        if (d.coin_cp) {
            const cp = Math.min(d.coin_cp, sheet.coin_cp);
            if (cp > 0) emit({ t: 'coin.changed', d: { id: 'pc', value: sheet.coin_cp - cp, delta: -cp, why: `${d.kind} by ${entityLabel(s, by)}: ${String(d.because).slice(0, 80)}` } });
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
            payout_cp: d.reward_cp ?? null, reward: d.reward_cp !== null && d.reward_cp !== undefined ? `${d.reward_cp} cp` : null,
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

    function sale(k, e) {
        const dec = s.decisions.find((x) => x.kind === 'sale' && String(x.seq) === String(k) && x.turn === s.turn);
        if (!dec) return;
        if (e.sold !== true) return;
        const price = Number.isInteger(e.price_cp) ? e.price_cp : null;
        if (dec.min_cp === null || dec.min_cp === undefined || price === null || price < dec.min_cp) {
            overreach('other', `the reply sold ${dec.what}${price !== null ? ` for ${price} cp` : ''} although Alaric had not agreed to that price`);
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
        const booked = bookSale(s, emit, { ref: dec.object, units: n.units, buyer, cp: price, what: unitsText(dec.what, n.units), splitId: `${dec.object}_${tag}`, floor: dec.min_cp });
        if (booked.error) { system.push(`NOT SOLD — ${dec.what}: ${booked.error}`); return; }
        emit({ t: 'decision.closed', d: { id: dec.id, status: 'sold' } });
        emit({ t: 'cmd.completed', d: { seq: dec.seq, ok: true } });
    }
}

const FILLER = new Set(['the', 'and', 'for', 'with', 'some', 'any', 'one', 'his', 'her', 'its', 'our', 'your', 'this', 'that', 'what', 'from', 'into']);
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
export const keyWords = (t) => normText(t).split(/[^a-z0-9]+/).map((w) => w.replace(/s$/, '')).filter((w) => w.length >= 3 && !FILLER.has(w));
// .282 GPT-282-R1: a pledge in the speaker's own first-person words (a commitment, also to prevent something)
const STANCE_PLEDGE = /\b(?:i|we)\s+(?:will|shall|am going to|are going to|won'?t)\b|\b(?:i|we)'ll\b|\b(?:i|we)(?:\s+am|\s+are|'m|'re)\s+with\b|\brefus(?:es|ed|e)?\s+to\s+(?:let|allow)\b/i;
export const sameWant = (want, what) => { const k = keyWords(what); return keyWords(want).some((w) => k.includes(w)); };
/** A recovery target's name or a distinctive shorter form. Its generic noun alone, a
 * fragment, a tool or a differently qualified namesake does not identify a reserved object. */
export function namesRecoveryObject(reportedName, canonicalName) {
    const words = keyWords(reportedName);
    const full = keyWords(canonicalName);
    return words.includes(full.at(-1)) && words.every(w => full.includes(w)) &&
        (words.length > 1 || full.length === 1);
}
/** The same goods: one name's key words are all the other's ("Lesser Spark Stone" ~ "Lesser Spark Stone (minor …)"). */
export const sameGoods = (a, b) => { const x = keyWords(a); const y = keyWords(b); return x.length > 0 && y.length > 0 && (x.every((w) => y.includes(w)) || y.every((w) => x.includes(w))); };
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
