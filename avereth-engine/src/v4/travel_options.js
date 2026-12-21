// UI-1 (E1, recherche/AVERETH_UI1_FACHPLAN_ETAPPE1_D8_D11_R1_R3.md §3, D4, D10, D11, GPR3): the travel choices of
// "Wege & Ziele" and the one target set "#go <id>" accepts. Read only: no event, roll, count, time or place is made,
// and nothing the player does not know is read (no hidden way, feature or trap, no length of a level). A choice is a
// request to the existing GO / journey.continue handler, which still decides access, time, PULSE, party and arrival
// exactly as for typed or planned movement; the GO handler checks every choice again when it is sent.
//
// Layers kept apart (GPT review §7.2): existent (state.places) → known (knownPlace) → offered (this module) → reachable
// and accessible (the GO handler at execution). A known blockade is shown with its reason, never hidden.
import {chartedTrip,borderTrip} from './atlas_access.js';
import {routePlanner} from './routes.js';
import { knownPlace } from './place_book.js';
import { exitsFrom, dungeonOf, trueDungeonOf, nearDungeons, roomKnown, dungeonText, wayBetween, isRoom, rankText } from './dungeon.js';
import { settlementOf, realmOf, childrenOf, hallOfSettlement, placeName, contracts, approachingHere, sameSettlement } from './domain.js';
import { routePlaces, journeyReady } from './catalog.js';
import { reportedPlaces } from './known.js';
import { following, membersOf } from '../party.js';
import { sectionStep } from './sections.js';
import { gateState, livingOf, entryGroup } from './living.js';
import { contractReady } from './guild.js';
import { questTarget, questSettles, turnInHall } from './quest_target.js';
import { sceneHandle } from './scene_handles.js';
import { formatClock } from '../util.js';

export const TRAVEL_GROUPS = [
    ['underway', 'On the road'],
    ['exits', 'Routes from here'],
    ['out', 'Exit and continue'],
    ['here', 'Here'],
    ['far', 'Further away'],
    ['archive', 'Earlier leads'],
];
/**
 * User29 P29 (U28-07, F9): a place known only by report drops into "Ältere Hinweise" (collapsed) after this many game
 * days without a new report or update of its matter. A non-binding limit of the view only (Fachplan §14.3): nothing is
 * deleted, the world, the narrator's and the planner's context keep it, and #go still reaches it.
 */
export const HINT_ARCHIVE_DAYS = 7;
const DAY = 1440;
const CLOSED = (status) => !['active', 'listed', 'offered', 'open'].includes(status);

/**
 * Is this reported place an older hint (P29)? Never while an active contract, a goal (intent) or the journey names it.
 * Older: its matter is settled (every thread of the place resolved, or every contract that named it closed) or it is
 * older than HINT_ARCHIVE_DAYS without a newer report or thread update. Reads only.
 */
export function olderHint(s, id) {
    const p = s.places?.[id];
    if (!p || p.directoryEntry || p.known !== 'reported') return false;
    const named = (q) => q.hunt?.at === id || q.clear?.dungeon === id || q.hunt?.area === id;
    if (contracts(s).some((q) => q.status === 'active' && named(q))) return false;
    if (Object.values(s.intents || {}).some((i) => (i.status === 'active' || i.status === 'paused') && i.place === id)) return false;
    if (s.scene?.approaching === id) return false;
    const threads = Object.values(s.threads || {}).filter((t) => t.at === id || t.recall_at === id);
    const deals = contracts(s).filter(named);
    if (threads.length && threads.every((t) => t.status === 'resolved')) return true;
    if (!threads.some((t) => t.status === 'open') && deals.length && deals.every((q) => CLOSED(q.status))) return true;
    const touched = Math.max(p.created?.minute ?? 0, ...(p.reports || []).map((r) => r.minute ?? 0), ...threads.map((t) => t.updated?.minute ?? 0));
    return (s.clock?.minute ?? 0) - touched > HINT_ARCHIVE_DAYS * DAY;
}
/** D10/GPR3: the combined way out of a Dungeon shows at most this many destinations; the rest is under "Mehr". */
export const OUT_SHOWN = 4;

/**
 * The player's view of the world for the choices: hidden features (an unseen trap, an unseen bar on a way) do not
 * exist in it, so they cannot change what is offered, its order, its text or whether it is open (Fall 38, GPR3).
 */
function playerView(s) {
    const features = Object.fromEntries(Object.entries(s.features || {}).filter(([, f]) => !f.hidden));
    return { ...s, features };
}

/** Can travel be chosen now at all? A reason when not (the same blockers as the composer). */
export function travelBlocked(s) {
    if (!s?.entities?.pc?.sheet || s.mode === 'creation') return 'Creating character.';
    if (s.entities.pc.status === 'dead') return 'Alaric is dead.';
    if (s.encounter?.negotiation) return 'Respond to negotiations first.';
    if (s.encounter) return 'Unavailable during combat.';
    if (s.pending_combat?.length) return 'Attack imminent.';
    return null;
}

/** Where he stands, decided before any choice is made (UI-R3): in a Dungeon past its gate, at a gate, in a town, out. */
export function travelSituation(s) {
    const at = s.scene.at;
    const complex = dungeonOf(s, at), root = trueDungeonOf(s, at);
    if (complex && at !== complex) return { kind: 'inside', at, complex, root };
    if (root && at === root) return { kind: 'gate', at, complex, root };
    const town = settlementOf(s, at);
    return { kind: town ? 'town' : 'out', at, complex, root, town };
}

/** Why a known way from here is closed to him, in what he knows: a known bar, creatures he left, no known way. */
function wayReason(view, content, from, to) {
    const w = wayBetween(view, from, to);
    if (w.path || w.through) return null;
    if (w.blocked) return `blocked ${w.blocked.feature.name}`;
    if (w.danger) return `passes through ${placeName(view, w.danger.at)}, where he left ${w.danger.who.map((e) => sceneHandle(view, content, e.id)).join(', ')} behind`;
    return 'no known open route';
}
/** MV-13 (E4): where a known way halts short of its end: the first room where he left living foes. */
function wayHalt(view, content, from, to) {
    const w = wayBetween(view, from, to);
    return w.danger && w.through ? `stops in ${placeName(view, w.danger.at)} · left behind there: ${w.danger.who.map((e) => sceneHandle(view, content, e.id)).join(', ')}` : '';
}

/** D11: the one stealth switch of a choice, labelled by what the step is (the host sets its scope). */
export function stealthOf(option) {
    if (!option || option.disabled) return null;
    return option.scope === 'destination' ? { label: 'Arrive quietly', scope: 'destination' } : { label: 'Sneak', scope: 'action' };
}

/** The gate's known terms for the "Eintreten" card (UI-1 §3.5): fee due, waived, paid pass, Guild only, full. */
function gateTerms(s, content, root) {
    const g = gateState(s, content, root, { group: entryGroup(s) });
    if (!g) return { sub: 'Access checked at entry', disabled: null };
    if (g.refuse) return { sub: g.full ? 'full' : 'guild members only', disabled: g.full ? `${placeName(s, root)} is full` : 'registered guild members only' };
    if (g.pass) return { sub: 'Pass paid', disabled: null };
    if (g.waived) return { sub: 'Fee waived (quest)', disabled: null };
    if (g.fee) return { sub: `Fee ${g.fee} gold due (decide whether to pay at the gate)`, disabled: null };
    return { sub: 'free entry', disabled: null };
}

/**
 * The grouped travel choices of the current state. `options` holds every allowed choice (the groups show them; the
 * view may fold some under "Mehr"), so #go and the typed choice share one set (D4, GPR3).
 * @returns {{blocked: string|null, situation: object|null, groups: object[], options: object[], party: object}}
 *   option: {key, kind: 'go'|'continue', to, gate?, enter?, label, sub, tags, disabled?, group, rank, scope, more?}
 */
export function travelOptions(s, content) {
    const blocked = travelBlocked(s);
    const at = s?.scene?.at;
    if (blocked || !at || !s.places?.[at]) return { blocked: blocked || 'Unknown location.', situation: null, groups: [], options: [], party: { follow: [], wait: [] } };
    const view = playerView(s);
    const sit = travelSituation(s);
    const town = settlementOf(s, at), realm = realmOf(s, at);
    const options = [], seen = new Set();
    // MV-06 (.317): the contract pane's own targets and turn-in halls (src/v4/quest_target.js), read once
    const live = contracts(s).filter((q) => q.status === 'active');
    const questPlaces = new Set(live.map((q) => questTarget(s, q)).filter(Boolean));
    const turnIns = new Set(live.filter((q) => questSettles(s, content, q)).map((q) => turnInHall(s, q)).filter(Boolean));
    const tagsOf = (id) => {
        const p = s.places[id], tags = [];
        if (p.known === 'reported') tags.push(p.directoryEntry?'City map':'heard');
        else if ((s.scene.history || []).includes(id)) tags.push('visited');
        if (questPlaces.has(id)) tags.push('Quest');
        if (turnIns.has(id) && id !== at) tags.push('Turn-in');
        if (Object.values(s.intents || {}).some((i) => (i.status === 'active' || i.status === 'paused') && i.place === id)) tags.push('Target');
        if (p.dungeon?.real) tags.push('Dungeon');
        if ((p.tags || []).includes('guild_hall')) tags.push('Guild');
        return tags;
    };
    // a place he may name as a destination: known, no land, no room of another Dungeon, a room only of his own and known
    const fits = (id) => {
        if (!id || id === at || !s.places[id] || s.places[id].kind === 'realm' || !knownPlace(s, id)) return false;
        const d = dungeonOf(s, id);
        return !d || d === id || (d === sit.complex && roomKnown(s, id));
    };
    // User30 .289 (B4, C30-10): what he does, in his own words (say), for the HUD's sentence; the label stays the card's
    const the = (id) => { const n = placeName(s, id); return /^\p{Ll}/u.test(n) && !/^(?:the|a|an|his|her|their)\s/i.test(n) ? `the ${n}` : n; };
    const price=routePlanner(s,content);
    const push = (o) => {
        if (seen.has(o.key)) return null;
        seen.add(o.key);
        if(typeof o.to==='string' && !o.enter){
            const plan=price(at,o.to);
            if(plan && plan.legs[0]?.kind!=='dungeon'){
                o.minutes=plan.minutes;
                const duration=(plan.paid?'remaining ':'')+plan.minutes+' Min.';
                // MV-17: the arrival on the engine clock if nothing stops the journey (a halt can still come)
                o.arrive=formatClock((s.clock?.minute??0)+plan.minutes);
                // Keep the compact rank line on dungeon cards. Time is
                // visible beside the other badges in both travel views.
                if(o.gate)o.tags=[...(o.tags||[]),duration];
                else o.sub=[o.sub,...plan.legs.filter(l=>l.crossing).map(l=>'Cleared crossing · saves '+l.saved+' min'),duration,'arrive ≈ '+o.arrive].filter(Boolean).join(' · ');
            }
        }
        options.push({ tags: [], sub: '', rank: options.length, ...o });
        return options.at(-1);
    };
    // .277 (User21 UI-01/UI-04): the kind of a place as the world has it (Stadt, Hauptstadt, Herrschersitz, Dorf; else
    // Siedlung) and a true Dungeon as one short line (its Rank as he knows it); the full description is a detail
    const SETTLEMENT = { city: 'City', capital: 'Capital', seat: 'Seat of power', town: 'Town', village: 'Village', hamlet: 'Hamlet' };
    const kindOf = (p) => SETTLEMENT[p.sub] || 'Settlement';
    const dungeonLine = (id) => {
        const c = s.places[id]?.dungeon || {};
        const own = c.real && c.rank && !(c.hidden || []).includes('rank');
        const rank = own ? c.rank : (c.heard || []).map((h) => h.rank).filter(Boolean).at(-1);
        return `Dungeon${rank ? ` · Rank ${rankText(rank)}${own ? '' : ' (rumor)'}` : ''}`;
    };
    const add = (group, id, extra = {}) => {
        if (!fits(id)) return null;
        // a room of a Dungeon is reached only by its known way from where he is, never as a far destination
        if (!['exits'].includes(group) && isRoom(s, id)) return null;
        const p = s.places[id];
        const root = trueDungeonOf(s, id) === id ? id : null;
        // a true Dungeon from outside: the step ends at its gate; going in is the next, separate choice (UI-1 §3.5)
        const gate = extra.gate ?? (root && root !== sit.root ? true : undefined);
        const key = `${extra.kind || 'go'}:${id}:${gate ? 'gate' : ''}`;
        if (seen.has(key)) return null;
        const sub = [p.kind === 'settlement' ? kindOf(p) : null, root ? dungeonLine(id) : null,
            p.known === 'reported' ? p.directoryEntry?'City map · unvisited':'reported only' : null].filter(Boolean).join(' · ');
        const detail = root ? (dungeonText(s, id) || '').replace(/^a Dungeon: /, '') : '';
        // D11: the handler's own distinction of a step (its time cap, commands.js go): within this Dungeon or this
        // settlement "leise gehen" (scope action), a journey to another place "leise ankommen" (scope destination)
        const local = !gate && ((!!sit.complex && dungeonOf(s, id) === sit.complex) || sameSettlement(s, id, at));
        return push({ key, kind: 'go', to: id, label: placeName(s, id), say: `head for ${the(id)}`, sub, ...(detail ? { detail } : {}), tags: tagsOf(id), group, scope: local ? 'action' : 'destination',
            ...(gate ? { gate: true, label: `To gate ${placeName(s, id)}`, say: `head for the gate of ${the(id)}` } : {}), ...extra, ...(extra.gate === false ? { gate: undefined } : {}) });
    };

    // Unterwegs: a stored journey to continue; the goal he left for a detour and the way back to it (not in a Dungeon)
    const ready = journeyReady(s, { c: true });
    if (ready && sit.kind !== 'inside') push({ key: `continue:${ready.id}`, kind: 'continue', to: null, label: `Continue ${ready.label}`, say: 'continue on my way', sub: ready.companion ? 'with quest companion' : 'current journey', tags: ['Travel'], group: 'underway', rank: -3, scope: 'destination' });
    const passage=s.scene.passage;
    if(passage?.at===at && sit.kind!=='inside' && knownPlace(s,passage.to))
        add('underway',passage.to,{label:'Continue to '+placeName(s,passage.to),rank:-2});
    const goal = s.scene?.approaching;
    if (sit.kind !== 'inside' && goal && s.places[goal]) {
        if (!approachingHere(s) && s.scene.approaching_at && s.scene.approaching_at !== at)
            add('underway', s.scene.approaching_at, { label: `Back to route ${placeName(s, s.scene.approaching_at)}`, say: `head back to ${the(s.scene.approaching_at)}`, sub: 'Return from detour', rank: -2 });
        add('underway', goal, { label: `Continue to ${placeName(s, goal)}`, say: `travel on to ${the(goal)}`, sub: 'Destination', rank: -1 });
    }
    if (sit.kind === 'out') for (const i of Object.values(s.intents || {})) if ((i.status === 'active' || i.status === 'paused') && s.places[i.place])
        add('underway', i.place, { label: `Continue to ${placeName(s, i.place)}`, say: `travel on to ${the(i.place)}`, sub: `Target ${i.goal}`, intent: i.id });

    if (sit.kind === 'inside') {
        // Wege von hier: the ways he knows from this room; "Zum Ausgang"; the next part or the way down as the section
        // rules know them (never a pre-made id, never the length of a level)
        for (const e of exitsFrom(view, at)) {
            const label = e.out ? `Exit ${placeName(s, e.to)}` : `${e.name ? `${e.name} → ` : ''}${placeName(s, e.to)}`;
            add('exits', e.to, { label, ...(e.out ? { say: `head out to ${the(e.to)}` } : {}), sub: e.link.both ? '' : 'One way', gate: false, ...(e.blocker ? { disabled: `blocked ${e.blocker.name}` } : {}) });
        }
        const out = sit.root || sit.complex;
        const toGate = wayReason(view, content, at, out), halt = toGate ? '' : wayHalt(view, content, at, out);
        add('exits', out, { label: `To exit ${placeName(s, out)}`, say: `make my way out of ${the(out)}`, sub: halt || 'via known routes', gate: false, rank: -1, ...(toGate ? { disabled: toGate } : {}) });
        if (sit.root && livingOf(s, sit.root)) for (const [word, label] of [['on', 'Continue (unexplored)'], ['down', 'Descend (unexplored)']]) {
            const st = sectionStep(s, word);
            if (st?.preview && !seen.has('go:new:on')) push({ key: `go:new:${word}`, kind: 'go', to: { new: word }, label: `${label}: ${st.preview.name}`, say: word === 'down' ? `take the way down, unexplored, to ${st.preview.name}` : `press on into the unexplored ${st.preview.name}`, sub: 'dungeon rules apply', tags: ['Dungeon'], group: 'exits', scope: 'action' });
            else if (word === 'down' && st?.refuse && /sealed/i.test(st.refuse)) push({ key: 'go:new:down', kind: 'go', to: { new: 'down' }, label: 'Descend', sub: '', tags: ['Dungeon'], group: 'exits', scope: 'action', disabled: 'sealed until the floor guardian falls' });
        }
        // D10: out of the Dungeon and on in one step, only to destinations of the four sources (UI-1 §3.2), never a
        // room; open when the known way to the gate is (the GO handler's own way check decides when it is sent)
        if (out) {
            const far = [];
            if (goal && s.places[goal]) far.push(goal);
            for (const i of Object.values(s.intents || {})) if ((i.status === 'active' || i.status === 'paused') && s.places[i.place]) far.push(i.place);
            const left = routePlaces(s).filter((r) => dungeonOf(s, r.id) !== sit.complex).at(-1)?.id || null;
            const leftTown = left ? settlementOf(s, left) || null : null;
            for (const q of contracts(s)) if (q.status === 'active' && contractReady(s, content, q, { c: true })?.ok)
                far.push((leftTown && hallOfSettlement(s, leftTown)) || q.source?.board || null);
            if (left) far.push(left);
            let n = 0;
            for (const id of far) {
                if (!id || dungeonOf(s, id) === sit.complex) continue;
                const o = add('out', id, { label: `Exit and continue ${placeName(s, id)}`, say: `leave ${the(out)} and head on to ${the(id)}`, sub: halt || `via ${placeName(s, out)}`, gate: false, scope: 'destination', ...(toGate ? { disabled: toGate } : {}) });
                if (o && ++n > OUT_SHOWN) o.more = true;
            }
        }
    }
    if (sit.kind === 'gate') {
        // standing at the gate: going in is its own deliberate choice through the existing gate check (fee, seals)
        const terms = gateTerms(s, content, at);
        push({ key: `go:${at}:enter`, kind: 'go', to: at, enter: true, label: `Enter ${placeName(s, at)}`, say: `enter ${the(at)}`, sub: terms.sub, tags: ['Dungeon'], group: 'exits', rank: -1, scope: 'action', ...(terms.disabled ? { disabled: terms.disabled } : {}) });
        const outside = s.places[at]?.parent;
        if (outside && s.places[outside]?.kind !== 'realm') add('here', outside);
    }
    if (sit.kind === 'town') {
        add('here', hallOfSettlement(s, town));
        for (const p of Object.values(s.places)) if (settlementOf(s, p.id) === town && !trueDungeonOf(s, p.id) && !isRoom(s, p.id) && p.id !== town) add('here', p.id);
        add('here', town);
    } else if (sit.kind === 'out') {
        // out in the land: the parts of this place and the place it lies in; its neighbours are further away
        const here = s.places[at];
        if (here?.parent && s.places[here.parent]?.kind !== 'realm') add('here', here.parent);
        for (const c of childrenOf(s, at)) if (!dungeonOf(s, c) || trueDungeonOf(s, c) === c) add('here', c);
        if (here?.parent) for (const c of childrenOf(s, here.parent)) if (!dungeonOf(s, c) || trueDungeonOf(s, c) === c) add('far', c);
    }
    // Weiter weg: contract and goal places, the towns and Dungeons of this land, places known by report, the recent
    // route, and every other place of this land he knows (D4: #go reaches every allowed known destination)
    if (sit.kind !== 'inside') {
        for (const q of contracts(s)) if (q.status === 'active') { add('far', q.hunt?.at); add('far', q.clear?.dungeon); }
        for (const i of Object.values(s.intents || {})) if (i.status === 'active' || i.status === 'paused') add('far', i.place);
        for (const r of routePlaces(s)) add(town && settlementOf(s, r.id) === town ? 'here' : 'far', r.id);
        if (realm) {
            for (const p of Object.values(s.places)) if (p.kind === 'settlement' && realmOf(s, p.id) === realm) add('far', p.id);
            for (const id of nearDungeons(s, town, realm)) add('far', id);
        }
        for(const p of Object.values(s.places))if(p.kind==='realm' && p.id!==realm){
            const trip=borderTrip(s,content,p.id);
            if(trip && !knownPlace(s,trip.id))push(trip.option);
        }
        // User29 P29: an older hint folds into "Ältere Hinweise" (still a choice, #go reaches it)
        for (const p of reportedPlaces(s)) add(olderHint(s, p.id) ? 'archive' : 'far', p.id);
        for (const p of Object.values(s.places)) if (realm && (realmOf(s, p.id) === realm || p.kind==='settlement' || p.atlas) && !isRoom(s, p.id) && !(trueDungeonOf(s, p.id) && trueDungeonOf(s, p.id) !== p.id)) add('far', p.id, { more: true });
    }

    const followers = following(s).map((m) => ({ id: m.who, label: sceneHandle(s, content, m.who) }));
    const waiting = membersOf(s).filter((m) => m.mode === 'wait' && s.entities[m.who]?.status !== 'dead').map((m) => ({ id: m.who, label: sceneHandle(s, content, m.who), at: m.at || null }));
    for (const o of options) if (followers.length && !o.disabled) o.party = followers.map((f) => f.label);
    const groups = TRAVEL_GROUPS.map(([key, label]) => ({ key, label, options: options.filter((o) => o.group === key).sort((a, b) => a.rank - b.rank) })).filter((g) => g.options.length);
    return { blocked: null, situation: sit, groups, options, party: { follow: followers, wait: waiting } };
}

const sameTo = (a, b) => JSON.stringify(a ?? null) === JSON.stringify(b ?? null);

/** The open option a typed selection names, if it is one of the current choices (checked on choosing and sending). */
export function travelChoice(s, content, { to = null, kind = 'go', gate = false, enter = false } = {}) {
    if(kind==='go' && !gate && !enter && typeof to?.new==='string' && Object.keys(to).length===1) {
        const trip=chartedTrip(s,content,to.new);
        if(trip && trip.option.label===to.new)return trip.option;
    }
    const { options } = travelOptions(s, content);
    return options.find((o) => o.kind === kind && (kind === 'continue' || sameTo(o.to, to)) && !!o.gate === !!gate && !!o.enter === !!enter && !o.disabled) || null;
}

/**
 * D4 (UI-R2): "#go <id>" picks the one open option with this destination, whatever kind of step it is: outside a
 * Dungeon its gate, at the gate going in, inside also a destination of the combined way out. Null: refused, no turn.
 */
export function travelById(s, content, id) {
    if (typeof id !== 'string' || !id) return null;
    const open = travelOptions(s, content).options.filter((o) => o.kind === 'go' && o.to === id && !o.disabled);
    return open.find((o) => o.enter) || open.find((o) => o.gate) || open[0] || null;
}

/**
 * The engine commands of a chosen option: the same GO / journey.continue the planner would issue. Gate, entry and the
 * stealth scope are the host's (D11; never the planner's in a mixed turn).
 */
export function travelCommands(option, { stealth = false, quote } = {}) {
    const manner = stealth ? { manner: { kind: 'stealth', scope: option.scope === 'destination' ? 'destination' : 'action' } } : {};
    // Fachplan Reise/Ort/Szene §3.9 (E2, B10): the HUD sets the relation of its step itself: to a Dungeon's gate (approach), in
    // through the gate he stands at (enter), on along a stored journey (continue), every other choice to its place (reach)
    if (option.kind === 'continue') return [{ seq: 1, type: 'journey.continue', relation: 'continue', quote: quote || option.label, ...manner }];
    return [{ seq: 1, type: 'go', to: option.to, relation: option.gate ? 'approach' : option.enter ? 'enter' : 'reach', quote: quote || option.label, ...manner }];
}
