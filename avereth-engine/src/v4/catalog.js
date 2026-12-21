import {useJourneyCompanion} from "./journey_reader.js";
import {cargoNote,fieldContinuity} from './battlefield.js';
import { partySummary } from '../party.js';
import { settledShares, openOf } from '../party_rewards.js';
import { offerAvailability, paidHere, leftText, purchaseQuantityLimit } from './trade.js';
import { knownPlace, knownPlaceIds, placeWords } from './place_book.js';
import { questVisible } from '../content.js';
// Runtime V4: the CATALOG (docs/RUNTIME_V4_PLAN.md §4.2) the interpreter and the extractor read, built from the state:
// where Alaric is, who is present, the places, quests, Guild board, offers and objects he may refer to, the open
// decisions. It has the shape of tests/eval/scenes.json, the scenes P0/S1 measured the interpreter on, and it lists
// only ids: every reference in an answer is one of them or {new: …}. guardContext() gives the agency guard
// (src/v4/agency.js) the same view.
import { truth, entityLabel, statusOf, npcContinuity, sharedBefore, mentioned, REGARD_FACETS, memoriesOf, memoryText, pcIdentityFor, isMeaningful, plansAt, planWhen, knownLabel, salience } from '../knowledge.js';
import { holderOf } from './place_refs.js';
import { DIRECTORY_CAPS } from '../context_sources.js';
import { gearTradeTurn } from './settlement.js';
import { deriveCharacter } from '../derived.js';
import { formatClock, normText } from '../util.js';
import { sceneHandle } from './scene_handles.js';
import {
    placePath, placeName, settlementOf, realmOf, hallOf, hallOfSettlement, childrenOf, heldBy, lyingAt, openOffers,
    membership, listingsOf, today, contracts, listedToday, guildJourney,
    approachingHere, lineage, belongsAt,
} from './domain.js';
import { catalogText } from './interpret.js';
import { defeatTally, tallyText, readyText, proofMemory, goalText, amountText, huntRuleText, huntRegion, huntTermsText } from './guild.js';
import { knownNote, reportedPlaces } from './known.js';
import { spoiled, profileOf, sourceText, gearText, gearMarketText, gearMarketHint } from './items.js';
import { continueOptions, goalLines } from './intents.js';
import { featuresAt, featureText } from './features.js';
import { anchorsHere } from './anchors.js';
import { dungeonOf, trueDungeonOf, roomKnown, exitsFrom, exitText, dungeonText, nearDungeons } from './dungeon.js';
import { sectionExits } from './sections.js';
import { marksOf } from './movement.js';
import { catalogLines as livingLines } from './living.js';
import { currentThreads } from '../threads.js';
import { passivesOf, passiveSlots, passiveText } from '../passives.js';
import { passiveOffers } from './passive_growth.js';
import { skillChoices, developmentText } from './skill_growth.js';
import { classOffer, classText } from './class_growth.js';
import { habitatOf } from './population.js';

/** A person or creature as the catalog labels it: name, role, look ("Marta, Guild receptionist"). */
export function personLabel(state, content, id, { perspective = false } = {}) {
    const e = state.entities[id];
    if (!e) return String(id);
    // Patch 4 (review): a creature of a group shows the group's ref, so a reply about one of two packs can name it
    // (Patch 8.1: never a ref that slipped into its descriptors, "glimmerdeep_grotto_c1_l1_e1 1")
    if (e.kind === 'creature') return [e.species || e.descriptors?.[0] || 'creature', ...(e.sight_at && e.traits ? [e.traits] : (e.descriptors || []).filter((d) => d !== e.species && !/_/.test(d)).slice(0, 2)), ...(e.group ? [`group ${e.group}`] : [])].join(', ');
    const role = truth(state, id, 'occupation')[0]?.o || (e.template && e.template !== 'commoner' ? content.templates.get(e.template)?.label?.toLowerCase() : null) || e.role || null;
    const look = e.traits ? String(e.traits).split(/[;,.]/)[0].trim() : (e.descriptors || []).find((d) => normText(d) !== normText(role || ''));
    // Arch-Paket 2 (PEOPLE OF): from his perspective only the name he knows (known_name '' = none)
    return [perspective ? knownLabel(e) : e.name, role, look].filter(Boolean).filter((x, i, a) => a.findIndex((y) => normText(y) === normText(x)) === i).join(', ') || entityLabel(state, id);
}

/**
 * Arch-Paket 2 (Fachplan §13.5, ENT-409–417): PEOPLE OF <place> in place of KNOWN AT and the arrival cards (Prototype C
 * c.6, NPC E2-B): the people who belong to the place a GO goes back to (home, else where he last saw them: belongsAt),
 * one short line each with id, the name Alaric knows, role, look, one shared memory and "may or may not be here now".
 * Never presence: the story decides who is there; who is shown there is one of these, not a new person. A reported
 * absence is carried ("away; last seen at …"). Up to four ordinary lines, by shared history and latest meeting; uncapped
 * the protected ones: named in his words, a plan for this place now, an open agreement or offer with him, a quest he
 * took from them, a companion waiting there. Old campaigns (no home) keep their legacy parts (Meister Ostrek in the
 * rendering shed of the Tannery Rows) as the place's people.
 * @returns {Array<{id: string, line: string, protected: boolean}>}
 */
export const PEOPLE_OF_CAP = 4;
export function peopleOf(state, content, place, { input = '', minute = state.clock?.minute ?? 0 } = {}) {
    if (!place || !state.places?.[place]) return [];
    const mine = (at) => !!at && (at === place || holderOf(state, at) === place || (state.places[at]?.parent === place && !state.places[at]?.umland_of && knownPlace(state, at)));
    const party = new Map(Object.values(state.party?.members || {}).filter((m) => m.mode !== 'left').map((m) => [m.who, m]));
    const plans = new Map();
    // .281 Etappe 11 (C-2): a plan for this place now names ONE of its people, the first not here and not of his party
    for (const p of plansAt(state, place, minute)) {
        const one = p.who.find((x) => !state.scene.present.includes(x) && !party.has(x) && !plans.has(x));
        if (one) plans.set(one, p.thread);
    }
    const words = normText(input);
    const people = Object.values(state.entities).filter((e) => e.kind === 'npc' && !state.scene.present.includes(e.id) && statusOf(state, e.id) !== 'dead'
        && (mine(belongsAt(e)) || mine(e.away?.where) || plans.has(e.id) || (party.has(e.id) && mine(party.get(e.id).at ?? e.at))));
    const shared = (id) => memoriesOf(state, id).filter((m) => isMeaningful(m) && ((m.who || []).includes('pc') || (m.witnesses || []).includes('pc')));
    // an open agreement of his with them (NPC E2-B: promise/debt threads of both), the newest
    const agreement = (id) => Object.values(state.threads || {}).filter((t) => ['promise', 'debt'].includes(t.kind) && t.status === 'open' && (t.who || []).includes('pc') && (t.who || []).includes(id))
        .sort((a, b) => (b.updated?.turn ?? 0) - (a.updated?.turn ?? 0) || String(a.id).localeCompare(String(b.id)))[0] || null;
    const agreed = (id) => !!agreement(id);
    const offered = (id) => Object.values(state.offers || {}).some((o) => o.status === 'open' && o.seller === id);
    const gave = (id) => Object.values(state.quests || {}).some((q) => q.giver === id && ['active', 'offered'].includes(q.status));
    const why = (e) => [knownLabel(e) && mentioned(knownLabel(e), words) ? 'named' : null, plans.has(e.id) ? 'plan' : null, agreed(e.id) ? 'agreement' : null,
        offered(e.id) ? 'offer' : null, gave(e.id) ? 'quest' : null, party.has(e.id) ? 'companion' : null].filter(Boolean);
    const lastMet = (id) => memoriesOf(state, id).filter((m) => (m.who || []).includes('pc') || (m.witnesses || []).includes('pc')).at(-1)?.minute ?? -1;
    const ranked = people.map((e) => ({ e, why: why(e), r: [salience(state, e.id), shared(e.id).length ? 1 : 0, lastMet(e.id)] }))
        .sort((a, b) => a.r.reduce((d, x, i) => d || b.r[i] - x, 0) || a.e.id.localeCompare(b.e.id));
    const kept = [...ranked.filter((x) => x.why.length), ...ranked.filter((x) => !x.why.length).slice(0, PEOPLE_OF_CAP)];
    return kept.map(({ e, why: w }) => {
        const label = personLabel(state, content, e.id, { perspective: true });
        const m = shared(e.id).at(-1);
        const memory = m ? memoryText(state, m) : null;
        const plan = plans.get(e.id);
        const waits = party.get(e.id)?.mode === 'wait' && mine(party.get(e.id).at);
        const elsewhere = waits ? null : e.away ? `away${e.away.where && state.places[e.away.where] ? ` at ${placeName(state, e.away.where)}` : ''}; last seen at ${placeName(state, e.at) || 'another place'}`
            : e.at && !mine(e.at) ? `last seen at ${placeName(state, e.at)}` : null;
        const home = belongsAt(e);
        const usual = home && home !== place && state.places[home] && holderOf(state, home) !== place && mine(home) ? `usually in ${placeName(state, home)}` : null;
        const deal = agreement(e.id);
        // what they know of his name (the card's first row until Arch-Paket 2), so a returning person does not ask it again
        const ident = pcIdentityFor(state, e.id);
        const knows = ident.partial === 'surname' ? `knows him only as "${ident.label}"` : ident.level === 'name' ? 'knows his name' : null;
        const parts = [`${e.id} — ${label}`, knows, usual, deal ? `between you: ${clip(deal.text, 110)}` : null, memory ? `shared: "${clip(memory, 90)}"` : null, plan ? `said they would be here (${planWhen(plan)}): ${clip(plan.text, 90)}` : null,
            party.has(e.id) ? `his companion, ${waits ? 'waiting for him' : 'apart from him'}` : null, elsewhere, 'may or may not be here now'];
        return { id: e.id, line: parts.filter(Boolean).join('; '), protected: w.length > 0 };
    });
}

/** At most n characters, cut at a word with "…". */
const clip = (text, n) => { const x = String(text || '').trim(); if (x.length <= n) return x; const cut = x.slice(0, n - 1); return `${cut.slice(0, cut.lastIndexOf(' ') > n / 2 ? cut.lastIndexOf(' ') : cut.length).replace(/[\s,;:.]+$/, '')}…`; };

/** The PEOPLE OF block of a GO's player actions (narrator and extractor read the same lines). */
export function peopleOfText(name, entries) {
    return `PEOPLE OF ${name} (known there; when the story shows people of that place, these are they, by these ids, not new persons; presence only as the story shows it):\n${entries.map((x) => `- ${x.line}`).join('\n')}`;
}

function settlementName(state, id) {
    const p = state.places[id];
    const realm = realmOf(state, id);
    return `${p.name}, ${p.sub || 'settlement'}${realm ? ` in ${state.places[realm].name}` : ''}`;
}

import {trailAt} from './trails.js';
function placeEntry(state, id) {
    const p = state.places[id];
    // Patch 2: a place he knows only by report says so (a destination, not a place he has seen)
    const trail=trailAt(state,id);
    if (trail) return {id,name:p.name+' · '+trail.text+' · '+(trail.active ? trail.label : 'No further tracking')};
    const note = knownNote(state, p);
    if (note) return { id, name: `${p.name} — ${note}` };
    if (p.kind === 'settlement') return { id, name: settlementName(state, id) };
    if ((p.tags || []).includes('guild_hall')) return { id, name: placeName(state, id) };
    const parent = p.parent && state.places[p.parent];
    // review of Patch 7: a true Dungeon as he knows it (its Rank and theme, never what is hidden from him)
    const known = dungeonText(state, id);
    if (known) return { id, name: `${p.name} (${known}${p.where ? `; ${p.where}` : ''})` };
    // Patch 7: the land outside the dungeon he is in
    const d = dungeonOf(state, state.scene.at);
    if (d && state.places[d].parent === id) return { id, name: `${p.name} (outside ${state.places[d].name})` };
    return { id, name: parent && parent.kind !== 'realm' ? `${p.name} (in ${parent.name})` : p.name };
}

/** Visited return destinations. From outside a Dungeon, return to its known root, not a remote room. */
export function routePlaces(state) {
    const mine = dungeonOf(state, state.scene.at), route = [];
    for (const id of (state.scene.history || []).slice(-12)) {
        const dungeon = dungeonOf(state, id);
        const resolved = dungeon && dungeon !== mine ? dungeon : settlementOf(state, id) || id;
        const p = state.places[resolved];
        if (!p || p.kind === 'realm' || route.at(-1)?.id === resolved) continue;
        route.push({ id: resolved, name: p.name, kind: p.kind });
    }
    return route;
}

/**
 * The places worth naming from here: parent, children, siblings, the settlement and its Guild hall, the realm's other
 * settlements. Patch 7: of a dungeon only the rooms he knows of the one he is in (where its ways lead, where he has
 * been), never one he has not found because it lies in the same dungeon; another dungeon by itself, not its rooms.
 * hidden (the extractor): the rooms at the end of the hidden ways from here as well.
 */
export function catalogPlaces(state, extra = [], { hidden = false } = {}) {
    return placeCandidates(state, extra, { hidden }).ids.map((id) => placeEntry(state, id));
}

// .281 Etappe 9 Teil B (F5b, Fachplan F §3.3.5): the groups of the ranked tier of PLACES, in the order a free place goes
// to them (a visited place goes first by its last visit, whatever its group). Arch-Paket 3 (§13.3.4, §13.8): the flat
// world lists no siblings or children of the place he is at; they are found by their names (the place book)
/**
 * The place ids worth naming from here (catalogPlaces) and, for the tiered directory, which of them are protected and
 * which group of the ranked tier the others are in. mentions (tiered only): the known places his message or the last
 * reply names, protected; perspective is the caller's (knownPlaceIds) and fits/unknown here, as for every other place.
 */
function placeCandidates(state, extra = [], { hidden = false, mentions = null } = {}) {
    const at = state.scene.at;
    const ids = [];
    const tier = new Map(); // id → 'p' (protected) | group number of the ranked tier
    const mine = dungeonOf(state, at);
    const secret = new Set(hidden ? exitsFrom(state, at, { hidden: true }).map((e) => e.to) : []);
    const fits = (id) => {
        const d = dungeonOf(state, id);
        return !d || d === id || (d === mine && (roomKnown(state, id) || secret.has(id)));
    };
    // .277 (E1-B): a place of the world he has not learned of yet is not named to the models as one of his places (it is
    // found by its name when the story or the player names it: src/v4/place_book.js resolvePlaceRef); this turn's own
    // destinations (extra) always are
    // .282 K11 (GPT-GR1 C.3): a place whose report proved false (known:false) is no candidate either (it stays a memory)
    const unknown = (id) => ['unknown', 'false'].includes(state.places[id]?.known) && !knownPlace(state, id);
    const add = (id, own = false, t = 'p') => {
        if (id && state.places[id] && id !== at && !ids.includes(id) && state.places[id].kind !== 'realm' && fits(id) && (own || !unknown(id))) { ids.push(id); tier.set(id, t); }
        // a place met again by a later, nearer rule takes it: protected, or the earlier group of the ranked tier (a new
        // place of the settlement that is also a sibling is one of the settlement's newest)
        else if (tier.has(id) && tier.get(id) !== 'p' && (t === 'p' || t < tier.get(id))) tier.set(id, t);
    };
    // Patch 7: the ways from here first, so a long list of the land does not hide them; and the land outside the
    // dungeon (its realm too: the way out of a ruin in the wilds)
    for (const e of exitsFrom(state, at, { hidden })) add(e.to);
    // RECENT ROUTE and the reference schema must advertise the same destinations.
    routePlaces(state).filter(p => trueDungeonOf(state, p.id)).forEach(p => add(p.id));
    // Active hunting sites are named by id in QUESTS, even after a visit removes them from reportedPlaces.
    // Keep those same ids valid for Planner/Extractor references; add still enforces room visibility.
    for (const q of contracts(state)) if (q.status === 'active' && q.hunt?.at) add(q.hunt.at);
    // .282 K11 (E9-05): an active delivery's target place too (objective.where a place id)
    for (const q of Object.values(state.quests || {})) if (q.status === 'active') for (const o of q.objectives || []) if (typeof o.where === 'string' && state.places[o.where]) add(o.where);
    const outside = mine && state.places[mine]?.parent;
    if (outside && state.places[outside] && !ids.includes(outside)) { ids.push(outside); tier.set(outside, 'p'); }
    const here = state.places[at];
    add(here?.parent);
    // the untiered list (a campaign without the place book's contract) names every place a model may refer to: there the
    // places beside and below him stay; the tiered directory (Arch-Paket 3, §13.3.4) finds them by their names instead
    if (!mentions) {
        for (const c of childrenOf(state, at)) add(c);
        if (here?.parent) for (const c of childrenOf(state, here.parent)) add(c);
    }
    // .281 Etappe 9 (§3.3.5): the Dungeon of the room he is in is protected in the tiered directory
    if (mentions) add(mine);
    const town = settlementOf(state, at);
    add(town);
    add(town && hallOfSettlement(state, town));
    // the places play created in this settlement (the reedbeds, the inn), newest first, a few
    if (town) Object.values(state.places).filter((p) => p.by === 'reply' && settlementOf(state, p.id) === town).slice(-6).reverse().forEach((p) => add(p.id, false, 1));
    const realm = realmOf(state, at);
    const towns = realm ? Object.values(state.places).filter((p) => p.kind === 'settlement' && p.parent === realm).slice(0, 4) : [];
    towns.forEach((p) => add(p.id, false, 2));
    // out in the wilds the way back matters: the Guild halls of those towns and the places play created in this realm,
    // newest first (live 30.09.2026 14:56: at the weirs, "back to the city and to the guild building" found no hall)
    if (!town) {
        towns.forEach((p) => add(hallOfSettlement(state, p.id), false, 2));
        Object.values(state.places).filter((p) => p.by === 'reply' && realmOf(state, p.id) === realm).slice(-4).reverse().forEach((p) => add(p.id, false, 3));
    }
    // review of Patch 7: the known Dungeons near the settlement he is in (or of this land, out in it), a few
    nearDungeons(state, town, realm).slice(0, 2).forEach((id) => add(id, false, 3));
    // Patch 2: the places he knows by report, a few, newest report first (wherever he is: he may set off for them)
    reportedPlaces(state).slice(0, 4).forEach((p) => add(p.id, false, 4));
    for (const id of extra) add(id, true);
    for (const id of mentions || []) add(id);
    return { ids, tier };
}

/**
 * .281 Etappe 9 Teil B (F5b, Fachplan F §3.3.5; ENT-267, ENT-334): the places PLACES shows with the directory cap: every
 * protected place, then the ranked ones up to the cap (a visited place by its last visit, the latest first; then the
 * groups in their order; never visited siblings and children last), in the order of the list. The others stay valid
 * references and are found by their names (the place book).
 */
function shownPlaces(state, { ids, tier }, cap) {
    const history = state.scene.history || [];
    const recency = (id) => {
        const i = history.lastIndexOf(id);
        if (i >= 0) return 1e12 + i;
        const v = state.places[id]?.visited?.minute;
        return Number.isFinite(v) ? v : state.places[id]?.known === 'visited' ? 0 : -1;
    };
    const kept = ids.filter((id) => tier.get(id) === 'p');
    const ranked = ids.map((id, i) => ({ id, i, r: recency(id), g: tier.get(id) })).filter((x) => x.g !== 'p')
        .sort((a, b) => (b.r >= 0) - (a.r >= 0) || (a.r >= 0 ? b.r - a.r : a.g - b.g) || a.i - b.i);
    const room = Math.max(0, cap - kept.length);
    const shown = new Set([...kept, ...ranked.slice(0, room).map((x) => x.id)]);
    return { shown: ids.filter((id) => shown.has(id)), more: ranked.length - Math.min(room, ranked.length) };
}

/** A known name as a whole word of a normalised text (his message and the last reply; the NOT HERE match). */
const named = (name, scan) => {
    const l = normText(name || '').replace(/^(?:the|a|an) /, '').trim();
    // .282 K11 (E8-06/E9-04): a whole known name binds without a minimum length beyond three letters ("Tam")
    return !!scan && l.length >= 3 && mentioned(l, scan);
};

/**
 * .281 Gegenreview 1 (ENT-334, ENT-267; Auftrag Etappe 9: "bekannte Namen aus Spielertext und letzter Antwort kommen immer
 * in die geschützte Stufe"): the known places (ids: his known places) his message or the last reply names, for the
 * protected tier: by the whole name, or by a word of the name that no other known place's name carries (the place book's
 * own comparison of names: placeWords; at least four letters, as a whole name: "the Pewter" for Pewter Yard among forty
 * yards; "yard" names none of them). Until then only the whole name: a place beyond the cap he named by such a word was
 * in no list, and a model that could not see it named it {new} (the place book made a second place of it).
 */
function namedPlaces(state, ids, scan, at) {
    if (!scan) return [];
    const words = new Map(ids.map((id) => [id, [...new Set(placeWords(state.places[id]?.name))].filter((w) => w.length >= 4)]));
    const count = new Map();
    for (const ws of words.values()) for (const w of ws) count.set(w, (count.get(w) || 0) + 1);
    const said = (w) => count.get(w) === 1 && scan.includes(w) && mentioned(w, scan);
    return ids.filter((id) => id !== at && (named(state.places[id]?.name, scan) || words.get(id).some(said)));
}

/**
 * .281 Etappe 9 Teil B (F5b; Fachplan F §3.3.5, §3.5, §3.7; ENT-267, ENT-325, ENT-333, ENT-334): the tiered directories of
 * the catalog (DIRECTORIES of src/context_sources.js). Protected: what the turn refers to or mechanically needs, and the
 * known names of his message and of the last reply; ranked up to the cap. Only what a prompt shows changes: the lists of
 * the catalog keep every entry (the schema, the validator and the agency guard read them whole).
 */
function directoryOf(state, { places, present, quests, objects, scan, caps = DIRECTORY_CAPS }) {
    const at = state.scene.at;
    // PRESENT: companions, the acting (the fight, an open offer or bid here), the named; the scene stays visible
    const acting = new Set([...Object.values(state.party?.members || {}).filter((m) => m.mode !== 'left').map((m) => m.who),
        ...Object.keys(state.encounter?.combatants || {}), ...(state.pending_combat || []).map((p) => p.by),
        ...openOffers(state).filter((o) => !offerAvailability(state, o)).map((o) => o.seller)]);
    const said = (p) => [state.entities[p.id]?.name, state.entities[p.id]?.known_name, p.handle].some((n) => named(n, scan));
    const presentKept = new Set(present.filter((p) => acting.has(p.id) || said(p)).map((p) => p.id));
    for (const p of present) if (presentKept.size < caps.present) presentKept.add(p.id);
    // QUESTS: offered, a journey, named, its place or giver here; in a Guild hall every Guild contract (turn-in)
    const chain = new Set([at, ...lineage(state, at)]);
    const hall = !!hallOf(state, at);
    const questKept = new Set();
    for (const q of quests) {
        const x = state.quests[q.id] || {};
        if (x.status === 'offered' || x.journey || named(x.title, scan) || chain.has(x.hunt?.at) || chain.has(x.dungeon) || chain.has(x.clear?.dungeon)
            || (x.giver && state.scene.present.includes(x.giver)) || (hall && x.kind === 'guild_contract')) questKept.add(q.id);
    }
    for (const q of quests) if (questKept.size < caps.quests) questKept.add(q.id);
    // OBJECTS: equipped, just received or used (named by the last outcome), named, a contract's, here or with a present
    // person; then his other things newest first up to the cap; the rest as a short line
    const equipped = JSON.stringify(state.entities.pc?.sheet?.equipment || {});
    const last = JSON.stringify(state.last?.outcome || {});
    // .282 K11 (E8-06): the manual an open learning goal of his is bound to ("I study my primer") keeps its full entry
    const learningSources = new Set(Object.values(state.growth?.goals || {}).filter((g) => g.source?.kind === 'material').map((g) => g.source.object));
    const own = (o) => !o.holder;
    const objectKept = new Set();
    for (const o of objects) {
        const x = state.objects?.[o.id];
        if (!own(o) || /^equipped/.test(o.state || '') || equipped.includes(`"${o.id}"`) || last.includes(`"${o.id}"`) || named(o.name, scan)
            || (x?.for_quests || []).some((q) => state.quests[q]?.status === 'active') || learningSources.has(o.id)) objectKept.add(o.id);
    }
    const mineHeld = objects.filter((o) => own(o) && !objectKept.has(o.id));
    const physical = mineHeld.filter((o) => state.objects?.[o.id]).reverse();
    for (const o of [...physical, ...mineHeld.filter((o) => !state.objects?.[o.id])]) if (objectKept.size < caps.objects) objectKept.add(o.id);
    const short = (o) => `${o.id} (${o.name}${o.qty ? `, ${o.qty}${o.unit ? ` ${o.unit}` : ''}` : ''})`;
    return {
        caps,
        places: shownPlaces(state, places, caps.places),
        present: { short: present.filter((p) => !presentKept.has(p.id)).map((p) => p.id) },
        quests: { short: Object.fromEntries(quests.filter((q) => !questKept.has(q.id)).map((q) => [q.id, `${q.id} (${q.title} · ${state.quests[q.id]?.status || 'active'})`])) },
        objects: { ids: objects.filter((o) => !objectKept.has(o.id)).map((o) => o.id), short: objects.filter((o) => !objectKept.has(o.id)).map(short) },
    };
}

/**
 * F-P7/ENT-325: the full GEAR MARKET belongs to a trade or a turn that actually trades equipment: a trade here now
 * (an open offer or bid of a present party, his own open purchase or sale decision here) or the narrator's K3 rule of
 * an equipment trade this turn (src/v4/settlement.js gearTradeTurn; the planner reads it before the turn, without its
 * outcome). Typed state and the K3 rule only; no new words are read.
 */
export function gearMarketDue(state, content, { input = '', outcome = null } = {}) {
    if (state.encounter) return false;
    if (openOffers(state).some((o) => !offerAvailability(state, o, content) && !o.canon && !o.gate)) return true;
    if ((state.decisions || []).some((d) => ['purchase', 'sale'].includes(d.kind) && (!d.at || d.at === state.scene.at))) return true;
    return gearTradeTurn(state, content, { input, outcome: outcome || { c: true } });
}

function proofText(q) {
    return (q.proof || []).map((p) => (p.kind === 'object' ? `${p.qty ?? 1} ${p.unit ?? ''} of ${p.what}`.replace(/\s+/g, ' ') : p.kind === 'mark' ? `"${p.what}" on the ${p.on || 'slip'}` : String(p.what || p))).join(' and ');
}

function objectiveText(q) {
    // Patch 8.4: the amount said once (guild.js amountText)
    return (q.objectives || []).map((o) => `${String(o.verb || 'DO').toUpperCase()} ${amountText(o)}${o.where ? ` at ${o.where}` : ''}`.replace(/\s+/g, ' ').trim()).join('; ');
}

function questInfo(state, content, q, { c = false } = {}) {
    if (q.kind === 'guild_contract') {
        const progress = (q.progress || []).slice(-3).map((p) => `${p.objective}: ${p.status}`).join('; ');
        return ['Guild contract', q.status, q.rank, q.payout_gold !== null && q.payout_gold !== undefined ? `${q.payout_gold} gold` : null,
            // Arch-Paket 3 (§13.4.5): the contract's population is of its area
            // Mechanikrunde (ENT-418–420, T7): the family it counts, anywhere in its countryside, at or above its lower level
            q.hunt?.area && state.places[q.hunt.area] ? `target population: ${q.hunt.species} of ${q.hunt.area} (${state.places[q.hunt.area].name})${q.hunt.at && q.hunt.at !== q.hunt.area ? `, hunting ground ${q.hunt.at}` : ''}, body-plan ${q.hunt.anchor}, levels ${(q.hunt.levels || []).join('-')}${q.hunt.age === 'young' ? ', the young' : ''}; ${huntRuleText(state, q)} (${huntRegion(state, q.hunt.area)}); kills elsewhere are not this contract` : null,
            c && goalText(state, content, q, { danger: true }) ? `goal${goalText(state, content, q, { danger: true }).replace(/^ — | \(/, ': ').replace(/\)$/, '')}` : null,
            q.count_rule ? `fixed count rule: ${q.count_rule}; no narrative second condition or substitute; turn in explicitly at the Guild` : null,
            // Mechanik-Naturtest MECH-01: a world hunt's outcome is its count, the notice's beast or farm only its report
            huntTermsText(state, q) ? `desired outcome: ${huntTermsText(state, q, { report: false })}; its notice is only where they were seen, not a condition` : q.desired_end_state ? `desired outcome: ${q.desired_end_state}` : null,
            (q.objectives || []).length ? `job memory: ${objectiveText(q)}` : null,
            progress ? `progress: ${progress}` : null,
            q.status === 'active' && defeatTally(state, content, q).length ? `defeated (engine count): ${tallyText(defeatTally(state, content, q))}` : null,
            readyText(state, content, q, { c }),
            // Prototype C (4.3.0-c.6): a hunt is proven by its slip, goods by the goods themselves
            c ? proofMemory(state, content, q) : (q.proof || []).length ? `verification example: ${proofText(q)}` : null].filter(Boolean).join(' · ');
    }
    const giver = q.giver && state.entities[q.giver] ? personLabel(state, content, q.giver) : q.giver;
    return ['private', q.status, giver ? `from ${giver}` : null, q.payout_gold ? `reward ${q.payout_gold} gold` : null,
        ...([q.work ? `engine-recorded job action: ${q.work.quote}` : 'no engine-recorded work', q.payment ? `wages already paid: ${q.payment.gold} gold` : 'wages not paid'])].filter(Boolean).join(' · ');
}

/** "Guild member, Novice · 30 cp" and HP when hurt. */
export function alaricLine(state, content) {
    const m = membership(state);
    const s = state.entities.pc?.sheet;
    if (!s) return m ? `Guild member, ${m.rank}` : 'not a Guild member';
    const dv = deriveCharacter(s, content);
    return [m ? `Guild member, ${m.rank}` : 'not a Guild member', `${s.gold} gold`, s.hp < dv.maxHp ? `HP ${s.hp}/${dv.maxHp}` : null].filter(Boolean).join(' · ');
}

/** Sheet items and equipped gear. item.obj.<id> is an alias of the physical object, not a template. */
function sheetObjects(state, content) {
    const sheet = state.entities.pc?.sheet || {};
    const inv = sheet.inventory || {};
    const carried = Object.entries(inv).filter(([k]) => !k.startsWith('obj.')).map(([k, q]) => ({ id: `item.${k}`, name: content.items.get(k)?.name || state.item_names?.[k] || k, qty: q > 1 ? q : undefined }));
    const equipped = Object.entries(sheet.equipment || {}).map(([slot, ref]) => {
        if (typeof ref !== 'string') return ref?.id ? { id: `item.${ref.id}`, name: ref.name || ref.id, state: `equipped: ${slot}` } : null;
        return { id: `item.${ref}`, name: content.items.get(ref)?.name || ref, state: `equipped: ${slot}` };
    }).filter(Boolean);
    return [...equipped, ...carried.filter((o) => !equipped.some((e) => e.id === o.id))];
}

function objectEntry(state, content, o) {
    const holder = o.holder?.entity === 'pc' ? undefined : o.holder?.loc ? 'here' : o.holder?.entity ? personLabel(state, content, o.holder.entity) : undefined;
    // Patch 3: food counts in portions and can spoil (src/v4/items.js)
    const food = o.use === 'food' ? (spoiled(state, o) ? 'food, spoiled' : 'food') : null;
    // Patch 9C-2b: a Skill Stone or a manual, with what it holds or teaches (its fixed profile)
    const source = sourceText(profileOf(content, o)) || null;
    const notes = [(o.marks || []).length ? `marked: ${o.marks.map((m) => m.text).join('; ')}` : null, food, source, gearText(o.profile), o.fieldCargo && cargoNote(state,o.source.anchor)].filter(Boolean).join('; ') || undefined;
    return { id: o.id, name: o.name, qty: o.stack || (o.qty ?? 1) > 1 || o.use === 'food' ? o.qty : undefined, unit: o.unit || undefined, holder, state: notes };
}

/** The open decisions at this place, as the catalog and the engine block name them. */
export function openDecisionTexts(state, content = null) {
    // Patch 9C-2c: an offered Passive is no decision of a place: the catalog lists it as POSSIBLE PASSIVE
    // 9C completion: nor an offered Skill (POSSIBLE SKILL)
    return (state.decisions || []).filter((d) => d.kind !== 'passive' && d.kind !== 'skill' && d.kind !== 'class' && (!d.at || d.at === state.scene.at)).map((d) => {
        if (d.kind === 'registration') return `registration: the Guild's fee ${d.price_gold} gold is due (${d.offer}); he has not paid yet`;
        if (d.kind === 'purchase') return `purchase: ${d.qty > 1 ? `${d.qty} × ` : ''}${d.what}${d.max_gold !== null && d.max_gold !== undefined ? ` (at most ${d.max_gold} gold)` : d.any_price ? ' (any price)' : ''}; ${d.priced ? 'priced, not agreed' : 'no price known yet'}`;
        // User28 U28-15 (T68/T69): a bid on his goods names them by these ids; the units and the buyer he chose with them
        if (d.kind === 'sale') return `sale: ${Number.isInteger(d.qty) ? `${d.qty} × ` : ''}${d.what}${d.object ? ` [${d.object}]` : ''}${d.seller ? ` to ${d.seller}${content && state.entities[d.seller] ? ` [${sceneHandle(state, content, d.seller)}]` : ''}` : ''}${d.min_gold ? ` (at least ${d.min_gold} gold)` : ''}; no price agreed yet`;
        // Build .144 (S1): a payment card carries its id; only the player's own message "#pay <id>" pays it, no command
        // Mechanikrunde N9 B (ENT-425): a purchase, sale or receipt card is confirmed the same way and by nothing else
        if (d.kind === 'payment' && d.state === 'needs_confirmation' && d.route === 'offer') return `PURCHASE CARD ${d.id}: buy ${d.what} from ${d.seller} for ${d.amount_gold} gold; NOT paid – only the player's own message "#pay ${d.id}" pays it; no command pays or confirms it`;
        if (d.kind === 'payment' && d.state === 'needs_confirmation' && d.route === 'sale') return `SALE CARD ${d.id}: sell ${d.what} to ${d.seller} for ${d.amount_gold} gold; NOT sold – only the player's own message "#pay ${d.id}" sells it; no command sells or confirms it`;
        // Nutzertest Phase 2 REG-01 (N2-W-42001 #5/#8 "*i pay the 20 gold and finish the registration*" with this card open:
        // the planner weighed the pay rule "a PAYMENT CARD is paid only by #pay" against this line, chose no command, the
        // card lapsed and the narrator told him registered): this card is said to be no such card, in the planner's words
        if (d.kind === 'payment' && d.state === 'needs_confirmation' && d.route === 'registration') return `REGISTRATION CARD ${d.id}: the Guild's registration fee, ${d.amount_gold} gold; NOT paid, he is NOT registered. Unlike the other cards, his own clear words of paying this fee now pay it: plan them as pay of the fee (or offer.accept of the registration offer); his own message "#pay ${d.id}" pays it as well. A question, a doubt, a condition or a delay pays nothing`;
        if (d.kind === 'payment' && d.state === 'needs_confirmation' && d.route === 'receipt') return `RECEIPT CARD ${d.id}: ${d.amount_gold} gold from ${d.seller} (${d.what}); NOT booked – only the player's own message "#pay ${d.id}" books it; no command books or confirms it`;
        if (d.kind === 'payment' && d.state === 'needs_confirmation') return `PAYMENT CARD ${d.id}: pay ${d.seller} ${d.amount_gold} gold for ${d.what}; NOT paid – only the player's own message "#pay ${d.id}" pays it; no command pays or confirms it`;
        if (d.kind === 'payment') return `payment: ${d.what}; the amount is not known yet`;
        return `${d.kind}: ${d.what}`;
    });
}

/** .185 (Z1.2; Rogue T40–T42: nobody knew the room was paid; the innkeeper asked for it four times, the planner bought it again). */
export function paidHereTexts(state, content) {
    return paidHere(state).map((p) => `${p.what || 'a bed here'}${p.gold !== null ? `, ${p.gold} gold` : ''} to ${sceneHandle(state, content, p.by) || p.by} (${p.by}): paid, booked by the engine; ${p.service === 'lodging' ? 'not owed, quoted or charged again' : `the service itself is still owed to him${p.units > 1 ? ` (${p.given} of ${p.units} given)` : ''}; not quoted or charged again, a new one only when he asks for another${p.service === 'healing' ? '; a paid treatment he asks to be given now is a buy with its words: the engine gives it, without coin' : ''}`}`);
}

const TRAVEL_WORDS = /\b(?:escort|journey|travel|road|cart|wagon|caravan|ship|boat|ferry|ride|guide|lead|depart|leave|deliver|destination|route|waystation)\b/i;
// Prototype C (4.3.0-c.6): a journey comes from the work itself, an escort or a delivery (escort, deliver, guide or
// accompany), never from road words in its notes (live 04.10.2026 16:35: the warden's directions to the boar
// den made "follow the directions" an established journey with him)
const journeyWork = (q) => (q.objectives || []).some((o) => (o.verb ? ['ESCORT', 'DELIVER'].includes(o.verb) : /^\s*(?:escort|deliver|guide|accompany)\b/i.test(o.what || '')));
// 4.3.0-c.6.6: who goes along is the escort's charge, not whoever handed over the parcel (live 07.10.2026: Brother
// Aldric gave the medicine bundle and stayed; the engine's own "journey … with Aldric" made the story and the extractor
// take him along to Thornwick and back)
const escortWork = (q) => (q.objectives || []).some((o) => (o.verb ? o.verb === 'ESCORT' : /^\s*(?:escort|guide|accompany)\b/i.test(o.what || '')));

/**
 * The journey Alaric can continue without naming where to ("wait, then we continue", live run 30.09.2026): a journey
 * the story stored in an active quest's notes or an open thread, with someone present whom it names; else the journey
 * of an active quest he has actually set off on (quest.journey: he agreed to continue it, or set off on it with its
 * people and left the settlement), whoever of its people the scene still shows, the one begun last first. A quest he
 * only accepted is no journey (review of 4.1.0: an escort accepted in Redmarch, Alaric alone in another town). The
 * interpreter sees it as JOURNEY READY; journey.continue is authorised by it.
 * @returns {{id: string, label: string, contact: string|null, why: string}|null}
 */
// .277 (User21 R2-04): the escort's charge travelling along goes through a Dungeon gate with him (living.js entryGroup)
useJourneyCompanion((s) => { const r = journeyReady(s, { c: true }); return r?.companion && s.quests[r.id]?.journey ? r.companion : null; });

export function journeyReady(state, { c = false } = {}) {
    const sources = [
        // 4.3.0-c.6.6: a contract whose outcome is READY has reached its destination; its journey is over (live 07.10.2026:
        // the way back from Thornwick "continued" the delivery journey that had ended at the chapel)
        ...Object.values(state.quests).filter(q => questVisible(state, q)).filter((q) => q.status === 'active' && (!c || (journeyWork(q) && !q.ready)))
            .map((q) => ({ id: q.id, label: q.title, text: [...(q.details || []).map((x) => (typeof x === 'string' ? x : x?.note)), ...(q.notes || [])].filter(Boolean).join(' ') })),
        ...(c ? [] : Object.values(state.threads || {}).filter((t) => t.status === 'open').map((t) => ({ id: t.id, label: t.text, text: t.text }))),
    ];
    for (const src of sources) {
        if (!TRAVEL_WORDS.test(src.text)) continue;
        const text = normText(src.text);
        const contact = state.scene.present.find((id) => {
            const e = state.entities[id];
            if (id === 'pc' || e?.kind !== 'npc' || e.status === 'dead') return false;
            return [e.name, truth(state, id, 'occupation')[0]?.o, ...(e.descriptors || [])].filter(Boolean).map(normText).some((x) => x.length >= 3 && text.includes(x));
        });
        if (c && escortWork(state.quests[src.id] || {})) {
            const quest = state.quests[src.id];
            const descriptions = (quest.objectives || []).filter((o) => o.verb === 'ESCORT').map((o) => normText(o.what || ''));
            const matches = state.scene.present.filter((id) => {
                const e = state.entities[id];
                if (id === 'pc' || e?.kind !== 'npc' || e.status === 'dead') return false;
                const roles = [e.name, truth(state, id, 'occupation')[0]?.o, ...(e.descriptors || [])]
                    .filter(Boolean).map(normText).filter((x) => x.length >= 5);
                return descriptions.some((what) => roles.some((role) => what.includes(role)));
            });
            // The objective, not the first name in the Quest's free-form route notes, names the escort.
            // If there is no unambiguous charge present, never make a client or route informant accompany him.
            if (matches.length !== 1) continue;
            return { id: src.id, label: src.label, contact: contact || matches[0], companion: matches[0], why: 'an established escort journey' };
        }
        if (contact) return { id: src.id, label: src.label, contact, companion: !c ? contact : null, why: 'an established journey' };
    }
    const underway = Object.values(state.quests).filter(q => questVisible(state, q)).filter((q) => q.status === 'active' && !q.ready && q.journey)
        .sort((a, b) => (b.journey.since ?? 0) - (a.journey.since ?? 0))[0];
    return underway ? { id: underway.id, label: underway.title, contact: null, companion: null, why: 'the contract\'s journey is underway' } : null;
}

/**
 * The catalog of the current state (the scenes.json shape).
 * @param {{extraPlaces?: string[], known?: boolean}} [opts] extraPlaces: place ids to list besides the default ones
 *   (a go target of this turn, for the extractor); known: the contracts listed on a Guild board elsewhere (Prototype C)
 */
export function buildCatalog(state, content, { extraPlaces = [], known = false, c = false, hiddenFeatures = false, caps = true, mentions = '', player = '', outcome = null } = {}) {
    const at = state.scene.at;
    // .281 Etappe 9 Teil B (F5b; Fachplan F §3.3.5): the tiered directories of the semantic path (switch "Verzeichniskappen",
    // settings.catalogCaps, on unless false). mentions: his message and the last reply (the planner's) or the reply read
    // (the extractor's), whose known names come into the protected tier; player: his own message alone (the K3 rule of
    // the GEAR MARKET reads only his words); outcome: the booked outcome (the extractor's; the planner's turn has none yet)
    const tiered = !!c && caps !== false;
    const validPlaces = c ? knownPlaceIds(state) : null;
    const scan = tiered ? normText(mentions || '') : '';
    const placeTiers = tiered ? placeCandidates(state, extraPlaces, { hidden: hiddenFeatures, mentions: namedPlaces(state, validPlaces, scan, at) }) : null;
    const present = state.scene.present.filter((id) => id !== 'pc' && state.entities[id] && statusOf(state, id) !== 'dead')
        .map((id) => ({ id, handle: sceneHandle(state, content, id), label: personLabel(state, content, id) }));
    const activeRaw = Object.values(state.quests).filter(q => questVisible(state, q)).filter((q) => q.status === 'active' || q.status === 'offered');
    const quests = activeRaw.map((q) => ({ id: q.id, title: q.title, info: questInfo(state, content, q, { c }) }));
    // Patch 2: his own goals with a place, and a quest journey; more than one: the engine asks which "I continue" means
    const options = continueOptions(state, { c });
    const optionText = (o) => (o.kind === 'intent'
        ? `${o.id} — his goal "${o.label}" (${o.place ? `to ${o.place}` : `to find ${o.seek}, no place yet`})`
        : `${o.id} — "${o.label}"${o.companion ? ` with ${sceneHandle(state, content, o.companion)}` : ''}: ${o.why}`);
    const journey_ready = options.length === 1 ? `${optionText(options[0])}; Alaric may continue it when he clearly agrees`
        : options.length > 1 ? `${options.map(optionText).join(' · ')}; "I continue" without naming one asks which` : undefined;
    const goals = goalLines(state).map((g) => ({ id: g.id, text: `${g.status}: ${g.text}` }));
    const day = today(state);
    const completed = Object.values(state.quests).filter(q => questVisible(state, q)).filter((q) => q.status === 'completed' && (q.history || []).some((h) => h.status === 'completed' && Math.floor((h.minute ?? 0) / 1440) + 1 === day))
        .map((q) => ({ id: q.id, title: q.title, info: questInfo(state, content, q, { c }) }));
    const hall = hallOf(state, at);
    const town = hall ? settlementOf(state, hall) : null;
    const rank = membership(state)?.rank || 'Novice';
    // Prototype C (4.3.0-c.6): the board of the day; a notice of an earlier day has come down
    const board = hall && town ? listingsOf(state, town, rank).filter((q) => !c || listedToday(state, q)).map((q) => ({ id: q.id, title: q.title, info: questInfo(state, content, q, { c }) })) : [];
    // Prototype C (4.3.0-c.5): the contracts still listed on a Guild board he is not at (he read them there), by id
    // for a message that names one; whether he can take one, and where, the engine decides
    // (4.3.0-c.6) and yesterday's notices that came down with their day, by id for a message that names one: known, not
    // to be taken
    // .281 Etappe 12 (R1, ENT-351): only notices a confirmed reading showed him (q.shown, the fold of board.shown); a board
    // booked for a hall the reply never reached is no knowledge of his
    const seen = known ? contracts(state).filter((q) => q.shown && (c ? listedToday(state, q) : q.status === 'listed') && !board.some((b) => b.id === q.id))
        .map((q) => ({ id: q.id, title: q.title, info: `Guild contract · ${q.rank} · ${q.payout_gold} gold · on the board of ${placeName(state, q.source?.board)}` })) : [];
    if (known && c) {
        for (const q of contracts(state).filter((x) => x.shown && (x.status === 'expired' || (x.status === 'listed' && !listedToday(state, x))) && (x.source?.listed?.day ?? 0) >= today(state) - 1)) {
            seen.push({ id: q.id, title: q.title, info: `Guild contract · ${q.rank} · no longer on the board (posted on day ${q.source?.listed?.day}; the Guild renews its board every day)` });
        }
    }
    const offers = openOffers(state).filter((o) => !offerAvailability(state, o, content))
        .map((o) => (o.bid
            // 4.3.0-c.6.6.5: a buyer's bid for his things (he would be paid), by the ids of his things
            // .282 K6 (GPT-281-E8-02): a line for a thing he no longer holds is marked gone; its lot is no package any more
            ? { id: o.id, seller: personLabel(state, content, o.seller), bid: true, price_gold: o.price_gold, lines: o.lines.map((l) => ({ id: l.id, what: l.what, object: l.object, qty: l.qty, ...(Number.isInteger(l.price_gold) ? { price_gold: l.price_gold } : {}), ...(l.object && state.objects?.[l.object]?.holder?.entity !== 'pc' ? { gone: 'he no longer holds it' } : {}) })) }
            : { id: o.id, seller: o.gate ? 'the gate' : o.canon ? 'Guild' : personLabel(state, content, o.seller), lines: o.lines.map((l) => ({ id: l.id, what: l.what, price_gold: l.price_gold, ...(gearText(l.profile) ? { equipment: gearText(l.profile) } : {}), ...(sourceText(l.profile) ? { source: sourceText(l.profile) } : {}), ...(l.qty > 1 ? { qty: l.qty } : {}),
                // .281 Gegenreview 2 Nr. 19 (ENT-354/360; Etappe 5): part of a lot bought before (line.sold; the Guild's
                // stock of manuals is no lot) – the units bought, so that the planner's check of his acceptance prices
                // the rest as the booking boundary does (trade.js pickLines), and what is left with its
                // price, read as TRADE HERE NOW reads it (trade.js leftText); the stored lot and price stay the truth
                // .282 K6 (E9-06): also a lot gone otherwise (the thing shown sold to someone else, taken away)
                ...(o.stock !== 'manuals' && (l.sold > 0 || purchaseQuantityLimit(state, o, l) < (l.qty ?? 1)) ? { ...(l.sold > 0 ? { sold: l.sold } : {}), left: leftText(state, o, l, null) || 'nothing of it left on offer' } : {}),
                // Build .142: a line whose price does not bind is shown as such and cannot be accepted
                ...((l.terms ?? 'firm') !== 'firm' ? { terms: l.terms, ...(l.condition ? { condition: l.condition } : {}), binding: false } : {}) })) }));
    const objects = [
        ...heldBy(state, 'pc').map((o) => objectEntry(state, content, o)),
        ...sheetObjects(state, content),
        ...lyingAt(state, at).map((o) => objectEntry(state, content, o)),
        ...state.scene.present.filter((id) => id !== 'pc').flatMap((id) => heldBy(state, id)).map((o) => objectEntry(state, content, o)),
    ];
    const party = partySummary(state);
    // OR282-C03: the shares a recent payout already paid (party_rewards.js settledShares): no payment is due for them
    for (const x of settledShares(state).filter((x) => state.scene.present.includes(x.who)))
        party.push(`Already settled: ${x.who}'s share of ${x.title} (${x.paid} gold) was paid by the engine at its turn-in; nothing of it is due. A payment to them now is a new, separate payment of his own.`);
    for (const row of Object.values(state.party?.claims || {})) {
        if (openOf(row) > 0 && state.scene.present.includes(row.who))
            party.push('For an actual payment toward '+(state.quests[row.source]?.title || row.source)+
                ' use party act=pay, who='+row.who+', claim='+row.id+', amount in gold, money as the literal coin words (string). A general pay card does not settle this debt.');
    }
    const directory = tiered ? directoryOf(state, { places: placeTiers, present, quests, objects, scan }) : null;
    return { ...(party.length ? {party} : {}),
        here: { id: at, path: placePath(state, at), ...(state.scene.focus && approachingHere(state) ? {approaching:approachingHere(state)} : {}), ...(state.scene.focus ? {focus:state.scene.focus} : {}) },
        time: formatClock(state.clock.minute).split(' (')[0].replace(/^Day/, 'day'),
        alaric: alaricLine(state, content),
        present,
        places: placeTiers ? placeTiers.ids.map((id) => placeEntry(state, id)) : catalogPlaces(state, extraPlaces, { hidden: hiddenFeatures }),
        // .190 (place book): what a model may name, apart from what the catalog shows (the shown places are a ranked part)
        ...(c ? { valid_places: validPlaces } : {}),
        quests,
        goals,
        journey_ready,
        completed,
        board_label: hall ? `${rank} board of this hall` : undefined,
        board,
        ...(known ? { known: seen } : {}),
        offers,
        objects,
        // F-P7/ENT-325 (tiered): in full in a trade or an equipment trade of this turn, else compact
        ...(c ? { gear_market: !tiered || gearMarketDue(state, content, { input: player, outcome }) ? gearMarketText(content, false, 'catalog') : gearMarketHint(content, hiddenFeatures ? 'extractor' : 'planner') } : {}),
        // Patch 6: the obstacles and hazards of this place; hidden ones only for the extractor (it names them by id)
        features: featuresAt(state, at, { hidden: hiddenFeatures }).map((f) => ({ id: f.id, name: f.name, text: `${featureText(f)}${f.hidden ? ' — HIDDEN: Alaric has not found it' : ''}` })),
        // Patch 7: the ways from here (src/v4/dungeon.js); hidden ones only for the extractor
        exits: [...exitsFrom(state, at, { hidden: hiddenFeatures }).map((e) => ({ id: e.link.id, to: e.to, text: exitText(state, e) })),
            ...sectionExits(state, at).map((text) => ({ id: null, to: null, text }))],
        // Fachplan Reise/Ort/Szene §3.4 (E1): the signs of this area shown before that have no place yet (MARKS): a way to
        // one names its id (planner: mark), the new place that is what one showed names it (extractor: realizes). The
        // display is cut short; every open one stays a valid id
        marks: c ? marksOf(state, content, at).slice(0, 6).map((t) => ({ id: t.id, text: t.text.length > 90 ? `${t.text.slice(0, 89)}…` : t.text, at: t.recall_at || t.at })) : [],
        // Patch 8: the level of a Living Dungeon he is on; the extractor also the encounter the engine placed (src/v4/living.js)
        dungeon: c ? livingLines(state, { extractor: hiddenFeatures }) : [],
        open: openDecisionTexts(state, content),
        // .185 (Z1.2): what the engine booked here that stays paid (a bed for the night), for the planner and the extractor
        paid: c ? [...paidHereTexts(state, content),...Object.values(state.orders || {}).filter(o=>!o.closed)
            .map(o=>o.id+' · '+o.name+' prepaid, material held. Only #workshop can settle this claim. Never charge, deliver or refund it in prose.')] : [],
        // Patch 9C-2c: the developments offered to him (not his yet) and the Passives he holds (src/v4/passive_growth.js);
        // the planner's alone (the extractor's catalog shows the hidden things instead, and no Passive is a delta)
        ...(hiddenFeatures ? {} : passiveCatalog(state, content)),
        ...(directory ? { directory } : {}),
    };
}

/** Patch 9C-2c: POSSIBLE PASSIVE and PASSIVES of the catalog (ruleset 2; nothing in a campaign without Passives). */
function passiveCatalog(state, content) {
    const sheet = state.entities?.pc?.sheet;
    if (!sheet) return {};
    const held = passivesOf(sheet);
    const offers = passiveOffers(state);
    // 9C completion: the Skills offered to him (a new technique beside his others, or one in the place of a Skill of his)
    const skills = skillChoices(state).map((d) => ({ id: d.id,
        ...(d.alternative ? {claim:d.parent || d.id,name:d.skill.name} : {}),
        text: `${d.alternative ? 'Choose one style or decline both ('+(d.parent || d.id)+'): ' : ''}${developmentText(d.skill)} ${d.replaces ? `It would replace ${d.replaces_name}` : 'A new Skill beside his others'}; not his yet` }));
    const choice = classOffer(state);
    const classes = choice ? [{ id: choice.id, text: 'Choose exactly one E class by its offered name; postponing keeps this choice', options: choice.options.map((o) => ({ id: o.id, name: o.name, text: classText(o) })) }] : [];
    if (!held.length && !offers.length) return { ...(skills.length ? { skill_offers: skills } : {}), ...(classes.length ? { class_offers: classes } : {}) };
    const slots = passiveSlots(content);
    const full = held.length >= slots;
    return {
        passive_slots: `${held.length}/${slots}`,
        passives: held.map((p) => ({ id: p.id, text: passiveText(p) })),
        passive_offers: offers.map((d) => ({ id: d.id, text: `${passiveText(d.passive)}; not his yet${full ? (d.passive.quality === 'ordinary' ? ' (all slots held: it cannot be taken)' : ' (all slots held: taking it gives up one PASSIVES he names)') : ''}` })),
        ...(skills.length ? { skill_offers: skills } : {}),
        ...(classes.length ? { class_offers: classes } : {}),
    };
}

/** The catalog as text, and the ids the extractor's schema may use. */
export function extractorCatalog(state, content, opts = {}) {
    // .281 Etappe 9 (F5b): the names the reply read and his message carry come into the protected tiers
    const c = buildCatalog(state, content, { ...opts, hiddenFeatures: true, mentions: opts.mentions ?? opts.input ?? '' });
    // 4.3.0-c.6.6: the land outside the settlements needs an id of its own. Without it the nearest town was the only
    // parent on offer (live 07.10.2026: the half-way waystation on the river road and Thornwick's chapel were stored
    // inside Ashbridge, and the 6-hour walk back was capped as a stroll inside one town)
    const realm = opts.c ? realmOf(state, state.scene.at) : null;
    if (realm && state.places[realm] && !c.places.some((p) => p.id === realm)) {
        c.places = [...c.places, { id: realm, name: `${state.places[realm].name} (the realm itself: the roads, wilds and land between and beyond its settlements)` }];
        // .281 Etappe 9 (F5b): the realm itself is protected in the tiered PLACES
        if (c.directory) c.directory.places.shown.push(realm);
    }
    // Patch 2: the open threads that matter now, by id, for the extractor alone: it updates or resolves them by id (a
    // few, their words cut short: enough to tell them apart)
    const short = (t) => (t.length > 80 ? `${t.slice(0, 79)}…` : t);
    const threads = currentThreads(state).slice(0, 6);
    const threadText = threads.length ? `\nTHREADS (open; update or resolve by id): ${threads.map((t) => `${t.id} (${t.kind}: ${short(t.text)})`).join(' · ')}` : '';
    // Patch 8.1 (§9, live 21.10.2026 10:17: Glass Beetle B, killed a turn before, was in no list; twice the extractor
    // spent all 2,500 tokens wondering whether "the second beetle" was a newcomer): the dead of the last turns here
    const dead = (state.scene.present || []).filter((id) => ['creature', 'npc'].includes(state.entities[id]?.kind) && statusOf(state, id) === 'dead'
        && (truth(state, id, 'status')[0]?.since?.turn ?? -1) >= state.turn - 3);
    // Build .183 (NPC E3-V-1): the people present now who shared a moment with Alaric before this presence began (the
    // engine's own R10 test, knowledge.sharedBefore): only for them a lasting trait this reply shows is kept. The line is
    // the extractor's alone (the planner's catalog is unchanged); it grants nothing: the world applier checks every fact
    const later = opts.c ? (state.scene.present || []).filter((id) => state.entities[id]?.kind === 'npc'
        && statusOf(state, id) !== 'dead' && sharedBefore(state, id)) : [];
    const laterText = later.length ? `\nLATER ENCOUNTER (present now, met Alaric before this visit): ${later.map((id) => `${id} [${sceneHandle(state, content, id)}]`).join(' · ')}. Only for them a lasting voice, manner or interest this reply SHOWS may be reported as a fact (p voice/manner/interest, o at most 80 characters: their habit, not this moment's mood); for anyone else present it is not kept now.` : '';
    // .281 Etappe 11 (C-1, Fachplan C §4.3 Extractorhinweis): the people present who have lived through a moment with
    // Alaric (a memory of both): for them alone the form of a regard note, and only in such a turn. It grants nothing:
    // the world applier checks every note (src/v4/world.js regardRefusal)
    // .281 Etappe 11 (C-3, Fachplan C §4.8 step 3.3; ENT-97): and their own concern, the existing fact agenda (a goal of
    // theirs; never a task or reward: nothing mechanical reads it)
    const lived = (id) => (state.memories || []).some((m) => { const all = [...(m.who || []), ...(m.witnesses || [])]; return all.includes(id) && all.includes('pc'); });
    const history = opts.c ? (state.scene.present || []).filter((id) => state.entities[id]?.kind === 'npc'
        && statusOf(state, id) !== 'dead' && state.scene.awareness?.[id] !== 'unaware' && lived(id)) : [];
    const historyText = history.length ? `\nPEOPLE WITH HISTORY (present): ${history.map((id) => `${id} [${sceneHandle(state, content, id)}]`).join(' · ')}. If the reply SHOWS one regarding Alaric anew in own words or deeds: memory regard {holder, facet (${REGARD_FACETS.join('|')}), note (their view, ≤80 chars, no numbers), evidence (reply's words)}. Not politeness, a mood or Alaric's view. A goal one now pursues or gives up: fact p agenda (o none ends it).` : '';
    // .281 Etappe 12 Teil B (D1a; Fachplan D §6.4, §7.3): the things of his active contracts that may be found here and are
    // not found yet, by their reserved identity (the extractor's alone; a reserved identity is nobody's knowledge): only
    // what the reply shows him finding is reported with it (object.new anchor), the engine binds it by its own check
    const things = opts.c ? anchorsHere(state, state.scene.at, { audience: 'extractor' }).filter((a) => a.kind === 'object' && !a.bound && a.reserved) : [];
    const anchorText = things.length ? `\nANCHORS HERE (a contract's thing that may be found here, not found yet): ${things.map((a) => `${a.reserved} = ${a.name}`).join(' · ')}. Only when the reply shows Alaric finding this very thing here: object.new with anchor:<that id>; a thing merely like it is an ordinary thing (anchor:null).` : '';
    // T9 (Mechanikrunde, Fachplan §6; K14-R #47: the wounded she-wolf came back and was made anew): the living creatures
    // that left his scene in the area he is in, the latest few, offered by id so a plausible return is that creature
    // (creature {id}); never a list of the whole land, never a merge of two (world.js creature.new by id)
    // (the area: the countryside or landscape his area lies in, huntRegion)
    const regionAt = (at) => { const h = habitatOf(state, at); return h && !trueDungeonOf(state, h) ? huntRegion(state, h) : null; };
    const area = opts.c ? regionAt(state.scene.at) : null;
    const gone = area ? Object.values(state.entities).filter((e) => e.kind === 'creature' && !state.scene.present.includes(e.id) && statusOf(state, e.id) !== 'dead'
        && !e.expired && !e.slot && e.left?.at && regionAt(e.left.at) === area && (e.left.turn ?? -1) >= state.turn - 30)
        .sort((a, b) => (b.left.turn ?? 0) - (a.left.turn ?? 0)).slice(0, 6) : [];
    // BAND-01 (Mechanik-Naturtest, M3-W-32041 t36/t38): outside a fight the engine's Range Bands of the creatures and
    // threats here. The extractor saw none: it read "forty paces" in the reply to a refused attack as LONG and put Wolf F
    // back where Alaric's booked step had come from, twice; its rule (preserve an established band unless the reply
    // clearly changes distance) needs the band it preserves. In a fight the bands are the engine's alone (delta.js)
    const banded = opts.c && !state.encounter ? (state.scene.present || []).filter((id) => id !== 'pc' && statusOf(state, id) !== 'dead'
        && state.scene.positions?.[id]?.band && (state.entities[id]?.kind === 'creature' || (state.scene.threats || []).includes(id))) : [];
    const bandText = banded.length ? `\nRANGE BANDS NOW (the engine's, from Alaric; keep each unless the reply clearly moves someone nearer or farther; a distance it only names is no move): ${banded.map((id) => `${id} [${sceneHandle(state, content, id)}] ${state.scene.positions[id].band}`).join(' · ')}` : '';
    const goneText = gone.length ? `\nKNOWN CREATURES OF THIS AREA (not present, alive; one that comes back is that one: creature {id, …}; else a new line): ${gone.map((e) => `${e.id} [${sceneHandle(state, content, e.id)}] (${e.species || e.name}${e.profile ? `, wounded ${e.profile.hp < e.profile.max_hp ? 'yes' : 'no'}` : ''})`).join(' · ')}` : '';
    const deadText = dead.length ? `\nRECENT DEAD (here, killed in the engine's fights; never a creature line, never alive, never fleeing): ${dead.map((id) => `${id} [${sceneHandle(state, content, id)}] (${personLabel(state, content, id)})`).join(' · ')}` : '';
    // Arch-P3/4 fix (§13.7.2; patch2 12, the THREADS budget): the person-line hint of KNOWN PERSON CONTINUITY in fewer words, same meaning
    return {
        text: [catalogText(c),fieldContinuity(state)].filter(Boolean).join('\n') + bandText + laterText + historyText + anchorText + deadText + goneText + threadText + `\nKNOWN PERSON CONTINUITY (not present; actual return: person {id, here:true}; naming: person {id, name}):\n${npcContinuity(state, opts.input || '').map(x => x.text).join('\n') || 'none relevant'}` + (`\nFREE HELP: only Guild contracts are formal quests. NPC help, agreements and thanks are ordinary world interactions.\nRECENT COIN HANDOVERS (sales/payouts/gifts already credited; use repeat_of for recounts):\n${(state.credits || []).map(x => `${x.id || x.gift?.id || 'historical credit'}: ${x.from || x.gift?.from || 'engine'}, ${x.gold} gold, ${x.gift?.why || x.for || x.quest || 'engine payment'}${x.gift?.said ? `; ${x.gift.said}` : ''}`).join('\n') || 'none'}`),
        // .190 (place book): every place Alaric knows is a valid reference (the CATALOG above only ranks what is shown);
        // a visited hunting site of a completed contract the QUESTS line names stays valid (.188 Rogue #80)
        places: [...new Set([c.here.id, ...c.places.map((p) => p.id), ...(c.valid_places || [])].filter(Boolean))],
        quests: [...new Set([...c.quests, ...c.board, ...c.completed, ...(c.known || [])].map((q) => q.id))],
        objects: c.objects.map((o) => o.id),
        catalog: c,
    };
}

/** The agency guard's view (src/v4/agency.js): Guild halls, who is present by which names, what Alaric holds, his contracts. */
export function guardContext(state, content, catalog = buildCatalog(state, content)) {
    const reg = (catalog.offers || []).find((o) => o.id === 'offer.registration');
    const objects = new Map();
    // Patch 9C-2b: whether a thing is a Skill Stone (wishing to use one is no activation)
    for (const o of catalog.objects) objects.set(o.id, { held: !o.holder, name: o.name, source: profileOf(content, state.objects?.[o.id])?.kind === 'skill_source' ? profileOf(content, state.objects[o.id]).source : null });
    return {
        inGuildHall: !!hallOf(state, state.scene.at),
        guildHalls: new Set([catalog.here.id, ...catalog.places.map((p) => p.id)].filter((id) => hallOf(state, id) === id)),
        guildJourney: c => guildJourney(state, c),
        // Nutzertest N5 DESK-03: the town's Guild hall that a desk step of his reaches from here (commands.js deskWay: in a town
        // whose hall the world knows, outside a fight, a Dungeon or the hall itself, the step goes there first)
        deskHall: !state.encounter && !hallOf(state, state.scene.at) && !dungeonOf(state, state.scene.at) && !trueDungeonOf(state, state.scene.at)
            ? (settlementOf(state, state.scene.at) ? hallOfSettlement(state, settlementOf(state, state.scene.at)) : null) : null,
        // N6 A (Mechanikrunde, ENT-422): his use of a thing is resolved where it is (commands.js useInPlace)
        useInPlace: true,
        present: catalog.present.map((p) => ({ id: p.id, names: [p.handle, p.label, state.entities[p.id]?.name].filter(Boolean) })),
        objects,
        registrationPending: !!reg,
        registrationOffer: reg ? reg.id : null,
        member: !!membership(state),
        // QAB-01: his active contracts by title (giving one up needs words that give it up or name it)
        quests: new Map((catalog.quests || []).map((q) => [q.id, { title: q.title }])),
    };
}

// A reply can name yesterday's stranger for the first time, or pick up the
// thread of a passing encounter. Only index actual prior events, never a
// template, a suggested target, a rejected delta or an unplayed swipe.
// Candidates are evidence for the reader, never authorization to move/take.
export function recentReferences(state, content, events, shown) {
    const ids = new Set(), rows = [];
    for (const { t, d } of events.slice().reverse()) {
        const id = t === 'entity.created' ? d.entity?.id
            : t === 'object.created' ? d.object?.id
            : ['scene.left','scene.entered','entity.updated','entity.status'].includes(t) ? d.id : null;
        if (!id || id === 'pc' || ids.has(id) || shown.includes(id)) continue;
        ids.add(id);
        const actor = state.entities[id], obj = state.objects[id];
        if (actor && ['npc','creature'].includes(actor.kind) && !actor.expired) {
            rows.push([id, clip(personLabel(state,content,id),100), statusOf(state,id),
                state.scene.present.includes(id) ? 'present' : 'absent']);
        } else if (obj && obj.qty > 0) rows.push([id, clip(obj.name,90), obj.holder?.loc || obj.holder?.entity || null]);
        if (rows.length >= 10) break;
    }
    return rows.length ? '\nRECENT REFERENCES (not a grant, presence or permission; reuse ids, do not duplicate): '+JSON.stringify(rows) : '';
}
