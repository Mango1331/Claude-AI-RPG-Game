// Runtime V4: the Adventurers' Guild as engine procedure (docs/RUNTIME_V4_PLAN.md §6.3, §6.4). Everything here is
// engine_resolution in the authority matrix (src/v4/firewall.js): the registration and its canon fee, the plate, the
// board and its listings (from the Board generator, validated and booked before the narrator describes them), the
// acceptance with its contract slip, the turn-in with the proof check, the payout, Quest XP, the contract count and
// the promotion. The narrator only tells what the engine booked; the extractor's deltas cannot change any of it.
import { rulesetOf as deliveryRuleset, speciesAnchor, speciesMatches } from '../content.js';
import { deliveryStatus, confirmsOnly, nonphysicalDelivery, deliveryWhere, genericRecipient } from './delivery.js';
import { nearDungeons, dungeonText, rankText, guildRecord, trueDungeonOf } from './dungeon.js';
import { clearOf, clearDone, clearTarget, clearReference, cullPopulation, slotNameOf, floorAt, sinceTaken, livingOf, renewText } from './living.js';
import { O, S, I, E, A, N, validate } from './schema.js';
import { extractJsonObject } from './json.js';
import { setFactEvents, perceivers, knows, truth, currentFacts, entityLabel, PC_FULL_NAME_FACT, PC_NAME_FACT } from '../knowledge.js';
import { formatGold } from '../economy.js';
import { settleQuest, openOf } from '../party_rewards.js';
import { awardXp, questXp, splitPool } from '../progression.js';
import { lifeStageOf, isArea, habitatOf, populationsOf, populationFor, popKey } from './population.js';
import { rankOf, rankIndex } from '../derived.js';
import { slug, normText, hash32 } from '../util.js';
import { itemProfile, pieceReturn } from './items.js';
import { placeLabel, placeWords } from './place_book.js';
import { hallOf, hallOfSettlement, settlementOf, realmOf, heldBy, membership, listingsOf, listedToday, boardKey, today, contracts, supportedRanks, placeName, validEncounterLevels, namesKind, namesPeople, peopleNamed, sameKinds, namesYoung, sameSpecies, OUTCOME_NOTE, progressKey, umlandOf, lineage, kindOf, familyOf, sameFamily } from './domain.js';
import { isV2, VARIABLE_BOARD_PROFILE, FAMILIES, normalizeVariable, variableListingWhy, bookTerms, activeObjectiveConflict, recoverableWhy } from './contract_terms.js';
import { goalState, perfBase, fullTiers } from './objectives.js';
import { SITE, anchorsHere, wornByPc } from './anchors.js';
import { KNOWN, boardPlaceEvents } from './known.js';

export const REGISTRATION_OFFER = 'offer.registration';
export const PLATE_ID = 'obj.guild_plate';
// board-5.6 (.281 Etappe 12 Teil B, D1a; Fachplan D §5, ENT-117 O1-B, Fachplan E §D2): the profile count_hunt_clear_v
// (settings.boardVariable, on unless false; only for new boards) asks for the board's hunts and its Dungeon clearance
// as before with one hunt fewer, plus ONE variable contract v2 in "variable" (family reach: arrive at a named place;
// recover: a client's thing in the search area of a named place, optionally with the REACH of that place; anchors
// {key, kind site|object, name, parent, desc, scope}, objectives {id, block REACH|RECOVER, anchor}, partial null or
// {name, needs}) and ONE "fallback_hunt" in the hunt schema, both in the same answer: an invalid variable slot takes the
// fallback hunt, an invalid fallback leaves a board of four (.208), never a second call. The generator writes no ids, XP,
// partial amount or location or state of a thing; the PLACES OF THIS LAND line gives the known places a site may lie in.
// Payout: the hunt guidance of the level band times the family's orientation (content rules.guild.board.variable,
// calibration values [X]). Under count_hunt_clear (switch off) the rules are board-5.5's. Teil D (I-P0; Fachplan I §3,
// Beleg 02 §4.1 rows 1 and 3; ENT-227, ENT-287) changed only example texts under this version, in every profile and in
// the A and C prompts alike: the task and desired_end_state examples carry placeholders (<creature>, <place>, <what the
// client needs>) instead of one live board's bog striders at the eel-weirs of the Reed Flats, and the delivery examples
// <name>, <role>, <exact place> instead of Fenwick, the toll clerk, Quarry Gate Toll Station, Gretha at Thornhollow and
// the Receiving Shed; the form words (task, desired_end_state, delivery:{v:1,mode:"give",…}, "<role> at <place>",
// "deposit at") and every rule are unchanged.
export const BOARD_VERSION = 'board-5.9'; // User29 P31: recently completed work of the branch in the prompt; P32: a shortened habitat copy dropped (board-5.8: .287 A3/A2)
export const HUNT_BOARD_PROFILE = 'hunt_clear'; // cached historical board answers
export const COUNT_BOARD_PROFILE = 'count_hunt_clear';
export { VARIABLE_BOARD_PROFILE };
/** The count profile and its variable form (.281 D1a): the same hunts and clearance, counted by the engine. */
const counted = (profile) => profile === COUNT_BOARD_PROFILE || profile === VARIABLE_BOARD_PROFILE;
const QTYPES = ['minor', 'standard', 'dangerous', 'major'];
const VERBS = ['GO', 'FIND', 'TALK', 'GET', 'GATHER', 'GIVE', 'DELIVER', 'USE', 'REPAIR', 'DEFEND', 'ESCORT', 'ATTACK', 'DEFEAT'];

export const feeOf = (content) => content.rules.guild.registration_fee_gold ?? 20;
export const ranksOf = (content) => content.rules.guild.ranks;

/**
 * Everyone present who notices Alaric learns a fact the engine just asserted (the clerk sees the acceptance): the
 * witnesses of an engine resolution, at the step it happens (plan §5.2, P0/S3 E5).
 */
export function witnessEvents(s, factId) {
    const out = [];
    for (const who of perceivers(s)) {
        if (who === 'pc' || s.entities[who]?.kind !== 'npc' || s.scene.awareness[who] === 'unaware' || knows(s, who, factId)) continue;
        out.push({ t: 'knowledge.gained', d: { who, about: factId, stance: 'knows', source: 'witnessed', turn: s.turn, minute: s.clock.minute } });
    }
    return out;
}

/** Assert a public fact about Alaric and let the people present witness it. */
function recordFact(s, emit, { p, o, id }) {
    const ev = setFactEvents(s, { s: 'pc', p, o, source: { kind: 'engine' }, importance: 0.7, id });
    ev.forEach(emit);
    const f = ev.find((e) => e.t === 'fact.asserted')?.d.fact;
    if (f) witnessEvents(s, f.id).forEach(emit);
}

// ------------------------------------------------------------------------------------------------ registration
/**
 * The Guild's two rank scales in one sentence, for the narrator whenever registration comes up (live run 28.09.2026:
 * with only "Power Rank F" in view the clerk said "F-Rank to start, for everyone").
 */
export function rankCanon(content) {
    const g = content.rules.guild.ranks;
    const p = content.rules.ranks.order;
    return `a new member starts at Guild Rank ${g[0]} (the Guild's ranks run ${g[0]} to ${g.at(-1)}); Power Rank (${p[0]} to ${p.at(-1)}) is a person's measured strength, a separate scale the Guild reads but never grants`;
}

/** The canon fee as an open offer and an open decision (plan §6.4: pending until Alaric agrees to pay). */
export function openRegistration(s, content, emit, at = s.scene.at) {
    const fee = feeOf(content);
    if (s.offers[REGISTRATION_OFFER]?.status !== 'open') {
        emit({ t: 'offer.created', d: { offer: { id: REGISTRATION_OFFER, seller: 'guild', at, status: 'open', canon: true, turn: s.turn, lines: [{ id: 'l1', what: 'Guild registration fee', kind: 'service', service: 'guild_registration', qty: 1, price_gold: fee }] } } });
    }
    if (!s.decisions.some((d) => d.id === 'dec.registration')) emit({ t: 'decision.opened', d: { decision: { id: 'dec.registration', kind: 'registration', what: 'Guild registration', offer: REGISTRATION_OFFER, at, turn: s.turn, price_gold: fee } } });
    return fee;
}

/** Alaric is registered: Novice, the crystal reads his Power Rank, he receives his plate (one document object). */
export function registerEvents(s, content, emit, clerk = null) {
    const staff = deskStaff(s).filter(id => !clerk || id === clerk);
    const hall = hallOf(s, s.scene.at);
    const power = rankOf(s.entities.pc.sheet.level, content);
    const registeredName = staff.some(id => knows(s, id, PC_FULL_NAME_FACT)) ? s.facts[PC_FULL_NAME_FACT].o : s.entities.pc.name;
    emit({ t: 'guild.registered', d: { registered_name: registeredName, rank: 'Novice', branch: settlementOf(s, hall), power_rank: power } });
    if (!s.objects[PLATE_ID]) {
        emit({ t: 'object.created', d: { object: { id: PLATE_ID, name: 'Guild plate', kind: 'document', stack: false, qty: 1, unit: null, holder: { entity: 'pc' }, marks: [{ text: 'Novice stamp', by: 'guild', turn: s.turn }], for_quests: [], source: { turn: s.turn, how: 'guild' } } } });
    }
    recordFact(s, emit, { p: 'guild_rank', o: 'Novice' });
    // the desk writes his name into the register: whoever registers him knows it (live run 28.09.2026: "My name is
    // Alaric Red" at the counter, a dozing bowman made two listeners, and the clerk "did NOT know his name")
    for (const who of staff) {
        if (!knows(s, who, PC_NAME_FACT)) emit({ t: 'knowledge.gained', d: { who, about: PC_NAME_FACT, stance: 'knows', source: 'told:pc', turn: s.turn, minute: s.clock.minute } });
    }
    return { power };
}

export const DESK_ROLE = /\b(?:clerk|registrar|receptionist|desk)\b/i;

/** The people at the Guild's desk: present, noticing him, a clerk, registrar or receptionist by occupation or label. */
export function deskStaff(s) {
    return perceivers(s).filter((id) => {
        const e = s.entities[id];
        if (id === 'pc' || e?.kind !== 'npc' || s.scene.awareness[id] === 'unaware') return false;
        return DESK_ROLE.test([truth(s, id, 'occupation')[0]?.o, e.traits, ...(e.descriptors || [])].filter(Boolean).join(' '));
    });
}

/**
 * Mechanik-Naturtest GELD-02 (M3-M-32045 #4–#6: "I pay the clerk and sign the slip", "the 20 gold registration fee to the
 * clerk", "from the Guild Registration Clerk at the counter": "counterparty the clerk is not Guild", three generic trade
 * clarifications; the fee was paid at #10): the Guild sells its own offers through the people at its desk. Words name the
 * Guild's side of a Guild offer where they name the Guild, a desk role (clerk, registrar, receptionist, desk) or one of the
 * people at its desk by a name or a look of theirs (deskStaff).
 */
export function guildSide(s) {
    const flat = (t) => ` ${normText(String(t ?? '')).replace(/[^a-z0-9]+/g, ' ').trim()} `;
    const staff = deskStaff(s).map((id) => { const e = s.entities[id]; return flat([e.name, truth(s, id, 'occupation')[0]?.o, e.traits, ...(e.descriptors || [])].filter(Boolean).join(' ')); });
    return (words) => {
        const w = flat(String(words ?? '').replace(/^\s*the\s+/i, ''));
        return w.trim() !== '' && (/\bguild\b/i.test(w) || DESK_ROLE.test(w) || staff.some((x) => x.includes(w)));
    };
}

// ------------------------------------------------------------------------------------------------ contracts
export const slipId = (q) => `obj.slip.${q.id.replace(/^quest\./, '')}`;

/**
 * .281 Etappe 12 (Fachplan D §3.3, §9.1; Ergänzung 01.12.2026 zum Dungeon-/Quest-Gegenreview): the stable exclusive key of
 * a contract to clear a level, "clear:<dungeon>:<floor>", from its booked field only (q.clear). It is the contract's own
 * and never changes with the level's renewal; the proof of HIS clear is a different thing (clearCreditKey: the level
 * instance that was cleared and the place of that clear in the log, .281 Etappe 3 q.clear_credit). No global cycle
 * number is either of them. Null for a contract that clears no level.
 */
export function clearKey(q) {
    const c = q?.clear;
    return c?.dungeon && Number.isInteger(Number(c.floor)) ? `clear:${c.dungeon}:${Number(c.floor)}` : null;
}
/** The performance key of the clear he was credited with (Fachplan D §3.3 CLEAR: its instance), or null. */
export function clearCreditKey(q) {
    const c = q?.clear_credit;
    return c?.dungeon && c.instance ? `clear:${c.dungeon}:${Number(c.floor)}:${c.instance}` : null;
}

/** One active PC clearance per canonical Dungeon/floor (its stable key). Existing active contracts are never revoked. */
export function activeClearConflict(s, q) {
    if (deliveryRuleset(s) < 2 || q.kind !== 'guild_contract') return null;
    const key = clearKey(q);
    return key && Object.values(s.quests).find(other => other.id !== q.id && other.kind === 'guild_contract' && other.status === 'active'
        && (other.taker || 'pc') === 'pc' && clearKey(other) === key);
}

/** Existing mechanical targets, not notice titles, define duplicate hunts. No per-kill allocation. */
function huntTargets(s, content, q, branch = q.source?.branch) {
    if (!s || deliveryRuleset(s) < 2 || (q.kind && q.kind !== 'guild_contract') || clearOf(s, q)) return new Set();
    const objectives = (q.objectives || []).filter(o => KILL_WORK.has(o.verb) && Number.isInteger(o.qty) && o.qty > 0);
    if (!objectives.length) return new Set();
    // Arch-Paket 3 (§13.4.5): a hunt's target is its population, its area and its species
    if (q.hunt?.area) return new Set([`population:${popKey(q.hunt.area, q.hunt.species)}`]);
    if (q.habitat) {
        const where = objectives[0].where || '', ground = huntGround(s, { branch }, where);
        // the species as the area's population names it (singular, plural, a general name): one population, one target
        const pop = ground.area && !ground.fresh ? populationFor(s, ground.area, q.habitat.species || '') : null;
        return new Set([ground.area && !ground.fresh ? `population:${popKey(ground.area, pop ? pop.species : q.habitat.species || '')}` : `new:${realmOf(s, branch)}:${normText(where)}:${normText(q.habitat.species || '')}`]);
    }
    const targets = new Set();
    // .281 (ENT-348): an encounter's key is its floor instance and its slot (until .280 its ref, a text that encodes them)
    if (q.dungeon) cullPopulation(s, content, q.dungeon, (sl, own) => {
        if (objectives.some(o => cullKind(content, o, { species: sl.species, anchor: sl.anchor, role: sl.role, title: sl.name })))
            targets.add(`slot:${q.dungeon}:${own.instance}:${sl.id}`);
        return false;
    // .281 Etappe 12 (V3): a booked contract by the level booked with it (q.floor), else the whole Dungeon, as its count
    // reads it (areaOf); its words were read where it was booked (bookBoard), never again here. A listing still being
    // read from the generator's answer (no status yet) by the levels its words name, as before
    }, { levels: Number.isInteger(q.floor) ? [q.floor] : typeof q.status === 'string' ? null : levelsNamed(objectives.map(o => o.where || '').join('\n')) });
    return targets;
}

function huntConflict(s, content, q, pool, branch) {
    const targets = huntTargets(s, content, q, branch);
    return targets.size ? pool.find(other => other !== q && (!q.id || other.id !== q.id)
        && [...huntTargets(s, content, other, other.source?.branch || branch)].some(key => targets.has(key))) : null;
}

export function activeHuntConflict(s, content, q, branch = q.source?.branch) {
    return huntConflict(s, content, q, Object.values(s.quests).filter(other => other.status === 'active'
        && other.kind === 'guild_contract' && (other.taker || 'pc') === 'pc'), branch);
}

/** Accept a listed contract at its hall: active, the clerk logs it, Alaric receives its contract slip. */
export function acceptContract(s, content, q, emit, { step } = {}) {
    const conflict = activeClearConflict(s, q);
    if (conflict) return { ok: false, reason: `he already holds the active contract ${conflict.id} for this Dungeon and level` };
    const hunt = activeHuntConflict(s, content, q);
    if (hunt) return { ok: false, reason: `he already holds the active hunt ${hunt.id} for these counted targets` };
    // .281 Etappe 12 Teil B (D1a; Fachplan D §9.1): one active contract of his per thing to recover (its exclusive key)
    const same = activeObjectiveConflict(s, q);
    if (same) return { ok: false, reason: `he already holds the active contract ${same.id} for the same thing` };
    // .282 K3 (GPT-281-E12-02): the thing of a listed contract v2, handed to the Guild or gone for good since it was
    // listed, cannot be recovered: the listing is withdrawn (the one way a listing leaves its board), nothing is taken
    if (isV2(q) && q.status === 'listed') {
        for (const id of Object.values(q.anchors || {})) {
            const why = s.anchors?.[id]?.kind === 'object' ? recoverableWhy(s, s.anchors[id]) : null;
            if (!why) continue;
            listingsGone(s, [q.id], 'withdrawn', 'board', emit);
            return { ok: false, reason: `${why}; the Guild withdraws the notice` };
        }
    }
    // .281 Gegenreview 2 (ENT-351 GPT-DQ-06; Fachplan D §4, §6.2): a listing he takes without a reading that showed it (the
    // reply that was to read the board never reached the hall; he names it at the desk) is the one the clerk hands him in
    // writing with its slip: read now, in event order before it becomes his, its places known by that written notice
    // (known.js boardPlaceEvents, as a reading of the board makes them known); a read listing as before
    if (!q.shown) {
        emit({ t: 'board.shown', d: { branch: q.source?.branch ?? null, rank: q.rank, listings: [q.id] } });
        for (const e of boardPlaceEvents(s, [q.id])) emit(e);
    }
    emit({ t: 'quest.status', d: { id: q.id, from: q.status, to: 'active', taker: 'pc', at: s.scene.at, step } });
    const b = s.guild.boards[boardKey(q.source?.branch, q.rank)];
    if (b?.listings?.includes(q.id)) emit({ t: 'board.refreshed', d: { key: boardKey(q.source.branch, q.rank), branch: q.source.branch, rank: q.rank, day: b.day, listings: b.listings.filter((x) => x !== q.id) } });
    if (!s.objects[slipId(q)]) {
        emit({ t: 'object.created', d: { object: { id: slipId(q), name: `Guild contract slip: ${q.title}`, kind: 'document', stack: false, qty: 1, unit: null, holder: { entity: 'pc' }, marks: [], for_quests: [q.id], source: { turn: s.turn, how: 'guild' } } } });
    }
    recordFact(s, emit, { p: 'accepted_contract', o: q.title, id: `f.pc.accepted.${q.id}` });
    return { ok: true };
}

/**
 * Prototype C (setting 'planner'): give up a Guild contract. At the desk its slip goes back to the Guild; elsewhere he
 * keeps it. Never a payout, Quest XP, completion or contract credit.
 */
export function abandonContract(s, q, emit, { step, desk = false } = {}) {
    if (q.status === 'active') emit({ t: 'quest.status', d: { id: q.id, from: 'active', to: 'abandoned', at: s.scene.at, step } });
    const slip = s.objects[slipId(q)];
    if (desk && slip?.holder?.entity === 'pc') emit({ t: 'object.consumed', d: { id: slip.id, by: 'guild' } });
}

/** Legacy/advisory verification check: exact generated proof may still substantiate an older contract, but V4.0.5 no longer requires it when the story has already established the desired quest outcome. */
// what a proof names, without the explanation the generator adds ("boar tusks, one pair per kill" → "boar tusks"), and a
// unit by its first word ("pairs of leg joints" is "pairs"; live runs 30.09.2026 14:56 and 22:41: the trophies in hand
// never matched their proof). How many were killed is the count's matter (contractReady), not the trophies'.
const proofCore = (t) => String(t || '').toLowerCase().split(/[,;:(]|\s[-–—]\s/)[0].trim();
const unitStem = (u) => String(u || '').toLowerCase().trim().split(/\s+/)[0].replace(/(?<!s)s$/, '') || null;

export function checkProof(s, q) {
    const consume = [];
    const held = heldBy(s, 'pc');
    const words = (x) => String(x || '').toLowerCase();
    for (const p of q.proof || []) {
        if (p.kind === 'object') {
            const need = p.qty ?? 1;
            const matches = held.filter((x) => words(x.name).includes(proofCore(p.what)) && unitStem(x.unit) === unitStem(p.unit));
            const have = matches.reduce((n, x) => n + (x.qty ?? 1), 0);
            if (have < need) return { ok: false, reason: `${need} ${p.unit ?? ''} of ${p.what} missing (has ${have})`.replace(/\s+/g, ' ') };
            if (p.consume !== false) {
                let left = need;
                for (const o of matches) {
                    if (left <= 0) break;
                    const qty = Math.min(left, o.qty ?? 1);
                    consume.push({ id: o.id, qty });
                    left -= qty;
                }
            }
        } else if (p.kind === 'mark') {
            const doc = held.find((x) => (x.marks || []).some((m) => words(m.text).includes(words(p.what)) || words(p.what).includes(words(m.text))));
            if (!doc) return { ok: false, reason: `the mark "${p.what}" is missing` };
        }
    }
    return { ok: true, consume };
}

export function proofText(q) {
    if (!(q.proof || []).length) return 'no fixed verification listed';
    return q.proof.map((p) => (p.kind === 'object' ? `${p.qty ?? 1} ${p.unit ?? ''} of ${p.what}`.replace(/\s+/g, ' ') : `"${p.what}" on the ${p.on || 'contract slip'}`)).join(' and ');
}

/**
 * The engine's count for a contract's DEFEAT objectives with a number (live 30.09.2026 14:56: three bog striders
 * died, four pairs of leg joints lay in the pack, the story said "four adults, all told"): the creatures of the named
 * kind that died since the contract was taken. Trophies are no count; the story may still reach the outcome otherwise
 * (the rest fled for good), and quest.ready then says how (src/v4/world.js).
 * Prototype C (4.3.0-c.6.6.6, live 18.10.2026: two feral hounds killed, the count said 0 of 4): the kind is the
 * objective's words or its unit ("feral dogs of the pack", unit "hounds"), with the words content holds as one kind
 * (dog = hound); the young of the kind (the pack's pups) count only when the objective names them; and where the
 * contract allows driving them off, each one the engine saw flee a fight (fled) counts as driven off. One the story
 * only lets walk out of the scene is not counted: quest.ready's alternative says how the outcome was reached then.
 * @returns {{what: string, qty: number, done: number, killed: number, driven: number}[]}
 */
export function defeatTally(s, content, q) {
    const since = (q.history || []).find((h) => h.status === 'active')?.turn ?? 0;
    const status = (e) => truth(s, e.id, 'status')[0];
    const beings = Object.values(s.entities).filter((e) => e.kind === 'creature' || e.kind === 'npc');
    // Arch-P4 (K0 found_dead): a death the reply only shows (the dead line, source narration) is no kill of his
    const dead = beings.filter((e) => status(e)?.o === 'dead' && status(e).source?.kind !== 'narration' && (status(e).since?.turn ?? 0) >= since);
    const fled = (q.count_rule ? q.count_rule === 'killed_or_fled' : drivesOff(content, q)) ? beings.filter((e) => status(e)?.o !== 'dead' && e.fled && (e.fled.turn ?? 0) >= since) : [];
    const same = sameKinds(content);
    // Patch 8: where a death counts for this contract: in the Dungeon (and level) it names, else in its branch's land
    // (wolves along the way to the den are the same hunt; a wolf of another realm is not). Only beings met in his own
    // story count: the companies of a Living Dungeon never make entities, so what they kill never fills his count
    const area = areaOf(s, q);
    // Arch-Paket 3 (§13.4.5): a world hunt counts by its contract's conditions alone (huntCredit); Mechanikrunde (N4 B,
    // ENT-420): each end goes to one contract only (huntAllocation), so overlapping hunts never count one kill twice
    const alloc = q.hunt ? huntAllocation(s, content) : null;
    const member = q.hunt ? (e) => alloc.get(e.id) === q.id : null;
    return (q.objectives || []).filter((o) => o.verb === 'DEFEAT' && Number.isInteger(o.qty) && o.qty > 0).map((o) => {
        if (member) {
            const killed = dead.filter(member).length;
            const driven = fled.filter(member).length;
            const not = huntMisses(s, content, q, alloc);
            return { what: o.what, qty: o.qty, done: killed + driven, killed, driven, ...(not.length ? { not } : {}) };
        }
        // animals and monsters by their kind; people by their role ("raiders": a dead brigand counts, review of 4.1.3:
        // 4.1.2 counted creatures only, so five dead bandits made 0 of 5)
        const people = peopleNamed(o.what, content);
        // Patch 8.3: by its kind and its part in a Dungeon's encounter, the rule the board's count was fixed by (cullKind)
        const kind = (e) => cullKind(content, o, { species: e.species, anchor: e.anchor || e.profile?.anchor, role: e.slot?.role, title: slotNameOf(s, e), name: e.name }, same);
        const counts = (e) => area(e) && (people.size
            ? e.kind === 'npc' && (e.descriptors || []).some((d) => [...peopleNamed(d, content)].some((t) => people.has(t)))
            : e.kind === 'creature' && kind(e));
        const killed = dead.filter(counts).length;
        const driven = fled.filter(counts).length;
        return { what: o.what, qty: o.qty, done: killed + driven, killed, driven };
    });
}

/**
 * Mechanikrunde nach dem Naturtest (N4 B, ENT-420): where a general world hunt counts – the whole countryside (Umland) its
 * hunting ground lies in, else the named landscape that is the ground itself, with every place below it. A true Dungeon
 * is never part of it (its creatures are the Dungeon's). Board hunts carry no other kind of contract: a Dungeon level
 * to clear (q.clear) counts there alone, a hunt of the young keeps its age and window.
 */
export function huntRegion(s, area) {
    return lineage(s, area).find((id) => !!s.places[id]?.umland_of) || area;
}
const inRegion = (s, habitat, region) => !!habitat && !!region && !trueDungeonOf(s, habitat) && lineage(s, habitat).includes(region);

/**
 * Arch-Paket 3 (§13.4.5), changed by the Mechanikrunde (N1 B/N2 A/N3 B/N4 B, ENT-418–420): may this being's end be
 * credited to a world hunt, and if not, why? It counts only when ALL hold: a creature of the hunted family (sameFamily:
 * the head noun with the content's same-kind words, and the same body plan – Large Adder for adder, Grey She-Wolf for
 * grey wolf; never wolf for wild dog, serpent for eel); of the contract's life stage as the creature carries it (the
 * extractor's statement, else adult – T10: no reading of names); a grown one at or above the window's lower level (a
 * stronger one counts, a weaker one does not; a hunt of the young keeps its whole window); its habitat in the hunt's
 * region (huntRegion); its end an outcome of the engine's combat (a death the engine booked in a fight, or a flight
 * from it where the count rule allows driving off: the caller's), after the contract went active, with the party's
 * creditable share. A corpse found, a kill by others and a death the story tells outside a fight never count. Returns
 * e => null (it counts) | a short reason; `family` false for a creature of another kind (no reason worth showing).
 */
export function huntWhyNot(s, content, q) {
    const h = q.hunt;
    const after = sinceTaken(s);
    const region = h?.area ? huntRegion(s, h.area) : null;
    const where = region ? placeName(s, region) : 'its area';
    const windowed = (stage) => stage === 'adult' || namesYoung(content, h.species || '');
    const engineEnd = (e) => {
        const f = truth(s, e.id, 'status')[0];
        if (f?.o === 'dead') return f.source?.kind === 'engine' && !!f.source.encounter;
        return !!e.fled?.encounter;
    };
    const party = (e) => !e.party_resolution || (e.party_resolution.members || []).length > 0 || !!e.party_resolution.observedAfterFlight;
    // alive: what a kill of it now would be (its kind, region, stage and level; its end is not read)
    const why = (e, { alive = false } = {}) => {
        if (e?.kind !== 'creature' || !h?.area || !sameFamily(content, h.species || '', e.species || '', h.anchor, e.anchor || e.profile?.anchor)) return { family: false, why: 'another kind' };
        if (!inRegion(s, e.habitat, region)) return { why: `not in ${where}` };
        const stage = lifeStageOf(e);
        if (stage !== (h.age || 'adult')) return { why: stage === 'young' ? 'a young one (the contract is for grown ones)' : 'a grown one (the contract is for the young)' };
        const levels = Array.isArray(h.levels) && h.levels.length === 2 ? h.levels : null;
        const level = e.profile?.level;
        if (windowed(stage) && levels && !(Number.isInteger(level) && level >= levels[0] && (stage === 'adult' || level <= levels[1])))
            return { why: Number.isInteger(level) && level < levels[0] ? `level ${level}, below the contract's level ${levels[0]}` : `level ${level ?? 'unknown'} outside the contract's window` };
        if (alive) return null;
        if (!engineEnd(e)) return { why: 'not killed in a fight of his (found dead or only told)' };
        if (!party(e)) return { why: 'not his fight' };
        if (!after(q, e.id)) return { why: 'before the contract was taken' };
        return null;
    };
    return why;
}
/**
 * T7 (Mechanikrunde): the HUD's line for an active world hunt here – which living animals present a kill of would count
 * for it, and which of its family would not, with the reason ("Viper at the Verge: counts here — large adder; not: adder
 * hatchling (a young one …)"). null when none of its family is here.
 */
export function huntHereText(s, content, q) {
    const why = huntWhyNot(s, content, q);
    const here = (s.scene?.present || []).map((id) => s.entities[id]).filter((e) => e?.kind === 'creature' && truth(s, e.id, 'status')[0]?.o !== 'dead');
    const yes = [], no = [];
    for (const e of here) {
        const r = why(e, { alive: true });
        if (r?.family === false) continue;
        (r ? no : yes).push(r ? `${e.species || e.name || e.id} (${r.why})` : e.species || e.name || e.id);
    }
    if (!yes.length && !no.length) return null;
    return `${q.title}: ${yes.length ? `counts here — ${yes.join(', ')}` : 'none here counts'}${no.length ? `; not: ${no.slice(0, 2).join(', ')}` : ''}`;
}
/** Arch-Paket 3: huntWhyNot as a test, e => boolean. */
export function huntCredit(s, content, q) {
    const why = huntWhyNot(s, content, q);
    return (e) => !why(e);
}

/**
 * Mechanikrunde (N4 B, ENT-420): which world hunt each creditable end goes to – one contract per end, so two active hunts
 * of one family in one countryside never count the same kill twice and never pay for it twice. Ends in the order of the
 * log (its end mark); each to a contract it is creditable to that was not yet turned in or ended then: one whose count is
 * still open first, of those the most specific (its own hunting ground, then its own species name), then the one taken
 * first. Returns Map(entity id → quest id).
 */
export function huntAllocation(s, content) {
    const hunts = Object.values(s.quests || {}).filter((q) => q.kind === 'guild_contract' && q.hunt?.area && (q.taker || 'pc') === 'pc'
        && (q.history || []).some((h) => h.status === 'active'));
    const out = new Map();
    if (!hunts.length) return out;
    const need = (q) => (q.objectives || []).filter((o) => o.verb === 'DEFEAT' && Number.isInteger(o.qty) && o.qty > 0).reduce((n, o) => n + o.qty, 0);
    const endOf = (e) => {
        const f = truth(s, e.id, 'status')[0];
        return f?.o === 'dead' ? f.since || null : e.fled ? { turn: e.fled.turn } : null;
    };
    const closed = (q) => {
        const h = q.history || [];
        const i = h.findLastIndex((x) => x.status === 'active');
        return h.slice(i + 1).find((x) => x.status !== 'active') || null;
    };
    const rows = hunts.map((q) => ({ q, why: huntWhyNot(s, content, q), need: need(q), got: 0, closed: closed(q),
        taken: (q.history || []).findLast((h) => h.status === 'active') }));
    const count = (q) => q.count_rule ? q.count_rule === 'killed_or_fled' : drivesOff(content, q);
    const ends = Object.values(s.entities).filter((e) => e.kind === 'creature' && (truth(s, e.id, 'status')[0]?.o === 'dead' || e.fled))
        .map((e) => ({ e, end: endOf(e), mark: s.end_marks?.[e.id] ?? Infinity }))
        .sort((a, b) => a.mark - b.mark || (a.end?.turn ?? 0) - (b.end?.turn ?? 0) || (a.e.id < b.e.id ? -1 : a.e.id > b.e.id ? 1 : 0));
    for (const { e, end } of ends) {
        const dead = truth(s, e.id, 'status')[0]?.o === 'dead';
        const open = rows.filter((r) => (dead || count(r.q)) && !r.why(e) && !(r.closed && end && end.turn > r.closed.turn));
        if (!open.length) continue;
        const rank = (r) => [r.got < r.need ? 0 : 1, e.habitat === r.q.hunt.area ? 0 : 1, sameSpecies(e.species || '', r.q.hunt.species || '') ? 0 : 1,
            r.taken?.mark ?? r.taken?.turn ?? 0];
        open.sort((a, b) => { const x = rank(a), y = rank(b); for (let i = 0; i < x.length; i++) if (x[i] !== y[i]) return x[i] - y[i]; return a.q.id < b.q.id ? -1 : 1; });
        open[0].got++;
        out.set(e.id, open[0].q.id);
    }
    return out;
}

/**
 * T7 (Mechanikrunde): the latest ends of the hunted family that did not count for this contract, with their reason – the
 * count's own reading, short (at most three): "large adder: counted for Viper at the Verge", "wolf: not in the Glassmere
 * countryside". Only creatures of the family; others are never this contract's.
 */
export function huntMisses(s, content, q, alloc = huntAllocation(s, content)) {
    const why = huntWhyNot(s, content, q);
    const since = (q.history || []).find((h) => h.status === 'active')?.turn ?? 0;
    const out = [];
    const ends = Object.values(s.entities).filter((e) => e.kind === 'creature' && (truth(s, e.id, 'status')[0]?.o === 'dead' || e.fled))
        .map((e) => ({ e, turn: truth(s, e.id, 'status')[0]?.since?.turn ?? e.fled?.turn ?? 0 }))
        .filter((x) => x.turn >= since).sort((a, b) => b.turn - a.turn);
    for (const { e } of ends) {
        if (alloc.get(e.id) === q.id) continue;
        const r = why(e);
        if (r?.family === false) continue;
        const other = !r && alloc.get(e.id) ? s.quests[alloc.get(e.id)] : null;
        const label = e.species || e.name || e.id;
        if (r) out.push(`${label}: ${r.why}`);
        else if (other) out.push(`${label}: counted for ${other.title}`);
        else if (!truth(s, e.id, 'status')[0] || truth(s, e.id, 'status')[0].o !== 'dead') out.push(`${label}: driven off (this contract counts kills)`);
        if (out.length >= 3) break;
    }
    return out;
}

/**
 * Patch 8: the area a contract's kills count in (coarse on purpose): the Dungeon (and level) it is to clear, else the
 * land of the branch that posted it. A being with no known place counts (an older campaign's).
 */
function areaOf(s, q) {
    // A world hunt counts its family in its region (huntCredit, Mechanikrunde N4 B), never a member of its body plan elsewhere.
    if (q.hunt) return (e) => !!q.hunt.area && inRegion(s, e.habitat, huntRegion(s, q.hunt.area));
    const clear = clearOf(s, q);
    const where = (e) => e.met_at || e.left?.at || e.at || e.location || null;
    if (clear) return (e) => { const p = where(e); return !p || !s.places[p] || trueDungeonOf(s, p) === clear.dungeon; };
    // Patch 8.3: a cull booked for a Dungeon (Patch 8.1: q.dungeon, q.floor) counts in it, on its level where it names
    // one: an encounter's creature by the level its slot belongs to, another by the place it was met at (the gate is
    // no level). Before, such a cull counted in the branch's whole land, as a hunt outside does
    if (q.dungeon && s.places[q.dungeon]?.dungeon?.real) {
        const level = Number.isInteger(q.floor) ? q.floor : null;
        return (e) => {
            if (e.slot?.dungeon) return e.slot.dungeon === q.dungeon && (level === null || e.slot.floor === level);
            const p = where(e);
            return !p || !s.places[p] || (trueDungeonOf(s, p) === q.dungeon && (level === null || floorAt(s, p) === level));
        };
    }
    const realm = q.source?.branch ? realmOf(s, q.source.branch) : null;
    if (!realm) return () => true;
    return (e) => { const p = where(e); return !p || !s.places[p] || !realmOf(s, p) || realmOf(s, p) === realm; };
}

/** Public contract reports, not exact individual combat knowledge or a promise of a solo encounter. */
export function huntDangerText(s, q) {
    const levels = q.hunt?.levels || null;
    const pcLevel = s.entities.pc.sheet.level;
    return [levels?.length === 2 ? `reported individuals L${levels[0]}–${levels[1]}` : null,
        'kills are a total contract goal, not encounter group size; groups may be dangerous',
        levels?.[0] > pcLevel ? `reported minimum exceeds your level ${pcLevel}` : null].filter(Boolean).join(' · ');
}

/**
 * Patch 8: what a contract's goal is, as the board, the catalog and the HUD show it: "(4)" for a cull with its number
 * (on the board), "— 2/4 defeated" once taken; "— Clear Old Crown Catacombs, level 1" for a Dungeon level, with its
 * state once taken. Empty for other work.
 */
export function goalText(s, content, q, { board = false, danger = false } = {}) {
    // .281 Etappe 12 Teil B (D1a; Fachplan D §8.2): a contract v2 by its objectives, each with its state once taken
    if (isV2(q)) {
        const g = q.status === 'active' && !board ? goalState(s, content, q) : null;
        const st = g?.objectives || null;
        const taken = q.status === 'listed' && activeObjectiveConflict(s, q) ? ' — ALREADY ACTIVE under another contract for the same thing; cannot take a second one' : '';
        // .281 Teil C (§8.2): once taken, the partial tier says whether it is reached and what settling it pays (his choice)
        const part = q.tiers?.partial ? ` (part: ${q.tiers.partial.name}${g?.partial && !g.ready ? ` ✓ reached — settles for ${q.settle?.partial?.pay_gold ?? 0} gold if he chooses` : ''})` : '';
        return ` — ${(q.objectives || []).map((o) => `${objectiveLine(o, q)}${st ? `: ${st[o.id]?.met ? 'done ✓' : st[o.id]?.impossible ? 'no longer possible' : 'open'}` : ''}`).join('; ')}${part}${taken}`;
    }
    const clear = clearOf(s, q);
    if (clear) {
        const name = s.places[clear.dungeon]?.name || clear.dungeon;
        // User30 .289 (B6, C30-17): a level cleared this cycle says so where the contract is offered, with the Dungeon's
        // renewal (living.js renewText): taken now, only his clear after that renewal fulfils it
        const x = livingOf(s, clear.dungeon);
        const done = x && q.status === 'listed' ? x.run.floors[clear.floor]?.cleared : null;
        const cycle = done ? ` · level ${clear.floor} already cleared this cycle (${done.credit === 'pc' ? 'by him' : 'by others'}); the Dungeon ${renewText(s, x)}: only his clear after the renewal fulfils it` : '';
        if (board || q.status !== 'active') return ` — Clear ${name}, level ${clear.floor}${cycle}${q.status === 'listed' && activeClearConflict(s, q) ? ' — ALREADY ACTIVE under another contract; cannot take a second one' : ''}`;
        return ` — Clear ${name}, level ${clear.floor}: ${clearDone(s, q).text}`;
    }
    const kills = (q.objectives || []).filter((o) => o.verb === 'DEFEAT' && Number.isInteger(o.qty) && o.qty > 0);
    if (!kills.length) return '';
    const risk = danger ? ` · ${kills.map(o => o.qty).join(' + ')} kills total · ${huntDangerText(s, q)}` : '';
    // MECH-01: the board says what counts before he takes it (huntTermsText), not only the HUD once taken
    const rule = board && huntRuleText(s, q) ? ` · ${huntRuleText(s, q)}` : '';
    if (board || q.status !== 'active') return ` (${kills.map((o) => o.qty).join(' + ')})${rule}${risk}${q.status === 'listed' && activeHuntConflict(s, content, q) ? ' — ALREADY ACTIVE under another hunt; cannot take the same targets twice' : ''}`;
    // T7 (Mechanikrunde): what the count of a world hunt takes, and why its latest ends of the family did not count
    const tally = defeatTally(s, content, q);
    const not = tally.flatMap((t) => t.not || []).slice(0, 2);
    // User30 .289 (B1, C30-04): a hunt the engine counts is READY by that count, the desk's own check (contractReady),
    // whether or not the story said so; derived here, never a second state of the contract
    const ready = q.count_rule && contractReady(s, content, q, { c: true }).mode === 'engine_count' ? ' · READY for turn-in' : '';
    return ` — ${tally.map((t) => `${t.done}/${t.qty} defeated`).join(', ')}${huntRuleText(s, q) ? ` · ${huntRuleText(s, q)}` : ''}${not.length ? ` · not counted: ${not.join('; ')}` : ''}${risk}${ready}`;
}

/**
 * T7 (Mechanikrunde, ENT-418–420): the count rule of a world hunt in one short line, as the HUD, the catalog and the
 * story read it: "counts: grown wolf kind, level 4+, killed in his fights anywhere in the Glassmere countryside".
 */
export function huntRuleText(s, q) {
    const h = q.hunt;
    if (!h?.area) return '';
    const head = String(h.species || '').trim().split(/\s+/).at(-1) || h.species;
    const levels = Array.isArray(h.levels) && h.levels.length === 2 ? h.levels : null;
    const lv = levels ? (h.age === 'young' ? `, level ${levels[0]}–${levels[1]}` : `, level ${levels[0]}+`) : '';
    return `counts: ${h.age === 'young' ? 'young' : 'grown'} ${head} kind${lv}, killed in his fights anywhere in ${placeName(s, huntRegion(s, h.area))}`;
}

/**
 * Mechanik-Naturtest MECH-01 (ENT-420 N4 B, limited to the kind of contract the engine supports): a world hunt's terms as
 * every reader gets them – the board, the clerk at acceptance, the quest panel, the narrator's quest memory and the
 * catalog. A board hunt is a cull of its kind in its countryside (huntWhyNot); the beast, den, pack or farm its notice
 * describes is where they were reported, never a further condition: no individual, leader or single farm is checked.
 * (Natural test X-D-31103 #15–#22: the notice's "one large adder nesting … by the milestones" stood as the contract's
 * whole terms, and the clerk sent him back for "the one the contract wants".) '' for any other contract.
 */
export function huntTermsText(s, q, { report = true } = {}) {
    const rule = huntRuleText(s, q);
    const o = rule ? (q.objectives || []).find((x) => x.verb === 'DEFEAT' && Number.isInteger(x.qty) && x.qty > 0) : null;
    if (!o) return '';
    const seen = report && o.what ? `; the notice's ${String(o.what).trim()}${o.where ? ` at ${String(o.where).trim()}` : ''} is only where they were seen, not a condition` : '';
    return `${o.qty} kill${o.qty === 1 ? '' : 's'} — ${rule}${seen}`;
}

/** Does the contract allow its targets to be driven off ("driven off or destroyed", "Clear the hounds from …")? */
export function drivesOff(content, q) {
    const w = content.rules.guild?.drive_off;
    if (!w) return false;
    const re = new RegExp(`\\b(?:${w.verbs})\\b(?:\\s+[a-z'-]+){0,3}?\\s+(?:${w.after})\\b|\\b(?:${w.alone})\\b`, 'i');
    return re.test([q.title, q.desired_end_state, q.description].filter(Boolean).join(' '));
}

/** "3 of 4 bog striders": the tally as the engine block and the catalog show it. */
export const tallyText = (tally) => tally.map((t) => `${t.done} of ${t.qty} ${t.what}${t.driven ? ` (${t.killed} killed, ${t.driven} driven off)` : ''}${t.not?.length ? ` [not counted: ${t.not.join('; ')}]` : ''}`).join('; ');

// What a quest note may not keep as memory (the engine's status, payout, XP and rank of a contract): one clause rule
// for every free-text store, in src/v4/ownership.js (Gen 3.5 Decision Ownership)
export { engineClause, claimedStatus } from './ownership.js';
/** The correction when the story claimed a state the contract is not in (it keeps the engine's). */
export function statusCorrection(q) {
    const state = {
        listed: 'still LISTED on the Guild board: Alaric has not accepted it and nothing is logged for him',
        offered: 'only OFFERED: he has not accepted it', active: 'ACTIVE: accepted, not yet turned in, nothing paid',
        completed: 'COMPLETED: turned in and paid once', failed: 'FAILED', abandoned: 'given up',
    }[q.status] || q.status;
    return `"${q.title}" is ${state} (the engine's state; the story does not change it).`;
}

/** "2 of 2 boars": the engine's count of a hunt, without what it did not count (B1: the READY line and notice). */
export const engineCountText = (s, content, q) => tallyText(defeatTally(s, content, q).map(({ not, ...t }) => t));
/** The DEFEAT objectives whose number the engine's count has not reached yet. */
export const countShort = (s, content, q) => defeatTally(s, content, q).filter((t) => t.done < t.qty);

const NOT_READY_COUNT = 'NOT READY FOR TURN-IN: fewer defeated than named and no other way the outcome was reached is established';
/**
 * User23 R1 (QUEST-01/08): the notes of a quest as the story's memory and the #quests view show them. A contract v2's
 * notes about its own goal follow that goal as it stands (goalState, as its seal and its CONTRACT line): its "Outcome
 * achieved" only while the goal holds; an objective the story once had done (its progress note, the fold's own
 * "<objective>: <status>" of q.progress, progressKey) and that is open again now shows as open again, its earlier
 * completion kept as history. Every other note, and every quest that is no contract v2, as it is.
 */
export function questNotes(s, content, q) {
    const notes = q?.notes || [];
    if (q?.kind !== 'guild_contract' || !isV2(q)) return notes;
    const g = goalState(s, content, q);
    return notes.flatMap((n) => {
        if (String(n).startsWith(OUTCOME_NOTE)) return g.ready ? [n] : [];
        const p = (q.progress || []).find((x) => n === `${x.objective}: ${x.status}`);
        const o = p?.status === 'done' ? (q.objectives || []).find((x) => progressKey(q, p.objective) === `objective:${x.id ?? x.what}`) : null;
        const now = o ? g.objectives[o.id] : null;
        return now && !now.met ? [`${p.objective}: open again (done earlier; now ${now.why || 'not met'})`] : [n];
    });
}
/**
 * The readiness the catalog and the quest memory show (src/v4/catalog.js, src/context.js): what the desk would do now
 * (contractReady), so that shown and done agree (review of 4.1.3: the listed proof in hand with the full count is
 * accepted at the desk before any quest.ready). A story readiness the count holds back (a campaign of a build before
 * 4.1.2) shows as not ready.
 */
export function readyText(s, content, q, { c = false } = {}) {
    // .281 Etappe 12 Teil B (D1a): a contract v2 by its goal's state; the story's quest.ready is only a reminder there
    if (isV2(q)) {
        if (q.status !== 'active') return null;
        const g = goalState(s, content, q);
        if (g.ready) return 'READY FOR TURN-IN: its goal is met (the engine\'s check)';
        if (g.impossible) return `NOT READY FOR TURN-IN: the goal can no longer be met (${Object.values(g.objectives).find((x) => x.impossible)?.why})`;
        return `NOT READY FOR TURN-IN: ${Object.values(g.objectives).filter((x) => !x.met).map((x) => x.why).join('; ')}`;
    }
    const r = contractReady(s, content, q, { c });
    // User30 .289 (B1, C30-04): a hunt the engine counts is ready by its count, not by a proof it never lists
    if (r.ok) return `READY FOR TURN-IN: ${r.mode === 'dungeon_clear' ? 'he cleared the level' : r.mode === 'engine_count' ? `the engine's count is met (${engineCountText(s, content, q)})` : r.mode === 'story_outcome' ? q.ready_note || 'desired outcome achieved' : r.mode === 'goods' ? `the goods are in his hands (${goodsText(q)})` : `the listed proof is in hand (${proofText(q)})`}`;
    // Prototype C (4.3.0-c.6): the story's readiness that the goods do not bear out (not in his hands, not handed over)
    if (c && ((q.ready && (r.mode === 'goods_missing' || r.mode === 'not_delivered')) || r.mode === 'not_cleared')) return `NOT READY FOR TURN-IN: ${r.reason}`;
    return q.ready ? NOT_READY_COUNT : null;
}

// A hunt or cull contract's work is killing animals or monsters: ATTACK/DEFEAT, and besides them only finding and
// reaching the targets (FIND, GO) or protecting what they threaten (DEFEND "the weir platforms and eel boats"). Other
// work beside the kills (REPAIR the old watch post, DELIVER, ESCORT, GATHER, GET, GIVE, USE, TALK) makes it mixed work,
// whose other parts keep their own proof (review of 4.1.2); a fight or search against people ("FIND bandits", "DEFEAT
// bandits") is no hunt either: body parts are no proof for people (review of 4.1.3).
const KILL_WORK = new Set(['ATTACK', 'DEFEAT']);
const HUNT_SUPPORT = new Set(['FIND', 'GO', 'DEFEND']);
// An objective whose only work is having the result confirmed, signed, witnessed or inspected ("TALK Harl Cotter to
// confirm the losses have stopped", live 30.09.2026 22:41) is no work of its own beside the kills: a hunt is proven by
// the trophies at a Guild hall. A talk that is work (asking where the pack dens) keeps its place and makes it mixed.
// "Witness" counts as the act (have it witnessed, witness the kill), not as the people to ask; an objective that asks
// something (where the beasts den, about the sightings) is inquiry, real work (review of 4.1.5)

/** A hunt or cull contract (proof: trophies of the kills, no local sign-off); mixed work and work against people are none. */
export const isHunt = (q, content) => {
    const objectives = (q.objectives || []).filter((o) => !confirmsOnly(o));
    return objectives.some((o) => KILL_WORK.has(o.verb)) && objectives.every((o) => KILL_WORK.has(o.verb) || HUNT_SUPPORT.has(o.verb))
        && !objectives.some((o) => (KILL_WORK.has(o.verb) || o.verb === 'FIND') && namesPeople(o.what, content));
};
/** A generated listing as the Guild books it: a hunt without the confirmation errands the generator added anyway. */
export const huntObjectives = (l, content) => (isHunt(l, content) ? l.objectives.filter((o) => !confirmsOnly(o)) : l.objectives);
/** The trophies a hunt is proven by (its object proofs), else the kills' own. */
export const trophyText = (q) => {
    const objects = (q.proof || []).filter((p) => p.kind === 'object');
    return objects.length ? proofText({ proof: objects }) : 'trophies of the kills';
};

/** Patch 8.4: a word with its plain singular forms ("beetles": beetle; "wolves": wolf; "flies": fly), to tell one kind. */
const wordForms = (w) => [...new Set([w, w.replace(/s$/, ''), w.replace(/es$/, ''), w.replace(/ies$/, 'y'), w.replace(/ves$/, 'f')])];

/**
 * An objective's amount and what it is about, as prose. Patch 8.4 (live 22.10.2026: "DEFEAT 4 beetles crystal beetles in
 * the outer galleries"): a unit the what already names is said once ("4 crystal beetles …"; "the sealed ledger satchel
 * (1)"); a unit of its own stays ("2 casks ale").
 */
export function amountText(o) {
    const what = o.what || 'the objective';
    if (o.qty === null || o.qty === undefined) return what;
    const unit = o.unit ? normText(o.unit).split(' ').at(-1) : null;
    const theUnit = new Set(unit ? wordForms(unit) : []);
    if (!unit || !normText(what).split(' ').some((w) => wordForms(w).some((f) => theUnit.has(f)))) return `${o.qty}${o.unit ? ` ${o.unit}` : ''} ${what}`;
    return /^(?:the|a|an|his|her|their|its|this|that|these|those|my|our)\b/i.test(what) ? `${what} (${o.qty})` : `${o.qty} ${what}`;
}

/** Canonical objectives in compact narrator-facing prose (the Board generator owns their structure). */
/**
 * .281 D1a: an objective v2 as prose ("REACH the old tally hut", "RECOVER brass survey seal (search: the old tally hut)").
 * Nutzertest D4 (ENT-431): the place of a thing to recover is where it was lost, a hint ("lost at"): found anywhere, it
 * counts; the REACH of that place in a recover contract is no condition of the full goal (objectives.js fullTiers).
 */
const objectiveLine = (o, q = null) => {
    const recover = (q?.objectives || []).some((x) => x.block === 'RECOVER');
    const note = o.block === 'RECOVER' && o.where ? ` (lost at: ${o.where}; found anywhere, it counts)` : o.block === 'REACH' && recover ? ' (not needed for the full goal)' : o.where ? ` (search: ${o.where})` : '';
    return `${o.block} ${o.what || 'the objective'}${note}`;
};
export function objectiveText(q) {
    const objectives = q?.objectives || [];
    if (!objectives.length) return 'the stated objective';
    if (isV2(q)) return objectives.map((o) => objectiveLine(o, q)).join('; ');
    return objectives.map((o) => {
        const where = o.where ? ` at ${o.where}` : '';
        return `${String(o.verb || 'DO').toUpperCase()} ${amountText(o)}${where}`.replace(/\s+/g, ' ').trim();
    }).join('; ');
}

// ------------------------------------------------------------------------------------------------ Prototype C: goods
// Prototype C (4.3.0-c.6): what a contract's work is. A hunt or cull is done when the world has reached its outcome
// (quest.ready, the engine's count): its contract slip shows it (slipMarks), and trophies are loot, never proof. Goods
// are the work itself: what he is to gather (GATHER), or to get (GET) when the contract names that thing as an object
// to show ("get word from the reeve" is no thing in his hands); a delivery (DELIVER) is done where the goods change hands.
const RELATION = new Set(['of', 'for', 'from', 'to', 'with', 'at', 'in', 'on', 'by']);
const stemOf = (w) => w.replace(/ies$/, 'y').replace(/(?<!s)s$/, '');
/** The word a thing is called by ("sealed satchel of fever tinctures" → satchel, "venom sacs" → sac). */
function headOf(what) {
    const words = normText(what).replace(/'s\b/g, '').split(' ').filter(Boolean);
    const end = words.findIndex((w) => RELATION.has(w));
    return stemOf((end > 0 ? words.slice(0, end) : words).at(-1) || '');
}
/** The objects in his hands called what a contract names (its contract slips, which name their contracts, are none). */
const carried = (s, what) => {
    const h = headOf(what);
    return h.length < 3 ? [] : heldBy(s, 'pc').filter((o) => !o.id.startsWith('obj.slip.') && normText(o.name).split(' ').map(stemOf).includes(h));
};
// 4.3.0-c.6.6.2: a GIVE of a thing is a delivery too (the oil requisition slip to the keeper); a GIVE of word, a
// warning or a confirmation leaves nothing in his hands. A thing he gathers to hand over elsewhere (GATHER the herbs,
// DELIVER them to the apothecary) is that delivery's, not goods for the Guild.
export const deliveriesOf = (q) => (q.objectives || []).filter((o) => ['DELIVER', 'GIVE'].includes(o.verb) && o.what && !confirmsOnly(o));
export const goodsOf = (q) => {
    const delivered = new Set(deliveriesOf(q).map((o) => headOf(o.what)));
    return (q.objectives || []).filter((o) => o.what && !confirmsOnly(o) && !delivered.has(headOf(o.what))
        && (o.verb === 'GATHER' || (o.verb === 'GET' && (q.proof || []).some((p) => p.kind === 'object' && headOf(p.what) === headOf(o.what)))));
};
/**
 * 4.3.0-c.6.6.2: what of a delivery he still holds. The contract's own things (for_quests, the story's link) called by
 * it decide: once they have left his hands his own satchel is no undelivered one. Without such a link, what his hands
 * hold called so. His Guild contract slip is never a delivery. Read anew from the objects every time, never a receipt.
 */
function stillCarried(s, q, o) {
    const h = headOf(o.what);
    const words = normText(o.what).split(' ').map(stemOf);
    const called = (x) => (h.length >= 3 && normText(x.name).split(' ').map(stemOf).includes(h)) || (headOf(x.name).length >= 3 && words.includes(headOf(x.name)));
    const own = Object.values(s.objects || {}).filter((x) => (x.for_quests || []).includes(q.id) && !x.id.startsWith('obj.slip.') && x.source?.how !== 'guild' && called(x));
    return own.length ? own.filter((x) => x.holder?.entity === 'pc') : carried(s, o.what);
}
/** 4.3.0-c.6.6.3: the things of a contract's deliveries he still holds (world.js: a READY resting on a refused hand-over). */
export const owedObjects = (s, q) => [...new Map(deliveriesOf(q).flatMap((o) => stillCarried(s, q, o)).map((x) => [x.id, x])).values()];
const goodsText = (q) => goodsOf(q).map((o) => `${o.qty ?? 1}${o.unit ? ` ${o.unit}` : ''} ${o.what}`).join(', ');
/** The ACCEPTS line's word on proof (Prototype C). */
export function proofTerms(q, content) {
    // .281 D1a: a contract v2 is proven by the engine's own check of its goal, shown by the slip's seal
    if (isV2(q)) return ` Proof: the contract slip itself; its Guild seal shows READY once the engine has established the goal (${objectiveText(q)}). Nothing else is required; a thing to recover is handed over at the turn-in.`;
    if (goodsOf(q).length) return ` The goods are the work: ${goodsText(q)} in his hands at a Guild hall; the Guild takes them at the turn-in.`;
    if (deliveriesOf(q).length) return ' A delivery is done where the goods are handed over, not while he still carries them.';
    if (isHunt(q, content)) return ' Proof: the contract slip itself; its Guild seal shows READY once the world has established the outcome (the engine marks it). No trophies or body parts are required or handed over; what he takes from his kills is his own loot.';
    return '';
}
/** The TURNS IN line's word on what changes hands (Prototype C). */
export function handoverTerms(q, content) {
    if (isV2(q)) {
        const things = (q.objectives || []).filter((o) => o.block === 'RECOVER').map((o) => o.what);
        return things.length ? ` He hands over ${things.join(', ')}; the Guild takes it for its client.` : ' The slip\'s READY seal is the proof.';
    }
    if (goodsOf(q).length) return ` He hands over ${goodsText(q)}; the Guild keeps them.`;
    if (isHunt(q, content)) return ' The slip\'s READY seal is the proof: no trophies are handed over; his hunting loot stays his.';
    return '';
}
// ------------------------------------------------------------------------------------------------ D1a: the narrator's lines
/**
 * .281 Etappe 12 Teil C (D1a; Fachplan D §7.2, §8.2): what the engine holds of one objective of a contract v2 now, for the
 * narrator and the player: REACH reached or not yet; RECOVER not yet found, found (where it is, in his pack, with someone
 * else, with the Guild) or gone for good. Read from the state only.
 */
function progressText(s, content, q, o, st) {
    if (o.block === 'REACH') return st?.met ? 'reached' : st?.impossible ? `no longer possible (${st.why})` : 'not yet reached since he took the contract';
    if (o.block !== 'RECOVER') return st?.met ? 'done' : 'open';
    const ref = s.anchors?.[q.anchors?.[o.anchor]]?.bound?.self?.ref;
    const x = ref ? s.objects?.[ref] : null;
    if (!x) return 'not yet found';
    // .281 Gegenreview 2: worn by him is his (objectives.js RECOVER), never gone
    if (wornByPc(x)) return 'found, he wears it';
    if (x.holder?.consumed) return x.holder.consumed === 'guild' ? 'with the Guild' : `gone for good (${x.holder.consumed})`;
    if (x.holder?.entity === 'pc') return 'found, in his pack';
    if (x.holder?.entity) return `found, now held by ${s.entities[x.holder.entity]?.name || x.holder.entity}`;
    return `found, lying at ${placeName(s, x.holder?.loc) || 'its place'}`;
}
/**
 * The short line of an active contract v2 (the mandatory contract data: status, each objective's state, the partial tier
 * and the amounts fixed at publication; Fachplan D §7.2 "CONTRACT … (ACTIVE): RECOVER the brass survey seal (not yet
 * found) — partial tier: none").
 */
export function contractShortLine(s, content, q) {
    const g = goalState(s, content, q);
    const part = q.tiers?.partial;
    const goal = (q.objectives || []).map((o) => `${o.block} ${o.what || 'the objective'} (${progressText(s, content, q, o, g.objectives[o.id])})`).join('; ');
    const mark = g.ready ? ' | READY for turn-in' : g.impossible ? ` | UNFULFILLABLE: ${Object.values(g.objectives).find((x) => x.impossible)?.why || 'the goal can no longer be met'}` : '';
    return `- CONTRACT "${q.title}" (ACTIVE): ${goal} — partial tier: ${part ? `${part.name}${g.partial ? ' (reached)' : ''}` : 'none'} | payout ${q.settle?.full?.pay_gold ?? 0} gold for the full goal${part ? `, ${q.settle?.partial?.pay_gold ?? 0} gold for its partial tier only at his explicit choice or with the full goal impossible` : ''}; paid only by the Guild at his turn-in${mark}`;
}
/**
 * The data of a contract v2 the scene pursues (Fachplan D §7.2): the outcome its client wants, the objectives' progress,
 * and, where Alaric is in the search area of a thing of it not found yet, that it may be found here: where and in what
 * state is open (anchors.js anchorsHere, the narrator's view: only in its search area, only once he took the contract).
 */
export function contractSceneLines(s, content, q) {
    const g = goalState(s, content, q);
    const lines = [`CONTRACT "${q.title}" (ACTIVE, pursued in this scene): its client wants: ${String(q.desired_end_state || objectiveText(q)).replace(/[.\s]+$/, '')}. ${(q.objectives || []).map((o) => `${o.block} ${o.what || 'the objective'}${o.where ? ` (search area: ${o.where})` : ''}: ${progressText(s, content, q, o, g.objectives[o.id])}`).join('; ')}.${q.tiers?.partial ? ` Partial tier "${q.tiers.partial.name}": ${g.partial ? 'reached' : 'not reached'}.` : ''}`];
    const mine = new Set(Object.values(q.anchors || {}));
    for (const a of anchorsHere(s, s.scene.at, { audience: 'narrator' }).filter((x) => mine.has(x.id) && x.kind === 'object' && !x.bound)) {
        const desc = s.anchors[a.id]?.spec?.desc;
        lines.push(`SEARCH AREA here: ${a.name}${desc ? ` (${desc})` : ''} of this contract may be found here; where and in what state is open.`);
    }
    return lines;
}
/**
 * The rules of contracts v2 for the narrator, once per turn (the rules allowance; Fachplan D §7.2 "Verbote"). .281
 * Gegenreview 2 (ENT-120 O4-C, §8.3 N3): the partial tier as the desk settles it (contractSettlement) and as the short line
 * and quest.turn_in's partial (cmd-1.10) say: at his explicit choice, or at his turn-in where the full goal can no longer
 * be met.
 */
export const CONTRACT_V2_RULES = 'CONTRACTS (engine): a contract\'s thing is not found until Alaric\'s own search or actions find it: never place it in plain sight unasked or let it appear without his action. A contract brings no monsters of its own. Never call a contract fulfilled, settled or paid without the engine\'s line; never invent a reward, a partial payment or an item: only the Guild\'s settlement at his turn-in pays, a partial tier only at his explicit choice or, where the full goal can no longer be met, at his turn-in.';

/** What the quest memory and the catalog say about proof (Prototype C), instead of the verification examples. */
export function proofMemory(s, content, q) {
    if (isV2(q)) return `goal: ${goalText(s, content, q).replace(/^ — /, '')}; proof: the contract slip, its Guild seal showing READY once the engine established the goal`;
    if (goodsOf(q).length) return `goods to hand over at the turn-in: ${goodsText(q)}`;
    if (isHunt(q, content)) {
        const ready = (s.objects[slipId(q)]?.marks || []).some((m) => m.by === 'guild' && m.text === SLIP_READY);
        return `proof: the contract slip, its Guild seal showing READY ${ready ? 'now' : 'once the outcome is established'}; no trophies are required`;
    }
    return (q.proof || []).length ? `verification examples: ${proofText(q)}` : 'verification examples: none listed';
}
export const SLIP_READY = 'READY — the Guild seal shows the contract fulfilled';
export const SLIP_DONE = 'COMPLETED — paid out by the Guild';
/**
 * Prototype C (4.3.0-c.6): a Guild contract slip shows its contract's state, as the engine has it: READY when the Guild
 * would accept it now (contractReady), COMPLETED once it is paid. The slip decides nothing; it is read from the state.
 */
export const SLIP_PARTIAL = (name) => `PARTIAL TIER REACHED — ${name}`;
export const SLIP_UNFULFILLABLE = (why) => `UNFULFILLABLE — ${why}`;
// .281 Etappe 12 Teil C (D1a; Fachplan D §8.2): a contract v2 settled by its partial tier (T1)
export const SLIP_SETTLED_PARTIAL = 'SETTLED PARTIAL — the Guild paid its partial tier';
/** Why a failed contract v2 could no longer be fulfilled: the first impossibility booked on it (quest.impossible). */
const impossibleWhy = (q) => Object.values(q.impossible || {})[0]?.why || 'the goal can no longer be met';
export function slipMarks(s, content, emit) {
    for (const q of contracts(s)) {
        const slip = s.objects[slipId(q)];
        if (!slip) continue;
        // .281 Etappe 12 Teil B (D1a; Fachplan D §8.2): a contract v2's seal reads its goal: READY (a full tier met), the
        // partial tier reached while the full goal is still open, the goal no longer to be met (and why)
        // Teil C: settled by its partial tier (SETTLED PARTIAL); failed for an impossible goal, the slip keeps its reason
        const g = q.status === 'active' && isV2(q) ? goalState(s, content, q) : null;
        const want = q.status === 'completed' ? (isV2(q) && q.result === 'partial' ? SLIP_SETTLED_PARTIAL : SLIP_DONE)
            : q.status === 'failed' && isV2(q) ? SLIP_UNFULFILLABLE(impossibleWhy(q))
            : g ? (g.ready ? SLIP_READY : g.impossible ? SLIP_UNFULFILLABLE(Object.values(g.objectives).find((x) => x.impossible)?.why || 'the goal can no longer be met') : g.partial ? SLIP_PARTIAL(q.tiers.partial.name) : null)
                : q.status === 'active' && contractReady(s, content, q, { c: true }).ok ? SLIP_READY : null;
        // .282 K3 (GPT-281-E12-07): the seal shows the contract as it stands now. A READY or partial seal that no longer
        // holds (the thing sold, lost or destroyed since) gets the current state after it; the earlier marks stay its history
        const guildMarks = (slip.marks || []).filter((m) => m.by === 'guild');
        const last = guildMarks.at(-1)?.text || null;
        const stale = g && !want && (last === SLIP_READY || String(last || '').startsWith('PARTIAL TIER REACHED')) ? SLIP_OPEN : null;
        const show = want || stale;
        // an active contract v2's seal follows its state (READY again after OPEN AGAIN); any other seal is set once, as before
        if (show && last !== show && (g || !guildMarks.some((m) => m.text === show)))
            emit({ t: 'object.marked', d: { id: slip.id, mark: show, by: 'guild', turn: s.turn } });
    }
}
export const SLIP_OPEN = 'OPEN AGAIN — the goal is no longer met as it stands (the seal showed it before)';

/**
 * Whether the Guild accepts a contract now: the one check behind every way to complete it (the turn-in at the desk,
 * the turn-in on arriving at a hall, the line that announces a turn-in on the way). The outcome is established (the
 * story's quest.ready, or the listed proof in hand), and a DEFEAT objective with a number has its kills by the
 * engine's count, unless the story established how the outcome was reached otherwise (quest.ready's alternative).
 * Trophies in hand are no count (review of 4.1.2: four pairs of leg joints from three kills completed the contract by
 * its proof, although the count refused its quest.ready).
 * @returns {{ok: boolean, mode: 'story_outcome'|'legacy_verification'|'not_ready'|'count_short', reason: string|null, consume: object[]}}
 */
export function contractReady(s, content, q, { c = false } = {}) {
    // .281 Etappe 12 Teil B (D1a; Fachplan D §3.3, §8.3): a contract v2 by its objectives (objectives.js goalState): a full
    // tier met; the thing to recover is taken by the Guild at the turn-in. Neither the story's quest.ready nor a proof
    // nor a note decides it. READY is the full goal only; the partial tier T1 is settled at a turn-in by contractSettlement
    if (isV2(q)) {
        const g = goalState(s, content, q);
        if (!g.ready) return { ok: false, mode: g.impossible ? 'v2_impossible' : 'v2_open', reason: Object.values(g.objectives).filter((x) => !x.met).map((x) => x.why).join('; ') || 'the goal is not met', consume: [] };
        const consume = (q.objectives || []).filter((o) => o.block === 'RECOVER').map((o) => g.objectives[o.id]?.evidence?.ref).filter(Boolean).map((id) => ({ id, qty: 1 }));
        return { ok: true, mode: 'v2_full', reason: null, consume, perf: g.perf };
    }
    // Patch 8: a contract to clear a level of a Dungeon is done when he cleared it (the engine's level state, his credit)
    const clear = c ? clearDone(s, q) : null;
    // .281 (ENT-350): from the credit folded on the contract (living.js clearDone), the same for the seal, every turn-in
    // and the payout
    if (clear) return clear.ok ? { ok: true, mode: 'dungeon_clear', reason: null, consume: [] } : { ok: false, mode: 'not_cleared', reason: `${clear.name}, level ${clear.floor}: ${clear.text}; the Guild pays for his own clear of the level after he took the contract`, consume: [] };
    if (c && q.count_rule) {
        const os = q.objectives || [];
        if (!['killed', 'killed_or_fled'].includes(q.count_rule) || os.length !== 1 || os[0].verb !== 'DEFEAT' || !Number.isInteger(os[0].qty) || os[0].qty <= 0)
            return { ok: false, mode: 'invalid_contract', reason: 'invalid fixed hunt contract', consume: [] };
        const short = countShort(s, content, q);
        return { ok: !short.length, mode: short.length ? 'count_short' : 'engine_count', reason: short.length ? `the engine counts ${tallyText(short)}` : null, consume: [] };
    }
    if (c) {
        // Prototype C (4.3.0-c.6): goods he is to gather or get are the work itself: in his hands at the hall, whatever
        // the story says, and the Guild takes them; a delivery is not done while he still carries what it delivers
        // (4.3.0-c.6.6.2: before the goods, so mixed work checks both)
        const delivery = deliveryRuleset(s) >= 2 ? deliveryStatus(q, s) : null;
        if (delivery) return delivery;
        const owed = deliveriesOf(q).filter((o) => stillCarried(s, q, o).length);
        if (owed.length && (deliveryRuleset(s) < 2 || !deliveriesOf(q).length)) return { ok: false, mode: 'not_delivered', reason: `he still carries ${owed.map((o) => o.what).join(', ')}: a delivery is done where the goods are handed over`, consume: [] };
        const goods = goodsOf(q);
        if (goods.length) {
            const short = goods.map((o) => ({ o, need: o.qty ?? 1, have: carried(s, o.what).reduce((n, x) => n + (x.qty ?? 1), 0) })).filter((x) => x.have < x.need);
            if (short.length) return { ok: false, mode: 'goods_missing', reason: `the goods are the work: ${short.map((x) => `${x.need}${x.o.unit ? ` ${x.o.unit}` : ''} ${x.o.what} (he has ${x.have})`).join(', ')} must be in his hands`, consume: [] };
            const count = countShort(s, content, q);
            if (count.length && !(q.ready && q.ready_alternative)) return { ok: false, mode: 'count_short', reason: `the engine counts ${tallyText(count)} defeated and the story has not established that the outcome was reached otherwise; trophies are no count`, consume: [] };
            const consume = [];
            for (const o of goods) {
                let left = o.qty ?? 1;
                for (const x of carried(s, o.what)) {
                    if (left <= 0) break;
                    const qty = Math.min(left, x.qty ?? 1);
                    consume.push({ id: x.id, qty });
                    left -= qty;
                }
            }
            return { ok: true, mode: 'goods', reason: null, consume };
        }
    }
    const legacy = (q.proof || []).length > 0 ? checkProof(s, q) : { ok: false, consume: [] };
    const mode = (q.ready || (c && deliveryRuleset(s) >= 2 && deliveriesOf(q).length && !deliveryStatus(q, s))) ? 'story_outcome' : legacy.ok ? 'legacy_verification' : 'not_ready';
    if (mode === 'not_ready') return { ok: false, mode, reason: 'the contract outcome has not yet been established as achieved in the world', consume: [] };
    const short = countShort(s, content, q);
    if (short.length && !(q.ready && q.ready_alternative)) {
        return { ok: false, mode: 'count_short', reason: `the engine counts ${tallyText(short)} defeated and the story has not established that the outcome was reached otherwise; trophies are no count`, consume: [] };
    }
    // Prototype C (4.3.0-c.6): what a hunter takes from his kills is his loot, never taken as proof
    return { ok: true, mode, reason: null, consume: mode === 'legacy_verification' && !(c && isHunt(q, content)) ? legacy.consume : [] };
}

/**
 * .281 Etappe 12 Teil C (D1a; Fachplan D §2.4 P1, §3.4, §8.3, §8.4; ENT-120 O4-C, ENT-124 O8-A, ENT-125 O9-C): what the
 * desk settles of a contract v2 at his turn-in.
 *   a full tier met                          the full settlement (settle.full); a choice of the partial tier is ignored
 *   the partial tier reached, full possible  only on his explicit choice (partial: the typed field of quest.turn_in);
 *                                            without it nothing is settled and the desk names the tier and its amount
 *                                            as his option (option)
 *   the partial tier reached, full impossible his turn-in is the authorized hand-over of the tier: T1 (N3)
 *   nothing reached                          refused
 * The amounts are the ones fixed at publication (settle.partial: floor 50 %, T1), never computed again; no item at a
 * partial settlement (O8-A). A world event alone never settles anything: quest.impossible pays nothing (impossibleEvents).
 * consume: the things of the settled tier's RECOVER objectives (the client's: the Guild takes them).
 */
export function contractSettlement(s, content, q, { partial = false } = {}) {
    const g = goalState(s, content, q);
    const tier = q.tiers?.partial || null;
    const taken = (ids) => (q.objectives || []).filter((o) => o.block === 'RECOVER' && ids.includes(o.id))
        .map((o) => g.objectives[o.id]?.evidence?.ref).filter(Boolean).map((id) => ({ id, qty: 1 }));
    if (g.ready) {
        const alt = fullTiers(q).find((a) => a.length && a.every((id) => g.objectives[id]?.met)) || [];
        return { ok: true, mode: 'v2_full', result: 'full', tier: 'full', amounts: q.settle?.full || { pay_gold: 0, xp: 0 }, consume: taken(alt), perf: g.perf, reason: null };
    }
    const reason = Object.values(g.objectives).filter((x) => !x.met).map((x) => x.why).filter(Boolean).join('; ') || 'the goal is not met';
    if (g.partial && tier && (partial || g.impossible))
        return { ok: true, mode: 'v2_partial', result: 'partial', tier: tier.name, amounts: q.settle?.partial || { pay_gold: 0, xp: 0 }, consume: taken(tier.needs), perf: g.perf, reason: null, chosen: !!partial };
    const option = g.partial && tier ? { name: tier.name, pay_gold: q.settle?.partial?.pay_gold ?? 0, xp: q.settle?.partial?.xp ?? 0 } : null;
    return { ok: false, mode: g.impossible ? 'v2_impossible' : 'v2_open', result: null, reason, option, consume: [] };
}

/**
 * N4 (Fachplan D §8.5, T13): his turn-in of a contract v2 is his report. The people at the counter who notice him learn
 * from him (told:pc) what he knows (stance knows) of the contract's anchors: the live facts whose subject or object is a
 * site of the contract or a thing bound to one of its anchors, none of them secret or private. No rumour (a claim is no
 * fact), no memory of another, nothing without a bearing on the contract; no document, no extra turn. (D1a's sites are
 * the Guild's own places, published by it: no new place record of the Guild arises from a report here.)
 */
export function reportEvents(s, q) {
    const about = new Set();
    for (const id of Object.values(q.anchors || {})) {
        const a = s.anchors?.[id];
        if (a?.kind === SITE && a.place) about.add(a.place);
        for (const b of Object.values(a?.bound || {})) if (b?.ref) about.add(b.ref);
    }
    if (!about.size) return [];
    const facts = currentFacts(s, (f) => (about.has(f.s) || about.has(f.o)) && !['secret', 'private'].includes(f.visibility || 'public')
        && s.knowledge?.pc?.[f.id]?.stance === 'knows').slice(-6);
    const out = [];
    // .282 K5 (E12-05, Fachplan D §8.5): his report is for the people at the counter (deskStaff), not for everyone in the
    // hall; whoever else overhears it learns it by the ordinary ways of knowledge (the reply's report)
    for (const who of deskStaff(s)) {
        for (const f of facts) if (!knows(s, who, f.id)) out.push({ t: 'knowledge.gained', d: { who, about: f.id, stance: 'knows', source: 'told:pc', turn: s.turn, minute: s.clock.minute } });
    }
    return out;
}

/** Turn a contract in at a Guild hall: its readiness (contractReady), then deterministic payout/XP/count. */
export function completeContract(s, content, q, emit, { step, c = false, partial = false } = {}) {
    if (q.status !== 'active') return {ok:false, reason:'This contract is already closed.'};
    // .281 Etappe 12 Teil C (D1a): a contract v2 by its settlement (full, or its partial tier T1 as contractSettlement decides)
    const v2 = isV2(q);
    const check = v2 ? contractSettlement(s, content, q, { partial }) : contractReady(s, content, q, { c });
    emit({ t: 'proof.checked', d: { quest: q.id, ok: check.ok, reason: check.reason, mode: check.mode } });
    if (!check.ok) return { ok: false, reason: check.reason, mode: check.mode, option: check.option || null };
    // Exact generated proof is only a backwards-compatible path. When story-readiness exists, items/marks are
    // continuity evidence, not mandatory tokens and are not auto-consumed by string matching.
    for (const x of check.consume) {
        const id = typeof x === 'string' ? x : x.id;
        // .281 Gegenreview 2 (Fachplan D §3.3 RECOVER "in Alarics Besitz"; GPT-D-02): a thing to recover he wears is handed
        // over too: it comes off first by the one return path (items.js pieceReturn, as the unequip handler, a drop or a
        // surrender take worn gear off), then the Guild takes it; nothing of it stays worn
        if (wornByPc(s.objects[id])) for (const [slot, piece] of Object.entries({ ...s.entities.pc.sheet.equipment })) {
            if (piece?.object !== id) continue;
            emit({ t: 'item.equipped', d: { id: 'pc', slot, item: null } });
            for (const e of pieceReturn(s, content, 'pc', slot, piece)) emit(e);
        }
        emit({ t: 'object.consumed', d: { id, by: 'guild', ...(typeof x === 'object' ? { qty: x.qty } : {}) } });
    }
    const sheet = s.entities.pc.sheet;
    // .281 Etappe 12 Teil B (D1a; Fachplan D §3.4, §9.3; ENT-123 O7-A): a contract v2 pays the amounts fixed at its
    // publication (settle.full; Teil C: settle.partial for its partial tier); its Quest XP only for a performance no
    // completed contract was paid for already (the same arrival or the same thing again is no new performance: two
    // clients may both pay for it, the XP comes once)
    const pay = v2 ? check.amounts.pay_gold ?? 0 : q.payout_gold || 0;
    if (pay) {
        emit({ t: 'coin.changed', d: { id: 'pc', value: sheet.gold + pay, delta: pay, why: `Guild payout: ${q.title}` } });
        // the engine's credit, by place: the payout the clerk counts out on the counter is this coin (src/v4/world.js)
        emit({ t: 'transaction.completed', d: { to: 'pc', from: 'guild', gold: pay, for: q.title, quest: q.id, at: s.scene.at } });
    }
    const paidBefore = v2 ? new Set(Object.values(s.quests).filter((x) => x.id !== q.id && x.status === 'completed').flatMap((x) => x.perf || []).map(perfBase)) : null;
    const fresh = v2 ? (check.perf || []).filter((k) => !paidBefore.has(perfBase(k))) : null;
    const xp = v2 ? ((check.perf || []).length && !fresh.length ? 0 : check.amounts.xp ?? 0) : q.level ? questXp(q.level, q.qtype || 'standard', content, s) : 0;
    const participants = q.party_work ? Object.values(q.party_work).flat().filter(id =>
        s.entities[id]?.sheet && s.entities[id].status !== 'dead') : ['pc'];
    for (const [id, amount] of Object.entries(splitPool(xp,participants))) if (amount)
        awardXp(s.entities[id].sheet, amount, content, `Quest XP: ${q.title}`, id).forEach(e =>
            emit(e.t === 'xp.changed' ? { ...e, d: { ...e.d, quest: q.id } } : e));
    const transfers = [];
    // Teil C (Fachplan D §10.2, ENT-121 O5-C): the pool shared out is what the Guild actually paid (a half agreement
    // takes half of it; a fixed fee stays as agreed), for a contract v2's partial tier its partial amount
    if (s.party) settleQuest(s, e => {
        emit(e);
        if (e.t === 'transaction.completed') transfers.push(e.d);
    }, q, ...(v2 ? [pay] : []));
    emit({ t: 'quest.status', d: { id: q.id, from: q.status, to: 'completed', at: s.scene.at, step, ...(v2 ? { result: check.result, tier: check.tier, perf: check.perf || [] } : {}) } });
    recordFact(s, emit, { p: 'completed_contract', o: q.title, id: `f.pc.completed.${q.id}` });
    // Teil C (N4, §8.5): the turn-in of a contract v2 is his report to the people at the counter
    if (v2) reportEvents(s, q).forEach(emit);
    return { ok: true, pay, xp, transfers, ready: !!q.ready, verification: q.ready_note || null, ...(v2 ? { result: check.result, tier: check.tier } : {}) };
}

/**
 * The split of one settled payout (completeContract's result): what was paid to whom now, what Alaric keeps, his wallet,
 * what is still owed. One text for the turn-in at the desk and the turn-in on arrival (OR282-C03: until then only the
 * desk said it; on arrival the shares were paid unannounced and a share was paid again by hand). '' without shares.
 */
export function settlementSplit(s, content, q, r) {
    const label = (id) => (id === 'guild' ? 'the Guild' : entityLabel(s, id));
    // User29 P12: a share the Guild keeps for an absent companion is shown as held for them, not as a payment to the Guild
    const claimOf = (t) => s.party?.claims?.[t.claim];
    const shared = (r.transfers || []).filter((t) => !t.custody).map((t) => `${label(t.to)} ${formatGold(t.gold)}`);
    const held = (r.transfers || []).filter((t) => t.custody && t.to === 'guild').map((t) => `${label(claimOf(t)?.who || 'guild')} ${formatGold(t.gold)}`);
    const unpaid = Object.values(s.party?.claims || {}).filter((a) => a.source === q.id && openOf(a) > 0);
    if (!shared.length && !held.length && !unpaid.length) return ` Wallet ${formatGold(s.entities.pc.sheet.gold)}.`;
    const net = r.pay - (r.transfers || []).reduce((sum, t) => sum + t.gold, 0);
    const retained = net < 0 ? `Alaric contributes ${formatGold(-net)} from his own funds` : `Alaric retains ${formatGold(net)} from the payout`;
    return ` Paid now: ${shared.join(', ') || 'no transfers'}.${held.length ? ` Held by the Guild for: ${held.join(', ')} (kept from the payout, collected at any Guild hall; not owed by Alaric).` : ''} ${retained}; wallet ${formatGold(s.entities.pc.sheet.gold)}. ${unpaid.length ? 'Outstanding: ' + unpaid.map((a) => label(a.who) + ' ' + formatGold(openOf(a)) + (s.entities[a.who]?.status === 'dead' ? ' (payment blocked: deceased)' : '')).join(', ') + '.' : 'No outstanding shares.'}`;
}

/**
 * .281 Etappe 12 Teil C (D1a; Fachplan D §8.4 N12, T12): the engine finds a contract v2's full goal impossible (its thing
 * gone for good: used up, destroyed, burnt, never the Guild's own taking and never a sale, GPT-D-02; its place proved a
 * false report) and books quest.impossible once per (contract, objective), with its cause. Without the partial tier
 * reached the contract fails at once (quest.status failed: no payment, no penalty, its slip stays as a reminder); with it
 * reached the contract stays active until he settles the tier at a Guild hall (his turn-in, contractSettlement). Nothing here
 * pays: an impossibility alone never settles anything (ENT-120 O4-C).
 */
export function impossibleEvents(s, content, emit) {
    for (const q of contracts(s)) {
        if (!isV2(q) || q.status !== 'active' || (q.taker || 'pc') !== 'pc') continue;
        const g = goalState(s, content, q);
        if (!g.impossible) continue;
        for (const [objective, st] of Object.entries(g.objectives)) {
            if (!st.impossible || q.impossible?.[objective]) continue;
            const ev = st.evidence || {};
            const cause = ev.consumed ? { t: 'object.consumed', id: ev.ref, by: ev.consumed } : ev.place ? { t: 'place.updated', id: ev.place, known: 'false' } : null;
            emit({ t: 'quest.impossible', d: { id: q.id, objective, cause, why: st.why, turn: s.turn } });
        }
        if (!g.partial) emit({ t: 'quest.status', d: { id: q.id, from: 'active', to: 'failed', at: s.scene.at, by: 'impossible' } });
    }
}

// ------------------------------------------------------------------------------------------------ board
/**
 * A Board generator is needed when a branch's board for a rank was never filled, or on the first look of a later day
 * when it holds fewer than its size (plan §6.4: at least five per branch and rank; the listings seen stay, the day's
 * change is no reroll, only the gaps are filled). Within one day the board stays as seen.
 */
export function boardNeed(s, content, { rank = null } = {}) {
    const hall = hallOf(s, s.scene.at);
    if (!hall) return null;
    const branch = settlementOf(s, hall);
    const r = rank || membership(s)?.rank || 'Novice';
    if (!supportedRanks(s, content, branch).includes(r)) return null;
    const board = s.guild.boards[boardKey(branch, r)];
    if (board && board.day >= today(s)) return null;
    const size = content.rules.guild.board?.size ?? 5;
    const have = listingsOf(s, branch, r);
    const missing = size - have.length;
    return missing > 0 ? { branch, rank: r, missing, day: today(s), have: have.map((q) => q.title) } : null;
}

const DELIVERY = O({ v: I(1, 1), mode: E(['give', 'drop']), recipient_kind: N(E(['name', 'role'])), recipient: N(S()), place: S() });
const OBJECTIVE = O({ delivery: N(DELIVERY), verb: E(VERBS), what: S(), qty: N(I(1)), unit: N(S()), where: N(S()) });
const PROOF = O({ kind: E(['object', 'mark']), what: S(), qty: N(I(1)), unit: N(S()), on: N(S()), consume: N({ type: 'boolean' }) });

export function listingSchema(content) {
    return O({
        listings: A(O({
            title: S(), client: S(), rank: E(ranksOf(content)), level: I(1, 104), qtype: E(QTYPES), payout_gold: I(0),
            task: N(S()), desired_end_state: S(), objectives: A(OBJECTIVE, 1), proof: A(PROOF),
            habitat: N(O({ species: S(), anchor: E([...content.anchors.keys()]), min_level: I(1, content.outdoorMax), max_level: I(1, content.outdoorMax), life_stage: N(E(['adult', 'young'])) })),
        })),
    });
}

const progressive = (content, need) => need.c && need.progression && !!content.rules.guild.outdoor_boards[need.rank];
const openDifficulty = (content, need) => progressive(content, need) && counted(need.profile);
/**
 * .287 A3 (V3, User26 review §3.4): a counted board (boardProfile countOnly) gets the task and end state of each of its
 * notices from the engine – a numbered hunt from its DEFEAT objective (bookBoard count_rule), a Dungeon clearance from its
 * level (simpleListingWhy) – so its generator writes neither; the variable contract keeps its own (VARIABLE_SHAPE).
 */
const leanBoard = (s, need) => !!(s && need.c && counted(need.profile) && deliveryRuleset(s) >= 2);

/** Identity is local to the branch's land; an ambiguous or already incompatible place is never overwritten. */
/**
 * Natural batch on .191: is a hunt site's label a place inside the Guild's town? Only its address form – the site, a
 * comma, the town's own name and nothing after it ("Millrace Row culvert, Ashbridge") – with no word that puts the site
 * outside, around or on the way to the town (no direction, road, track, field or wood: "the north road culvert,
 * Ashbridge" stays out in the realm). Returns {site} or null.
 */
const OUT_OF_TOWN = /\b(?:outside|beyond|near|nearby|around|past|off|east|west|north|south|eastern|western|northern|southern|road|roads|track|tracks|trail|path|paths|lane to|bridge to|ford|fields?|meadows?|pastures?|woods?|forest|wood|hills?|moor|fen|marsh|heath|farms?|hamlet|village|camp|camps|quarry|mine|cave|caves|gully|valley|river|lake|shore|coast)\b/i;
function townSite(s, branch, where) {
    const town = s.places?.[branch];
    if (!town || town.kind !== 'settlement' || !town.name) return null;
    const m = String(where || '').trim().match(/^(.+?),\s*(?:the\s+)?(.+)$/i);
    if (!m || normText(m[2]).replace(/^the /, '') !== normText(town.name).replace(/^the /, '')) return null;
    const site = m[1].trim();
    return site && !OUT_OF_TOWN.test(site) && normText(site) !== normText(town.name) ? { site } : null;
}
const PARENT_WORD = /\s+(?:(?:north|south|east|west|north-east|north-west|south-east|south-west|northeast|northwest|southeast|southwest)(?:\s+of)?|outside|beyond|near|around|past|below|above|behind|by)\s+(?:the\s+)?/gi;
// Mechanikrunde (N4 B, ENT-420): the words that put a site in a town's land ("the barley fields of the Alderwatch
// countryside", "scrub in the Glassmere countryside", "the west road from Alderwatch"); the rest must still be a town
const LAND_WORD = /\s+(?:of|in|from)\s+(?:the\s+)?/gi;
const LAND_SUFFIX = /\s+(?:countryside|environs|outskirts|surroundings|umland)$/;
/**
 * Arch-Paket 3 (§13.4.5, the Codex toll-house counter-probe): the settlement of this land a hunt's where names explicitly as
 * its parent place – the address form "<site>, <town>" or "<site> east of / near / outside <town>" – or null. Every comma
 * and every such word is a possible split; the rest after it must be a town's name (a site's own "by the river" stays part
 * of its name). Returns {town, site, inTown}: inTown for the address form with no word that puts the site out of the town
 * (townSite). Mechanikrunde (N4 B, ENT-420): also the town's land ("<town> countryside", "of / in / from <town>") and a
 * site that carries the one town's name ("the millrace pond below the Ashbridge watermill"); never a guess between towns.
 */
function namedParent(s, realm, where) {
    const towns = Object.values(s.places || {}).filter((p) => p.kind === 'settlement' && realmOf(s, p.id) === realm);
    const town = (name) => {
        const n = placeLabel(name);
        return towns.find((t) => placeLabel(t.name) === n || placeLabel(t.name) === n.replace(LAND_SUFFIX, '')) || null;
    };
    const split = (re) => {
        for (const m of where.matchAll(re)) {
            const site = where.slice(0, m.index).trim();
            const t = town(where.slice(m.index + m[0].length));
            if (t && site) return { t, site };
        }
        return null;
    };
    const comma = split(/,\s*(?:the\s+)?/g);
    if (comma) return { town: comma.t.id, site: comma.site, inTown: !!townSite(s, comma.t.id, where) };
    const near = split(PARENT_WORD) || split(LAND_WORD);
    if (near) return { town: near.t.id, site: near.site, inTown: false };
    const label = ` ${placeLabel(where)} `;
    const carried = towns.filter((t) => placeLabel(t.name) && label.includes(` ${placeLabel(t.name)} `));
    return carried.length === 1 ? { town: carried[0].id, site: where, inTown: false, carried: true } : null;
}
// N4 B: a parent word before a proper name of no town here ("north of Willow Ford", "around Hollowmere"), like a town of
// another land it names ("Tanner cellar, Glassmere"): the notice places its ground in another landscape, not in the
// posting town's countryside
const OTHER_LAND = /\b(?:(?:north|south|east|west|north-east|north-west|south-east|south-west|northeast|northwest|southeast|southwest)(?:\s+of)?|outside|beyond|near|around|past|below|above|behind|by)\s+(?:the\s+)?[A-Z]/;
/**
 * Arch-Paket 3 (§13.4.5): the hunting ground a notice's DEFEAT where names, resolved to an area (src/v4/population.js). A
 * place of this land of that name, compared as the place book compares names (.281 F4a); an explicitly named parent
 * settlement bounds that search to its own places and countryside, so a place of a similar name elsewhere is never
 * taken for it. An existing place hunts in its area (an area itself, else the area that holds it); a new one is a site of
 * the town for the address form inside it (its Umland the area, natural batch .191), else a named landscape (an area of
 * its own) in the named town's Umland or, without a parent, in the land. A site out on the open road, in no area,
 * becomes a named landscape (become: its new kind). Returns {at, area, become?} | {fresh: {id, place}, at, area} | {why}.
 */
export function huntGround(s, need, where) {
    const realm = realmOf(s, need.branch);
    const label = String(where || '').trim();
    if (!realm || !label) return { why: 'habitat needs a precise DEFEAT destination in where' };
    const parent = namedParent(s, realm, label);
    const countryside = parent ? umlandOf(s, parent.town) : null;
    const within = (p) => !parent || settlementOf(s, p.id) === parent.town || (!!countryside && lineage(s, p.id).includes(countryside));
    // the whole label is the place's own name (its parent words are part of it); the site's name alone is bounded by
    // the parent it names
    const named = (p) => placeLabel(p.name) === placeLabel(label) || (!!parent && placeLabel(p.name) === placeLabel(parent.site) && within(p));
    const hits = Object.values(s.places || {}).filter((p) => p.id !== realm && realmOf(s, p.id) === realm && named(p));
    if (hits.length > 1) return { why: 'habitat.place is ambiguous in this land' };
    if (hits.length) {
        const p = hits[0];
        if (trueDungeonOf(s, p.id) || ['realm', 'settlement', 'district'].includes(p.kind)) return { why: 'habitat must be a hunting ground, not a whole town, land or Dungeon' };
        const area = isArea(s, p.id) ? p.id : habitatOf(s, p.id);
        if (area) return { at: p.id, area };
        // a site out in the land, in no area (on the open road): the hunting ground becomes a named landscape, an area
        if (p.kind === 'site' && s.places[p.parent]?.kind === 'realm') return { at: p.id, area: p.id, become: 'wilderness' };
        return { why: `habitat: ${p.name} lies in no hunting area (name the land or the countryside around it)` };
    }
    if (parent?.inTown) {
        if (!countryside) return { why: `habitat: ${s.places[parent.town].name} has no countryside to hunt in` };
        let id = `${parent.town}.${slug(parent.site)}`;
        for (let i = 2; s.places[id]; i++) id = `${parent.town}.${slug(label)}_${i}`;
        return { fresh: { id, kind: 'site', parent: parent.town }, at: id, area: countryside };
    }
    // Mechanikrunde (N4 B, ENT-420): a ground with no parent it names lies in the countryside of the town whose board
    // posts it; one placed by a parent word in another named landscape stays a landscape of the land
    const foreign = !parent && Object.values(s.places || {}).some((p) => p.kind === 'settlement' && realmOf(s, p.id) !== realm
        && placeLabel(p.name) && ` ${placeLabel(label)} `.includes(` ${placeLabel(p.name)} `));
    const home = !parent && !foreign && !OTHER_LAND.test(label) ? umlandOf(s, settlementOf(s, need.branch)) : null;
    const up = countryside || home || realm;
    let id = `${up}.${slug(label)}`;
    for (let i = 2; s.places[id]; i++) id = `${up}.${slug(label)}_${i}`;
    return { fresh: { id, kind: 'wilderness', parent: up }, at: id, area: id };
}
/** The populations of the area a hunt's where resolves to (none for a new or unresolved ground). */
const groundPopulations = (s, need, where) => {
    const g = huntGround(s, need, where);
    return g.area && !g.fresh ? populationsOf(s, g.area) : [];
};
const introAnchor = a => !!a && a.hp <= 35 && a.atk <= 10;
const introAnchors = content => [...content.anchors.values()].filter(introAnchor).map(a => a.id);
/** Targeted repair guidance uses the same eligibility rule as the validator and generator. */
export function boardRepairGuidance(answer, content, need, slotOnly = false, refused = []) {
    if (!need.c || !need.progression || need.rank !== 'Novice') return '';
    const { value } = extractJsonObject(answer);
    const candidates = (Array.isArray(value?.listings) ? value.listings : []).filter(l => l?.level === 1 &&
        (!counted(need.profile) || refused.some(r => r.title === l.title && r.why.startsWith('introductory habitat'))));
    if (!candidates.length) return '';
    const current = candidates.map(l => {
        const anchor = content.anchors.get(l.habitat?.anchor);
        const objective = Array.isArray(l.objectives) ? l.objectives.find(o => o?.verb === 'DEFEAT') : null;
        return `${l.title}: anchor ${l.habitat?.anchor}, HP ${anchor?.hp ?? 'unknown'}, ATK ${anchor?.atk ?? 'unknown'}, qty ${objective?.qty ?? 'unknown'}, qtype ${l.qtype}, window ${l.habitat?.min_level}-${l.habitat?.max_level}`;
    });
    const requirement = counted(need.profile) ? 'If the replacement is a level-1 single-foe minor hunt, use' : 'Include one';
    return `INTRO REPAIR: ${requirement} qty 1, level 1, qtype minor hunt with habitat min_level=max_level=1 and an ordinary anchor HP <=35, ATK <=10. Eligible anchor IDs: ${introAnchors(content).join(', ')}. Current level-1 candidates: ${current.join('; ')}. Choose a species that really fits an eligible anchor; never relabel an incompatible species or weaken its fixed stats. ${slotOnly ? 'Return only the requested replacement.' : 'Preserve valid other notices and return the complete requested board.'}`;
}

const ANCHOR_CONFLICT = 'habitat.anchor contradicts the named species body plan';
// the start board's introductory requirement: of one hunt (habitatWhy) and of the whole board (boardQuotaError)
const INTRO_HABITAT = 'introductory habitat needs a weak ordinary level-1 individual (max HP 35, ATK 10)';
const INTRO_MISSING = 'Novice board needs an introductory single-foe hunt (qty 1, level 1, qtype minor)';
/**
 * User23 (ENT-377): whether a parsed board fails only for the introductory requirement – each refused notice and each
 * board error is that requirement and nothing else (runtime.js generateBoard then takes the engine's own introductory
 * hunt, parseBoard intro, before a repair call; every other check of the board stays as it is)
 */
export const introOnly = (p) => [...(p?.refused || []).map((r) => r.why), ...(p?.errors || [])].length > 0
    && (p?.refused || []).every((r) => r.why === INTRO_HABITAT) && (p?.errors || []).every((e) => e === INTRO_MISSING);

function habitatWhy(s, content, need, l) {
    const h = l.habitat;
    if (!h) return 'habitat: a world hunt needs its population (species, anchor, min_level, max_level)';
    const o = l.objectives.find(o => o.verb === 'DEFEAT');
    if (!o.where?.trim() || !h.species.trim()) return 'habitat needs a species and a precise DEFEAT destination in where';
    if (!namesKind(o.what, h.species, h.anchor, sameKinds(content))) return 'habitat.species/anchor does not match the hunted kind';
    // Package C (.132): a hunt of the young is stated (habitat.life_stage "young") and its objective names the young; a
    // hunt of the grown never asks for the young by its objective's kind words ("wolf pups" is not a hunt of wolves)
    // by the objective's head nouns: "wolf pups" asks for the young, "the lamb-rending wolf" for a wolf
    const young = [o.what, o.unit].some((t) => namesYoung(content, String(t || '').trim().split(/\s+/).at(-1) || ''));
    if (h.life_stage === 'young' && !young) return 'habitat.life_stage young needs a DEFEAT objective that names the young of the kind (pups, cubs, yearlings ...)';
    if (h.life_stage !== 'young' && young) return 'habitat.life_stage: a hunt of the young states life_stage "young"';
    // Nutzertest N3 (YEAR-01, N2-M-42003 #69–#73): "Drive the Yearling Wolves from the Tannery Fields" with DEFEAT "wolf" and
    // life_stage "adult": the story followed the title (two yearlings), the count the habitat (grown wolves only): his two
    // kills counted 0 of 2. A hunt of the grown does not call the hunted kind young in its title either: a young word of
    // the engine's (monsters.json) right before a word of the hunted kind ("Yearling Wolves"); a word for the group
    // ("the Reedsnake Brood") is no age
    const title = kindOf(l.title, { species: true }).list, hunted = kindOf(`${h.species} ${o.what} ${o.unit || ''}`, { species: true }).words;
    if (h.life_stage !== 'young' && title.some((w, i) => hunted.has(title[i + 1]) && namesYoung(content, w)))
        return 'the title calls the hunted kind young (yearlings, pups, cubs ...): a hunt of the grown does not; a hunt of the young states life_stage "young" and names them in its DEFEAT objective';
    const rank = content.rules.guild.rank_power[need.rank];
    if (!rank || !validEncounterLevels(content, [h.min_level, h.max_level], rank) || l.level < h.min_level || l.level > h.max_level)
        return `habitat level window must be ${new Intl.ListFormat('en', {type:'disjunction', style:'short'}).format((content.monsters.outdoor[rank]?.windows || []).map(x => x.join('-'))).replace(', or ', ' or ')} and contain the quest recommendation`;
    const anchor = content.anchors.get(h.anchor);
    const named = speciesAnchor(content, h.species, h.anchor);
    if (named && named.id !== h.anchor) return ANCHOR_CONFLICT;
    if (l.level === 1 && o.qty === 1 && l.qtype === 'minor' && (h.max_level !== 1 || !introAnchor(anchor)))
        return INTRO_HABITAT;
    // Arch-Paket 3 (§13.4.5): the hunting ground is an area; a population of the same species established there is
    // binding (its species, body plan and window), another species of the same area is a population of its own
    const ground = huntGround(s, need, o.where);
    if (ground.why) return ground.why;
    // a species of the same kind under another name ("red boars" beside the area's "boars") is that population, never a
    // second one of its kind there
    const head = kindOf(h.species, { species: true }).head;
    const known = ground.fresh ? null : populationFor(s, ground.area, h.species)
        || populationsOf(s, ground.area).find((p) => head && kindOf(p.species, { species: true }).head === head) || null;
    if (known && (!sameSpecies(known.species, h.species) && !populationFor(s, ground.area, h.species)))
        return `habitat conflicts with an established population; in ${placeName(s, ground.area)} use species ${JSON.stringify(known.species)}, anchor ${known.anchor}, min_level ${known.levels[0]}, max_level ${known.levels[1]}`;
    if (known && (known.anchor !== h.anchor || known.levels[0] !== h.min_level || known.levels[1] !== h.max_level))
        return `habitat conflicts with an established population; in ${placeName(s, ground.area)} use species ${JSON.stringify(known.species)}, anchor ${known.anchor}, min_level ${known.levels[0]}, max_level ${known.levels[1]}`;
    if (known) h.species = known.species;
    return null;
}

/** Ordinary reusable primers, through the existing canonical offer/purchase path; no free Skill or extra lesson ledger. */
export function openGuildManuals(s, content, emit, hall) {
    if (deliveryRuleset(s) < 2) return;
    const seller = deskStaff(s)[0];
    if (!seller) return; // Use an actual present clerk; narration of the purchase follows normal seller deduplication.
    const id = `offer.manuals.${slug(hall)}`;
    if (s.offers[id]?.status === 'open' && s.offers[id].seller === seller) return;
    if (s.offers[id]?.status === 'open') emit({ t: 'offer.closed', d: { id, status: 'expired' } });
    const lines = ['strike', 'bolt', 'guard', 'ward', 'mend'].map(fn => {
        const what = `Primer of ${fn[0].toUpperCase() + fn.slice(1)}`;
        const profile = itemProfile(content, { name: what, kind: 'document', teaches: { source: 'manual', fn, tags: null, aspects: null } });
        return { id: fn, what, kind: 'goods', qty: 1, price_gold: content.rules.f_balance.guild_manual_gold ?? 120, profile };
    });
    emit({ t: 'offer.created', d: { offer: { id, seller, at: hall, status: 'open', canon: true, stock: 'manuals', turn: s.turn, lines } } });
}

// Newly generated V4-C boards use the simple profile; existing contracts and Legacy stay intact.
function boardProfile(s, content, need) {
    if (!need.c || deliveryRuleset(s) < 2) return null;
    const dungeons = nearDungeons(s, need.branch, s.places[need.branch]?.realm, { guild: true })
        .filter(id => { const ns = fittingLevels(s, content, need.rank, id); return ns === null || ns.length > 0; });
    const noDelivery = need.rank === 'Proven' || [HUNT_BOARD_PROFILE, COUNT_BOARD_PROFILE, VARIABLE_BOARD_PROFILE].includes(need.profile);
    // Already published deliveries count during a refill, but are never newly generated in this profile.
    const delivery = noDelivery ? retainedListings(s, need).filter(l => boardFamily(s, content, l) === 'delivery').length : 2;
    // .281 Etappe 12 Teil B (D1a; Fachplan D §5.1, N1): the variable profile keeps one slot of the hunts for a contract
    // v2 of the families of this build (3 hunts + 1 clearance + 1 variable, or 4 hunts + 1 variable)
    // N9-04: only the families not paused (offeredFamilies); none left, the slot is a hunt
    const families = need.profile === VARIABLE_BOARD_PROFILE ? offeredFamilies(content) : [];
    const variable = families.length ? 1 : 0;
    return { dungeons, hunt: (content.rules.guild.board?.size ?? 5) - delivery - (dungeons.length ? 1 : 0) - variable, delivery, dungeon: dungeons.length ? 1 : 0, variable, families, noDelivery, countOnly: counted(need.profile) };
}

function boardFamily(s, content, l) {
    if (isV2(l)) return 'variable';
    if (clearTarget(s, { objectives: huntObjectives(l, content) })) return 'dungeon';
    if (l.objectives.some(o => o.verb === 'DELIVER')) return 'delivery';
    return 'hunt';
}

function simpleListingWhy(s, content, l, profile, family) {
    const os = l.objectives;
    if (l.proof.length) return 'simple board contracts have no additional proof or signature requirement';
    if (family === 'delivery') {
        if (profile.noDelivery) return 'new delivery generation is suspended; retain published contracts only';
        if (os.length !== 1 || os[0].verb !== 'DELIVER') return 'delivery requires exactly one DELIVER objective; no duplicate GIVE or other duties';
        const o = os[0];
        if (!o.what.trim() || !Number.isInteger(o.qty) || (!o.delivery && !o.where?.trim())) return 'delivery needs physical goods, an exact quantity and one recipient/place';
        if (!o.delivery) {
            // Compatibility for cached pre-descriptor board answers, never existing quests.
            const where = deliveryWhere(o.where);
            if (!where) return 'objectives[0].where: missing separator " at "; provide delivery {v:1,mode,recipient_kind,recipient,place} instead of a comma address';
            if (!where.place || (!where.drop && genericRecipient(where.recipient))) return 'objectives[0].delivery.recipient: name a person or specific role, not generic Recipient/someone/staff';
            const role = /^(?:the )?(?:healer|midwife|clerk|keeper|physician|doctor|nurse|medic|surgeon|apothecary|quartermaster|warden|priest|priestess|abbot|abbess|brother|sister|ferryman|innkeeper|blacksmith|merchant)$/i;
            if (!where.drop && !role.test(where.recipient) && !/^[A-Z][a-z'-]+(?: [A-Z][a-z'-]+)?$/.test(where.recipient))
                return 'objectives[0].delivery: ambiguous free-text receiver; supply explicit recipient_kind name or role';
            o.delivery = { v: 1, mode: where.drop ? 'drop' : 'give', recipient_kind: where.drop ? null : role.test(where.recipient) ? 'role' : 'name', recipient: where.recipient, place: where.place };
        }
        const d = o.delivery;
        if (!d.place.trim() || (d.mode === 'give' && (!d.recipient_kind || !d.recipient?.trim() || genericRecipient(d.recipient)))
            || (d.mode === 'drop' && (d.recipient !== null || d.recipient_kind !== null)))
            return 'objectives[0].delivery: give requires a specific name/role and place; drop requires place with null receiver';
        o.where = d.mode === 'drop' ? `deposit at ${d.place}` : `${d.recipient} at ${d.place}`;
        const cargo = `${o.qty} × ${o.what}`;
        const drop = /^deposit at /i.test(o.where);
        l.task = drop ? `Deposit ${cargo} at ${o.where.slice(11)}.` : `Deliver ${cargo} to ${o.where}.`;
        l.desired_end_state = drop ? `${cargo} deposited at ${o.where.slice(11)}.` : `${cargo} delivered to ${o.where}.`;
        return null;
    }
    if (os.some(o => !['GO', 'FIND', 'DEFEAT'].includes(o.verb))) return 'automatic board work is a hunt, delivery or Dungeon clearance; no escort or mixed duties';
    const kills = os.filter(o => o.verb === 'DEFEAT');
    if (family === 'dungeon') {
        const target = clearTarget(s, { objectives: huntObjectives(l, content) });
        if (!profile.dungeons.includes(target.dungeon) || kills.length !== 1 || kills[0].qty !== null) return 'Dungeon clearance needs one known suitable level and no kill quota';
        const name = s.places[target.dungeon].name;
        l.task = `Clear level ${target.floor} of ${name}. Risk: groups and stronger foes; a matching rank does not guarantee a safe solo expedition.`;
        l.desired_end_state = `Level ${target.floor} of ${name} is clear.`;
        return null;
    }
    if (profile.countOnly && (os.length !== 1 || os[0].verb !== 'DEFEAT')) return 'new hunt needs exactly one numeric DEFEAT objective; put its destination in where, no separate GO/FIND duties';
    if (kills.length !== 1 || !Number.isInteger(kills[0].qty) || !kills[0].where?.trim() || !isHunt(l, content)) return 'hunt needs one animal/Monster DEFEAT objective with an exact quantity and place';
    return null;
}

/** The Board generator's call (plan §3.2): the missing listings of one branch and rank. */
function retainedListings(s, need) {
    return Object.values(s?.quests || {}).filter(q => q.status === 'listed' && q.rank === need.rank
        && q.source?.branch === need.branch && (need.have || []).includes(q.title));
}

// .281 Etappe 12 Teil B (board-5.6, D1a; Fachplan D §5.2, §5.4, §13.1, §13.4; Fachplan E §D2): the variable contract's shape
const VARIABLE_SHAPE = '{"family": "reach"|"recover", "title": "...", "client": "...", "rank": "...", "level": 1, "qtype": "minor"|"standard"|"dangerous", "payout_gold": 0, "task": "...", "desired_end_state": "...", "anchors": [{"key": "a1", "kind": "site", "name": "...", "parent": "<an id of PLACES OF THIS LAND>"|null, "desc": null, "scope": null}, {"key": "a2", "kind": "object", "name": "...", "desc": "...", "parent": null, "scope": ["a1"]}], "objectives": [{"id": "o1", "block": "REACH"|"RECOVER", "anchor": "a1"}], "partial": null|{"name": "...", "needs": ["o1"]}} or null';
// N9-04 (Abschlusskorrektur N9; content rules guild.board.variable.families.<family>.paused): a family paused is not offered on new
// boards – its prompt, its shape and its check; contracts already listed or taken keep their own rules. Reach alone: its shape
const REACH_SHAPE = '{"family": "reach", "title": "...", "client": "...", "rank": "...", "level": 1, "qtype": "minor"|"standard"|"dangerous", "payout_gold": 0, "task": "...", "desired_end_state": "...", "anchors": [{"key": "a1", "kind": "site", "name": "...", "parent": "<an id of PLACES OF THIS LAND>"|null, "desc": null, "scope": null}], "objectives": [{"id": "o1", "block": "REACH", "anchor": "a1"}], "partial": null} or null';
/** The families of the variable contract new boards offer: those of this build, less the paused ones (N9-04). */
export function offeredFamilies(content) {
    const f = content.rules.guild.board?.variable?.families || {};
    return Object.keys(FAMILIES).filter((fam) => !f[fam]?.paused);
}
const variableShape = (content) => (offeredFamilies(content).includes('recover') ? VARIABLE_SHAPE : REACH_SHAPE);
/** The known places of the branch's land a variable contract's site may be or lie in (no Dungeon, not the land itself). */
function landPlaces(s, need) {
    const realm = realmOf(s, need.branch);
    return Object.values(s.places || {}).filter((p) => p.id !== realm && realmOf(s, p.id) === realm && ![KNOWN.unknown, KNOWN.false].includes(p.known)
        && ['region', 'wilderness', 'settlement', 'district', 'site'].includes(p.kind) && !trueDungeonOf(s, p.id)).slice(-16);
}
function variableRules(content, need) {
    const f = content.rules.guild.board?.variable?.families || {};
    const band = (fam) => (f[fam]?.payout_factor ? `${f[fam].payout_factor[0]}–${f[fam].payout_factor[1]}` : '1');
    // N9-04: recover paused – the variable contract is reach alone (no thing, no RECOVER, no partial)
    if (!offeredFamilies(content).includes('recover')) return [
        '- THE VARIABLE CONTRACT ("variable") is work beyond killing, of the family reach: someone needs a named place visited (is the boundary stone still standing, has anyone been at the charcoal-burner\'s hut since the storm); arriving there fulfils it, whatever is found; it promises no investigation. What happened and in what state things are is not predetermined and emerges in play. family is "reach"; no other family is offered on this board.',
        '- Its one anchor names the place, no more: a site {key:"a1", kind:"site", name, parent, desc:null, scope:null}: a place of PLACES OF THIS LAND by its exact name, or a new small site (a hut, a ford, a stone) whose parent is one of their ids (null: in the land itself); never a Dungeon, never this town or its hall. No thing, no creature, no person, no monster.',
        '- Its objectives: exactly one {id:"o1", block:"REACH", anchor:"a1"}; partial is null. Write no ids of the world, no XP, no partial amount: the engine fixes the amounts at publication.',
        `- Its level lies in the established danger of the place (a population there or above it, its area's levels); without one, in this board's range, and qtype at most standard. payout_gold follows the hunt payout guidance of its level band × ${band('reach')} (a guideline, no limit).`,
        '- "fallback_hunt" is one more hunt as the other hunts of this board (one numeric DEFEAT objective, its habitat): the Guild posts it in the variable slot only when the variable contract is not valid. It must not duplicate the other notices\' targets.',
        '- If no plausible variable contract fits this branch today, write "variable": null; the fallback hunt takes its slot.',
    ];
    return [
        '- THE VARIABLE CONTRACT ("variable") is work beyond killing, of one of two families. reach: someone needs a named place visited (is the boundary stone still standing, has anyone been at the charcoal-burner\'s hut since the storm); arriving there fulfils it, whatever is found; it promises no investigation. recover: a client\'s own thing lost or left at a named place is to be found there and brought back to the Guild (a survey seal in a collapsed hut, an heirloom at a ruin). What happened and in what state things are is not predetermined and emerges in play.',
        '- Its anchors name what the contract is about, no more: a site {key, kind:"site", name, parent, desc:null, scope:null} is a place: a place of PLACES OF THIS LAND by its exact name, or a new small site (a hut, a ford, a stone) whose parent is one of their ids (null: in the land itself); never a Dungeon, never this town or its hall. A thing {key, kind:"object", name, desc (what it looks like), parent:null, scope:[the key of the site it may be found at]} is the client\'s thing; never where exactly it lies, in what state, or who has it. No creature, no person, no monster, nothing anyone sees before it is found.',
        '- Its objectives are {id:"o1", block, anchor}: reach has exactly one REACH of its site; recover has exactly one RECOVER of its thing and at most one REACH of the site. partial is null unless a part of the goal is valuable on its own (the place reached although the thing cannot be recovered): {name, needs:[the ids of that part]}; never a mere first leg. Write no ids of the world, no XP, no partial amount: the engine fixes the amounts at publication.',
        `- Its level lies in the established danger of the place (a population there or above it, its area's levels); without one, in this board's range, and qtype at most standard. payout_gold follows the hunt payout guidance of its level band × ${band('reach')} for reach and × ${band('recover')} for recover (guidelines, no limits; no extra pay per objective).`,
        '- "fallback_hunt" is one more hunt as the other hunts of this board (one numeric DEFEAT objective, its habitat): the Guild posts it in the variable slot only when the variable contract is not valid. It must not duplicate the other notices\' targets.',
        '- If no plausible variable contract fits this branch today, write "variable": null; the fallback hunt takes its slot.',
    ];
}

export function boardRequest(s, content, need, repair = null) {
    const outdoorBoard = content.rules.guild.outdoor_boards[need.rank];
    const [lo, hi] = content.rules.guild.rank_levels[need.rank];
    const guide = content.rules.guild.board?.payout_guide_gold?.[need.rank];
    const town = s.places[need.branch];
    const realm = town?.realm && s.places[town.realm] ? s.places[town.realm].name : null;
    const profile = boardProfile(s, content, need);
    const lean = !!profile?.countOnly; // .287 A3: no task or end state asked of a counted board (leanBoard)
    const noviceProfile = !profile && need.rank === 'Novice' ? [
        'NOVICE TEST PROFILE:',
        '- Keep Novice work practical and immediately playable. For a fresh five-listing board: at least 2 listings are explicit Monster culling/clearance jobs whose obvious intended route can lead directly to combat; at least 1 is an escort whose route leaves the settlement; at least 1 is a delivery/courier job whose destination leaves the settlement; the fifth is another culling, escort or delivery job.',
        '- Monster culling/clearance names a concrete creature threat and a concrete place/problem to clear, kill, drive off or make safe. Do not disguise both combat slots as open-ended investigations into an unknown culprit.',
        '- Escort and delivery work that needs a Guild hand says why in its task where there is a reason: a stretch with reported waylayers or beasts, valuable or tempting cargo, a rival who wants it, a client with enemies. Weather and high water are one possible reason among many, not the default; a safe local errand needs none.',
        '- Escort and delivery jobs must involve real travel beyond the city/settlement rather than a safe errand between two buildings in town. Route trouble may emerge naturally from the world; do not pre-script a mandatory ambush.',
        '- For partial Board refills, prefer these same three job families and avoid filling the Novice Board with administrative errands, pure paperwork, abstract mysteries or local chores that provide little opportunity to test travel/combat gameplay.',
    ] : [];
    // Prototype C (4.3.0-c.6.1): a hunt is fulfilled by its outcome, which its contract slip shows (slipMarks); what the
    // hunter takes from the kills is loot, no proof. Harvest, retrieval and delivery keep their things as objectives
    const hunt = need.c
        ? '- A hunt, cull or clearance contract (its work is killing animals or monsters: ATTACK/DEFEAT, with FIND/GO to reach the targets or DEFEND for what they threaten) is fulfilled by its outcome in the world: once the desired end state is reached, the Guild\'s magical contract slip shows it READY. Its proof is []: no body parts or trophies, and no local inspection, witness, sign-off or signature. What a hunter takes from the kills is loot to keep or sell, never the contract\'s proof. Mixed work (repair the old watch post and clear out what nests in it) keeps a proof only where its other work naturally needs one (a receipt for the repair), none for the kills. Harvest, retrieval and delivery work keeps the physical things it is about as its objectives (GATHER the herbs or the venom an apothecary asked for, GET the stolen strongbox back, DELIVER the parcel). Work against people (bandits, raiders, deserters) is no hunt: its proof fits the job (a leader\'s token, recovered goods, the reeve\'s word), never body parts.'
        : '- A hunt or cull contract (its work is killing animals or monsters: ATTACK/DEFEAT, with FIND/GO to reach the targets or DEFEND for what they threaten) is proven by a species-appropriate body part of each kill (ears, teeth, claws, leg joints …) as its one proof entry. Add no local inspection, witness, sign-off or signature for it. Mixed work (repair the old watch post and clear out what nests in it) keeps a fitting proof for each part: trophies for the kills, a receipt or sign-off only where its other work naturally needs one. Work against people (bandits, raiders, deserters) is no hunt: its proof fits the job (a leader\'s token, recovered goods, the reeve\'s word), never body parts.';
    const system = [
        "You write the official contracts on an Adventurers' Guild board in a sandbox fantasy RPG. The engine books exactly what you return as canon; the narrator will only describe these listings. Write no story.",
        '',
        'Rules:',
        '- A contract is a concrete request to change a current situation in the world. Build it from: cause (why now), stakeholder/client, current problem, desired end state, 1–4 useful objective memories, and reward. Verification is optional story guidance, not a mandatory token.',
        ...(need.c && deliveryRuleset(s) >= 2 ? ['- No duplicate counted hunts: do not offer targets already assigned to an ACTIVE HUNT or another retained/new notice. A different title, client, quantity, day or Guild branch does not make the same population new work. Mechanically distinct targets (such as regular Dungeon foes and its named boss) remain independent; a Dungeon clearance is separate.'] : []),
        ...(lean ? [`- The engine writes the task and end state of each listing${profile.variable ? ' in "listings" and of the fallback hunt' : ''} from its objectives: write neither there (title, client and objectives carry its situation).`,
            ...(profile.variable ? ['- The variable contract keeps its own task and desired_end_state (its shape below).'] : [])] : [
            '- task is what the notice asks the adventurer to do, one imperative sentence the board shows ("Hunt the <creature> at <place> so <what the client needs> can go on again."). desired_end_state is the COMPLETE outcome the Guild recognizes when it is reached ("The <creature> are culled and <what the client needs> goes on again."). Keep the two apart.',
            '- desired_end_state is the single semantic completion gate and MUST cover every substantive result the contract actually requires. Never leave required work only in objectives. Objectives may remember useful route/work detail, but may not secretly add required results.']),
        hunt,
        ...(need.c && deliveryRuleset(s) >= 2 ? ['- DELIVER/GIVE objectives name physical cargo (a parcel, ledger, written letter), never spoken news, warnings or abstract services. Use TALK for a spoken message or warning; do not invent a cargo object for it.'] : []),
        '- Rank limits scope, risk and complexity — not whether the subject is mundane or fantastical. Low-rank work may involve a manageable Monster, minor magic or a minor ruin, one dangerous animal, or a small clearly defined weak group such as wolves, goblins or feral dogs.',
        '- Do not preferentially default to rats, cellar vermin or indistinct swarms. Rats are allowed occasionally, not the standard low-rank combat answer.',
        '- The listings generated together must differ materially in underlying problem, location and likely play experience. Outside an explicit rank profile, do not make a balanced checklist of predefined quest categories.',
        '- Let contracts arise from this branch and its surroundings: local trades, roads, wilderness, factions, ruins, ecology, magic and already-established places. Nothing world-shaking at low rank.',
        `- Structural example only: a livestock owner reports repeated pen break-ins; identify the threat and stop the losses, ${need.c ? '' : 'with proof appropriate to '}whether it is killed or driven away. This demonstrates cause, modest scope, alternate solutions and verifiable completion.`,
        '- Structural example only: a survey team failed to return from abandoned workings; locate them, rescue survivors if possible, and recover an official seal. What happened is not predetermined by the contract and emerges in play.',
        '- These examples demonstrate structure only. Do not reuse their people, locations, creatures, objects, circumstances or exact objective sequence.',
        ...noviceProfile,
        ...(progressive(content, need) ? [
            openDifficulty(content, need) ? outdoorBoard.open :
            outdoorBoard.legacy || outdoorBoard.open,
            `- For every non-Dungeon hunt copy the creature kind from DEFEAT.what into habitat.species and select its closest supported mechanical body-plan id for habitat.anchor. Keep level within its habitat min_level and max_level. Allowed fixed population windows: ${content.monsters.outdoor[content.rules.guild.rank_power[need.rank]].windows.map(([lo, hi]) => `${lo}-${hi}${lo === 1 && hi === 1 ? ' (intro)' : ''}`).join(', ')}. The quest level lies inside that window. This describes a world population, NOT a change to existing creatures or a spawn instruction. Other listings use habitat:null.`,
            ...(need.rank === 'Novice' ? [`- Intro eligible body-plan ids (ordinary level 1, calculated from Content): ${introAnchors(content).join(', ')}. Species names must still fit their body plan.`,
            `- Supported body-plan ids: ${[...content.anchors.keys()].join(', ')}. The DEFEAT objective where is the one canonical hunting-site label (no duplicate place field in habitat); use the same species/kind. A weak introduction has one ordinary level-1 animal/Monster, anchor HP <=35 and ATK <=10, no hidden group/elite/boss. Never relabel an incompatible species or weaken its fixed stats to meet these requirements.`] : [`- Supported body plans: ${[...content.anchors.keys()].join(', ')}. Use the actual site and species.`]),
            '- A world hunt is for the grown animals of its population (habitat.life_stage "adult" or null). Only a notice whose DEFEAT objective names the young of the kind (pups, cubs, yearlings ...) is a hunt of the young: habitat.life_stage "young". The engine counts only members of the hunted population of that age within its level window.',
            `- Established populations below are binding. New sites and species names are welcome, but never rename, move or upscale a known population. An area holds one population per species; a hunt of a known species there uses that population. Clearly warn of stronger groups and high-${content.rules.guild.rank_power[need.rank]} work; availability never means safe for the reader.`,
        ] : []),
        ...(profile ? [
            `- FIXED BOARD: ${profile.hunt} monster hunts, ${profile.delivery} deliveries, ${profile.dungeon} Dungeon clearance${profile.variable ? ' in "listings", plus the variable contract in "variable" and one fallback hunt in "fallback_hunt" (below)' : ''}. Escort is not generated on this board. When no suitable known Dungeon exists, its slot is another hunt; never invent a Dungeon to fill the quota. Existing notices count towards these totals on a partial refill.`,
            ...(profile.variable ? variableRules(content, need) : []),
            ...(profile.noDelivery ? ['- New deliveries are suspended: generate only hunts or the separate Dungeon clearance, never delivery, GIVE, escort or mixed replacement work. Existing delivery notices count in a refill and stay valid; do not create another.'] : [
                '- Each delivery objective MUST include delivery:{v:1,mode:"give",recipient_kind:"name" or "role",recipient:"<name>" or "<role>",place:"<exact place>"}. For an expressly permitted drop: mode:"drop", recipient_kind:null, recipient:null. Other objectives use delivery:null. Keep place a precise destination label, with no route directions appended. Name means only that person, role means an appropriate present holder of that role. Unknown destinations and people are permitted; they are encountered naturally.',
                '- Each delivery has exactly one DELIVER objective, concrete physical cargo, integer qty and a specific receiver and exact destination: where "<role> at <place>" or "<name> at <place>", or "deposit at <place>". Name a person or a recognizable job role (healer, quartermaster, clerk), never "Recipient", "someone", "staff" or other placeholder. Place must name the ACTUAL destination, not only its parent settlement. A previously unknown interior must be visited before delivery can be confirmed. No GET/GIVE/ESCORT or other objective, signature, return trip, returned container, deadline or additional duty. proof is []. The engine renders task and desired_end_state from this objective; keep its title and client consistent. Travel and obtaining the cargo happen naturally in play; no mandatory ambush.',
            ]),
            '- Hunts have one DEFEAT objective with an exact quantity and a clear location, plus only optional FIND/GO guidance. proof is []. The target must be an animal or Monster, not people; distinguish living hostile plants from ordinary gardening.',
            // .282 K3 (S14, ENT-377/384): the first board of a new campaign asks for its introductory hunt in every profile
            ...(outdoorBoard?.introduction && !openDifficulty(content, need) ? [outdoorBoard.introduction] : []),
            ...(outdoorBoard?.introduction && openDifficulty(content, need) && startBoard(s, need) ? ['- Start board: one hunt is an introductory single-foe job (qty 1, level 1, qtype minor, one weak ordinary animal or Monster).'] : []),
            `- Dungeon clearance has one DEFEAT objective with qty null, where naming the exact known Dungeon and level number. proof is [].${lean ? '' : ' Include a short explicit danger/risk warning in task; a rank-compatible floor is not automatically safe for a fresh solo adventurer.'}`,
        ] : []),
        `- rank is "${need.rank}"; level is the quest level, an integer from ${lo} to ${hi}; qtype is minor, standard, dangerous or major.`,
        ...(outdoorBoard ? [outdoorBoard.payout] : []),
        `- payout_gold is the Guild's one fixed payout in gold${guide ? `; for ${need.rank} work ${guide[0]}–${guide[1]} gold is usual (a guide, not a limit)` : ''}.`,
        `- A cull names how many its notice asks for: the DEFEAT objective's qty (4 wolves; 1 for a single beast). A clearance of a Dungeon level names the level ("level 1") and no number: the level is cleared when its threats are. One listing is one of the two, never both${lean ? '' : ": a cull's desired_end_state is that number of them dealt with, not a cleared level or place; a clearance's is the level cleared, with no number"}. Its title says the same: a clearance is titled by what is cleared ("Clear …", "Purge …", "Secure …"), never "Cull" or "Thin", which promise a number.`,
        '- 1 to 4 objectives: {verb, what, qty, unit, where, delivery}; verb is one of GO, FIND, TALK, GET, GATHER, GIVE, DELIVER, USE, REPAIR, DEFEND, ESCORT, ATTACK, DEFEAT. These are continuity memories for play, not a rigid checklist the narrator must force in order.',
        '- proof contains 0–2 optional verification examples the Guild could recognize. Prefer [] when return, witnesses or a credible report can establish the outcome naturally. If used, EVERY entry must be an object with all fields present: {"kind":"object"|"mark","what":"...","qty":integer>=1|null,"unit":string|null,"on":string|null,"consume":true|false|null}. These are story guidance, NOT exclusive completion tokens.',
        '- Do not use GO merely as a travel checklist item. Objectives should describe meaningful work/outcomes (find, rescue, repair, defend, escort, investigate through FIND/TALK/GET, defeat, deliver, etc.); travel itself is normally just how play reaches them. Do not invent paperwork solely to make verification possible.',
        '- client is who posted the work (a person, a trade, a hamlet); titles differ from the listings already on the board.',
        ...(profile?.countOnly ? ['- Each numbered hunt has EXACTLY ONE DEFEAT objective with integer qty and destination in where, delivery:null. No GO/FIND objectives or additional duties. Engine-recorded kills of that population count; flight and narrative alternatives do not. Task and end state are generated from this objective.'] : profile?.noDelivery ? ['- Only GO/FIND guidance and one DEFEAT objective; delivery:null on these objectives. No delivery, retrieval, repair, escort or service duties.'] : []),
        '',
        `Return only one JSON object, no prose before or after it, no code fences: ${repair ? '{"slot":' + repair.slot + ',"listing":' : '{"listings": ['}{"title": "...", "client": "...", "rank": "...", "level": 1, "qtype": "...", "payout_gold": 0, ${lean ? '' : '"task": "...", "desired_end_state": "...", '}"objectives": [...], "proof": [...], "habitat": null}${repair ? '}' : profile?.variable && !repair ? `], "variable": ${variableShape(content)}, "fallback_hunt": {one hunt listing with the same fields as a listing}}` : ']'}'}. Every field is required; null where a field allows it and does not apply.`,
    ].join('\n');
    // review of Patch 7: the known Dungeons near this branch, by their names (the same places on every board); work
    // there is clearance of a part whose Rank this board's work fits (a Novice board: the F-Rank part), one listing
    // final review: only what the Guild was told or keeps on record (dungeon.guild), never the engine's hidden truth
    const order = content.rules.ranks.order;
    const fits = rankFits(content, need.rank);
    const near = nearDungeons(s, need.branch, town?.realm, { guild: true });
    const dungeons = near.map((id) => `${s.places[id].name} (${dungeonText(s, id, { guild: true }).replace(/^a Dungeon: /, '')}${s.places[id].where ? `; ${s.places[id].where}` : ''})`);
    const up = profile ? retainedListings(s, need).some(l => boardFamily(s, content, l) === 'dungeon')
        : need.have.some(t => dungeonNamed(s, near, t));
    // a Dungeon of mixed Ranks: the work must name its fitting level by number (the check reads "level N")
    const levelRule = near.map((id) => [id, fittingLevels(s, content, need.rank, id)]).filter(([, ns]) => ns?.length)
        .map(([id, ns]) => ` In ${s.places[id].name} that part is ${levelWords(ns)}: write it with its number in ${lean ? 'its objective\'s where' : 'the task or an objective\'s where'} ("upper galleries" alone names no level).`).join('');
    const user = [
        `BRANCH: ${town?.name || need.branch}${realm ? `, ${realm}` : ''} (${town?.sub || 'settlement'})`,
        ...(need.c && deliveryRuleset(s) >= 2 ? [`ACTIVE HUNTS (already assigned counted targets): ${Object.values(s.quests).filter(q => q.status === 'active' && (q.taker || 'pc') === 'pc' && huntTargets(s, content, q).size).map(q => `${q.id}: ${(q.objectives || []).filter(o => KILL_WORK.has(o.verb)).map(o => `${o.what} at ${q.hunt?.at ? placeName(s, q.hunt.at) : o.where}`).join('; ')}`).join(' · ') || 'none'}`] : []),
        ...(progressive(content, need) ? [`ESTABLISHED HUNTING SITES: ${Object.values(s.places).filter(p => isArea(s, p.id) && realmOf(s, p.id) === realmOf(s, need.branch)).flatMap(p => populationsOf(s, p.id)).slice(-20).map(p => `${s.places[p.area].name}: ${p.species}, anchor ${p.anchor}, levels ${p.levels.join('-')}`).join(' | ') || 'none yet; new sites may be established by these contracts'}`] : []),
        ...(dungeons.length ? [`KNOWN DUNGEONS NEAR THIS BRANCH (the Guild's records): ${dungeons.join(' · ')}. ${up ? (profile ? 'A Dungeon clearance is already listed: add no second clearance; numbered hunts in suitable parts remain allowed.' : 'A Dungeon job is on the board already: write no other work in them.') : `At most one listing may be clearance work in one of them, and only in a part whose danger Rank is ${fits.join(' or ')} (this board's work; ${order.filter((r) => !fits.includes(r)).length ? 'deeper or stronger parts are not this board\'s' : 'any part'}): name the Dungeon exactly as written, the part (a level, a gallery) and its concrete outcome; ${profile ? 'this is the separate Dungeon slot, and numbered hunts there do not consume it' : 'it counts as one of the culling jobs'}.${levelRule}`}`] : []),
        // .281 D1a (board-5.6): the known places of this land a site of the variable contract may be or lie in
        ...(profile?.variable ? [`PLACES OF THIS LAND (a site of the variable contract is one of these by its exact name, or a new site whose parent is one of these ids): ${landPlaces(s, need).map((p) => `${p.id}: ${p.name}`).join(' · ') || 'none known yet; parent null puts a new site in the land itself'}`] : []),
        `RANK: ${need.rank} · DAY ${need.day}`,
        // User29 P31 (U29 day 2): what this branch's contracts brought to an end lately, so a new notice is told from a repeat
        ...recentlyCompletedLine(s, content, need),
        `ON THE BOARD ALREADY: ${need.have.length ? need.have.join(' | ') : 'nothing'}`,
        repair ? [
            'The quotas apply to the whole board. Keep these notices fixed: ' + JSON.stringify(repair.retained),
            `Replace only slot ${repair.slot} ("${repair.title}"). ${repair.why}. ${repair.guidance}`,
        ].join('\n') : profile?.variable ? `WRITE: ${need.missing - 1} new listing${need.missing > 2 ? 's' : ''}, the variable contract and the fallback hunt.` : `WRITE: ${need.missing} new listing${need.missing > 1 ? 's' : ''}.`,
    ].join('\n');
    return { system, user, messages: [{ role: 'system', content: system }, { role: 'user', content: user }] };
}

/** User29 P31: how many days back and how many contracts the board prompt names as recently completed. */
export const RECENT_DONE_DAYS = 3;
export const RECENT_DONE_MAX = 5;
/**
 * User29 P31: "RECENTLY COMPLETED HERE (last 3 days): <title> — <kind> at <place>; …", the newest first, at most five, of
 * this branch's own contracts; no line when there are none. Information for variety only: nothing is barred, no pay
 * or composition changes, a repeat stays allowed where the world gives a reason.
 */
export function recentlyCompleted(s, content, need) {
    const now = s?.clock?.minute ?? 0;
    const since = now - RECENT_DONE_DAYS * 1440;
    const doneAt = (q) => (q.history || []).filter((h) => h.status === 'completed').at(-1)?.minute ?? null;
    return contracts(s).filter((q) => q.status === 'completed' && (q.source?.branch || settlementOf(s, q.source?.board)) === need.branch)
        .map((q) => ({ q, at: doneAt(q) })).filter((x) => x.at !== null && x.at >= since)
        .sort((a, b) => b.at - a.at).slice(0, RECENT_DONE_MAX)
        .map(({ q }) => {
            const first = (q.objectives || [])[0] || {};
            const where = q.hunt?.at && s.places[q.hunt.at] ? placeName(s, q.hunt.at) : q.clear?.dungeon && s.places[q.clear.dungeon] ? `${placeName(s, q.clear.dungeon)}, level ${q.clear.floor}`
                : (q.objectives || []).map((o) => o.where).find(Boolean) || (q.family ? first.what : null) || null;
            const kind = q.hunt ? `hunt of ${q.hunt.species || first.what || 'beasts'}` : q.clear ? 'clearance' : q.family ? `${q.family} contract` : String(first.verb || 'work').toLowerCase();
            return `${q.title} — ${kind}${where ? ` at ${where}` : ''}`;
        });
}
function recentlyCompletedLine(s, content, need) {
    const done = s ? recentlyCompleted(s, content, need) : [];
    return done.length ? [`RECENTLY COMPLETED HERE (last ${RECENT_DONE_DAYS} days): ${done.join('; ')}. Prefer variety; repeat one only when the world gives a reason (a new individual, a returning population).`] : [];
}

/** The danger Ranks whose level band meets a board Rank's quest levels (a Novice board: F). */
function rankFits(content, rank) {
    const [lo, hi] = content.rules.guild.rank_levels[rank];
    return content.rules.ranks.bands.filter((b) => b.max >= lo && b.min <= hi).map((b) => b.rank);
}

/** The first of these Dungeons a text names (its exact name, any case). */
function dungeonNamed(s, ids, text) {
    const low = String(text || '').toLowerCase();
    return ids.find((id) => low.includes(String(s.places[id].name).toLowerCase())) || null;
}

const ORDINAL = { first: 1, second: 2, third: 3, fourth: 4, fifth: 5, sixth: 6 };

/**
 * Livetest 21.10.2026: the levels of a Dungeon a board of this Rank may send work to, by the Guild's record, or null
 * when its whole known range fits (no level needs naming). "the upper galleries" names no level the engine can check.
 */
function fittingLevels(s, content, rank, id) {
    const d = s.places[id];
    const c = d.dungeon;
    const known = guildRecord(c, d.by);
    const fits = rankFits(content, rank);
    if (known.includes('rank') && c.rank && fits.includes(c.rank.min) && fits.includes(c.rank.max)) return null;
    return Object.entries(c.levels || {}).filter(([n, r]) => known.includes(`level:${n}`) && fits.includes(r.min) && fits.includes(r.max)).map(([n]) => Number(n));
}
const levelWords = (ns) => ns.map((n) => `"level ${n}"`).join(' or ');

/**
 * Final review of Patch 7: a listing's Dungeon work must stay in a part the board's Rank fits, by the Guild's own
 * records. A Dungeon whose whole known range fits needs no part named; otherwise each level the listing names must be
 * on record with a fitting Rank. Returns the refusal, or null.
 */
function dungeonPartWhy(s, content, rank, id, text) {
    const d = s.places[id];
    const c = d.dungeon;
    const known = guildRecord(c, d.by);
    const fits = rankFits(content, rank);
    if (known.includes('rank') && c.rank && fits.includes(c.rank.min) && fits.includes(c.rank.max)) return null;
    const levels = [...new Set([...text.matchAll(/\blevel\s+(\d+)\b/g)].map((m) => Number(m[1])).concat([...text.matchAll(/\b(first|second|third|fourth|fifth|sixth)\s+(?:level|floor)\b/g)].map((m) => ORDINAL[m[1]])))];
    if (!levels.length) {
        const ok = fittingLevels(s, content, rank, id) || [];
        return `names no part of ${d.name}: only a part whose Rank is ${fits.join(' or ')} is ${rank} work${ok.length ? `; write ${levelWords(ok)} in its task or an objective's where (a gallery or "upper" alone names no level)` : ''}`;
    }
    for (const n of levels) {
        const r = known.includes(`level:${n}`) ? c.levels?.[n] : null;
        if (!r) return `level ${n} of ${d.name} has no Rank on the Guild's record: not ${rank} work`;
        if (!fits.includes(r.min) || !fits.includes(r.max)) return `level ${n} of ${d.name} is Rank ${rankText(r)}: not ${rank} work`;
    }
    return null;
}

/** Patch 8.1 (§10): a Dungeon cull whose beasts no regular cycle of it holds is no Dungeon cull (refused, regenerated). */
function noCullWhy(s, content, need, at, l, text) {
    // Patch 8.3: a clearance of a level counts no kills (the level's state does): its foes' words are no cull's kind
    if (!need.c || !isHunt(l, content) || clearTarget(s, { objectives: huntObjectives(l, content) })) return null;
    const o = huntObjectives(l, content).find((x) => KILL_WORK.has(x.verb) && dungeonCull(s, content, at, x, levelsNamed(text)) === 0);
    return o ? `${s.places[at].name} holds no "${o.what}" among its renewing foes (a guardian or boss only by its own name): no cull there` : null;
}

/** A listing's missing nullable fields as null (the generator may leave them out), in place. */
/**
 * User29 P32 (GPT-FP08): the hunting site repeated in a habitat cut short at its comma ("Quarry Wood" for "Quarry Wood,
 * along the old quarry track east of Ashbridge"): the same site, not another. Only a leading piece that ends where the
 * full site has a comma and keeps a word of a place; anything else (another site, a later piece) is no copy.
 */
function shortenedSite(a, b) {
    if (typeof a !== 'string' || typeof b !== 'string') return false;
    const [short, full] = a.trim().length <= b.trim().length ? [a.trim(), b.trim()] : [b.trim(), a.trim()];
    if (!short || short.length === full.length) return false;
    return full.toLowerCase().startsWith(short.toLowerCase()) && /^\s*,/.test(full.slice(short.length)) && placeWords(short).length > 0;
}

function normalizeListing(l, lean = false, pruned = null, path = '$.listings[?]') {
    if (!l || typeof l !== 'object') return;
    // a listing without its board text is still a listing: the board then shows the desired end state (as before 4.1.2)
    if (l.task === undefined) l.task = null;
    // .287 A3 (V3): a counted board's hunt or clearance is not asked for its end state (leanBoard): the engine writes it
    // (bookBoard count_rule, simpleListingWhy); one the answer gives anyway is replaced there as before
    if (lean && l.desired_end_state === undefined) l.desired_end_state = '';
    if (l.habitat === undefined) l.habitat = null;
    // Package C (.132): a hunt's age, stated by the generator; none stated is a hunt of the grown animals
    const h = l.habitat;
    if (h && typeof h === 'object' && !Array.isArray(h)) {
        if (h.life_stage === undefined) h.life_stage = null;
        const hunts = Array.isArray(l.objectives) ? l.objectives.filter(o => o?.verb === 'DEFEAT') : [];
        // .287 A2 (User24, User26 M11): the hunting site repeated in the habitat (place, where) and an empty or repeated
        // species_id say nothing the listing does not say already; the engine reads neither. Only these copies go, before
        // the schema check: another site, another species id or any other field still refuses the listing
        const same = (a, b) => typeof a === 'string' && typeof b === 'string' && !!a.trim() && normText(a) === normText(b);
        for (const k of ['place', 'where']) if (hunts.length === 1 && same(h[k], hunts[0].where)) delete h[k];
            // User29 P32: the site's copy cut short at its comma goes as well, noted with its path (board.pruned)
            else if (hunts.length === 1 && shortenedSite(h[k], hunts[0].where)) { pruned?.push(`board.pruned: ${path}.habitat.${k} "${String(h[k]).slice(0, 80)}" (the hunt's site, shortened)`); delete h[k]; }
        if ('species_id' in h && (h.species_id === null || same(h.species_id, h.anchor) || same(h.species_id, h.species))) delete h.species_id;
    }
    for (const o of Array.isArray(l.objectives) ? l.objectives : []) if (o && typeof o === 'object' && o.delivery === undefined) o.delivery = null;
}

/** Read the generator's answer: the listings that pass the hard checks, the rest refused with a reason. */
export function parseBoard(answer, content, need, s = null, { intro = false } = {}) {
    const { value, error } = extractJsonObject(answer);
    if (!value) return { listings: null, errors: [error || 'no JSON object'] };
    // .281 Etappe 12 Teil B (board-5.6, D1a; Fachplan D §5.2): the variable slot and its fallback hunt are fields of the
    // same answer beside the listings; the listings keep their schema
    const { variable: slotAnswer, fallback_hunt: fallbackAnswer, ...board } = value;
    const lean = leanBoard(s, need);
    const pruned = [];
    (Array.isArray(board.listings) ? board.listings : []).forEach((l, i) => normalizeListing(l, lean, pruned, `$.listings[${i}]`));
    const errors = validate(board, listingSchema(content));
    if (errors.length) return { listings: null, errors: errors.slice(0, 8), ...(pruned.length ? { notes: pruned } : {}) };
    for (const l of board.listings) for (const o of l.objectives) if (o.delivery === null) delete o.delivery;
    const [lo, hi] = content.rules.guild.rank_levels[need.rank];
    const ok = [];
    const refused = [];
    // final review of Patch 7: at most one Dungeon job on a board, the one already up counted (a refill adds none)
    const near = s ? nearDungeons(s, need.branch, s.places[need.branch]?.realm, { guild: true }) : [];
    let profile = boardProfile(s, content, need);
    // .281 D1a: an answer without the variable slot's fields (an answer of the count profile's shape) has no variable
    // contract: its slot is the hunt it would be without the slot (the fallback hunt of the same answer, O1-B)
    if (profile?.variable && slotAnswer === undefined && fallbackAnswer === undefined) profile = { ...profile, hunt: profile.hunt + 1, variable: 0, families: [] };
    const standard = need.missing - (profile?.variable || 0);
    let inDungeon = profile ? retainedListings(s, need).some(l => boardFamily(s, content, l) === 'dungeon')
        : (need.have || []).some(t => dungeonNamed(s, near, t));
    /** The checks of one listing against this board (the listings taken so far, the board's profile). */
    const check = (l) => {
        const text = [l.title, l.task, l.desired_end_state, ...l.objectives.map((o) => `${o.what} ${o.where || ''}`)].join(' \n ').toLowerCase();
        // Structured hunt/clearance contracts name their actual location in DEFEAT.where.
        // A warning in task is not a second destination. Legacy listings retain their old interpretation.
        const targetText = profile?.countOnly ? l.objectives.filter(o => o.verb === 'DEFEAT').map(o => o.where || '').join(' \n ').toLowerCase() : text;
        const at = near.length ? dungeonNamed(s, near, targetText) : null;
        const limited = profile ? boardFamily(s, content, l) === 'dungeon' : !!at;
        let why = l.rank !== need.rank ? `rank ${l.rank} is not ${need.rank}` : l.level < lo || l.level > hi ? `level ${l.level} outside ${lo}–${hi}` : l.objectives.length > 4 ? 'more than 4 objectives' : l.proof.length > 2 ? 'more than 2 verification examples'
            : need.c && (!s || deliveryRuleset(s) >= 2) && l.objectives.some(nonphysicalDelivery) ? 'DELIVER/GIVE requires physical cargo; use TALK for a spoken message or warning'
                : limited && inDungeon ? (profile ? 'at most one Dungeon clearance on this board' : 'at most one Dungeon job on this board, and one is there already') : at ? dungeonPartWhy(s, content, need.rank, at, profile?.countOnly ? `${l.title.toLowerCase()} ${targetText}` : targetText) || noCullWhy(s, content, need, at, l, targetText) : null;
        // Patch 8.1 (§3, §10): the Dungeon its work lies in, fixed with the listing (the gate and the count read this)
        if (at) l.dungeon = at;
        if (!why && profile) why = simpleListingWhy(s, content, l, profile, boardFamily(s, content, l));
        if (!why && progressive(content, need) && boardFamily(s, content, l) === 'hunt' && !at) why = habitatWhy(s, content, need, l);
        if (!why && l.habitat && (!progressive(content, need) || at || boardFamily(s, content, l) !== 'hunt')) why = `habitat is only for a new world-bound outdoor ${content.outdoorRanks} hunt`;
        if (!why && l.habitat && ok.some(x => x.habitat && normText(x.objectives.find(o => o.verb === 'DEFEAT')?.where) === normText(l.objectives.find(o => o.verb === 'DEFEAT')?.where)
            && (normText(x.habitat.species) !== normText(l.habitat.species) || x.habitat.anchor !== l.habitat.anchor
                || x.habitat.min_level !== l.habitat.min_level || x.habitat.max_level !== l.habitat.max_level))) why = 'habitat conflicts with another notice in this board';
        if (!why && need.c && s) {
            const active = activeHuntConflict(s, content, l, need.branch);
            const duplicate = active || huntConflict(s, content, l, [...retainedListings(s, need), ...ok], need.branch);
            if (duplicate) why = `duplicate counted hunt targets: ${active ? 'active hunt' : 'another listing'} ${duplicate.id || duplicate.title}; choose different targets`;
        }
        // Patch 8.4.1 (live 22.10.2026 05:43: "Cull the Burial Gallery Skeletons", a clearance of level 1 with no number):
        // a clearance's title says clearing; a cull's verb would promise a count the contract does not have
        if (at && clearanceListing(l, text)) l.title = l.title.replace(CULL_VERB, 'Clear');
        return { why, limited };
    };
    for (const l of board.listings) {
        const { why, limited } = check(l);
        if (why) refused.push({ title: l.title, why });
        else {
            ok.push(l);
            if (limited && ok.length <= standard) inDungeon = true;
        }
    }
    if (need.minimum === 4) {
        const titles = board.listings.map(l => slug(l.title));
        if (titles.length > standard || new Set(titles).size !== titles.length)
            return { listings: null, refused, errors: ['ambiguous or oversized board'] };
        if (ok.length === standard - 1) {
            // Pairwise conflicts are order-dependent: neither member gets priority on a partial board.
            const excluded = board.listings.find(l => !ok.includes(l));
            if (excluded) {
                const wireListing = {...excluded};
                delete wireListing.dungeon; // derived above; not a generator field
                const alone = parseBoard(JSON.stringify({listings:[wireListing]}), content, {...need, minimum:undefined}, s, { intro: false });
                if (alone.listings?.length)
                    return { listings:null, refused, errors:['conflicting listings or board composition'] };
            }
            if (['hunt','delivery','dungeon'].some(family => ok.filter(l => boardFamily(s,content,l) === family).length > profile[family]))
                return { listings:null, refused, errors:['partial board exceeds its family quota'] };
        }
    }
    const listings = ok.slice(0, standard);
    // .281 Etappe 12 Teil B (D1a; Fachplan D §5.1–§5.3, ENT-117 O1-B, T01): the variable slot. A valid contract v2 takes it;
    // an invalid one gives it to the fallback hunt of the same answer (the checks of every hunt of this board); an invalid
    // fallback leaves the board with its other notices (.208: four valid offers). Never a second call for the slot
    let slot = null;
    let quota = profile;
    if (profile?.variable) {
        const v = normalizeVariable(slotAnswer && typeof slotAnswer === 'object' ? structuredClone(slotAnswer) : null);
        const r = v ? variableListingWhy(s, content, need, v, profile) : { why: 'no variable contract offered' };
        if (!r.why) slot = { ...v, terms_v: 2 };
        else {
            refused.push({ title: v?.title || 'variable', why: r.why, slot: 'variable' });
            const fb = fallbackAnswer && typeof fallbackAnswer === 'object' && !Array.isArray(fallbackAnswer) ? structuredClone(fallbackAnswer) : null;
            if (fb) normalizeListing(fb, lean, pruned, "$.fallback_hunt");
            const fbErrors = fb ? validate({ listings: [fb] }, listingSchema(content)) : ['no fallback hunt offered'];
            if (fb && !fbErrors.length) for (const o of fb.objectives) if (o.delivery === null) delete o.delivery;
            const fbWhy = fbErrors.length ? fbErrors.slice(0, 3).join('; ') : boardFamily(s, content, fb) !== 'hunt' ? 'the fallback is a hunt' : check(fb).why;
            if (!fbWhy) { slot = fb; quota = { ...profile, hunt: profile.hunt + 1, variable: 0 }; }
            else refused.push({ title: fb?.title || 'fallback_hunt', why: fbWhy, slot: 'fallback_hunt' });
        }
    }
    // .282 K3 (S14, GPT-282-04; ENT-377, ENT-384): the first board of a new campaign carries a suitable introductory hunt,
    // also where the answer (its fallback hunt included) has none: the engine makes one from a hunting site of this very
    // answer and a weak level-1 body plan, through every check of this board (habitat, conflict, board, knowledge). It
    // takes the place of that site's hunt, or an open hunt place of a short board; no model call. Later boards unchanged.
    // Only where the caller asks for it (runtime.js generateBoard: after the board's own replacements, the fallback hunt
    // and the existing bounded repair, never before them)
    const notes = [...pruned];
    if (intro && s && startBoard(s, need) && profile && !(slot ? [...listings, slot] : listings).some((l) => introHunt(s, content, l))) {
        // the hunts the board's listings may hold (a fallback hunt in the variable slot is the slot's, not theirs)
        const quotaHunts = (quota?.hunt ?? profile.hunt) - (slot && !isV2(slot) ? 1 : 0);
        // .282 Gegenreview (area 1, no. 2): a fallback hunt that took the variable slot is the slot's notice: its site is no
        // free site, and the intro is checked against it as against every notice of the board
        const made = introSubstitute(s, content, need, { listings, answers: [...board.listings, ...(fallbackAnswer && typeof fallbackAnswer === 'object' && !slot ? [fallbackAnswer] : [])], check, ok, quotaHunts, beside: slot ? [slot] : [] });
        if (made) {
            if (made.replaces) listings.splice(listings.indexOf(made.replaces), 1, made.listing);
            else listings.push(made.listing);
            notes.push(`the engine's introductory hunt of the start board: "${made.listing.title}"${made.replaces ? ` in place of "${made.replaces.title}"` : ''} (S14)`);
        } else notes.push('the start board has no introductory hunt: no hunting site of this answer carries a weak level-1 individual under the board\'s checks (S14 limit)');
    }
    const all = slot ? [...listings, slot] : listings;
    if (profile && all.length === need.missing
        && need.missing + (need.have || []).length === (content.rules.guild.board?.size ?? 5)) {
        const retained = retainedListings(s, need);
        const error = boardQuotaError(s, content, need, quota, [...retained, ...all]);
        if (error) return { listings: null, refused, errors: [error], notes };
    }
    return { listings: all, refused, errors: [], notes };
}

function boardQuotaError(s, content, need, profile, all) {
    const count = kind => all.filter(l => boardFamily(s, content, l) === kind).length;
    if (['hunt', 'delivery', 'dungeon'].some(kind => count(kind) !== profile[kind]) || count('variable') !== (profile.variable || 0)) return `board requires ${profile.hunt} hunts, ${profile.delivery} deliveries and ${profile.dungeon} suitable Dungeon clearance${profile.variable ? ' and the variable contract' : ''}; include existing notices`;
    // .282 K3 (S14, ENT-377): in the open profile only the first board of a new campaign needs its introductory hunt
    // (the engine's own introductory hunt guarantees it, parseBoard introSubstitute; a board without one is no reason for a
    // second call: in the open profile its absence is a diagnosed limit, never a refused board)
    if (openDifficulty(content, need)) return null;
    if (need.rank === 'Novice' && !all.some(l => introHunt(s, content, l))) return INTRO_MISSING;
    if (progressive(content, need) && content.rules.guild.outdoor_boards[need.rank].legacy_required_levels.some(([lo, hi]) =>
        !all.some(l => boardFamily(s, content, l) === 'hunt' && l.level >= lo && l.level <= hi))) return 'F board needs voluntary mid-F (4-7) and upper-F (8-14) hunts as well as its introductory hunt; preserve the 4+1/5 family';
    return null;
}

function strictBoardObject(answer) {
    try { return JSON.parse(answer.trim().replace(/^```(?:json)?\s*([\s\S]*?)\s*```$/i, '$1')); }
    catch { return null; }
}

/** On the first draft only, retry the full validator locally for one independently known body plan. */
export function parseInitialBoard(answer, content, need, s, opts = {}) {
    // .282 K3 (S14): the engine's introductory hunt only on the board this first draft finally is (after its own body-plan
    // correction below), never in place of that correction
    const final = (text, parsed) => opts.intro ? parseBoard(text, content, need, s, opts) : parsed;
    const parsed = parseBoard(answer, content, need, s);
    if (parsed.refused?.length !== 1 || parsed.refused[0].why !== ANCHOR_CONFLICT ||
        parsed.listings?.length !== need.missing - 1 || parsed.errors.length) return final(answer, parsed);
    const board = strictBoardObject(answer);
    if (!Array.isArray(board?.listings) || board.listings.length !== need.missing) return final(answer, parsed);
    const slots = board.listings.filter(l => l.title === parsed.refused[0].title);
    if (slots.length !== 1) return final(answer, parsed);
    const listing = slots[0];
    const target = listing.objectives.find(o => o.verb === 'DEFEAT');
    // A body plan must be named by both head nouns. "Pike" in "pike-heron" cannot make a bird aquatic.
    const matches = speciesMatches(content, listing.habitat.species);
    const heads = kindHeads({what:listing.habitat.species});
    const targetHeads = kindHeads({what:target.what});
    const proof = matches.find(([alias]) => heads.includes(alias) && targetHeads.includes(alias));
    if (!proof) return final(answer, parsed);
    const anchor = proof[1];
    const evidence = [...matches, ...speciesMatches(content, target.what), ...speciesMatches(content, target.unit)];
    if (evidence.some(([, id]) => id !== anchor) || groundPopulations(s, need, target.where).some(p => sameSpecies(p.species, listing.habitat.species))) return final(answer, parsed);
    listing.habitat.anchor = anchor;
    const checked = parseBoard(JSON.stringify(board), content, need, s);
    return checked.listings?.length === need.missing && !checked.refused.length ? final(JSON.stringify(board), checked) : final(answer, parsed);
}

// Restrict the smaller second request to an independently invalid introductory habitat.
// Read the untouched wire objects; parseBoard normalizes its own parsed copy.
export function boardSlotRepair(answer, parsed, s, content, need) {
    if (!progressive(content, need) || need.profile !== COUNT_BOARD_PROFILE || need.missing !== 5 || need.have?.length ||
        parsed.listings?.length !== 4 || parsed.refused?.length !== 1 || parsed.errors.length) return null;
    const original = strictBoardObject(answer)?.listings;
    if (!Array.isArray(original) || original.length !== 5) return null;
    const {title, why} = parsed.refused[0];
    const index = original.findIndex(l => l.title === title);
    if (index < 0 || original.findLastIndex(l => l.title === title) !== index) return null;
    const l = original[index];
    if (!introHunt(s, content, l) || habitatWhy(s, content, need, l) !== why) return null;
    const profile = boardProfile(s, content, need);
    if (!profile || activeHuntConflict(s, content, l, need.branch) ||
        huntConflict(s, content, l, parsed.listings, need.branch) || boardQuotaError(s, content, need, profile, original)) return null;
    const isolated = parseBoard(JSON.stringify({listings:[l]}), content, need, s, { intro: false });
    if (isolated.refused?.[0]?.why !== why) return null;
    const retained = original.flatMap((item, i) => i === index ? [] : [{
        slot:i + 1, title:item.title, level:item.level, target:item.objectives.find(o => o.verb === 'DEFEAT'),
    }]);
    return { original, slot:index + 1, title, why, retained, guidance:boardRepairGuidance(answer, content, need, true, parsed.refused) };
}

/** .282 K3 (S14, ENT-377): the first board of a new campaign: no board was ever filed (a later board stays as it is). */
export function startBoard(s, need) {
    return !!s && need?.rank === 'Novice' && !!need.c && !Object.keys(s.guild?.boards || {}).length;
}
/**
 * .282 K3 (GPT-282-04, ENT-384): the engine's introductory hunt of a start board whose answer has none: one weak level-1
 * individual of an intro body plan (content: HP <= 35, ATK <= 10), at a hunting site of this answer's own hunts (its
 * place, a population there binding: only its own body plan, only at level 1), at the low end of the Guild's payout guide.
 * Every check of the board applies (check: habitat, conflicts with the other notices and his active hunts). In place of
 * that site's hunt; where the board is short of its hunts, beside them. null when none passes (the board then stays
 * refused by its quota, never filled with a contract that breaks a rule).
 */
function introSubstitute(s, content, need, { listings, answers, check, ok, quotaHunts, beside = [] }) {
    const guide = content.rules.guild.board?.payout_guide_gold?.[need.rank]?.[0] ?? 30;
    // the body plans of the content's weak level-1 individuals (rats and bones last: not the standard low-rank answer)
    const plans = introAnchors(content).map((id) => ({ id, species: String(content.anchors.get(id)?.name || id).split('/')[0].trim().toLowerCase() }))
        .sort((a, b) => (['rat', 'skeleton'].includes(a.id) ? 1 : 0) - (['rat', 'skeleton'].includes(b.id) ? 1 : 0));
    const hunts = listings.filter((l) => boardFamily(s, content, l) === 'hunt');
    const room = hunts.length < quotaHunts;
    const seen = new Set();
    // where the board has room, a site of this answer no notice of the board takes first; otherwise the board's own hunts
    const free = answers.filter((l) => l && Array.isArray(l.objectives) && !listings.includes(l));
    const siteOf = (l, mode) => ({ l: listings.includes(l) ? l : null, where: l.objectives.find((o) => o?.verb === 'DEFEAT')?.where, client: l.client, own: l.habitat?.anchor, mode });
    // replacing: the hunt of an intro kind first (the single wolf of a wolf pack's site), then the lowest level
    const intros = new Set(plans.map((x) => x.id));
    const order = [...hunts].sort((a, b) => (intros.has(b.habitat?.anchor) ? 1 : 0) - (intros.has(a.habitat?.anchor) ? 1 : 0) || a.level - b.level);
    const sites = [...(room ? free.map((l) => siteOf(l, 'add')) : []), ...(room ? hunts.map((l) => siteOf(l, 'add')) : []), ...order.map((l) => siteOf(l, 'replace'))]
        .filter((x) => typeof x.where === 'string' && x.where.trim() && !seen.has(`${x.mode}:${normText(x.where)}`) && seen.add(`${x.mode}:${normText(x.where)}`));
    for (const site of sites) {
        const replaces = site.mode === 'replace' ? site.l : null;
        if (site.mode === 'replace' && !replaces) continue;
        const there = groundPopulations(s, need, site.where);
        // the site's own kind first, where it is one of them
        for (const plan of [...plans.filter((x) => x.id === site.own), ...plans.filter((x) => x.id !== site.own)]) {
            // Arch-Paket 3: a population of this body plan in the ground's area is binding (its species, level 1 only)
            const known = there.find((p) => p.anchor === plan.id) || null;
            if (known && (known.levels[0] !== 1 || known.levels[1] !== 1)) continue;
            const species = known?.species || plan.species;
            const l = { title: `Cull one ${species} at ${site.where}`, client: String(site.client || 'the Guild').slice(0, 80), rank: need.rank, level: 1, qtype: 'minor', payout_gold: guide,
                task: `Cull one ${species} at ${site.where}.`, desired_end_state: `The ${species} at ${site.where} is defeated.`,
                objectives: [{ verb: 'DEFEAT', what: species, qty: 1, unit: null, where: site.where }], proof: [], habitat: { species, anchor: plan.id, min_level: 1, max_level: 1, life_stage: null } };
            normalizeListing(l);
            if (validate({ listings: [l] }, listingSchema(content)).length) continue;
            for (const o of l.objectives) if (o.delivery === null) delete o.delivery;
            // checked against the board without the hunt it replaces
            const at = replaces ? ok.indexOf(replaces) : -1;
            if (at >= 0) ok.splice(at, 1);
            const extra = beside.filter((x) => !ok.includes(x));
            ok.push(...extra);
            const why = check(l).why;
            ok.splice(ok.length - extra.length, extra.length);
            if (at >= 0) ok.splice(at, 0, replaces);
            if (!why && introHunt(s, content, l)) return { listing: l, replaces };
        }
    }
    return null;
}

function introHunt(s, content, l) {
    return l?.level === 1 && l.qtype === 'minor' && Array.isArray(l.objectives) &&
        l.objectives.some(o => o?.verb === 'DEFEAT' && o.qty === 1) && boardFamily(s, content, l) === 'hunt';
}

export function parseBoardSlot(answer, repair, content, need, s, opts = {}) {
    const value = strictBoardObject(answer);
    if (value?.slot !== repair.slot || Object.keys(value).length !== 2 || !value.listing)
        return { listings:null, errors:['wrong replacement envelope or slot'] };
    const all = repair.original.with(repair.slot - 1, value.listing);
    return parseBoard(JSON.stringify({listings:all}), content, need, s, opts);
}

const CULL_VERB = /^\s*(?:cull|thin)(?:\s+out)?\b/i;
/** A Dungeon listing that clears a level (it names one, and none of its kills has a number), titled as a cull? */
function clearanceListing(l, text) {
    return CULL_VERB.test(l.title || '') && /\blevel\s+\d+\b/.test(text) && !l.objectives.some((o) => KILL_WORK.has(o.verb) && Number(o.qty) > 0);
}

/** Does an objective name a Dungeon's guardian or boss by its own name ("the Glimmer Queen")? */
function namesBoss(what, name) {
    const n = normText(name || '').replace(/^the /, '');
    return !!n && normText(what || '').includes(n);
}

/**
 * Patch 8.1 (§10, live 21.10.2026 10:17: "Cull the Crystal Beetles" of Glimmerdeep asked 6 where one cycle holds 2 to
 * 4): how many of an objective's kind a Living Dungeon holds in one regular cycle at the least, by its encounters'
 * roles: its ordinary foes by their kind, a guardian or boss only where the objective names it. Null when the
 * listing's work is not in a Living Dungeon (or names no kill).
 */
function dungeonCull(s, content, root, o, levels) {
    if (!s || !root || !KILL_WORK.has(o.verb)) return null;
    const same = sameKinds(content);
    // Patch 8.3: the encounters as drawn for the cycle he meets, by the rule the engine counts their kills with
    return cullPopulation(s, content, root, (sl) => cullKind(content, o, { species: sl.species, anchor: sl.anchor, role: sl.role, title: sl.name }, same), { levels });
}

/**
 * Patch 8.3 (live 22.10.2026: the board asked 3 "restless skeletons" of a level whose cycle held 2 of them and 2 "risen
 * bones"; the count read the encounters' possible kinds, the tally the kind drawn): whether a creature counts for a
 * cull's DEFEAT objective, the one rule for the number the board asks (dungeonCull) and the kills the engine counts
 * (defeatTally). An ordinary foe by its kind (namesKind on the objective's words or unit, with content's same-kind
 * words; the young of a kind only where the objective names them); a Dungeon's guardian or boss only where the
 * objective names it by its own name (8.1 §10: "crystal beetles" is not the Glimmer Queen). Different kinds stay apart.
 */
function cullKind(content, o, { species, anchor, role = null, title = null, name = null }, same = sameKinds(content)) {
    if (role && role !== 'minion') return namesBoss(o.what, title);
    const young = namesYoung(content, `${o.what} ${o.unit || ''}`);
    return [o.what, o.unit].filter(Boolean).some((w) => namesKind(w, species || '', content.anchors.get(anchor), same))
        && (young || !namesYoung(content, `${species || ''} ${name || ''}`));
}
/** The levels a listing's text names ("level 2", "the first level"), or null for none. */
function levelsNamed(text) {
    const t = String(text || '').toLowerCase();
    const ns = [...new Set([...t.matchAll(/\blevel\s+(\d+)\b/g)].map((m) => Number(m[1])).concat([...t.matchAll(/\b(first|second|third|fourth|fifth|sixth)\s+(?:level|floor)\b/g)].map((m) => ORDINAL[m[1]])))];
    return ns.length ? ns : null;
}
const listingText = (l) => [l.title, l.task, l.desired_end_state, ...l.objectives.map((o) => `${o.what} ${o.where || ''}`)].join(' \n ').toLowerCase();

/**
 * Patch 8: a cull's number. A hunt the generator wrote without one (live 21.10.2026: "bog striders nesting in the weir
 * stakes", qty null) gets one from the engine, fixed now and shown on the board: one for a single named beast, else
 * three to five by the listing itself; a contract to clear a Dungeon's level counts no number (its level does).
 */
function cullNumbers(s, content, l, need) {
    const objectives = huntObjectives(l, content);
    if (!need.c || !isHunt(l, content) || clearTarget(s, { objectives })) return objectives;
    // its kills are what the engine counts (DEFEAT): an ATTACK of the notice is the same work
    return objectives.map((o) => {
        if (!KILL_WORK.has(o.verb)) return o;
        // Patch 8.1 (§10): in a Living Dungeon never more than one regular cycle holds of them at the least
        const most = l.dungeon ? dungeonCull(s, content, l.dungeon, o, levelsNamed(listingText(l))) : null;
        const fit = (n) => (most ? Math.min(n, most) : n);
        if (Number.isInteger(o.qty) && o.qty > 0) return { ...o, verb: 'DEFEAT', qty: fit(o.qty) };
        const words = normText(o.what || '').split(' ');
        const cut = words.findIndex((w) => RELATION.has(w));
        const before = cut > 0 ? words.slice(0, cut) : words;
        const plural = before.some((w) => w.length > 3 && /[^s]s$/.test(w));
        return { ...o, verb: 'DEFEAT', qty: fit(plural ? 3 + (parseInt(hash32(`${l.title}|${o.what}`), 16) % 3) : 1) };
    });
}

/**
 * Patch 8.3 (live 22.10.2026: "Skeletons in the Burial Galleries (3)", its desired end state "Level 1 of the Old Crown
 * Catacombs is cleared of restless skeletons …"): a numeric cull in a Living Dungeon is done by its count (the board
 * shows "(2)", the HUD "0/2 defeated", the turn-in counts the kills), so its desired end state, what the narrator and
 * the extractor are told the contract wants, says that count, never a cleared level: a clearance has no number
 * (clearTarget) and keeps its own words. Whether it allows driving them off stays as the generator wrote it (drivesOff
 * reads this text); the purpose stays in the task. Any other contract keeps its end state.
 */
function cullEndState(s, content, q) {
    const kills = (q.objectives || []).filter((o) => o.verb === 'DEFEAT' && Number.isInteger(o.qty) && o.qty > 0);
    if (q.clear || !q.dungeon || !kills.length) return q.desired_end_state;
    // Patch 8.4 (review of 8.3): mixed or guarding work keeps the generator's end state, its other outcomes in it; only
    // the count of its kills follows the engine's number where the text names it plainly (countText)
    if (!pureCull(q, content)) return countText(q.desired_end_state, kills).text;
    const name = s.places[q.dungeon]?.name || q.dungeon;
    const where = Number.isInteger(q.floor) ? `level ${q.floor} of ${name}` : name;
    const how = drivesOff(content, q) ? 'defeated or driven off' : 'defeated';
    return `${kills.map((o) => `${o.qty} ${o.what}`).join(' and ')} of ${where} ${how} (a cull: done at that count, whatever else is left on the level)`;
}

/** Patch 8.4: a pure cull's work is its kills and reaching them (GO, FIND); guarding (DEFEND) or other work besides is more. */
const pureCull = (q, content) => isHunt(q, content) && (q.objectives || []).filter((o) => !confirmsOnly(o)).every((o) => KILL_WORK.has(o.verb) || o.verb === 'GO' || o.verb === 'FIND');

// Patch 8.4: how a notice says a count ("at least six", "6", "half a dozen"): a number and the words that only qualify it
const COUNT_WORDS = ['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
const COUNT_PHRASE = `(?:(?:at least|no fewer than|no less than|up to|some|about|around|roughly)\\s+)?(?:\\d+|${COUNT_WORDS.join('|')}|half a dozen|a dozen|a pair of|a couple of)`;
const escapeRe = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
/** The forms a DEFEAT objective names its kind by: the head word of its what (before a relation word) and its unit. */
function kindHeads(o) {
    const words = normText(o.what || '').split(' ').filter(Boolean);
    const cut = words.findIndex((w) => RELATION.has(w));
    const head = (cut > 0 ? words.slice(0, cut) : words).at(-1);
    return [...new Set([head, normText(o.unit || '').split(' ').at(-1)].filter((w) => w && w.length > 2).flatMap(wordForms).filter((w) => w.length > 2))];
}

/**
 * Patch 8.4 (live 22.10.2026 03:42: "Cull the Crystal Beetles of the Outer Grottos (4)", its task "Cull at least six
 * crystal beetles in the outer galleries of Glimmerdeep Grotto, level 1, …"): a text's own mention of a cull's count
 * follows the engine's number. Only a count that stands right before the objective's own kind word ("six crystal
 * beetles", "at least 6 beetles") is the cull's; other numbers ("level 1", "two wool carts") are left alone. Each kind
 * must be named once with a count: none leaves the text as it is (nothing to contradict), more than one is ambiguous.
 * @returns {{text: string, ambiguous: boolean}}
 */
function countText(text, kills) {
    if (!text) return { text, ambiguous: false };
    let out = String(text);
    let ambiguous = false;
    for (const o of kills) {
        const heads = kindHeads(o);
        if (!heads.length) continue;
        const re = new RegExp(`\\b(${COUNT_PHRASE})((?:\\s+[a-z'-]+){0,3}?\\s+(?:${heads.map(escapeRe).join('|')})(?:es|s)?)\\b`, 'gi');
        const hits = [...out.matchAll(re)];
        if (hits.length > 1) ambiguous = true;
        if (hits.length !== 1) continue;
        const [whole, count, rest] = hits[0];
        const digits = /\d/.test(count);
        let n = digits ? String(o.qty) : (COUNT_WORDS[o.qty - 1] || String(o.qty));
        if (/^[A-Z]/.test(count)) n = n[0].toUpperCase() + n.slice(1);
        out = out.slice(0, hits[0].index) + n + rest + out.slice(hits[0].index + whole.length);
    }
    return { text: out, ambiguous };
}

/**
 * Patch 8.4: a pure cull in a Living Dungeon says its count in its task as its objective and end state do: the notice's
 * own count follows the engine's (countText); where it names the kind with a count more than once, the task is the
 * engine's plain one (what, count, where), never a guess at which number is the cull's. Other contracts keep their task.
 */
function cullTask(s, content, q) {
    const kills = (q.objectives || []).filter((o) => o.verb === 'DEFEAT' && Number.isInteger(o.qty) && o.qty > 0);
    if (q.clear || !q.dungeon || !kills.length || !q.task || !pureCull(q, content)) return q.task;
    const r = countText(q.task, kills);
    if (!r.ambiguous) return r.text;
    const name = s.places[q.dungeon]?.name || q.dungeon;
    return `Cull ${kills.map((o) => `${o.qty} ${o.what}`).join(' and ')} on ${Number.isInteger(q.floor) ? `level ${q.floor} of ${name}` : name}.`;
}

/**
 * .281 Etappe 12 Teil B (D1a; Fachplan D §3.1, §4, §5.4): book the variable slot's contract v2 on the existing contract
 * object: checked again against the state it is booked in (variableListingWhy), its sites and anchors established or
 * reused (contract_terms.js bookTerms: place.created, anchor.established before the contract that refers to them), its
 * level and type by the established danger (noted in its audit), its amounts fixed (settle). Returns whether it was booked.
 */
function bookVariable(s, content, need, listing, id, emit, guide) {
    // the generator's slot as it was checked (parseBoard marks it terms_v 2; a fixture may carry an id)
    const { terms_v: _v, id: _id, ...l } = listing;
    const r = variableListingWhy(s, content, need, l, boardProfile(s, content, need));
    if (r.why) { emit({ t: 'board.failed', d: { branch: need.branch, rank: need.rank, error: `variable contract "${String(l.title).slice(0, 60)}" not booked: ${r.why}` } }); return false; }
    const terms = bookTerms(s, content, need, l, r.plan, id, emit);
    const audit = [...r.plan.audit, ...(guide && (l.payout_gold < guide[0] || l.payout_gold > guide[1]) ? [`payout ${l.payout_gold} gold outside the guide ${guide[0]}–${guide[1]} gold`] : [])];
    const quest = {
        id, title: String(l.title).slice(0, 80), kind: 'guild_contract', client: String(l.client || '').slice(0, 80) || null, giver: null,
        rank: need.rank, level: r.plan.level, qtype: r.plan.qtype, payout_gold: l.payout_gold, reward: `${l.payout_gold} gold`,
        task: l.task ? String(l.task).slice(0, 240) : null, desired_end_state: String(l.desired_end_state).slice(0, 240), ...terms, proof: [],
        source: { board: hallOfSettlement(s, need.branch) || `${need.branch}.guild_hall`, branch: need.branch, listed: { turn: s.turn, minute: s.clock.minute, day: need.day }, profile: VARIABLE_BOARD_PROFILE },
        schedule: { starts_at: null, deadline: null }, status: 'listed', taker: null, history: [{ turn: s.turn, minute: s.clock.minute, status: 'listed' }],
        details: [], notes: [], ...(audit.length ? { audit } : {}),
    };
    emit({ t: 'quest.created', d: { quest } });
    return true;
}

/** Book validated listings: quest.created (listed) for each, and the board. The payout is fixed from here on. */
export function bookBoard(s, content, need, listings, emit) {
    const ids = [];
    const booked = new Map(); // Arch-Paket 3: the places this booking created or gave a population, as it leaves them
    const guide = content.rules.guild.board?.payout_guide_gold?.[need.rank];
    for (const l of listings) {
        // the generator never names ids (its schema has none); a fixture's own id (tests) is kept when it is free
        let id = typeof l.id === 'string' && /^quest\.[a-z0-9_]+$/.test(l.id) && !s.quests[l.id] ? l.id : `quest.${slug(l.title) || 'contract'}`;
        for (let n = 2; s.quests[id] || ids.includes(id); n++) id = `quest.${slug(l.title) || 'contract'}_${n}`;
        if (isV2(l)) {
            if (bookVariable(s, content, need, l, id, emit, guide)) ids.push(id);
            continue;
        }
        const quest = {
            id, title: String(l.title).slice(0, 80), kind: 'guild_contract', client: String(l.client || '').slice(0, 80) || null, giver: null,
            rank: need.rank, level: l.level, qtype: l.qtype, payout_gold: l.payout_gold, reward: `${l.payout_gold} gold`,
            task: l.task ? String(l.task).slice(0, 240) : null, desired_end_state: l.desired_end_state, objectives: cullNumbers(s, content, l, need).map((o, i) => ({ id: `o${i + 1}`, ...o, status: 'open' })),
            proof: l.proof.map((p, i) => ({ id: `p${i + 1}`, ...p, consume: p.kind === 'object' ? p.consume !== false : undefined })),
            source: { board: hallOfSettlement(s, need.branch) || `${need.branch}.guild_hall`, branch: need.branch, listed: { turn: s.turn, minute: s.clock.minute, day: need.day } },
            schedule: { starts_at: null, deadline: null }, status: 'listed', taker: null, history: [{ turn: s.turn, minute: s.clock.minute, status: 'listed' }],
            details: [], notes: [], ...(guide && (l.payout_gold < guide[0] || l.payout_gold > guide[1]) ? { audit: [`payout ${l.payout_gold} gold outside the guide ${guide[0]}–${guide[1]} gold`] } : {}),
        };
        if (progressive(content, need) && l.habitat) {
            const h = l.habitat;
            const where = l.objectives.find(o => o.verb === 'DEFEAT').where.trim();
            // Arch-Paket 3 (§13.4.5): the hunting ground is an area (huntGround: an existing place and its area, a site of
            // the town in its Umland, or a named landscape of its own); the population hangs on the area, one per species
            const ground = huntGround(s, need, where);
            const population = { anchor: h.anchor, species: h.species.trim(), levels: [h.min_level, h.max_level] };
            // the notice was validated against this land (habitatWhy); a ground it no longer resolves books no hunt. The
            // places of this booking are read as it leaves them (booked: its events may be applied after the whole board)
            const fresh = ground.fresh && !booked.has(ground.fresh.id) ? ground.fresh : null;
            if (!ground.why) {
                if (fresh) {
                    // .281 Etappe 12 (Dungeonreview R1; ENT-351, GPT-DQ-06): the hunting ground is the world's from its
                    // publication, not his knowledge: it becomes known by the Guild's written notice when a reading is confirmed
                    // (board.shown with known.js boardPlaceEvents, in event order), or by a legitimate report
                    const place = { id: fresh.id, name: where, kind: fresh.kind, parent: fresh.parent, realm: realmOf(s, need.branch), tags: [], known: 'unknown', reports: [], by: 'guild', created: { turn: s.turn, minute: s.clock.minute } };
                    emit({ t: 'place.created', d: { place } });
                    booked.set(place.id, place);
                }
                if (ground.become && (booked.get(ground.area) || s.places[ground.area]).kind !== ground.become) {
                    emit({ t: 'place.updated', d: { id: ground.area, set: { kind: ground.become } } });
                    booked.set(ground.area, { ...(booked.get(ground.area) || s.places[ground.area]), kind: ground.become });
                }
                const area = booked.get(ground.area) || s.places[ground.area];
                const known = area ? populationFor({ ...s, places: { ...s.places, [ground.area]: area } }, ground.area, population.species) : null;
                if (!known && area) {
                    const populations = [...(area.populations || []), population];
                    emit({ t: 'place.updated', d: { id: ground.area, set: { populations } } });
                    booked.set(ground.area, { ...area, populations });
                }
                const pop = known || population;
                // Package C (.132): the age the hunt allows, fixed at publication as the generator stated it (habitatWhy
                // checked it against the objective): a hunt of the young only when stated, else of the grown animals
                quest.hunt = { at: ground.at, area: ground.area, species: pop.species, anchor: pop.anchor, age: h.life_stage === 'young' ? 'young' : 'adult', levels: [...pop.levels] };
            }
        }
        // Patch 8: a level of a Dungeon to clear, booked with the contract (src/v4/living.js)
        const clear = need.c ? clearTarget(s, quest) : null;
        if (clear) {
            quest.clear = clear;
            // .281 Etappe 6 (E1-W3, W3-a; ENT-169; Fachplan E §D1 with Fachplan D §5.4's rule): the quest level of a new
            // contract to clear a level is the level's reference, a point (the lower bound of its fixed boss span), with
            // its fixed type; a number of the generator's outside it is set to it and noted in the audit, so the same
            // level gives the same quest XP. The payout stays the generator's within the guide (audit as before); a hunt
            // and a contract already booked keep their own
            const ref = clearReference(s, content, clear);
            if (ref && (ref.level !== quest.level || ref.qtype !== quest.qtype)) {
                quest.audit = [...(quest.audit || []), `quest level ${quest.level} ${quest.qtype} set to the level's clearance reference ${ref.level} ${ref.qtype}`];
                Object.assign(quest, { level: ref.level, qtype: ref.qtype });
            }
        }
        // Patch 8.1 (§3): the Dungeon its work lies in, a stable reference (its gate's waiver and its count read it)
        const where = need.c ? clear?.dungeon || l.dungeon || null : null;
        if (where) {
            quest.dungeon = where;
            const floors = clear ? [clear.floor] : levelsNamed(listingText(l));
            if (floors?.length === 1) quest.floor = floors[0];
            quest.desired_end_state = cullEndState(s, content, quest);
            quest.task = cullTask(s, content, quest);
        }
        if (counted(need.profile) && !clear && quest.objectives.length === 1
            && quest.objectives[0].verb === 'DEFEAT' && Number.isInteger(quest.objectives[0].qty)) {
            quest.count_rule = 'killed';
            quest.source.profile = COUNT_BOARD_PROFILE;
            const o = quest.objectives[0];
            quest.task = `Kill ${o.qty} ${o.what} at ${o.where}. Only engine-recorded kills of this population count. Return to the Guild to claim payment.`;
            quest.desired_end_state = `${o.qty} ${o.what} killed at ${o.where}.`;
        }
        emit({ t: 'quest.created', d: { quest } });
        ids.push(id);
    }
    const key = boardKey(need.branch, need.rank);
    const before = (s.guild.boards[key]?.listings || []).filter((id) => s.quests[id]?.status === 'listed');
    emit({ t: 'board.refreshed', d: { key, branch: need.branch, rank: need.rank, day: need.day, listings: [...before, ...ids] } });
    return ids;
}

/**
 * .287 (QUEST-06, ENT-351): the day's new board goes up at its hall – the notices of an earlier day nobody took come down
 * (expired: remembered, no longer to be taken), the new ones are filed (bookBoard). World stock only: nobody has read them
 * (board.shown and the knowledge of their places are the reading's). The one way a board is posted, at a reading
 * (commands.js board.read) or on the way to its hall (runtime.js arrivalBoard). expire: false keeps the V3 path's own.
 */
export function postBoard(s, content, gen, emit, { expire = true } = {}) {
    if (expire) listingsGone(s, listingsOf(s, gen.branch, gen.rank).filter((x) => !listedToday(s, x)).map((q) => q.id), 'expired', 'board', emit, { refile: false });
    return bookBoard(s, content, gen, gen.listings, emit);
}

/**
 * .281 (ENT-344, Kanon §6, Dungeonreview V4): the one way a listed Guild offer leaves its board, always with its reason.
 * why: 'expired' (the day's turnover: the first reading of a later day takes down what nobody took), 'taken_by_other'
 * (a story's established world event on a later day, or the old board rate of path A/B) or 'withdrawn' (the Guild takes
 * it back, as the story establishes); by: who decided it ('board' the engine's day, 'world' the story). Each listing
 * gets its status with both, and every board that lists it no longer does (board.refreshed), unless the caller files
 * that board itself right after (refile: false: the new day's board, the old rate's day). A clear by others is no
 * reason (ENT-344): until .280 it took a listed offer for that level off (taken_by_other, without its board) and failed
 * an active contract. Taking a listing is not this (acceptContract: it becomes his contract). Returns the ids gone.
 */
export const GONE_WHY = ['expired', 'taken_by_other', 'withdrawn'];
export function listingsGone(s, ids, why, by, emit, { refile = true } = {}) {
    if (!GONE_WHY.includes(why) || !['board', 'world'].includes(by)) throw new Error(`a listing leaves its board only for a reason: ${why} by ${by}`);
    const gone = ids.filter((id) => s.quests[id]?.status === 'listed');
    for (const id of gone) emit({ t: 'quest.status', d: { id, from: 'listed', to: why, by } });
    if (refile) for (const [key, b] of Object.entries(s.guild.boards || {})) {
        if (b.listings.some((id) => gone.includes(id))) emit({ t: 'board.refreshed', d: { key, ...b, listings: b.listings.filter((id) => !gone.includes(id)) } });
    }
    return gone;
}

/**
 * Other adventurers take work (plan §6.4, D9; PROPOSED rate): on the first look at a board on a later day, each listing
 * listed on an earlier day is gone with the configured chance, drawn with the engine's dice.
 */
export function takenByOthers(s, content, branch, rank, dice, emit) {
    const pct = content.rules.guild.board?.taken_by_others_pct_per_day ?? 0;
    const key = boardKey(branch, rank);
    const b = s.guild.boards[key];
    const day = today(s);
    if (!b || !pct || b.day >= day) return [];
    const gone = [];
    for (const q of listingsOf(s, branch, rank)) {
        const days = day - (q.source?.listed?.day ?? b.day);
        let taken = false;
        for (let i = 0; i < days && !taken; i++) taken = dice.d100(`board ${q.id}`) <= pct;
        // .281 (V4): through the one way, at its draw as before; its board is filed below for the new day
        if (taken) gone.push(...listingsGone(s, [q.id], 'taken_by_other', 'board', emit, { refile: false }));
    }
    emit({ t: 'board.refreshed', d: { key, branch, rank, day, listings: b.listings.filter((id) => !gone.includes(id) && s.quests[id]?.status === 'listed') } });
    return gone;
}

// ------------------------------------------------------------------------------------------------ promotion
/** Promotion eligibility, derived, never stored (plan §6.4, UID 65). */
export function promotion(s, content) {
    const m = membership(s);
    if (!m) return { eligible: false, reason: 'not a Guild member' };
    const ranks = ranksOf(content);
    const next = ranks[ranks.indexOf(m.rank) + 1];
    if (!next) return { eligible: false, reason: `${m.rank} is the highest rank` };
    const need = content.rules.guild.promotion_contracts ?? 5;
    // .281 Etappe 12 Teil C (D1a; Fachplan D §8.7 N14, T11): only a full result counts; a partial settlement (T1) is no
    // contract for promotion; contracts without a result (before contract v2) count as before
    const done = contracts(s).filter((q) => q.status === 'completed' && (q.result ?? 'full') === 'full' && q.rank === m.rank).length;
    const power = rankOf(s.entities.pc.sheet.level, content);
    const min = content.rules.guild.rank_power?.[next];
    const powerOk = !min || rankIndex(power, content) >= rankIndex(min, content);
    const text = `Guild Rank ${m.rank} · ${done}/${need} ${m.rank} contracts · Power Rank ${power}${min ? ` (${next} needs ${min})` : ''}`;
    if (done < need) return { eligible: false, next, reason: `${done}/${need} ${m.rank} contracts completed`, text };
    if (!powerOk) return { eligible: false, next, reason: `Power Rank ${power}; ${next} needs ${min}`, text };
    return { eligible: true, next, text };
}

export const hallName = (s, id) => placeName(s, id);
