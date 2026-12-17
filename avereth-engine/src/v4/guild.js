// Runtime V4: the Adventurers' Guild as engine procedure (docs/RUNTIME_V4_PLAN.md §6.3, §6.4). Everything here is
// engine_resolution in the authority matrix (src/v4/firewall.js): the registration and its canon fee, the plate, the
// board and its listings (planned and booked locally before the narrator describes them), the
// acceptance with its contract slip, the turn-in with the proof check, the payout, Quest XP, the contract count and
// the promotion. The narrator only tells what the engine booked; the extractor's deltas cannot change any of it.
import { coinMove } from './cash.js';
import { rulesetOf as deliveryRuleset, speciesAnchor, speciesMatches } from '../content.js';
import { deliveryStatus, confirmsOnly, nonphysicalDelivery, deliveryWhere, genericRecipient } from './delivery.js';
import { nearDungeons, dungeonText, rankText, guildRecord, trueDungeonOf } from './dungeon.js';
import { clearOf, clearDone, clearTarget, clearReference, cullPopulation, slotNameOf, floorAt, sinceTaken } from './living.js';
import { O, S, I, E, A, N, validate } from './schema.js';
import { extractJsonObject } from './json.js';
import { setFactEvents, perceivers, knows, truth, currentFacts, entityLabel, PC_FULL_NAME_FACT, PC_NAME_FACT } from '../knowledge.js';
import { formatGold } from '../economy.js';
import { settleQuest, openOf } from '../party_rewards.js';
import { awardXp, questXp, splitPool } from '../progression.js';
import { lifeStageOf, isArea, habitatOf, populationsOf, populationFor, popKey } from './population.js';
import { rankOf, rankIndex } from '../derived.js';
import { slug, normText, hash32, formatClock } from '../util.js';
import { itemProfile, pieceReturn } from './items.js';
import { placeLabel, placeWords } from './place_book.js';
import { hallOf, hallOfSettlement, settlementOf, realmOf, heldBy, membership, listingsOf, listedToday, boardKey, today, contracts, supportedRanks, placeName, validEncounterLevels, namesKind, namesPeople, peopleNamed, sameKinds, namesYoung, sameSpecies, OUTCOME_NOTE, progressKey, umlandOf, lineage, kindOf, familyOf, sameFamily } from './domain.js';
import { isV2 } from './contract_terms.js';
import { contractKeys, contractId, bookOffer } from './quests/core.js';
import { goalState, perfBase, windowEnd } from './objectives.js';
import { blockOf, suppliesFor } from './quests/blocks.js';
import { SITE, anchorsHere, wornByPc } from './anchors.js';
import { KNOWN, boardPlaceEvents } from './known.js';

export const REGISTRATION_OFFER = 'offer.registration';
export const PLATE_ID = 'obj.guild_plate';
// Questarchitektur (research 09_FACHPLAN_QUESTARCHITEKTUR): the board is the engine's (src/v4/quests): no generator,
// no prompt, no repair. BOARD_VERSION names the engine board in a turn's record.
export const BOARD_VERSION = 'board-engine-1';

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

/**
 * Questarchitektur (research 09 §4.2): one active contract of his per identity it binds – the population of an area, a
 * Dungeon level (its clearance and its head are one matter), a thing to recover (quests/core.js contractKeys, the same
 * keys the board checks). A site is no exclusive goal (N7: overlapping arrivals are allowed). Existing active contracts
 * are never revoked. Returns {other, why} or null.
 */
export function activeConflict(s, q) {
    if (q?.kind !== 'guild_contract') return null;
    const mine = contractKeys(s, q).filter((k) => !k.startsWith('site:'));
    if (!mine.length) return null;
    for (const other of contracts(s)) {
        if (other.id === q.id || other.status !== 'active' || (other.taker || 'pc') !== 'pc') continue;
        const key = contractKeys(s, other).find((k) => mine.includes(k));
        if (!key) continue;
        const kind = key.split(':')[0];
        const why = kind === 'population' ? `the active hunt ${other.id} for these counted targets` : kind === 'clear' || kind === 'target'
            ? `the active contract ${other.id} for this Dungeon and level` : `the active contract ${other.id} for the same thing`;
        return { other, why };
    }
    return null;
}

/** Accept a listed contract at its hall: active, the clerk logs it, Alaric receives its contract slip. */
export function acceptContract(s, content, q, emit, { step } = {}) {
    if (isV2(q) && q.status !== 'listed') return { ok: false, reason: 'This notice is no longer listed.' };
    // the board's own check of the identities a contract binds (research 09 §4.2), at the desk again
    const conflict = activeConflict(s, q);
    if (conflict) return { ok: false, reason: `he already holds ${conflict.why}` };
    // .282 K3 (GPT-281-E12-02): the thing of a listed contract v2, handed to the Guild or gone for good since it was
    // listed, cannot be recovered: the listing is withdrawn (the one way a listing leaves its board), nothing is taken
    if (isV2(q) && q.status === 'listed') {
        for (const o of q.objectives || []) {
            const why = blockOf(o.block)?.acceptWhy?.(s, content, q, o);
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
    // a flight counts only where the contract says so (count_rule killed_or_fled); the engine's hunts count kills (research 09 §8)
    const fled = q.count_rule === 'killed_or_fled' ? beings.filter((e) => status(e)?.o !== 'dead' && e.fled && (e.fled.turn ?? 0) >= since) : [];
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
    const count = (q) => q.count_rule === 'killed_or_fled';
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
 * What a contract's goal is, as the board, the catalog and the HUD show it (research 09 §7): each objective, once taken
 * with its state – a hunt with its number, the engine's count and its rule; a level to clear with his clear; a head, a
 * site, a thing done or open – and the partial tier. A level cleared this cycle says so where the contract is offered
 * (User30 .289 B6). '' for a contract that is no contract v2.
 */
export function goalText(s, content, q, { board = false, danger = false } = {}) {
    if (!isV2(q)) return '';
    const g = q.status === 'active' && !board ? goalState(s, content, q) : null;
    const st = g?.objectives || null;
    const conflict = q.status === 'listed' ? activeConflict(s, q) : null;
    const taken = conflict ? ` — ALREADY ACTIVE: he holds ${conflict.why}; cannot take a second one` : '';
    const part = q.tiers?.partial ? ` (part: ${q.tiers.partial.name}${g?.partial && !g.ready ? ` ✓ reached — settles for ${q.settle?.partial?.pay_gold ?? 0} gold if he chooses` : ''})` : '';
    // each objective's line by its block (quests/blocks.js desk), else its goal line and done / open
    const line = (o) => {
        const base = objectiveLine(o, q);
        const own = blockOf(o.block)?.desk?.({ s, content, q, o, base, st: st ? st[o.id] || {} : null, danger });
        return `${own ?? (st ? `${base}: ${st[o.id]?.met ? 'done ✓' : st[o.id]?.impossible ? 'no longer possible' : 'open'}` : base)}${windowText(q, o)}`;
    };
    // the engine's goal met: READY until the turn-in (the HUD line; Questarchitektur: every hunt is a contract v2)
    return ` — ${(q.objectives || []).map(line).join('; ')}${part}${taken}${g?.ready ? ' · READY for turn-in' : ''}`;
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
/** An objective's time window in words: on the notice its length, once taken its end (objectives.js). */
function windowText(q, o) {
    if (!o.window) return '';
    const end = windowEnd(q, o);
    const span = o.window.end >= 120 && o.window.end % 60 === 0 ? `${o.window.end / 60} hours` : `${o.window.end} minutes`;
    if (o.window.judge === 'hold') return end === null ? ` · continuously for ${span} after he takes it` : ` · continuously until ${formatClock(end)}`;
    if (end === null) return o.window.judge === 'at' ? ` · to hold for ${span} after he takes it` : ` · within ${span} of taking it`;
    return o.window.judge === 'at' ? ` · held until ${formatClock(end)}` : ` · by ${formatClock(end)}`;
}
const objectiveLine = (o, q = null) => blockOf(o.block)?.line(o, q) ?? `${o.block} ${o.what || 'the objective'}`;
export function objectiveText(q) {
    const objectives = q?.objectives || [];
    if (!objectives.length) return 'the stated objective';
    if (isV2(q)) return objectives.map((o) => objectiveLine(o, q) + windowText(q, o)).join('; ');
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
export function headOf(what) {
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
        const things = (q.objectives || []).filter((o) => blockOf(o.block)?.handover).map((o) => o.what);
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
    return blockOf(o.block)?.progress?.(s, content, q, o, st) ?? (st?.met ? 'done' : 'open');
}
/** The objects the Guild takes for these objectives at a turn-in (quests/blocks.js handover). */
const handedOver = (q, g, ids = null) => (q.objectives || []).filter((o) => !ids || ids.includes(o.id))
    .flatMap((o) => blockOf(o.block)?.handover?.(g.objectives[o.id]) || []).map((id) => typeof id === 'string' ? { id, qty: 1 } : id);
/**
 * AP-02 (.300, Ivo I348): whether the desk's hand-over of this contract v2 takes this thing of his: the evidence of an
 * objective that hands over (its RECOVER thing, its SUPPLY units), or a unit of the goods its SUPPLY asks for (counted or
 * not yet). Read from the state only.
 */
export function deskTakes(s, content, q, id) {
    const o = s.objects[id];
    if (!o || !isV2(q) || q.status !== 'active') return false;
    return handedOver(q, goalState(s, content, q)).some((x) => x.id === id)
        || (q.objectives || []).some((ob) => ob.block === 'SUPPLY' && suppliesFor(s, content, ob, o));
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
        return { ok: true, mode: 'v2_full', reason: null, consume: handedOver(q, g, g.full), perf: g.perf };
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
    const taken = (ids) => handedOver(q, g, ids);
    if (g.ready) {
        const alt = g.full;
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
        emit(coinMove(s, { id: 'pc', delta: pay, why: `Guild payout: ${q.title}`, base: sheet.gold }));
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
    return { ok: true, pay, xp, transfers, ready: !!q.ready, verification: q.ready_note || null, handed: check.consume.map((x) => (typeof x === 'object' ? x.id : x)), ...(v2 ? { result: check.result, tier: check.tier } : {}) };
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

const ORDINAL = { first: 1, second: 2, third: 3, fourth: 4, fifth: 5, sixth: 6 };
/** Does an objective name a Dungeon's guardian or boss by its own name ("the Glimmer Queen")? */
function namesBoss(what, name) {
    const n = normText(name || '').replace(/^the /, '');
    return !!n && normText(what || '').includes(n);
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

/**
 * Questarchitektur (research 09 §4): book the board's new notices – the offers the engine chose (src/v4/quests planBoard),
 * each a contract v2 with its places, population and anchors (quests/core.js bookOffer) – and file the board with the
 * notices that still hang today. No model is asked; nothing of a notice is read again from a text.
 */
export function bookBoard(s, content, need, offers, emit) {
    const ids = [];
    const booked = new Map(); // the places this booking made or changed, as it leaves them
    for (const o of offers || []) {
        const id = contractId(s, o.frame?.title, ids);
        const r = bookOffer(s, content, need, o, id, emit, booked);
        if (!r.error) ids.push(id);
    }
    const key = boardKey(need.branch, need.rank);
    const before = (s.guild.boards[key]?.listings || []).filter((id) => s.quests[id] && listedToday(s, s.quests[id]));
    emit({ t: 'board.refreshed', d: { key, branch: need.branch, rank: need.rank, day: need.day, listings: [...before, ...ids] } });
    return ids;
}

/**
 * The board of the day goes up at its hall (research 09 §4.4): the notices whose time is over come down (expired:
 * remembered, no longer to be taken; rules guild.board.hold_days), the new ones fill the gaps (bookBoard). World stock
 * only: nobody has read them (board.shown and the knowledge of their places are the reading's). The one way a board is
 * posted, at a reading (commands.js board.read) or on the way to its hall (runtime.js arrivalBoard).
 */
export function postBoard(s, content, board, emit) {
    listingsGone(s, listingsOf(s, board.branch, board.rank).filter((x) => !listedToday(s, x)).map((q) => q.id), 'expired', 'board', emit, { refile: false });
    return bookBoard(s, content, board, board.offers, emit);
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

/**
 * AP-11 (II-B Ivo I221: "Two clean contracts will get you registered Proven"): the engine's condition of his next Guild
 * rank as one line for the narrator, when he asks about his rank (context.js). The same reading as promotion(); null
 * without a membership.
 */
export function promotionLine(s, content) {
    const m = membership(s);
    if (!m) return null;
    const p = promotion(s, content);
    if (!p.next) return `GUILD RANK (the engine's) — ${m.rank} is the highest rank of the Guild.`;
    const need = content.rules.guild.promotion_contracts ?? 5;
    const done = contracts(s).filter((q) => q.status === 'completed' && (q.result ?? 'full') === 'full' && q.rank === m.rank).length;
    const level = s.entities.pc.sheet.level;
    const power = rankOf(level, content);
    const min = content.rules.guild.rank_power?.[p.next];
    const from = min ? Array.from({ length: 120 }, (_, i) => i + 1).find((l) => rankIndex(rankOf(l, content), content) >= rankIndex(min, content)) : null;
    const strength = min ? ` and Power Rank ${min} (he is ${power} at level ${level}${from ? `; ${min} from level ${from}` : ''})` : '';
    return `GUILD RANK (the engine's) — from ${m.rank} to ${p.next}: ${need} full ${m.rank} contracts completed (he has ${done}; a partial settlement counts for none)${strength}. ${p.eligible ? 'He meets it: the promotion is his at a Guild desk.' : 'He does not meet it yet.'} Only the engine promotes, at a Guild desk; the story names no other condition, number or shortcut.`;
}

export const hallName = (s, id) => placeName(s, id);
