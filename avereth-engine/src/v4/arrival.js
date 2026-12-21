import {leftBehind,remainingDanger,reunionEvents,unavailableHere} from './party_return.js';
// Arch-Paket 3 (§13.4.1–13.4.4): the arrival of a way of his as one set of events. An authorized way arrives by default:
// the GO handler books it at command time where steps of his message depend on it (coupled travel, commands.js), the
// World before the reply's deltas otherwise (open travel, world.js) – unless PULSE or the report's halt stopped it.
// Nothing here reads the reply: who goes with him, who stays, the visit, his goals reached, the quest journey begun, the
// decisions of the place he leaves; the World adds what only it holds (conditionals, the desk, a Dungeon's part).
import { CARD_ROUTES } from './native_pay.js';
import { deriveCharacter } from '../derived.js';
import { normText } from '../util.js';
import { truth } from '../knowledge.js';
import { settlementOf, sameSettlement, placeName } from './domain.js';
import { dungeonOf, trueDungeonOf } from './dungeon.js';
import {travelPlan,baseMinutes} from './routes.js';
import {cityDirectory} from './city_directory.js';
import { visitEvents } from './known.js';
import { reachedEvents } from './intents.js';
import { wildArrival, approachGroup } from './wild_arrival.js';

/** The content or V4 settlement a node belongs to: the scene's "location" for the V3 views (HUD, lore, facts). */
export function locationOf(s, id) {
    return settlementOf(s, id) || s.places[id]?.realm || s.scene.location;
}

// User29 P15 (E4): MP 5 %/h and STA 10 %/h of booked travel time, each with its own carried fraction
const TRAVEL = { mp: ['travel_mp_pct', 'travel_mp_fraction', 'maxMp'], sta: ['travel_sta_pct', 'travel_sta_fraction', 'maxSta'] };

/** A pool recovered on the road for `minutes` of travel (rules.recovery.travel_<pool>_pct), or null. */
export function travelRegenEvent(s, content, minutes, id, resource = 'mp') {
    const sheet = s.entities[id]?.sheet;
    const [rate, credit, maxKey] = TRAVEL[resource] || [];
    const pct = rate && content.rules.recovery[rate];
    if (!sheet || !pct || !Number.isSafeInteger(minutes) || minutes <= 0) return null;
    const max = deriveCharacter(sheet,content)[maxKey];
    const now = Number(sheet[resource] ?? 0);
    const before = sheet[credit] || 0;
    const total = before + max * pct * minutes;
    const value = Math.min(max, Math.max(now, now + Math.floor(total / 6000)));
    const fraction = value >= max ? 0 : total % 6000;
    if (value === now && fraction === before) return null;
    return {t:'resource.changed', d:{id,resource,value,why:'travel',fraction}};
}

/** Mana recovered on the road for `minutes` of travel (rules.recovery.travel_mp_pct), or null. */
export function travelManaEvent(s, content, minutes, id) {
    return travelRegenEvent(s, content, minutes, id, 'mp');
}

// All travel clients price a known leg before moving. A new organic
// destination without an address keeps the old local / elsewhere floor.
export function arrivalFloor(s,content,from,to){
    return travelPlan(s,content,from,to)?.minutes ?? baseMinutes(s,content,from,to);
}

/**
 * User30 .289 (A1, C30-07): he stands at a point on the way, not at the place itself – a halt left him in the area he set out
 * in (world.js bookOnTheWay: the place node stays the area's, the scene is "On the way to …"); back to that place is a way.
 */
export function onTheWay(s) {
    const at = s.scene?.at;
    return !!at && !!s.places?.[at] && !dungeonOf(s, at) && typeof s.scene.place === 'string' && s.scene.place.startsWith('On the way to ')
        && s.scene.place !== placeName(s, at);
}

/** The time of a way's travel (time.advanced why travel) with the travellers' mana and stamina on the road. */
export function travelTimeEvents(s, content, minutes, travellers = ['pc']) {
    if (!(minutes > 0)) return [];
    return [{ t: 'time.advanced', d: { minutes, why: 'travel', travellers } },
        ...travellers.flatMap((who) => [travelManaEvent(s, content, minutes, who), travelRegenEvent(s, content, minutes, who, 'sta')]).filter(Boolean)];
}

/**
 * The events of his arrival at `to` from `from` (default where he is), computed against the state before it: who does not
 * come along stays at the place he leaves; the move; who goes with him (`party`) and the members waiting there come in;
 * the visit and his goals reached; the quest journey begun (`journey`: the quest whose journey this way starts) and an
 * escort's charge under way; the decisions of the place he leaves expire (one of this turn for that destination goes
 * with him). Pure: the caller emits them in order.
 * @param {{to: string, party?: string[], from?: string, journey?: string|null, c?: boolean}} o
 */
export function arrivalEvents(s, content, { to, party = [], from = s.scene.at, journey = null, c = true, transitRealm = false }) {
    const events = [];
    party = party.filter(id => !unavailableHere(s,id));
    const returning = s.scene.history?.at(-1) === to && sameSettlement(s, from, to) && !trueDungeonOf(s, to) && !trueDungeonOf(s, from);
    // whoever does not come along stays at the place he leaves (entity.at); a living creature stays where it was (entity.left).
    // N9-01 (RETURN-01, P3-R-43002-N8-T1 #35–#41): he walked away from it, it did not walk off: standing, so his return to
    // this room in a true Dungeon brings it back with its identity and HP (living.js witnessedOccupants, world.js arrival)
    for (const who of s.scene.present) {
        const e = s.entities[who];
        if (who === 'pc' || party.includes(who) || e?.status === 'dead') continue;
        if (e?.kind === 'creature') events.push({ t: 'entity.updated', d: { id: who, set: { left: { at: e.sight_at || from, minute: s.clock.minute, turn: s.turn, leg: to === from, ...(e.sight_at ? {} : { standing: true }) } } } });
        if (e?.kind !== 'npc' || e.at === from) continue;
        events.push({ t: 'entity.updated', d: { id: who, set: { at: from } } });
    }
    const dun = dungeonOf(s, to);
    events.push({ t: 'scene.moved', d: { at: to, location: locationOf(s, to), place: dun && dun !== to ? `${s.places[dun].name} › ${s.places[to].name}` : placeName(s, to), reset_present: true, ...(c ? { track_history: true } : {}) } });
    for (const who of party) events.push({ t: 'scene.entered', d: { id: who, band: 'SHORT' } });
    const guards = new Set();
    for (const member of Object.values(s.party?.members || {})) {
        const npc = s.entities[member.who];
        if (!npc || npc.status === 'dead' || party.includes(member.who)) continue;
        const waiting = member.mode === 'wait' && member.at === to;
        if (waiting) {
            const danger=remainingDanger(s,member);
            for (const id of danger) guards.add(id);
            if (danger.length) continue;
            if (leftBehind(member)) {
                events.push(...reunionEvents(s,member,locationOf(s,to)));
                continue;
            }
        }
        // a companion left in the public room is met there again on the direct return (saved place and separation agree)
        const stayed = returning && (member.standard || member.duty) && member.mode === 'follow' && npc.at === to && member.lastSeen?.at === to;
        if (waiting || stayed) events.push({ t: 'scene.entered', d: { id: member.who, band: 'SHORT' } });
    }
    if(c)events.push(...cityDirectory(s,to));
    if(!transitRealm)events.push(...visitEvents(s, to), ...reachedEvents(s, to));
    // he set off on a quest's journey (a GO while its people were with him) and has left the settlement: it has begun
    const trip = journey && s.quests?.[journey];
    const begun = trip?.status === 'active' && !trip.journey && settlementOf(s, from) !== settlementOf(s, to) ? trip.id : null;
    if (begun) events.push({ t: 'quest.journey', d: { id: begun, at: from } });
    // an escort's charge goes with him: he is escorting them
    if (c && party.length) {
        for (const q of Object.values(s.quests || {}).filter((x) => x.status === 'active' && x.taker === 'pc' && !x.journey && x.id !== begun && (x.objectives || []).some((o) => o.verb === 'ESCORT'))) {
            const what = (q.objectives || []).filter((o) => o.verb === 'ESCORT').map((o) => normText(o.what || '')).join(' ');
            const charge = party.some((id) => [s.entities[id]?.name, truth(s, id, 'occupation')[0]?.o, ...(s.entities[id]?.descriptors || [])].filter(Boolean).map(normText).some((x) => x.length >= 4 && (what.includes(x) || x.split(' ').some((w) => w.length >= 5 && what.includes(w)))));
            if (charge) events.push({ t: 'quest.journey', d: { id: q.id, at: from } });
        }
    }
    // a decision belongs to the place it was opened at: leaving it closes it; one of this turn for this destination goes along
    for (const dec of (s.decisions || []).filter((x) => x.at && x.at !== to && x.kind !== 'registration')) {
        // (Mechanikrunde N9 B: every confirmation card lapses with the place it was made at, as the free payment's did)
        if (dec.kind === 'payment' && CARD_ROUTES.includes(dec.route)) events.push({ t: 'decision.closed', d: { id: dec.id, status: 'expired' } });
        else if ((!c || !['purchase', 'sale'].includes(dec.kind)) && dec.turn === s.turn) events.push({ t: 'decision.opened', d: { decision: { ...dec, at: to } } });
        else if (c && dec.turn === s.turn && dec.destination && (dec.destination.to === to || (!dec.destination.to && normText(dec.destination.name) === normText(s.places[to]?.name || '')))) events.push({ t: 'decision.opened', d: { decision: { ...dec, at: to } } });
        else if (c && dec.destination && dec.turn === s.turn) continue;
        else events.push({ t: 'decision.closed', d: { id: dec.id, status: 'expired' } });
    }
    for (const dec of (s.decisions || []).filter((x) => c && x.kind === 'purchase' && x.turn === s.turn && !x.at && x.destination?.name)) {
        if (normText(dec.destination.name) === normText(s.places[to]?.name || '')) events.push({ t: 'decision.opened', d: { decision: { ...dec, at: to } } });
    }
    if (c && !transitRealm && to!==from) {
        events.push(...(wildArrival(s,content,to,party)?.events || []));
        // Camps, hunts and living dungeons already restore their own opponents.
        // An ordinary encounter may have no other way to find the same foe.
        const others=[...guards].map(id=>s.entities[id]).filter(e=>!e.slot &&
            (e.left?.at || e.at)===to && !s.scene.present.includes(e.id) &&
            !events.some(ev=>ev.t==='scene.entered' && ev.d.id===e.id));
        if (others.length) events.push(...approachGroup(s,others,to,'return').events);
    }
    return events;
}

/**
 * §13.4.3: a way to a place not known yet that stays in his settlement, his area or the Dungeon he is in (no journey, goal
 * or charge of a journey under way): the report's place.reported alaric_here puts him there; where it puts him at no place
 * and halts nothing, the engine's default arrival at the ordinary place it makes (Mechanikrunde N7 A, world.js
 * madeDestination; Ruleset 2).
 */
export function nearbyNewPlace(s, g) {
    if (typeof g.to === 'string' || g.section || g.journey || g.intent || g.along) return false;
    const here = s.scene.at;
    return !!settlementOf(s, here) || !!dungeonOf(s, here) || !['realm', 'region'].includes(s.places[here]?.kind);
}
