// Runtime V4: the domains the engine owns (docs/RUNTIME_V4_PLAN.md §6): the place tree, objects, offers, the quest
// aggregate, the Guild and the open decisions. This module holds their reducers (state.js applyEvent hands every V4
// event here) and the queries the command handlers, the world applier, the catalog and the views share.
//
// The model follows the P0/S3 prototype (tools/p0/s3_prototype.mjs), which replayed the V12 gold 36/36; here it is an
// event-sourced part of the product state: every change is an event on a chat message, the state is their fold.
//
//   places     id -> {id, name, kind, sub, parent, realm, tags[], by}      kind: realm|region|wilderness|settlement|
//                                                                       district|site|interior; seeded Guild halls are engine
//                                                                       nodes "<settlement>.guild_hall" (tag guild_hall)
//   objects    id -> {id, name, kind, stack, qty, unit, holder, marks[], for_quests[], source}
//              holder: {entity: id} | {loc: place id} | {consumed: by}; what Alaric holds is mirrored into his sheet's
//              inventory (a derived view, so the V3 views and commands show it)
//   offers     id -> {id, seller, at, status: open|accepted|declined|expired, canon, lines[{id, what, kind, service, qty,
//              price_gold, sold?}], settled?[{...line, status, turn}], turn}
//              .281 Etappe 5 (ENT-354/360): lines are the positions still open; a position bought up or priced anew
//              leaves them for settled (offer.closed with lines). sold: the units of a line bought so far.
//   quests     the shared quest map; V4 quests carry kind guild_contract|private and the fields of plan §6.3
//   guild      {membership: {rank, since, branch} | null, boards: {"<branch>|<rank>": {branch, rank, day, listings[]}}}
//   decisions  [{id, kind: registration|purchase|payment|sale, what, offer, seller, at, turn, max_gold, any_price, priced}]
//   credits    [{id, cp, at, day, turn, from, for, offer, quest, gift?}] last six receipts; derived from transactions
//   features   id -> an obstacle or hazard of a place (Patch 6, src/v4/features.js)
//   links      id -> a way between two rooms of a dungeon (Patch 7, src/v4/dungeon.js)
//   anchors    id -> an anchor of the world or of a Guild contract, made with the first one (.281 Etappe 12, src/v4/anchors.js)
import { clone, normText, hash32, oneOfKind, slug } from '../util.js';
import { atlasPlaces } from './geography.js';
import { NUMBER_WORDS } from '../economy.js';
import { applyLivingEvent, clearTarget } from './living.js';
import { cargoStatus } from './battlefield.js';
import { applyAnchorEvent } from './anchors.js';

export const PLACE_KINDS = ['realm', 'region', 'wilderness', 'settlement', 'district', 'site', 'interior'];
/** Which parent a place may have (plan §6.1). */
export const PLACE_PARENTS = {
    realm: [],
    region: ['realm', 'region'],
    wilderness: ['realm', 'region', 'wilderness'],
    settlement: ['realm', 'region', 'wilderness'],
    district: ['settlement'],
    site: ['settlement', 'district', 'region', 'wilderness', 'site'],
    interior: ['site', 'district', 'settlement', 'interior'],
};
export const HALL_NAME = "Adventurers' Guild hall";

/**
 * .269 (User19 T9-T11): the Dungeon an interrupted journey still heads for, only where that journey stopped
 * (scene.approaching_at). On a detour to a nearby place (the den below the fork) the journey stays resumable, but its
 * threshold, gate waypoint and remaining-walk rules do not apply there. Older states without approaching_at keep the
 * former reading.
 */
export function approachingHere(s) {
    const goal = s?.scene?.approaching;
    if (!goal) return null;
    const from = s.scene.approaching_at;
    return !from || from === s.scene.at ? goal : null;
}

// .269 (User19): the PULSE count region of a frame. Outdoor = travel and wilderness, settlement = streets and rooms,
// dungeon = its own. A closed roll raises only its region's count, an open window resets only that count.
export const PULSE_REGION = { travel: 'outdoor', wild: 'outdoor', street: 'settlement', inside: 'settlement', dungeon: 'dungeon' };

export const V4_EVENTS = new Set([
    'place.created', 'place.updated', 'intent.set', 'feature.set', 'link.set',
    'object.created', 'object.moved', 'object.marked', 'object.consumed', 'object.added',
    'order.accepted', 'order.closed', 'bench.used', 'offer.created', 'offer.closed', 'transaction.completed', 'service.granted', 'service.fulfilled',
    'quest.delivered', 'quest.created', 'quest.status', 'quest.detailed', 'quest.progressed', 'quest.ready', 'quest.journey', 'proof.checked',
    // .281 Etappe 12 Teil B (D1a; Fachplan D §3.5, §8.1): an objective of a contract v2 latched in event order (src/v4/objectives.js)
    // Teil C (§3.5, §8.4 N12): the engine's finding that a contract v2's full goal can no longer be met (guild.js impossibleEvents)
    'quest.objective', 'quest.impossible',
    'board.refreshed', 'board.failed', 'board.shown',
    'guild.registered', 'guild.promoted',
    'decision.opened', 'decision.closed',
    'cmd.interpreted', 'cmd.resolved', 'cmd.completed', 'cmd.expired',
    'extract.applied', 'extract.failed', 'overreach.noted',
    // Patch 8: a Living Dungeon's structure, cycle and companies (src/v4/living.js)
    'dungeon.established', 'dungeon.ahead', 'dungeon.slot', 'dungeon.part', 'dungeon.cleared', 'dungeon.reset', 'dungeon.party', 'dungeon.booked', 'dungeon.pass', 'dungeon.resource', 'dungeon.gear_checked',
    // PULSE package A (src/v4/pulse.js): the one window of a turn, a pause block going on, the diagnosis of a reply
    'pulse.rolled', 'pulse.pause', 'pulse.outcome',
    // .281 Etappe 12 (G-M0): the one anchor stock of D and G (src/v4/anchors.js ANCHOR_EVENTS; named here, not imported:
    // the two modules import each other and this set is built while the module loads)
    'anchor.established', 'anchor.bound', 'anchor.found',
]);

/**
 * .281 Etappe 12 (Dungeonreview R2; Fachplan D §9.4, Ergänzung 01.12.2026): the statuses a quest may go to from its
 * status, checked in the reducer (until .280 quest.status set any status; only its callers guarded). A Guild contract is
 * taken from its listing, leaves its board for a reason (guild.js listingsGone), and ends only from active: completed
 * (turned in), failed (the world made it impossible), abandoned (given up). Every other status is an end (.305: private
 * work and its offered jobs are retired).
 */
export const QUEST_STEPS = {
    guild_contract: { listed: ['active', 'expired', 'taken_by_other', 'withdrawn'], active: ['completed', 'failed', 'abandoned'] },
    private: { offered: ['active', 'completed', 'failed'], active: ['completed', 'failed', 'abandoned'] },
};
/** 'ok' (a step it may take), 'same' (the status it has: a repetition, nothing to do) or 'refused'. */
export function questStep(q, to) {
    if (!q) return 'refused';
    if (q.status === to) return 'same';
    const steps = QUEST_STEPS[q.kind === 'guild_contract' ? 'guild_contract' : 'private'];
    return (steps[q.status] || []).includes(to) ? 'ok' : 'refused';
}

/** The V4 part of an empty state (state.js emptyState). */
/**
 * .186: the one open offer line of this seller here a granted service was sold under (its service and its words), not
 * yet given to an earlier service; null when there is none or more than one.
 */
function soldUnder(state, d) {
    if (typeof d.offer === 'string' && typeof d.line === 'string') return { offer: d.offer, line: d.line };
    if (!d.by || typeof d.what !== 'string') return null;
    const taken = new Set((state.services || []).filter((x) => x.offer).map((x) => `${x.offer}|${x.line}`));
    const hits = Object.values(state.offers || {}).filter((o) => o.status === 'open' && !o.bid && o.seller === d.by && (!o.at || !d.at || o.at === d.at))
        .flatMap((o) => (o.lines || []).filter((l) => l.kind === 'service' && (l.service || 'other') === d.service && l.what === d.what && !taken.has(`${o.id}|${l.id}`))
            .map((l) => ({ offer: o.id, line: l.id })));
    return hits.length === 1 ? hits[0] : null;
}

/**
 * Arch-Paket 2 (GPT-P1-03): a paid service that may still be owed after its encounter (trade.js paidServices): sold
 * under an offer line and not booked as given, none of those with rules of their own (a bed, a meal, a treatment).
 */
export const lastingClaim = (x) => !!x?.offer && !!x.line && !x.fulfilled && !['meal', 'lodging'].includes(x.service)
    // User29 P11 (Fachplan §6 P11, GPT-FP04): a paid treatment with its own unit id and patient (trade.js bookPurchase) is
    // held until the engine gives it (service.fulfilled); one without them (an older history) keeps its encounter only
    && (x.service !== 'healing' || (!!x.id && !!x.patient));

export function emptyDomains() {
    return { places: {}, objects: {}, offers: {}, guild: { membership: null, boards: {} }, decisions: [], services: [], intents: {}, features: {}, links: {} };
}

function ensure(state) {
    for (const [k, v] of Object.entries(emptyDomains())) if (state[k] === undefined) state[k] = v;
}

/** Alaric's sheet inventory mirrors the objects he holds (objects never collide with template ids: "obj.…"). */
function mirror(state, id) {
    const o = state.objects[id];
    const sheet = state.entities.pc?.sheet;
    if (!o || !sheet) return;
    if (o.holder?.entity === 'pc' && (o.qty ?? 1) > 0) {
        sheet.inventory[id] = o.qty ?? 1;
        if (!state.item_names) state.item_names = {};
        state.item_names[id] = o.unit ? `${o.name} (${o.unit})` : o.name;
    } else delete sheet.inventory[id];
}

function rememberPulse(st,d){
    st.misses = d.open ? 0 : st.misses + 1;
    // .269: the region counts, derived from every stored roll (older campaigns get them by the fold, no migration)
    const region = PULSE_REGION[d.frame];
    if (region) {
        st.counts = { outdoor: 0, settlement: 0, dungeon: 0, ...(st.counts || {}) };
        st.counts[region] = d.open ? 0 : st.counts[region] + 1;
    }
    if (d.open) st.recent = [...st.recent, { turn: d.turn, frame: d.frame, kind: d.kind, ...(d.encounter ? {family:d.encounter.family} : {}), ...(typeof d.halt === 'boolean' ? { halt: d.halt } : {}) }].slice(-4);
    st.pause = d.exposure === 'pause' && !d.interrupt ? { at: d.at, turn: d.turn, ...d.window } : null;
}

// The player record contains a forecast. A shorter reported journey may
// consume only a prefix. Never count future windows on the next leg.
export function bookRoadWindows(state,minutes,seq){
    const st=state.pulse,road=st?.road;
    if(!road || road.turn!==state.turn)return;
    const stage=road.stages?.[0];
    if(stage && stage.seq!==seq)return;
    const checks=stage?.checks??road.checks;
    for(const [after,kind] of checks){
        if(after>minutes)break;
        rememberPulse(st,{turn:road.turn,frame:'travel',exposure:'travel',kind,open:!!kind,
            encounter:(stage || road).encounters?.[after],
            halt:road.halt && (!stage || road.stages.length===1) && after===checks.at(-1)[0]});
    }
    if(stage && minutes===stage.minutes && road.stages.length>1)road.stages.shift();
    else delete st.road;
}

/** Apply one V4 event in place (called by state.js applyEvent). */
export function applyDomainEvent(state, e) {
    ensure(state);
    const d = e.d || {};
    switch (e.t) {
        // PULSE package A (src/v4/pulse.js): the miss streak, the recent open kinds and the current pause block; created
        // with the first real draw (a campaign without one has no state.pulse)
        case 'pulse.rolled': case 'pulse.pause': {
            const st = state.pulse || (state.pulse = { v: 1, misses: 0, recent: [], pause: null });
            if (e.t === 'pulse.rolled') {
                if (d.open || d.interrupt) delete state.scene.fieldAccess;
                if(d.road){
                    st.road={turn:d.turn,checks:clone(d.road.checks),encounters:clone(d.road.encounters || {}),halt:d.halt};
                    if(d.road.stages){
                        st.road.stages=clone(d.road.stages);
                        for(const part of d.road.stages){
                            if(!part.booked)break;
                            bookRoadWindows(state,part.booked,part.seq);
                        }
                    }else if(d.road.booked)bookRoadWindows(state,d.road.booked);
                }else rememberPulse(st,d);
            } else st.pause = { at: d.at, turn: d.turn, ...d.window };
            break;
        }
        // the reply's diagnosis (src/v4/world.js). .281 Etappe 10 (Fachplan B §2.2): its motif (and what it was: motif_ref)
        // joins the open window of its turn in s.pulse.recent (a projection of the stored events, read by the motif memory
        // 2C, hint_slot.js motifLine); nothing else is state
        case 'pulse.outcome': {
            const r = d.motif && state.pulse?.recent?.findLast((x) => x.turn === d.turn);
            if (r) Object.assign(r, { motif: d.motif }, d.motif_ref ? { motif_ref: d.motif_ref } : {});
            break;
        }
        case 'place.created':
            if (state.places[d.place.id]) throw new Error(`place exists: ${d.place.id}`);
            state.places[d.place.id] = clone(d.place);
            break;
        // Patch 2: what Alaric knows of a place (src/v4/known.js): a report added, seen, or proved false
        case 'place.updated': {
            const p = state.places[d.id];
            if (!p) throw new Error(`unknown place ${d.id}`);
            Object.assign(p, clone(d.set || {}));
            if (d.report) p.reports = [...(p.reports || []), clone(d.report)];
            break;
        }
        // Patch 2: one of Alaric's goals (src/v4/intents.js), whole
        case 'intent.set':
            state.intents[d.intent.id] = clone(d.intent);
            break;
        // Patch 6: an obstacle or hazard of a place (src/v4/features.js), whole
        case 'feature.set':
            state.features[d.feature.id] = clone(d.feature);
            break;
        // Patch 7: a way between two rooms of a dungeon (src/v4/dungeon.js), whole
        case 'link.set':
            state.links[d.link.id] = clone(d.link);
            break;
        case 'object.created':
            if (state.objects[d.object.id]) throw new Error(`object exists: ${d.object.id}`);
            state.objects[d.object.id] = { marks: [], for_quests: [], ...clone(d.object) };
            // .179 (D5): what he dropped from his pack lies where he laid it
            if (d.object.source?.how === 'dropped' && d.object.holder?.loc) state.objects[d.object.id].laid_by_pc = true;
            else delete state.objects[d.object.id].laid_by_pc;
            mirror(state, d.object.id);
            break;
        case 'object.moved': {
            const o = state.objects[d.id];
            if (!o) throw new Error(`unknown object ${d.id}`);
            if (o.fieldCargo) {
                const lot=o.fieldCargo, cargo=cargoStatus(state,o.source.anchor);
                if (cargo?.cargoRef!==d.id || d.qty!=null || d.split || d.sold_to || d.paid_each!=null || lot.receipt || !lot.doses)
                    throw Error('Sealed cargo changed '+d.id);
                if (d.fieldTransfer==='received' && cargo.phase==='carried' && state.scene.at===cargo.destination &&
                    d.to?.entity!=='pc' && state.scene.present.includes(d.to?.entity) && state.entities[d.to.entity]?.status==='alive') {
                    lot.receipt={receivedAt:state.scene.at,recipientRef:d.to.entity,minute:state.clock.minute,turn:state.turn};
                } else if (!(d.fieldTransfer==='carried' && lot.secured && o.holder.loc===state.scene.at && d.to?.entity==='pc'))
                    throw Error('Unconfirmed shipment transfer '+d.id);
            }
            // .179 (GPT review of .178 §3.4, D5): laid_by_pc says the last move was his own laying it down (out of his
            // hands to a place); any other move clears it (the shopkeeper who shelves what he sold him). had_pc stays
            // what it was: ever his
            const laid = o.holder?.entity === 'pc' && !!d.to?.loc;
            const giver = o.holder?.entity ?? null;
            if (d.split && d.qty && d.qty < (o.qty ?? 1)) {
                // part of a stack changes hands: the part becomes its own object
                state.objects[d.split] = { ...clone(o), id: d.split, qty: d.qty, holder: clone(d.to), ...(o.holder?.entity === 'pc' ? { had_pc: true } : {}) };
                if (laid) state.objects[d.split].laid_by_pc = true;
                else delete state.objects[d.split].laid_by_pc;
                o.qty -= d.qty;
                mirror(state, d.split);
            } else {
                // Patch 8: what was ever his stays his to find where he left it (a Dungeon's reset never clears it away)
                if (o.holder?.entity === 'pc') o.had_pc = true;
                o.holder = clone(d.to);
                if (laid) o.laid_by_pc = true;
                else delete o.laid_by_pc;
            }
            // Handel Stufe 0 (Fachplan Handel 11 §3.3): Eigentum wechselt nur durch eine Buchung mit Gegenleistung – ein Verkauf
            // (sold_to: der Käufer), ein Kauf oder Rückkauf (paid_each an ihn) – oder durch die Übergabe des Eigentümers selbst
            // an ihn (Gabe, Rückgabe: die frühere Sperre fällt). Ablegen, Verwahren und jede andere Bewegung ändern es nicht;
            // ein Teilstapel erbt es. Ohne Feld ist die Sache frei (seine oder herrenlos).
            {
                const moved = state.objects[d.split || d.id];
                if (typeof d.sold_to === 'string' && d.sold_to !== 'pc') moved.owner = d.sold_to;
                else if (moved.owner && d.to?.entity === 'pc' && (Number.isSafeInteger(d.paid_each) || giver === moved.owner)) delete moved.owner;
            }
            if (Number.isSafeInteger(d.paid_each)) {
                const bought = state.objects[d.split || d.id];
                bought.source = { ...bought.source, paid_each: d.paid_each };
            }
            if (d.delivery_origin) {
                for (const id of [d.id, d.split].filter(Boolean)) Object.assign(state.objects[id], { delivery_origin: d.delivery_origin, delivery_capacity: d.delivery_capacity });
            }
            // .282 K7 (E6-04): a piece of loot moved under a proceeds agreement carries it in its source
            if (d.proceeds) for (const id of [d.id, d.split].filter(Boolean)) state.objects[id].source = { ...(state.objects[id].source || {}), proceeds: d.proceeds };
            mirror(state, d.id);
            break;
        }
        case 'object.marked': {
            const o = state.objects[d.id];
            if (!o) throw new Error(`unknown object ${d.id}`);
            o.marks = [...(o.marks || []), { text: d.mark, by: d.by ?? null, turn: d.turn ?? state.turn }];
            break;
        }
        // Prototype C (4.3.0-c.6.6.4): more of the same stack (loot of the same material and Rank)
        case 'object.added': {
            if (state.objects[d.id]?.fieldCargo) throw Error('Sealed cargo '+d.id);
            const o = state.objects[d.id];
            if (!o) throw new Error(`unknown object ${d.id}`);
            // Real new units enlarge this batch. Moving existing units back never passes through object.added.
            if (o.delivery_origin && (d.qty ?? 1) > 0) {
                const capacities = Object.values(state.objects).filter(x => x.delivery_origin === o.delivery_origin)
                    .map(x => x.delivery_capacity || 0);
                o.delivery_capacity = Math.max(o.delivery_capacity || o.qty || 1, ...capacities) + (d.qty ?? 1);
            }
            o.qty = (o.qty ?? 1) + (d.qty ?? 1);
            mirror(state, d.id);
            break;
        }
        case 'object.consumed': {
            if (state.objects[d.id]?.fieldCargo) throw Error('Sealed cargo '+d.id);
            const o = state.objects[d.id];
            if (!o) throw new Error(`unknown object ${d.id}`);
            if (d.qty && d.qty < (o.qty ?? 1)) o.qty -= d.qty;
            else o.holder = { consumed: d.by || 'used' };
            mirror(state, d.id);
            break;
        }
        case 'offer.created':
            state.offers[d.offer.id] = clone(d.offer);
            break;
        case 'offer.closed': {
            const o = state.offers[d.id];
            if (!o) break;
            // .281 Etappe 5 (Wirtschaftsreview B5, S4; ENT-354, ENT-360): the status belongs to each position. An event
            // that names lines settles exactly those (bought up, priced anew); the others stay open, and the offer closes
            // with its last open line. Without lines (every event before .281, and a whole offer) the offer closes.
            if (Array.isArray(d.lines) && d.lines.length) {
                const closing = (o.lines || []).filter((l) => d.lines.includes(l.id));
                o.lines = (o.lines || []).filter((l) => !d.lines.includes(l.id));
                o.settled = [...(o.settled || []), ...closing.map((l) => ({ ...l, status: d.status, turn: state.turn }))];
                if (!o.lines.length) o.status = d.status;
            } else o.status = d.status;
            break;
        }
        case 'service.fulfilled': {
            // Arch-Paket 4 (§13.2.3): a paid claim given (trade.js claimsGiven) is named by the offer line it was sold under
            const service=typeof d.offer==='string' && typeof d.line==='string'
                ? state.services?.find(v=>v.offer===d.offer && v.line===d.line && !v.fulfilled)
                : state.services?.find(v=>v.id===d.id && v.patient===d.patient);
            if(!service || service.fulfilled) throw Error('Treatment receipt has already been used or replaced.');
            // Arch-P5 fix (GPT-P34-05): a claim of several pieces is given piece by piece (units); without units, at once
            if (Number.isInteger(d.units) && d.units > 0) {
                service.given = (service.given ?? 0) + d.units;
                if (service.given >= (service.units ?? 1)) service.fulfilled = true;
            } else service.fulfilled=true;
            // User29 P11: the turn a unit-named treatment was given (world.js recover: no model-chosen HP beside it)
            if (typeof d.id === 'string') service.given_turn = state.turn;
            break;
        }
        case 'order.accepted':
            (state.orders ||= {})[d.order.id] ||= clone(d.order);
            break;
        case 'order.closed':
            state.orders[d.id].closed ||= d.status;
            break;
        case 'bench.used': {
            const seats = state.benches ||= {};
            const old = seats[d.at];
            seats[d.at] = {day:d.day, minutes:d.minutes + (old?.day === d.day ? old.minutes : 0)};
            break;
        }
        case 'service.granted': {
            // .186 (GPT review of .185, R1): the offer and line the service was sold under, so that PAID HERE names its own
            // price and words; fixed here from the event as it is (a purchase grants before it closes its offer), the same
            // on every fold of an old chat; none where the fold cannot tell it apart
            const sold = soldUnder(state, d);
            // Arch-Paket 2 (GPT-P1-03): the list keeps the last ten services and every claim still owed before them
            // (lastingClaim); a paid service is not lost because others came after it
            // Arch-P5 fix (GPT-P34-05): and how many pieces were bought of it (units, only above one)
            const all = [...(state.services || []), { ...(d.id ? { id: d.id } : {}), ...(d.patient?{patient:d.patient}:{}), service: d.service, ...(d.guest ? {guest:true,quest:d.quest} : {}), by: d.by ?? null, at: d.at ?? null, turn: d.turn ?? state.turn, minute: state.clock.minute, ...(sold || {}), ...(Number.isInteger(d.units) && d.units > 1 ? { units: d.units } : {}) }];
            state.services = all.filter((x, i) => i >= all.length - 10 || lastingClaim(x));
            // Arch-Paket 2 (§13.3.3): a room paid for is a status at the place he took it, for a day; no room place
            if (d.service === 'lodging' && d.at) state.lodging = { at: d.at, until: state.clock.minute + LODGING_MINUTES, by: d.by ?? null,
                ...(d.holders ? {holders:[...d.holders]} : {}), ...(d.guest ? {guest:true,quest:d.quest} : {}) };
            break;
        }
        case 'quest.created': {
            // .281 F0 (Fachplan F §10.3, ENT-340): a contract is created once. Both producers pick a free id before they
            // book (the Guild board: guild.js bookBoard). A repetition in a stored history
            // is read as the fold always read it (no fold stop, the same state for every whole history), but no longer
            // silently: the contract it replaced is named in the new one's audit, and the Prüfer
            // (tools/replay/mechanical_invariants.mjs) refuses it.
            // .282 K1 (GPT-281-E1-01): a repetition no longer replaces the contract it meets: the contract stays as it
            // stands (terms, progress, anchor, clear credit) and the repetition is only noted in its audit. The Prüfer
            // still refuses it in a record; the fold does not stop (ENT-340)
            const prior = state.quests[d.quest.id];
            if (prior) {
                prior.audit = [...(prior.audit || []), `quest.created repeated at turn ${state.turn}: kept the ${prior.status} contract of the same id`].slice(-5);
                break;
            }
            state.quests[d.quest.id] = clone(d.quest);
            // .281 Etappe 12 (Dungeonreview V3, ENT-353): the level a contract is to clear is a booked field (guild.js
            // bookBoard since Patch 8.1); every reader at run time reads only q.clear (living.js clearOf). A contract booked
            // without it (an older campaign's, a board of the older path) gets it here, once, from its own words at its
            // booking, as the run-time readers took it until .280 (no migration: the stored event is read as it is)
            const q = state.quests[d.quest.id];
            if (q.kind === 'guild_contract' && !q.clear) {
                const clear = clearTarget(state, q);
                if (clear) q.clear = clear;
            }
            break;
        }
        case 'quest.status': {
            const q = state.quests[d.id];
            if (!q) throw new Error(`unknown quest ${d.id}`);
            // .281 Etappe 12 (R2, Fachplan D §9.4): only a step of QUEST_STEPS changes a status. The same status again is a
            // repetition and changes nothing (no second history entry); any other step is refused here too, noted in the
            // quest's audit (the Prüfer, tools/replay/mechanical_invariants.mjs, refuses it in a record)
            const step = questStep(q, d.to);
            if (step === 'same') break;
            if (step === 'refused') {
                q.audit = [...(q.audit || []), `quest.status ${q.status} → ${d.to} refused at turn ${state.turn}`].slice(-5);
                break;
            }
            q.status = d.to;
            if (d.taker !== undefined) q.taker = d.taker;
            // .281 Etappe 12 Teil B (D1a; Fachplan D §3.5, §9.3): a contract v2 ends with its result (full, or partial for its
            // partial tier T1, Teil C), the tier it was settled by and the performance keys of the goal it was paid for (O7-A)
            if (d.result) q.result = d.result;
            if (d.to === 'completed' && d.receipt) q.receipt = structuredClone(d.receipt);
            if (d.tier) q.tier = d.tier;
            if (Array.isArray(d.perf)) q.perf = [...d.perf];
            // .282 K1: going active is stamped with the order of the log (state.js orderMark; living.js sinceTaken)
            const mark = d.to === 'active' ? (state.marks = (state.marks || 0) + 1) : null;
            q.history = [...(q.history || []), { turn: state.turn, minute: state.clock.minute, status: d.to, ...(d.at ? { at: d.at } : {}), ...(d.step ? { step: d.step } : {}), ...(d.by ? { by: d.by } : {}), ...(mark ? { mark } : {}) }];
            // 4.3.0-c.6.6.5: a Guild contract turned in is filed at the desk with its slip; the slip leaves his pack (also
            // for contracts completed before this build: their stored completion files them on replay, nothing else
            // changes). Accepted, READY or refused contracts keep theirs; so does the Guild plate
            if (d.to === 'completed' && q.kind === 'guild_contract') {
                const slip = state.objects[`obj.slip.${q.id.replace(/^quest\./, '')}`];
                if (slip?.holder?.entity === 'pc') {
                    slip.holder = { consumed: 'guild' };
                    mirror(state, slip.id);
                }
            }
            break;
        }
        case 'quest.objective': {
            // .281 Etappe 12 Teil B (D1a; Fachplan D §8.1, §9.4): an objective of his active contract v2 latched at the event
            // that showed it (REACH: his arrival), once per (contract, objective). Never before he took it, never one that
            // is not the contract's own: such a record changes nothing here (noted in its audit) and the Prüfer refuses it
            const q = state.quests[d.id];
            if (!q) throw new Error(`unknown quest ${d.id}`);
            const o = (q.objectives || []).find((x) => x.id === d.objective);
            if (q.latched?.[d.objective] || q.impossible?.[d.objective]) break;
            if (!o || q.status !== 'active' || d.state !== 'met') {
                q.audit = [...(q.audit || []), `quest.objective ${d.objective} refused at turn ${state.turn} (${q.status})`].slice(-5);
                break;
            }
            q.latched = { ...(q.latched || {}), [d.objective]: { turn: d.turn ?? state.turn, minute: d.minute ?? state.clock.minute, seq: d.seq ?? null, at: d.at ?? null, by: d.by ?? null, perf: d.perf ?? null } };
            break;
        }
        case 'quest.impossible': {
            // .281 Etappe 12 Teil C (D1a; Fachplan D §3.5, §8.4 N12, §9.4): an objective of his active contract v2 that can no
            // longer be met, with its cause (an event of the world), once per (contract, objective). It pays nothing and
            // ends nothing by itself (the engine's quest.status failed follows where no partial tier is reached). Of a
            // contract that is not active, or of no objective of it, it changes nothing (audit; the Prüfer refuses it)
            const q = state.quests[d.id];
            if (!q) throw new Error(`unknown quest ${d.id}`);
            if (q.impossible?.[d.objective]) break;
            if (!(q.objectives || []).some((x) => x.id === d.objective) || q.status !== 'active') {
                q.audit = [...(q.audit || []), `quest.impossible ${d.objective} refused at turn ${state.turn} (${q.status})`].slice(-5);
                break;
            }
            q.impossible = { ...(q.impossible || {}), [d.objective]: { turn: d.turn ?? state.turn, minute: d.minute ?? state.clock.minute, cause: d.cause ?? null, why: d.why ?? null } };
            break;
        }
        case 'quest.detailed': {
            const q = state.quests[d.id];
            if (!q) throw new Error(`unknown quest ${d.id}`);
            q.details = [...(q.details || []), { note: d.note, schedule: d.schedule ?? null, turn: state.turn }];
            q.notes = [...(q.notes || []), d.note].slice(-6);
            if (d.schedule) q.schedule = { ...(q.schedule || {}), starts_at: d.schedule };
            break;
        }
        case 'quest.delivered': {
            const q = state.quests[d.id];
            if (!q || q.status !== 'active') break;
            q.deliveries ||= [];
            if (!q.deliveries.some(r => r.key === d.receipt.key)) q.deliveries.push(clone(d.receipt));
            break;
        }
        case 'quest.progressed': {
            const q = state.quests[d.id];
            if (!q) throw new Error(`unknown quest ${d.id}`);
            // Prototype C (4.3.0-c.6.6.6, live 18.10.2026: "DEFEAT 4 hounds …: open" stored twice): one entry per
            // objective, the latest word on it; the same news again changes nothing. A keeps its list as it was
            const cTurn = state.last?.outcome?.c === true || state.last?.outcome?.auth?.c === true;
            if (!cTurn) {
                q.progress = [...(q.progress || []), { objective: d.objective, status: d.status, turn: state.turn }];
                q.notes = [...(q.notes || []), `${d.objective}: ${d.status}`].slice(-6);
                break;
            }
            const key = progressKey(q, d.objective);
            const at = (q.progress || []).findIndex((p) => progressKey(q, p.objective) === key);
            if (at >= 0 && q.progress[at].status === d.status) break;
            const entry = { objective: d.objective, status: d.status, turn: state.turn };
            q.progress = at >= 0 ? [...q.progress.slice(0, at), ...q.progress.slice(at + 1), entry] : [...(q.progress || []), entry];
            q.notes = [...(q.notes || []).filter((n) => !(at >= 0 && progressKey(q, String(n).replace(/: [^:]*$/, '')) === key)), `${d.objective}: ${d.status}`].slice(-6);
            break;
        }
        case 'quest.ready': {
            const q = state.quests[d.id];
            if (!q) throw new Error(`unknown quest ${d.id}`);
            q.ready = true;
            q.ready_note = d.note || null;
            // how the story reached the outcome with fewer kills than a DEFEAT objective names (src/v4/guild.js contractReady)
            if (d.alternative) q.ready_alternative = String(d.alternative);
            q.notes = [...(q.notes || []), `${OUTCOME_NOTE}${d.note || q.desired_end_state || 'ready for turn-in'}`].slice(-6);
            break;
        }
        case 'quest.journey': {
            // the quest's journey has actually begun: Alaric set off on it (src/v4/catalog.js journeyReady)
            const q = state.quests[d.id];
            if (!q) throw new Error(`unknown quest ${d.id}`);
            q.journey = { since: state.turn, from: d.at ?? null };
            break;
        }
        case 'board.refreshed':
            state.guild.boards[d.key] = { branch: d.branch, rank: d.rank, day: d.day, listings: [...d.listings] };
            break;
        case 'guild.registered':
            state.guild.membership = { ...(d.registered_name ? { registered_name: d.registered_name } : {}), rank: d.rank, since: { turn: state.turn, minute: state.clock.minute }, branch: d.branch ?? null };
            break;
        case 'guild.promoted':
            if (state.guild.membership) state.guild.membership.rank = d.rank;
            break;
        case 'decision.opened':
            state.decisions = [...state.decisions.filter((x) => x.id !== d.decision.id), clone(d.decision)];
            break;
        case 'decision.closed':
            // Build .144 (S1): "#pay <id>" closes exactly the card it saw (payee, amount, route). If an edited earlier
            // message changed or removed that card, the stored payment no longer applies: the fold stops (foldBlock)
            // instead of booking the old coin against a different card
            if (d.expect) {
                const open = state.decisions.find((x) => x.id === d.id);
                if (!open || open.kind !== 'payment' || open.state !== 'needs_confirmation' || JSON.stringify(cardSnapshot(open)) !== JSON.stringify(cardSnapshot(d.expect)))
                    throw new Error(`payment card ${d.id} is no longer the one that was paid`);
                // Nutzertest D1 (ENT-428): the registration card's other side is the Guild at its hall, not a person present
                if (open.turn !== state.turn || open.at !== state.scene.at || (open.route === 'registration' ? !hallOf(state, state.scene.at)
                    : (!state.scene.present.includes(open.seller) || state.entities[open.seller]?.status === 'dead')))
                    throw new Error(`payment card ${d.id} is no longer payable here`);
            }
            state.decisions = state.decisions.filter((x) => x.id !== d.id);
            break;
        case 'transaction.completed': {
            // .281 Etappe 5 (ENT-354/360): the units bought of each position, so that what is left of a lot stays on
            // offer and no more than it is ever bought (trade.js purchaseQuantityLimit)
            const sold = typeof d.offer === 'string' && Array.isArray(d.lines) ? state.offers?.[d.offer] : null;
            if (sold && !sold.bid) d.lines.forEach((id, i) => {
                const l = (sold.lines || []).find((x) => x.id === id);
                if (l?.kind === 'goods' && Number.isSafeInteger(state.clock?.minute)) l.sold_minute = state.clock.minute;
                if (l) l.sold = (l.sold ?? 0) + (Array.isArray(d.units) && Number.isSafeInteger(d.units[i]) ? d.units[i] : (l.qty ?? 1));
            });
            // the engine's own credits to Alaric (a Guild payout, a sale), by place and day: coin the story then shows
            // him pick up there that day is this coin, not new coin (src/v4/world.js coin.gift). His payments are audit.
            if (d.to === 'pc') state.credits = [...(state.credits || []), {
                id: d.gift?.id || `credit.${state.turn}.${hash32(JSON.stringify(d))}`,
                gold: d.gold, at: d.at ?? state.scene?.at ?? null, day: today(state), turn: state.turn,
                from: d.from ?? null, for: d.for ?? null, offer: d.offer ?? null, quest: d.quest ?? null,
                ...(d.gift ? { gift: { ...clone(d.gift), from: d.from } } : {}),
            }].slice(-6);
            break;
        }
        // .281 Etappe 12 (Dungeonreview R1; ENT-351, GPT-DQ-06): a listing he has read. A board booked for a hall he has not
        // reached yet (host.js generates it before the turn, guild.js bookBoard books it) is the world's and the Guild's,
        // not his knowledge: what he knows of the board is what a confirmed reading showed him (here, in event order;
        // known.js boardPlaceEvents makes its places known the same way). Read by the catalog and the narrator's context
        case 'board.shown':
            for (const id of d.listings || []) {
                const q = state.quests[id];
                if (q && !q.shown) q.shown = { turn: state.turn, minute: state.clock.minute };
                // every reading, not only the first (a notice hangs for days: context.js reads today's from the last)
                if (q) q.last_read = { turn: state.turn, minute: state.clock.minute };
            }
            break;
        // audit only: the record of what was interpreted, resolved, applied or refused (board.failed: a board of the
        // generator before the engine's board, research 09; read as audit, nothing follows from it)
        case 'board.failed':
        case 'proof.checked':
        case 'cmd.interpreted':
        case 'cmd.resolved':
        case 'cmd.completed':
        case 'cmd.expired':
        case 'extract.applied':
            break;
        // Patch 10A.3: these were previously throwaway audit-only events, leaving #audit
        // empty despite a failed world report or a narrator-invented player commitment.
        // They do not change the canonical world, only the latest turn's diagnostic record.
        case 'extract.failed':
            state.last.extract_error = String(d.error || 'unknown').slice(0, 200);
            break;
        case 'overreach.noted':
            state.last.overreach = [...(state.last.overreach || []), {
                kind: String(d.kind || 'action').slice(0, 80),
                what: String(d.what || '').slice(0, 160),
            }].slice(-12);
            break;
        default:
            if (e.t.startsWith('dungeon.')) { applyLivingEvent(state, e); break; }
            if (e.t.startsWith('anchor.')) { applyAnchorEvent(state, e); break; }
            throw new Error(`unknown V4 event type: ${e.t}`);
    }
}

// ------------------------------------------------------------------------------------------------ queries: places

/** The node and its ancestors, nearest first. */
export function lineage(state, id) {
    const out = [];
    let cur = id;
    for (let i = 0; cur && state.places?.[cur] && i < 16; i++) {
        out.push(cur);
        cur = state.places[cur].parent;
    }
    return out;
}

/** An area takes an authored window; a population may occupy a subrange of one supported rank. */
export const validEncounterLevels = (content, levels, rank) => Array.isArray(levels) && levels.length === 2
    && Object.entries(content.monsters.outdoor).some(([key, profile]) => (!rank || key === rank)
        && profile.windows.some(([lo, hi]) => levels[0] === lo && levels[1] === hi));

export const validPopulationLevels = (content, levels) => Array.isArray(levels) && levels.length === 2
    && levels.every(Number.isInteger) && levels[0] <= levels[1]
    && Object.values(content.monsters.outdoor).some(({ windows }) =>
        levels[0] >= Math.min(...windows.map(w => w[0])) && levels[1] <= Math.max(...windows.map(w => w[1])));

/** The nearest explicit area profile; a population is more specific and is read separately. */
export const encounterArea = (state, at) => lineage(state, at).map(id => state.places[id])
    .find(p => Array.isArray(p.encounter_levels)) || null;

export const pathNames = (state, id) => lineage(state, id).map((x) => state.places[x].name);

/** "Veyrhold › Redmarch › Adventurers' Guild hall": root first, as the catalog and the engine block write it. */
export function placePath(state, id) {
    const names = pathNames(state, id).reverse();
    return names.length ? names.join(' › ') : String(id || 'unknown');
}

/**
 * Arch-Paket 2 (§13.5): where a person belongs. A person of a place-bound role (SERVICE_ROLE: the innkeeper, the clerk, the
 * smith) gets a home at creation, the persistent place or settlement they were met at; it serves identity and context
 * (the reuse of a known person: world.js roleBound, unlisted.js; PEOPLE OF: catalog.js), never presence. entity.at stays where Alaric last saw them; an older record's person without a home
 * belongs, for these readers, where he last saw them.
 */
export const belongsAt = (e) => e?.home ?? e?.at ?? null;
/** Arch-Paket 2 (§13.3.3): lodging is a status at its place for a day (state.lodging {at, until}), read here alone. */
export const LODGING_MINUTES = 1440;
export const lodgedAt = (state, at) => !!state?.lodging && !!at && state.lodging.at === at && (state.clock?.minute ?? 0) < state.lodging.until;
/** AP-07: the place he lodges at now (his booked lodging that has not run out), or null. */
export const lodgingPlace = (state) => state?.lodging?.at && state.places?.[state.lodging.at] && lodgedAt(state, state.lodging.at) ? state.lodging.at : null;
/** AP-07: the words of his own room at his lodging ("my room", "upstairs", "our rented quarters"): one reading for the planner's
 * local step (commands.js) and the engine's place for his way (world.js madeDestination). */
export const OWN_ROOM = /^(?:upstairs|up the stairs|(?:(?:the|my|our|his|rented|paid|upstairs) )*(?:room|quarters|lodging)(?: upstairs)?)$/i;
/** Arch-Paket 2 (§13.3.4): the Umland of a settlement (a campaign started before it has none). */
export const umlandId = (town) => `${town}.umland`;
export const umlandOf = (state, town) => (town && state.places?.[umlandId(town)]?.umland_of === town ? umlandId(town) : null);
export const settlementOf = (state, id) => lineage(state, id).find((x) => state.places[x].kind === 'settlement') || null;
export const realmOf = (state, id) => lineage(state, id).find((x) => state.places[x].kind === 'realm') || null;
/**
 * User29 P28 (U28-18): the place he stands at as the readable chain of its known lineage, root first: the realm, the
 * Umland or the settlement, a Dungeon's root, the place itself; repeated names drop. Inside a settlement the realm is
 * left out unless `realm` is asked for ("Glassmere · Adventurers' Guild hall"), outside it leads ("Caelreth · Glassmere
 * countryside · Reed Marshes"). Display only: it reads the lineage and writes nothing.
 */
export function placeTrail(state, at, { realm = false } = {}) {
    if (!at || !state.places?.[at]) return [];
    const line = lineage(state, at);
    const town = line.find((x) => state.places[x].kind === 'settlement') || null;
    const land = line.find((x) => !!state.places[x].umland_of) || null;
    const king = line.find((x) => state.places[x].kind === 'realm') || null;
    const deep = [...line].reverse().find((x) => x !== at && x !== town && x !== land && x !== king && !!(state.places[x].dungeon || state.places[x].rooms)) || null;
    const ids = [(realm || !town) ? king : null, land || town, deep, at].filter(Boolean);
    const out = [];
    for (const id of ids) {
        const name = String(state.places[id]?.name || '').trim();
        if (name && !out.some((n) => n.toLowerCase() === name.toLowerCase())) out.push(name);
    }
    return out;
}
/** The Guild hall node that contains a place (the hall itself or anything below it), or null. */
export const hallOf = (state, id) => lineage(state, id).find((x) => (state.places[x].tags || []).includes('guild_hall')) || null;
/** A GO encoded as the town may explicitly target its Guild hall; it still authorizes no arrival by itself. */
export function guildJourney(state, go) {
    return state.places?.[go.to]?.kind === 'settlement'
        && /\b(?:to|for|towards?|into)\s+(?:the\s+)?(?:adventurers['’]?\s+)?guild(?:\s+(?:hall|house|office|branch|desk|counter))?\b/i.test(go.quote || '')
        ? go.to : null;
}
/** A Guild destination, not an independent place using the Guild as a landmark. */
export function guildDestination(state, text, fallback = null, { allowNew = false } = {}) {
    const words = String(text || '').trim().replace(/^(?:the|a|an)\s+/i, '');
    const m = words.match(allowNew
        ? /^(.*?)\bguild(?:\s+(?:hall|house|office|lodge|building|branch|desk|counter|reception|room)){0,3}(?:\s+(?:in|at|of)\s+(.+))?$/i
        : /^(.*?)\bguild(?:\s+(?:hall|house|office|lodge|building|branch|desk|counter|reception))?(?:\s+(?:desk|counter))?(?:\s+(?:in|at|of)\s+(.+))?$/i);
    if (!m) return null;
    const prefix = m[1].trim().replace(/^adventurers['’]?$/i, '');
    if (prefix && !Object.values(state.places || {}).some(p => p.kind === 'settlement' && normText(p.name) === normText(prefix.replace(/['’]s$/, '')))
        && (!allowNew || /\b(?:near|beside|opposite|behind|from|by|inn|shop|road)\b/i.test(prefix))) return null;
    const qualifier = (m[2] || prefix).replace(/['’]s\s*$/i, '').trim();
    const towns = Object.values(state.places || {}).filter(p => p.kind === 'settlement' && normText(p.name) === normText(qualifier));
    if (allowNew) {
        // Resolve existing premises before interpreting their descriptive prefix as a new settlement.
        // Articles and possessives do not change an institution's identity; ambiguous names select nothing.
        const key = name => normText(name || '').replace(/^(?:the|a|an)\s+/, '').replace(/['’]s(?=\s|$)/g, '');
        const halls = [...new Set(Object.values(state.places || {}).filter(p => key(p.name) === key(words)
            && (qualifier ? towns.length !== 1 || settlementOf(state, p.id) === towns[0].id : settlementOf(state, p.id) === fallback))
            .map(p => hallOf(state, p.id)).filter(Boolean))];
        if (halls.length === 1) return { id: halls[0] };
    }
    if (qualifier && towns.length !== 1) return allowNew && !towns.length ? { candidate: true, settlement: qualifier } : { error: 'the named Guild settlement is not uniquely known' };
    const town = qualifier ? towns[0].id : fallback;
    const id = town && hallOfSettlement(state, town);
    return id ? { id } : allowNew ? { candidate: true, settlement: town || null } : { error: 'Guild halls are engine nodes; there is no branch in this settlement' };
}

/** One functional branch per settlement: a seeded node or an established existing premises. */
export function hallOfSettlement(state, settlement) {
    const id = `${settlement}.guild_hall`;
    if (state.places?.[id] && (state.places[id].tags || []).includes('guild_hall')) return id;
    return Object.values(state.places || {}).find(p => (p.tags || []).includes('guild_hall') && settlementOf(state, p.id) === settlement)?.id || null;
}
export const childrenOf = (state, id) => Object.values(state.places || {}).filter((p) => p.parent === id).map((p) => p.id);

/** A place's short name for PLAYER ACTIONS: "Adventurers' Guild hall, Redmarch", "reedbeds". */
export function placeName(state, id) {
    const p = state.places?.[id];
    if (!p) return String(id || 'somewhere');
    if ((p.tags || []).includes('guild_hall')) {
        const town = settlementOf(state, id);
        return town ? `${p.name}, ${state.places[town].name}` : p.name;
    }
    return p.name;
}

const COIN_WORDS = new Set(['coin', 'coins', 'copper', 'coppers', 'silver', 'silvers', 'gold', 'golds', 'piece', 'pieces', 'money', 'reward', 'payout', 'payment', 'quest', 'guild']);
// KR2-13 (Naturtest P2-R-24046 #63, „take the eighteen coins“ became an item): the amount words are the shared number
// words of economy.js (thirteen..nineteen, dozen were missing here), a hyphenated amount ("twenty-five") included
const AMOUNT_WORD = `(?:${[...NUMBER_WORDS, 'hundred', 'thousand'].join('|')})`;
const COIN_AMOUNT = new RegExp(String.raw`^(?:the|my|his|her|their|our|some|of|handful|few|several|pile|stack|[\d,.]*\d|${AMOUNT_WORD}(?:-${AMOUNT_WORD})*)$`);

/**
 * Loose coin ("the copper", "90 copper", "a pile of coins", "the reward"), not a thing that holds coin ("a coin
 * purse"): coin is his purse's number (sheet.gold), never an inventory object (live 30.09.2026: "take the copper"
 * after the Guild payout became a second, phantom "copper" in his inventory).
 */
export function isLooseCoin(name) {
    // the coin itself, not whose it was or where it lies ("the bandit's coins", "the silver on the counter")
    const flat = normText(name || '');
    // Arch-P5 (Korpus P1-geld-als-objekt, A0-24049 #46): a sum given "in coin" is coin ("the fold's thanks in coin"), not a
    // thing lying in it; a metal after "in" stays a material ("a ring in gold")
    if (/\sin\s+(?:coins?|money)$/.test(flat)) return true;
    // Mechanik-Naturtest P1-GELD-01 (M1-A-31001 #15 "the gold piece on the satchel's edge" became an inventory object, the
    // courier's pay never reached his purse): whose it was is read before the place it lies; until here a possessive of the
    // place ("the satchel's edge", "the bandit's purse") cut the coin words away
    const phrase = flat.split(/\s+(?:in|on|from|at|inside|under|behind|beneath|off)\s+/)[0].replace(/^.*\b[a-z]+'s?\s+/, '');
    const w = phrase.split(/\s+/).filter((x) => x && !COIN_AMOUNT.test(x));
    return w.length > 0 && w.every((x) => COIN_WORDS.has(x)) && w.some((x) => !['quest', 'guild'].includes(x));
}

/** Local = the same settlement (plan §6.1); else a journey. */
export function sameSettlement(state, a, b) {
    const sa = settlementOf(state, a);
    return !!sa && sa === settlementOf(state, b);
}

// ------------------------------------------------------------------------------------------------ queries: creature kinds
/** A noun's stem, the same for its singular and plural ("wolves"/"wolf", "ponies"/"pony", "horses"/"horse"). */
const stem = (w) => String(w).replace(/ves$/, 'f').replace(/ies$/, 'y').replace(/(?<!s)s$/, '').replace(/e$/, '');
const PLACE_WORDS = new Set(['in', 'at', 'on', 'near', 'from', 'within', 'inside', 'around', 'along', 'by', 'under', 'beyond', 'across', 'behind', 'over', 'through', 'to', 'for', 'that', 'which', 'who', 'with']);
const DETERMINERS = new Set(['the', 'a', 'an', 'some', 'those', 'these', 'its', 'their', 'his', 'her']);
/**
 * The creature a text names: the stems of all its words, of its noun phrase (up to a place, a clause or a participle:
 * "the rats in the cellar", "the wolves harrying the sheep", not "the stirring dead") and of its last word.
 */
export function kindOf(text, { species = false } = {}) {
    const tokens = normText(text).replace(/[^a-z\s-]+/g, ' ').split(/\s+/).filter(Boolean);
    const cut = tokens.findIndex((w, i) => PLACE_WORDS.has(w) || (!species && i > 0 && w.length >= 6 && w.endsWith('ing') && !w.includes('-') && !DETERMINERS.has(tokens[i - 1])));
    const words = (list) => list.flatMap((w) => w.split('-')).filter(Boolean).map(stem);
    const phrase = words(cut < 0 ? tokens : tokens.slice(0, cut));
    return { words: new Set(words(tokens)), phrase: new Set(phrase), head: phrase.at(-1) || null, list: phrase };
}

/** The complete species name, using the existing noun stems; a shared head/body plan alone is not identity. */
export function sameSpecies(a, b) {
    const x = kindOf(a, { species: true }).words, y = kindOf(b, { species: true }).words;
    return x.size > 0 && x.size === y.size && [...x].every(word => y.has(word));
}

/**
 * Does a hunting objective ("the vermin in the cellar", "wild goats") name this creature kind? By the kind the text
 * names, never by the body plan alone (review of 4.1.0: the deer plan's alias "goat" made sheep wild-goat targets):
 * the species names the objective's creature or the objective the species' ("giant rats" ~ "rats", "swarm of rats"
 * ~ "rats"), or the objective names the body plan's whole kind (content monsters.json "kinds": vermin for rats).
 */
export function namesKind(what, species, anchor, same = null) {
    const one = (w) => (w && same?.get(w)) || w;
    const all = (set) => (same ? new Set([...set].map(one)) : set);
    const t = kindOf(what);
    const g = kindOf(species || '');
    const kinds = new Set((anchor?.kinds || []).map(stem));
    return (!!g.head && all(t.phrase).has(one(g.head))) || (!!t.head && all(g.words).has(one(t.head))) || [...t.phrase].some((w) => kinds.has(w));
}

/** The note the story's readiness (quest.ready) leaves on a quest; a contract v2 shows it only while its goal holds (context.js). */
export const OUTCOME_NOTE = 'Outcome achieved: ';

/**
 * Which of a quest's objectives a progress note is about (4.3.0-c.6.6.6): the objective whose verb and object it
 * names ("DEFEAT 4 hounds feral dogs of the pack at …" is o2), else the note's own words. Progress is kept per key.
 */
export function progressKey(q, text) {
    const t = normText(text);
    const hit = (q.objectives || []).filter((o) => o.what && t.startsWith(normText(o.verb || '')) && t.includes(normText(o.what)));
    return hit.length === 1 ? `objective:${hit[0].id ?? hit[0].what}` : t;
}

// Prototype C (4.3.0-c.6.6.6): the words content monsters.json kind_words holds as one kind ("dog" and "hound"), each
// stem to the first of its set, and the words for the young of a kind (pups, cubs, a brood)
const kindWords = new WeakMap();
function kindWordsOf(content) {
    if (!kindWords.has(content)) {
        const k = content?.monsters?.kind_words || {};
        kindWords.set(content, {
            same: new Map((k.same || []).flatMap((set) => set.map((w) => [stem(w), stem(set[0])]))),
            young: new Set((k.young || []).map(stem)),
            individual: new Set((k.individual || []).map(stem)),
            // User30 .289 (A4, C30-03): the words for a group of one kind (a sounder, a pack, a band)
            collective: new Set((k.collective || []).map(stem)),
        });
    }
    return kindWords.get(content);
}
/** The content's map of kind words to one kind, for namesKind (null without content kind_words). */
export const sameKinds = (content) => (kindWordsOf(content).same.size ? kindWordsOf(content).same : null);
/** Does a text name the young of a kind ("feral hound pups", "the mudwyrm brood")? */
export const namesYoung = (content, text) => [...kindOf(text || '').words].some((w) => kindWordsOf(content).young.has(w));

/**
 * Mechanikrunde nach dem Naturtest (N1 B, ENT-418): the creature family a species name is of – its head noun as the
 * content's same-kind words hold it (snake = serpent = viper = adder; dog = hound), past trailing words for the young or
 * the individual ("reed serpent yearling", "boar sow"). No taxonomy and no life stage: the life stage stays the
 * extractor's (T10), the family is only what kind of animal it is. null for a name without a noun.
 */
export function familyOf(content, species) {
    const k = kindWordsOf(content);
    const list = kindOf(species || '', { species: true }).list;
    let i = list.length - 1;
    // User30 .289 (A4, C30-03): past a collective word too ("boar sounder", "goblin band": a boar, a goblin; until .289 the
    // family "sounder" was of no population and its four killed boars counted 0 of 2)
    const last = i;
    while (i > 0 && (k.young.has(list[i]) || k.individual.has(list[i]) || k.collective.has(list[i]))) i--;
    if (i < last && i > 0 && list[i] === 'war' && k.collective.has(list[i + 1])) i--;
    const head = list[i] || null;
    return head ? k.same.get(head) || head : null;
}

/**
 * User30 .289 (A4, C30-03): the species of one member of a group the story names by a collective word (content
 * monsters.json kind_words.collective): "boar sounder" is a boar, "a sounder of boars" boars, "the goblin band" a goblin;
 * any other name stays as it is ("pack mule", "boars"), and so does a collective word alone. Its population and count are
 * then its kind's (population.js populationFor); the group stays the group (its ref).
 */
export function memberSpecies(content, species) {
    const k = kindWordsOf(content);
    const text = String(species ?? '').trim();
    if (!k.collective.size || !text) return species;
    const w = text.split(/\s+/);
    const collective = (x) => k.collective.has(stem(String(x).toLowerCase().replace(/[^a-z-]+/g, '')));
    // "a sounder of boars", "the pack of grey wolves"
    const lead = /^(?:a|an|the)$/i.test(w[0]) ? 1 : 0;
    if (w.length > lead + 2 && collective(w[lead]) && /^of$/i.test(w[lead + 1])) {
        const rest = w.slice(lead + 2);
        if (/^the$/i.test(rest[0]) && rest.length > 1) rest.shift();
        return rest.join(' ');
    }
    // "boar sounder", "goblin war band": past every trailing collective word (and the "war" of a war band)
    let end = w.length;
    while (end > 1 && collective(w[end - 1])) end--;
    if (end < w.length && end > 1 && /^war$/i.test(w[end - 1])) end--;
    return end < w.length ? w.slice(lead && end > 1 ? lead : 0, end).join(' ') : species;
}

/**
 * User30 .289 (B3, C30-06): the kind of one creature as the player reads it ("boars" → "boar", the "boar sounder" of an
 * older record → "boar"): its member species, singular. Display only; species, ids and matching stay as they are.
 */
export function kindShown(content, species) {
    const text = String(species ?? '').trim();
    if (!text) return text;
    return oneOfKind(content?.monsters ? memberSpecies(content, text) : text);
}

/** User30 .289 (C30-12/19): words of a search that seeks stronger prey than the ordinary ones of its kind. */
export const STRONGER = /\b(?:strong(?:er|est)|bigg(?:er|est)|larg(?:er|est)|tough(?:er|est)|fierc(?:er|est)|heavi(?:er|est)|(?:more|most)\s+dangerous|meaner|meanest)\b/i;
const PREY = /\b(?:something|someone|prey|game|beasts?|creatures?|animals?|monsters?|quarry|foes?|enemies|enemy|opponents?|ones?|thing)\b/i;
/**
 * User30 .289 (C30-12/19): his search seeks stronger prey without naming a kind ("something stronger", "bigger game",
 * "the toughest beast out here"): the engine reads it as a hunt of the strongest of his land (pulse.js searchSought).
 */
export const seeksStronger = (focus) => STRONGER.test(normText(focus || '')) && PREY.test(normText(focus || ''));

// User30 .289 (C30-25): the words a group's description counts its young by (content kind_words.young and these)
const YOUNG_EXTRA = new Set(['young', 'half-grown', 'immature', 'juvenile', 'yearling']);
const YOUNG_NUMBER = { a: 1, an: 1, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, pair: 2, couple: 2, both: 2, twin: 2, twins: 2 };
/**
 * User30 .289 (C30-25, GPT-Gegenreview A4): how many of a group of count the extractor's description of it shows young,
 * a number right before them ("two young pigs, a lean sow …", "a big sow with three piglets", "two half-grown young"),
 * and whether they come first in it. Only the group's description is read, never a name; no number, more than the group
 * or the whole group: null (the line's own life stage stands). Returns {n, first} or null.
 */
export function youngInGroup(content, desc, count) {
    if (!(count > 1)) return null;
    const k = kindWordsOf(content);
    const clauses = (desc || []).join(', ').toLowerCase().split(/[,;]|\band\b|\bwith\b/).map((x) => x.replace(/[^a-z0-9\s-]+/g, ' ').trim()).filter(Boolean);
    let n = 0, first = null;
    clauses.forEach((c, at) => {
        const w = c.split(/\s+/);
        for (let i = 0; i < w.length; i++) {
            const num = /^\d{1,2}$/.test(w[i]) ? Number(w[i]) : YOUNG_NUMBER[w[i]];
            // "a pair of", "a couple of": the pair's number
            if (!num || (num === 1 && /^an?$/.test(w[i]) && YOUNG_NUMBER[w[i + 1]] > 1)) continue;
            const of = w.slice(i + 1, i + 4).findIndex((y) => YOUNG_EXTRA.has(y) || k.young.has(stem(y)));
            if (of < 0) continue;
            n += num;
            if (first === null) first = at === 0;
            break;
        }
    });
    return n > 0 && n < count ? { n, first: !!first } : null;
}
/**
 * N1 B (ENT-418): two creatures of one family: the same head noun (familyOf) and, where both are known, the same body
 * plan (a wolf and a wild dog share the canid body plan but not the head noun; a serpent and an eel neither). Family is
 * not population: no area, no level and no identity is read here.
 */
export function sameFamily(content, a, b, anchorA = null, anchorB = null) {
    const fa = familyOf(content, a);
    return !!fa && fa === familyOf(content, b) && (!anchorA || !anchorB || anchorA === anchorB);
}

// the NPC templates' words for a person that name no role (content npc_templates.json: commoner): they sit in monster
// names ("the wolf-man", "a man-eating tiger") and say nothing about whom a contract is against
const GENERIC_PERSON = new Set(['man', 'woman', 'boy', 'girl']);
const personRoles = new WeakMap();
/**
 * The kinds of people a text names: the NPC templates of the role words of its noun phrase (content npc_templates.json
 * descriptors: "raiders" and "brigands" are both bandits; guard, soldier, mercenary, poacher …); an owner is no target
 * ("the miner's cave troll", "Rook's wolves"). Review of 4.1.3: "FIND bandits" + "DEFEAT bandits" is no hunt.
 */
export function peopleNamed(text, content) {
    if (!personRoles.has(content)) personRoles.set(content, new Map((content.templateDescriptors || []).map(([d, id]) => [stem(d.split(' ').at(-1)), id])));
    const roles = personRoles.get(content);
    const { phrase } = kindOf(normText(text).replace(/\b[a-z]+'s?(?=\s|$)/g, ' '));
    return new Set([...phrase].filter((w) => !GENERIC_PERSON.has(w) && roles.has(w)).map((w) => roles.get(w)));
}
export const namesPeople = (text, content) => peopleNamed(text, content).size > 0;

// ------------------------------------------------------------------------------------------------ queries: things
export const heldBy = (state, who) => Object.values(state.objects || {}).filter((o) => o.holder?.entity === who);
export const lyingAt = (state, at) => Object.values(state.objects || {}).filter((o) => o.holder?.loc === at);
export const openOffers = (state) => Object.values(state.offers || {}).filter((o) => o.status === 'open');
export const contracts = (state) => Object.values(state.quests || {}).filter((q) => q.kind === 'guild_contract');
export const membership = (state) => state.guild?.membership || null;
export const today = (state) => Math.floor((state.clock?.minute ?? 0) / 1440) + 1;
/** .287 (GPT-287-01): whether a turn whose time cap is cap minutes ends on the day it begins (the cap cannot pass midnight). */
export const sameDay = (state, cap) => today({ clock: { minute: (state.clock?.minute ?? 0) + cap } }) === today(state);
export const boardKey = (branch, rank) => `${branch}|${rank}`;

/** The listed contracts of a branch's board for one rank. */
export function listingsOf(state, branch, rank) {
    const b = state.guild?.boards?.[boardKey(branch, rank)];
    return (b?.listings || []).map((id) => state.quests[id]).filter((q) => q && q.status === 'listed');
}

/**
 * Whether a listed notice hangs today (research 09 §4.4): from the day it was posted until its last day (source.listed
 * .until: rules guild.board.hold_days, at most until the Dungeon level it names renews; a notice without one hangs its
 * day only). A notice whose time is over came down, whether or not a reading of the board has retired it yet
 * (guild.js postBoard).
 */
export const listedToday = (state, q) => {
    if (q?.status !== 'listed') return false;
    const day = today(state), from = q.source?.listed?.day ?? day;
    return from <= day && day <= (q.source?.listed?.until ?? from);
};

// Prototype C (4.3.0-c.6): the people a place keeps for a service (the Guild desk, a shop, an inn, a smithy): the same
// person there when Alaric comes back (src/v4/world.js person.new); anyone else a reply only mentions is scene colour
// until it matters
export const SERVICE_ROLE = /\b(?:clerks?|registrars?|receptionists?|desk|innkeepers?|inn ?keepers?|barkeep(?:er)?s?|bartenders?|publicans?|tavern ?keepers?|shop ?keepers?|proprietors?|proprietress|quartermasters?|(?:black)?smiths?|armou?rers?|apothecar(?:y|ies)|herbalists?|healers?|ferry ?(?:man|men|woman)|stable ?masters?|stewards?|landlords?|landlad(?:y|ies)|chandlers?|merchants?|traders?)\b/i;

// NPC E2-A (R3): a person.new is ONE person. A group the story shows ("two clerks working the long counter", "the
// guards", "a pair of porters") is scene colour; when one of them acts, that one is a person of their own. Only the
// words of the role and the description's start are read; creatures keep their own group rules.
const GROUP_PEOPLE = /^(?:men|women|people|folk|crowd|crew|gang|band|staff|patrol|children|twins)$/;
const PERSON_NOUN = /^(?:clerk|registrar|receptionist|innkeeper|keeper|barkeep|barkeeper|bartender|publican|shopkeeper|proprietor|quartermaster|smith|blacksmith|armorer|armourer|apothecar(?:y|ie)|herbalist|healer|ferryman|steward|landlord|landlady|chandler|merchant|trader|guard|soldier|adventurer|worker|villager|brother|sister|farmer|sailor|monk|priest|priestess|mercenar(?:y|ie)|hunter|labou?rer|apprentice|porter|servant|maid|warden|knight|bandit|thug|scholar|acolyte|novice|pilgrim|traveller|traveler|patron|customer|drinker|carter|fisherm[ae]n|stablehand|stableboy|cook|server|waiter|waitress|dockhand|clansm[ae]n|brigand|robber|raider|outlaw|cutthroat|footpad|ruffian|tough|smuggler|poacher|deserter|marauder|reaver|cultist|rider|archer|sellsword|collector|enforcer|lout|thief)$/;
const QUANTIFIED = /^(?:two|three|four|five|six|several|both|a few|a pair of|a couple of|a group of|a handful of|a crowd of|a knot of|a gang of|the two|the three|the four)\s+(?:[a-z-]+\s+){0,2}?([a-z-]+)\b/;
// User30 .289 (A2): "toll-men", "horsemen", "watchmen" are people in the plural as "men" is (not an omen or a specimen)
const MEN = /(?:^|[a-z-])men$/, NOT_MEN = /^(?:omen|specimen|abdomen|regimen|stamen|amen|semen|hymen)$/;
const pluralPerson = (w) => !!w && (GROUP_PEOPLE.test(w) || (MEN.test(w) && !NOT_MEN.test(w)) || (/s$/.test(w) && !/(?:ss|us)$/.test(w) && PERSON_NOUN.test(w.replace(/ies$/, 'y').replace(/(?:sh|ch|x)es$/, (m) => m.slice(0, -2)).replace(/ves$/, 'f').replace(/s$/, ''))));
const NUMBER_WORD = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, dozen: 12, pair: 2, couple: 2, both: 2, twin: 2, twins: 2,
    several: 3, few: 3, handful: 3, knot: 3, group: 3, gang: 3, band: 3, crew: 3, party: 3, troop: 3, squad: 3 };
/**
 * User30 .289 (A2, C30-08): how many people a group of them is by the words of a person line ("six armed toll-men", "a
 * pair of bandits", "several riders"): a number word or digits before the people (within three words); a vague word
 * (several, a few, a handful, a band of) is three; null where no number goes with people.
 */
export function groupSize(role, desc = [], name = null) {
    for (const x of [role, ...(desc || []), name]) {
        const w = String(x || '').toLowerCase().replace(/[^a-z0-9\s-]+/g, ' ').split(/\s+/).filter(Boolean);
        for (let i = 0; i < w.length; i++) {
            const n = /^\d{1,2}$/.test(w[i]) ? Number(w[i]) : NUMBER_WORD[w[i]];
            if (!n) continue;
            if (w.slice(i + 1, i + 5).some((y) => pluralPerson(y)) || (n >= 2 && GROUP_PEOPLE.test(w[i]))) return Math.max(1, Math.min(12, n));
        }
    }
    return null;
}
/** User30 .289 (A2): the words of a group of people as one of them ("six armed toll-men in sashes" → "armed toll-man in sashes"). */
export function oneOfGroup(text) {
    const w = String(text || '').trim().split(/\s+/);
    while (w.length > 1 && (/^\d{1,2}$/.test(w[0]) || NUMBER_WORD[w[0].toLowerCase()] || /^(?:a|an|the|of)$/i.test(w[0]))) w.shift();
    return w.map((x) => (pluralPerson(x.toLowerCase()) ? singularPerson(x) : x)).join(' ');
}
/** User30 .289 (A2): one of a group of people by its plural word ("toll-men" → "toll-man", "bandits" → "bandit"). */
export function singularPerson(role) {
    const text = String(role || '').trim();
    const m = /^(.*?)([a-z-]+)((?:\s+(?:of|at|in|on|with|by|from|near|behind|beside|who|that)\b.*)?)$/i.exec(text);
    if (!m) return text;
    const w = m[2].toLowerCase();
    if (!pluralPerson(w) || GROUP_PEOPLE.test(w) && !/^(?:men|women)$/.test(w)) return text;
    const one = MEN.test(w) ? w.replace(/men$/, 'man') : /ies$/.test(w) ? w.replace(/ies$/, 'y') : /ves$/.test(w) ? w.replace(/ves$/, 'f')
        : /(?:sh|ch|x)es$/.test(w) ? w.slice(0, -2) : w.replace(/s$/, '');
    return `${m[1]}${one}${m[3] || ''}`;
}
export function collectivePerson(role, desc = [], name = null) {
    const words = (x) => String(x || '').toLowerCase().replace(/[^a-z\s-]+/g, ' ').trim();
    const head = (x) => { const w = words(x).split(/\s+/); const end = w.findIndex((y) => ['of', 'at', 'in', 'on', 'with', 'by', 'from', 'near', 'behind', 'beside', 'who', 'that'].includes(y)); return (end < 0 ? w : w.slice(0, end)).at(-1); };
    if (pluralPerson(head(role)) || (name && pluralPerson(head(name)))) return true;
    for (const x of [role, (desc || [])[0], name]) {
        const m = QUANTIFIED.exec(words(x));
        if (m && pluralPerson(m[1])) return true;
    }
    return false;
}

/** The branch's supported ranks (content may name them per place; else the proposed runtime defaults). */
export function supportedRanks(state, content, settlement) {
    const p = state.places?.[settlement];
    if (Array.isArray(p?.supported_ranks)) return p.supported_ranks;
    return content.rules.guild.supported_ranks?.[p?.sub] || ['Novice'];
}

// ------------------------------------------------------------------------------------------------ campaign start
/**
 * The place tree a V4 campaign starts with (plan §6.1): every realm, every settlement of the content (lore.json) under
 * its realm, the engine's fixed Guild hall node in each settlement with a branch (rules.guild.branch_kinds), and the
 * spot the campaign begins at, outside its city. Deterministic: the same content gives the same tree.
 * .277 (decision E1-B, organic): Alaric comes from Earth. He knows his start city, its Guild hall, its realm and the spot
 * he stands at; every other place of the world exists with known 'unknown' until a report, the Guild's board or his own
 * arrival makes it known (src/v4/known.js). The world's stock stays the same.
 */
export function seedPlaces(content, loc, startName, { organic = false } = {}) {
    const places = [];
    const branch = content.rules.guild?.branch_kinds || [];
    for (const f of content.factions.values()) {
        if (f.kind === 'realm') places.push({ id: f.id, name: f.name, kind: 'realm', parent: null, realm: f.id, tags: [], by: 'content' });
    }
    for (const l of content.locations.values()) {
        places.push({ id: l.id, name: l.name, kind: 'settlement', sub: l.kind, parent: l.realm || null, realm: l.realm || null, tags: [], by: 'content' });
        // Arch-Paket 2 (§13.3.4): each settlement's Umland, the area its outlying places hang in; its danger window is
        // the existing rule for settled road, farm and town outskirts (monsters.json level_selection "settled")
        const local = content.rules.fe?.board?.entry && content.monsters.f2_starters[l.id];
        places.push({ id: umlandId(l.id), name: `${l.name} countryside`, kind: 'region', parent: l.realm || null, realm: l.realm || null,
            tags: ['open'], by: 'content', umland_of: l.id, danger: 'settled', ...(local ? { populations: [clone(local)] } : {}) });
        if (branch.includes(l.kind)) places.push({ id: `${l.id}.guild_hall`, name: HALL_NAME, kind: 'site', parent: l.id, realm: l.realm || null, tags: ['guild_hall'], by: 'engine' });
    }
    // Optional wild populations at fixed atlas sites. Unknown until reported or visited;
    // a road crossing the site already shares the same fauna before the first notice.
    const habitats = {
        ...(content.rules.fe?.foes?.habitats ? content.monsters.fe_habitats : {}),
        ...(content.rules.fe?.board?.danger ? content.monsters.f2_habitats : {}),
    };
    for (const [atlas, pop] of Object.entries(habitats)) {
        const site = atlasPlaces.get(atlas), scene = atlasPlaces.get(site.up);
        const area = `loc.${slug(scene.name)}`;
        if (!places.some(p => p.id === area)) places.push({ id: area, name: scene.name, kind: 'region',
            parent: site.realm, realm: site.realm, atlas: scene.id, by: 'content', tags: [], known: 'unknown' });
        places.push({ id: `${area}.${slug(site.name)}`, name: site.name, kind: 'wilderness', parent: area, realm: site.realm,
            atlas, by: 'content', tags: [], known: 'unknown', populations: [clone(pop)] });
    }
    // review of Patch 7: the content's known Dungeons, out in the land near their settlement: explored room by room, and
    // classified by the world from the start (theme, Rank, levels, who holds access), the same place in every telling
    for (const x of content.dungeons?.values() || []) {
        const near = content.locations.get(x.near);
        if (!near) continue;
        places.push({ id: x.id, name: x.name, kind: 'site', parent: near.realm || null, realm: near.realm || null, tags: [], by: 'content', near: x.near, where: x.where || null,
            rooms: true, dungeon: { real: true, theme: x.theme || null, rank: x.rank || null, levels: x.levels || {}, control: x.control || null, hidden: [], heard: [],
                // a public Dungeon: all of it is on the Guild's record
                guild: [...(x.theme ? ['theme'] : []), ...(x.rank ? ['rank'] : []), ...Object.keys(x.levels || {}).map((n) => `level:${n}`), ...(x.control ? ['control'] : [])] } });
    }
    const at = `${loc.id}.verge`;
    // .278 B1 (1C, D5-A): the verge outside the town is open ground, marked as such (older campaigns: by its name)
    places.push({ id: at, name: startName, kind: 'site', parent: loc.id, realm: loc.realm || null, tags: ['open'], by: 'content' });
    if (organic) {
        const known = new Set([loc.id, `${loc.id}.guild_hall`, umlandId(loc.id), loc.realm, at].filter(Boolean));
        for (const p of places) if (!known.has(p.id)) p.known = 'unknown';
    }
    return { places, at };
}

// Build .144 (S1): the snapshot of a payment card that "#pay" stores and the fold compares (src/v4/native_pay.js)
// Mechanikrunde N9 B (ENT-425): a card of a purchase, a sale or a receipt also binds what it books (the offer lines, the
// thing and its units, the handover); a free payment's snapshot stays as it was
export function cardSnapshot(d) {
    return { route: d.route ?? null, seller: d.seller ?? null, amount_gold: d.amount_gold ?? null, at: d.at ?? null, what: d.what ?? null,
        source: d.source ? { message: d.source.message ?? null, seq: d.source.seq ?? null, input_hash: d.source.input_hash ?? null } : null,
        ...(d.picks ? { picks: d.picks.map((p) => ({ offer: p.offer, line: p.line, units: p.units, gold: p.gold })) } : {}),
        ...(d.object ? { object: d.object, units: d.units ?? null, floor: d.floor ?? null } : {}),
        ...(d.items ? { items: d.items.map((x) => ({ object: x.object, units: x.units })) } : {}),
        ...(d.gift ? { gift: d.gift } : {}) };
}
