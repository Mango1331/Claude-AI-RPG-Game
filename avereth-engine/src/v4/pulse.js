// PULSE B: travel, rest, living Dungeons and bound hunt windows. Ordinary
// scenes keep the world authority and local opportunities without a draw.
// Only booked exposure advances the corresponding counters and history.
//   pulseBegin   before the handlers: the turn's static exclusions (fight, Dungeon, learning, a repeated input)
//   handlers     register what exposes him (pulseLeg: an authorized leg of a journey; pulsePause: a pause the engine
//                booked) and what he actively sought (pulseSought: an authorized/successful search for a population)
//   pulseFinish  after the handlers: the first exposure in the order of his message, the dynamic exclusions, held
//                threats, the one draw (seed|turn, never the clock, the step number or his words), the kind, the
//                narrator line and auth.pulse; one pulse.rolled event for a real draw only
//
// Package C (W7a, plan §6 C): a pause that is the first exposure is decided in its own handler, before its time and
// recovery are booked (pulseClaimPause); pulseFinish then keeps that decision and draws nothing. Out in the land a
// danger, obstacle or strange window, in a settlement's street a trouble window cuts it short (from 30 booked minutes
// on at a minute in [15, M-15], below that at its end) and stops the later steps of his message (resolveCommands:
// 'rest interrupted'); a safe lodging is never cut short.
//
// Package B (plan §6 B, §12.5): inside a true Living Dungeon the window has the frame dungeon. Its DANGER is only ever
// a free minion slot of his level and cycle (living.js wanderSlot), bound for the reply by the existing dungeon.ahead
// (wander: true) together with the draw; the slot is met only by a valid creature (dungeon.slot). A DUNGEON AHEAD turn
// draws nothing, and a turn never holds a second reservation. The Dungeon's own firewall (dungeon_foe, its slots)
// stays the only rule for its foes (governs: false). No model call, no die of the fight's dice stream.
//
// .278 B1 (Fachplan B package 1, U1/U2, ENT-57/58/134, GPT-B-01/02): an open window is no stop in itself. On a leg of a
// journey only a real DANGER or an OBSTACLE that actually blocks the way (its cue, chosen with the window's own roll) is
// a HALT; every other open travel window is a PASSING event: it happens on the way and the journey goes on. The leg
// decides its window when the handler authorizes it (pulseClaimLeg), before the steps that depend on it: on the way out
// of a town before the gate, its fee and the Dungeon's reservation; on the way out of a Dungeon after the traps of its
// way. A halt stops every later step of the message ('road halted'); nothing is booked and taken back.
import {regionalEncounter, authorizedEncounter, encounterCue, glimpse} from './pulse_encounter.js';
import {travelPlan} from './routes.js';
import {roadEvidence,roadWindows} from './road_exposure.js';
import { hash32, normText, formatClock } from '../util.js';
import { lineage, placeName, settlementOf, namesKind, sameKinds, kindOf as kindWords, PULSE_REGION, lodgedAt, seeksStronger } from './domain.js';
import { shopFront, dayPart, townExposure, headNoun, settlementSize } from './settlement.js';
import { trueDungeonOf } from './dungeon.js';
import { livingOf, floorAt, wanderSlot, companiesHere, encounterRoster, slotSay } from './living.js';
import { sceneHandle } from './scene_handles.js';
import { featuresAt, keyOf } from './features.js';
import { following } from '../party.js';
import { detectionScore, resolveCheck } from '../checks.js';
import { anchorFor } from './hint_slot.js';
import { habitatOf, isArea, populationsOf, populationByKey, populationOf } from './population.js';

export const PULSE_VERSION = 2; // 2 (.269): additive chance with region counts (rules.pulse.additive); 1: one shared multiplied streak
const PHASES = ['day', 'evening', 'night'];
const PAUSES = new Set(['rest', 'sleep', 'wait']);
const LEARNING = new Set(['train', 'study']);
import { selfPractice } from './growth.js';
export { selfPractice };
const pausing = (s, c) => PAUSES.has(c.kind) || selfPractice(s, c);
const pauseWord = (kind) => (LEARNING.has(kind) ? 'practice' : kind);
const HARD_STOP = new Set(['trade', 'pay', 'guild.register', 'offer.accept']);
const KILL = new Set(['ATTACK', 'DEFEAT', 'KILL', 'HUNT', 'SLAY', 'CULL']);
// Package C (plan §6 C table): what a pause's window may bring, by the safety of where he pauses, and which kinds cut
// it short. Every other kind happens before he settles or as the pause ends; a safe lodging never draws a hostile kind
const PAUSE_BARRED = {
    dungeon: new Set(),
    safe: new Set(['danger', 'obstacle', 'trouble']),
    street: new Set(['danger', 'obstacle']),
    // .278 B1 (1D, U6, D3-B): a camp under real shelter draws the same kinds as one in the open (barring the obstacle
    // would raise the share of danger); the weather it keeps off happens without cutting the rest short
    sheltered: new Set(),
    exposed: new Set(),
};
const INTERRUPTS = {
    dungeon: new Set(['danger']), // package B: only the level's own encounter, bound to its slot, cuts a Dungeon rest short
    safe: new Set(),
    street: new Set(['trouble']),
    sheltered: new Set(['danger', 'obstacle', 'strange']),
    exposed: new Set(['danger', 'obstacle', 'strange']),
};
// the engine's cause of a cut-short pause (binding; the story shapes only its details)
const CAUSE_TEXT = {
    danger: "ONE group of this land's people or creatures comes upon him with hostile intent (its strength is the land's, AREA LEVELS and populations, never his; nobody else joins it)",
    obstacle: 'the weather or the ground turns against him: a storm, biting cold, rising water or smoke (no foe)',
    strange: 'an unexplained light or sound very close to him (no effect on him unless he acts on it)',
    trouble: 'someone is at his things or a quarrel breaks out right beside him (nobody takes anything of his or strikes first in this reply)',
};
export const CAUSE_SHORT = {
    danger: "a hostile group of this land's people or creatures came upon him",
    obstacle: 'the weather or the ground turned against him',
    strange: 'an unexplained light or sound close by',
    trouble: 'someone at his things or a quarrel right beside him',
};
// .278 B1 (1D): which of the two causes an open obstacle window of a pause is, chosen with the window's own roll (no
// second die): weather is what a real shelter keeps off; the ground (rising water, smoke, a slipping slope) is not
const PAUSE_OBSTACLE = [
    { cue: 'weather', text: 'the weather turns against him: a storm, driving rain or biting cold (no foe)', short: 'the weather turned against him' },
    { cue: 'ground', text: 'the ground turns against him: rising water, smoke or a slipping slope (no foe)', short: 'the ground turned against him' },
];

const phaseAt = (minute) => dayPart({ clock: { minute } });
const seedOf = (s) => s.meta?.seed ?? s.rng?.seed ?? 0;
const draw = (s, tag, mod) => parseInt(hash32(`${seedOf(s)}|${s.turn}|${tag}`), 16) % mod;
/** Is he inside a true Dungeon (past its gate)? The gate itself is the land outside. */
export const insideDungeon = (s, at = s.scene.at) => { const r = at ? trueDungeonOf(s, at) : null; return !!r && r !== at; };
/** Does PULSE govern this campaign's story turns (the planner path of ruleset 2)? */
export const pulseCampaign = (s, envx) => !!envx?.c;

/** The threats still here (Patch 5's rule): living creatures that are a threat, the scene's threats; his company not. */
export function heldThreats(s, go = null) {
    const goWith = new Set(go?.with || []);
    return (s.scene.present || []).filter((id) => id !== 'pc' && !goWith.has(id) && s.entities[id] && s.entities[id].status !== 'dead'
        && (s.entities[id].kind === 'creature' ? s.entities[id].threat !== false : (s.scene.threats || []).includes(id)));
}

/**
 * The frame of a scene or pause where he stands: dungeon (package B), street, inside (a settlement) or wild.
 * .278 B1 (1C, U7, D5-A): in a settlement an open place (a market square, a gate, the verge outside the walls) is the
 * street's frame like the street itself (settlement.js townExposure); a place nothing marks as open keeps the inside
 * frame of its chance and kinds.
 */
export function sceneFrame(s, content, at = s.scene.at) {
    if (insideDungeon(s, at) && livingOf(s, trueDungeonOf(s, at))) return 'dungeon';
    if (settlementOf(s, at)) return ['street', 'open'].includes(townExposure(s, content, at)) ? 'street' : 'inside';
    return 'wild';
}

/**
 * The safety of a pause where he stands (plan §6 C): safe (a lodging: a room or building of a settlement the record
 * marks as such, a lodging he was granted here, or a place under a roof out in the land), street (a settlement's street
 * or open place, and since .278 a place of a settlement nothing marks as a building: an unknown kind of place is no safe
 * lodging, 1C), sheltered (.278 1D: out in the land under a real shelter, shelterOf), exposed (out in the open).
 * Only the pause's safety reads the roof and the shelter; the frame, chance and kinds stay package A's (sceneFrame).
 */
export function pauseSafety(s, content, at = s.scene.at, command = null) {
    const frame = sceneFrame(s, content, at);
    if (frame === 'dungeon') return 'dungeon';
    if (shopFront(s,at)) return 'street';
    if (frame === 'inside') return townExposure(s, content, at) === 'inside' ? 'safe' : 'street';
    if (frame === 'street') return 'street';
    if (roofed(s, content, at)) return 'safe';
    return shelterOf(s, content, at, command) ? 'sheltered' : 'exposed';
}

const wordsRe = (words) => (words?.length ? new RegExp(`\\b(?:${words.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})s?\\b`) : null);

/**
 * .278 B1 (1D, U6, D3-B): the real shelter of a camp here, or null. A natural or built one of this very place (its name,
 * or a visible feature of it, says overhang, lee, hollow, cave mouth, thicket, lean-to ... : rules.pulse.pause
 * .shelter_words), or a tent or tarp of his company he puts up or lies under for this rest (holding one is no use of it;
 * putting it up is part of the same rest, no step of its own). A roof keeps its own rule (roofed: safe).
 * .281 (Fable review .279 V1, ENT-131/309): his tent or tarp is the planner's typed field activity.shelter (cmd-1.10), the
 * OBJECTS id of the gear he uses, never a reading of his words (until .280 "I sleep under the stars; the tent stays in my
 * pack" sheltered him). The engine checks it: shelter gear of the rules (shelter_gear), held by him or a companion with
 * him. No field (an older answer) or {"new": …}: no shelter of his.
 */
export function shelterOf(s, content, at = s.scene.at, command = null) {
    const R = content.rules.pulse.pause || {};
    const p = s.places[at];
    const natural = wordsRe(R.shelter_words);
    if (natural && p && ['wilderness', 'site', 'region'].includes(p.kind) && natural.test(normText(p.name))) return { how: 'place', what: p.name };
    const feature = natural && featuresAt(s, at).find((f) => f.status !== 'gone' && natural.test(normText(f.name || '')));
    if (feature) return { how: 'feature', what: feature.name, feature: feature.id };
    const gear = wordsRe(R.shelter_gear);
    const held = typeof command?.shelter === 'string' ? s.objects?.[command.shelter] : null;
    if (!gear || !held || held.qty <= 0 || !gear.test(normText(held.name || ''))) return null;
    const company = new Set(['pc', ...following(s).map((m) => m.who)]);
    return company.has(held.holder?.entity) ? { how: 'gear', what: held.name, object: held.id } : null;
}

/**
 * .278 B1 (1D, U6, D2-A, GPT-B-03): who keeps watch during this pause, decided with its window: Alaric himself only when
 * he chose to stay awake and watch (a wait he keeps as a watch: waiting alone is no watch), and every companion with
 * him (follow, alive, here) whose tactic is watch. They give up the recovery of the pause (the activity handler books
 * none for them). Each with the Detection Score of the perception the engine has (Core #8: PER).
 * .281 (Fable review .279 V1, ENT-130/309): his own watch is the planner's typed field activity.watch (cmd-1.10) on his
 * wait, never a reading of his words (until .280 "I wait for Doran to take the watch" was his own watch). On a sleep or a
 * rest it is none (he would recover while watching), and no field (an older answer) is none.
 */
export function watchersOf(s, content, command) {
    const out = [];
    if (command?.kind === 'wait' && command.watch === true) out.push('pc');
    for (const m of following(s)) if (m.watch && s.entities[m.who]?.status !== 'dead') out.push(m.who);
    return out.map((id) => ({ id, per: detectionScore(s, content, id) }));
}

/** Out in the land, is this place a roof over him (a house, a mill, a hall; a room; a lodging he was granted here)? */
function roofed(s, content, at) {
    const p = s.places[at];
    if (!p) return false;
    if (lodgedAt(s, at)) return true;
    if (p.kind === 'interior') return true;
    const R = content.rules.pulse.pause || {};
    const exact = new Set(R.roofed_words || []);
    const suffix = R.roofed_suffixes || [];
    // .280 (Fable F6, W8): by the name's head noun (settlement.js headNoun): "Old Mill ruins" are ruins, no roof
    const w0 = headNoun(p.name), w = w0.length > 3 && w0.endsWith('s') ? w0.slice(0, -1) : w0;
    return !!w && (exact.has(w) || suffix.some((x) => w.length > x.length && w.endsWith(x)));
}

/** Before the handlers. Returns the turn's PULSE context (ctx.pulse), or null where PULSE does not run. */
export function pulseBegin(s, content, ordered, envx) {
    if (!pulseCampaign(s, envx) || !content.rules.pulse) return null;
    const P = { v: PULSE_VERSION, governs: true, reason: null, legs: [], pauses: [], sought: [], dungeonAhead: false, claim: null, interruptedAt: null };
    const inputs = s.inputs || [];
    const [prev, now] = [inputs.at(-2), inputs.at(-1)];
    if (s.encounter || (s.pending_combat || []).length) P.reason = 'combat';
    else if (insideDungeon(s)) {
        // package B: a Living Dungeon's inside has its window (frame dungeon); its foe rule and DUNGEON AHEAD govern its foes
        P.governs = false;
        if (livingOf(s, trueDungeonOf(s, s.scene.at))) P.dungeon = trueDungeonOf(s, s.scene.at);
        else P.reason = 'dungeon';
    }
    // .168 (review of .167, P2): the static exclusions of every frame, inside a Living Dungeon too
    // GV-04: a learning step keeps a learning message quiet as before, never a real journey, pause or other world
    // activity in the same message (a leg out on the road, a rest, a search or gathering is exposed as it would be
    // without the lesson; CP317-01: also beside a lesson the handler refuses)
    const exposed = ordered.some((c) => ['go', 'journey.continue'].includes(c.type) || (c.type === 'activity' && (!LEARNING.has(c.kind) || selfPractice(s, c))));
    if (!P.reason && !exposed && ordered.some((c) => c.type === 'activity' && LEARNING.has(c.kind))) P.reason = 'learning';
    // MV-07 (E3/G4): his answer to an offered development alone (a Skill, a Passive, the class) is no time in the world;
    // with any world step in the same message PULSE stays as it is
    else if (!P.reason && ordered.length && ordered.every((c) => /^(development|passive)\.(accept|decline)$/.test(c.type))) P.reason = 'growth';
    else if (!P.reason && prev && now && prev.turn === now.turn - 1 && normText(prev.input) && normText(prev.input) === normText(now.input)) P.reason = 'repeat';
    return P;
}

/** A handler authorized a leg of a journey (the frame travel). */
export function pulseLeg(ctx, c, go, s) {
    ctx.pulse?.legs.push({ seq: c.seq ?? 0, go, minute: s.clock.minute });
}

/** The activity handler books a pause (rest, sleep, wait with the engine's minutes): before its time.advanced. */
export function pulsePause(ctx, c, minutes, s) {
    if (ctx.pulse && pausing(s, c) && minutes > 0) ctx.pulse.pauses.push({ seq: c.seq ?? 0, kind: c.kind, minutes, start: s.clock.minute });
}

/**
 * Package C (plan §6 C, §12.4, §14.2): the activity handler is about to book a pause of `minutes` (the engine's, only a
 * pause it really books). When the pause is the first exposure of his message, the turn's one window is decided now,
 * before time and recovery are booked; pulseFinish keeps this decision and draws nothing more. Returns the cut
 * {seq, kind, after_min, of_min, at_end, cause, minute} when an open window cuts the pause short (the handler books
 * after_min minutes and their recovery only; at_end: under rules.pulse.pause.interrupt_min the pause is booked in full
 * and the event meets him as it ends), else null. Either way a cut stops the later steps of the message.
 */
export function pulseClaimPause(s, content, ctx, emit, c, minutes, ordered, dice = null, parts = []) {
    const P = ctx.pulse;
    if (!P || !pausing(s, c) || !(minutes > 0)) return null;
    if (!P.pauses.length) P.covered = new Set(parts.map(p=>p.seq));
    pulsePause(ctx, c, minutes, s);
    // a leg authorized earlier in the message is the first exposure (pulseFinish decides it); a second pause keeps the
    // first one's decision
    if (P.claim || P.legs.length) return P.claim?.d?.interrupt?.seq === c.seq ? P.claim.d.interrupt : null;
    if (parts.length > 1) {
        minutes = parts.at(-1).offset + parts.at(-1).minutes;
        P.pauses.at(-1).minutes = minutes;
    }
    const exposure = { type: 'pause', seq: c.seq ?? 0, pause: P.pauses.at(-1), command: c };
    P.claim = settle(s, content, ctx, emit, ordered, exposure, true);
    const d = P.claim.d;
    // .278 B1 (1D): who keeps watch with this pause, decided now with its window (diagnosis even when nothing comes)
    const watchers = d ? watchersOf(s, content, c) : [];
    if (d && watchers.length) d.watch = watchers.map((w) => w.id);
    // .278 B1 (1D, D3-B): an obstacle of a pause is weather or the ground (the window's own roll); a real shelter keeps the
    // weather off: it happens, and the rest goes on as booked (no cut, no other kind instead)
    if (d?.open && d.kind === 'obstacle' && exposure.type === 'pause' && d.safety !== 'dungeon') {
        d.cue = (d.forced_cue && PAUSE_OBSTACLE.find((o) => o.cue === d.forced_cue)?.cue) || PAUSE_OBSTACLE[Math.round(d.roll * 100) % PAUSE_OBSTACLE.length].cue;
        if (d.safety === 'sheltered' && d.cue === 'weather') d.sheltered = shelterOf(s, content, s.scene.at, c)?.what || true;
    }
    if (!d?.open || !INTERRUPTS[d.safety]?.has(d.kind) || d.sheltered) { if (d) d.halt = false; emitDecision(s, content, emit, P.claim); return null; }
    const R = content.rules.pulse.pause || {};
    const least = R.interrupt_min ?? 30;
    const edge = Math.min(R.edge_min ?? 15, Math.floor(least / 2));
    const atEnd = minutes < least;
    // m in [edge, M - edge] (30 min: 15; 31 min: 15 or 16), its own key: the clock and the step do not move it
    const after = atEnd ? minutes : edge + draw(s, 'pulse.at', minutes - 2 * edge + 1);
    // later: how many later steps of the message this cut stops (resolveCommands refuses them, 'rest interrupted')
    const hit = parts.find(p=>after <= p.offset + p.minutes) || {seq:exposure.seq, kind:c.kind, offset:0, minutes};
    const later = (ordered || []).filter((x) => (x.seq ?? 0) > hit.seq).length;
    const cut = { seq: hit.seq, kind: hit.kind, after_min: after-hit.offset, of_min: hit.minutes, at_end: after === hit.offset+hit.minutes, cause: d.kind, minute: s.clock.minute + after, later, ...(d.wander ? { who: d.wander.who, many: d.wander.many } : {}),
        ...(d.cue ? { cue: d.cue } : {}) };
    // .278 B1 (1D, GPT-B-03): a danger that comes upon a watched camp meets the watch's perception (the engine's existing
    // check, Core #8: the best watcher's Detection Score against a stealthy approach, rules.pulse.pause.watch); one roll of
    // this turn's dice, decided before the story. Seen in time, no one of that group comes on them unseen (world.js: no
    // Ambush from it) and the camp is awake to meet them; missed, the group may still come unseen. It moves nobody, sets no
    // distance (where they are is the story's, as the ground has it) and gives no one an opening action.
    if (d.kind === 'danger' && watchers.length && dice) {
        const best = watchers.reduce((a, b) => (b.per > a.per ? b : a));
        const W = R.watch || {};
        const opposition = content.rules.checks?.difficulty_scores?.[W.opposition || 'moderate'] ?? 6;
        const who = best.id === 'pc' ? 'Alaric' : s.entities[best.id]?.name || s.entities[best.id]?.descriptors?.[0] || best.id;
        const check = resolveCheck(dice, { label: `Watch: ${who} (PER ${best.per}) vs a stealthy approach`, actor: best.per, opposition });
        cut.watch = { who: watchers.map((w) => w.id), by: best.id, chance: check.chance, roll: check.roll, seen: check.success };
        emit({ t: 'check.recorded', d: { ...check, by: 'engine', watch: true, seq: exposure.seq } });
    } else if (watchers.length) cut.watch = { who: watchers.map((w) => w.id), by: null, seen: null };
    d.interrupt = cut;
    d.halt = true;
    P.interruptedAt = hit.seq;
    // the decision and its cut go into the record before the pause's time and recovery
    emitDecision(s, content, emit, P.claim);
    return cut.seq === c.seq ? cut : null;
}

// Extend one PULSE decision only across consecutive, fully priced journeys.
// The previous destination is the next origin even while both arrivals are
// waiting for the same World reply. No move, clock event or new roll here for
// minutes already covered. A refused later GO can restore its predecessor.
function extendRoadClaim(s, content, ctx, ordered, exposure) {
    const prior=ctx.pulse.claim, parts=prior?.parts, last=parts?.at(-1);
    const leg=exposure.leg, go=leg.go;
    if(!last || prior.emitted || prior.d?.halt || !ctx.auth.gos.every(g=>g.booked || parts.some(p=>p.leg.go===g)))return;
    if(last.leg.seq+1!==leg.seq || ctx.auth.gos.at(-1)!==last.leg.go || last.leg.go.mode!=='travel'
        || last.leg.go.after || last.leg.go.stop || last.leg.go.enter || go.after || typeof go.to!=='string')return;
    if(dynamicReason(s,ctx,ordered,exposure,true) || heldThreats(s,go).length)return;
    const from=last.leg.go.to;
    const plan=travelPlan(s,content,from,go.to);
    if(!mappedRoad(plan))return;
    leg.from=from;
    leg.minute=last.leg.minute+last.minutes;
    const d=roadPulse(s,content,exposure,plan,parts);
    const next=[...parts,{leg,minutes:plan.minutes,checks:d?.road.checks||[],encounters:d?.road.encounters||{}}];
    // Keep an earlier passing window if the next stretch was quiet. A
    // later opening takes the single hint slot and carries earlier colour.
    if(!d || (!d.open && prior.d?.open))return {...prior,parts:next,prior};
    if(prior.d?.passing){
        const prev=prior.d.road;
        const earlier=[...prev.before,{...prev.site,glimpse:glimpse(prior.d.encounter)}].map(x=>({...x,step:x.step??prior.d.leg}));
        d.road.before=[...earlier,...d.road.before].slice(-3);
    }
    return {exposure,reason:null,held:[],d,emitted:false,parts:next,prior};
}
const mappedRoad=plan=>plan && plan.legs.some(l=>['road','wild','overland'].includes(l.kind));


/**
 * .278 B1 (1A/1B, Fachplan B §3.1–3.2, V-a): a handler authorized a leg of a journey; when it is the first exposure of
 * the message its window is decided now, before the steps that depend on the way (the gate, its fee, the Dungeon's
 * reservation and traps going in; nothing after a Dungeon's traps going out). Returns {halt, d}: halt when the window
 * holds a real danger or an obstacle that blocks the way (the handler then books nothing further of this leg and every
 * later step of the message is refused, 'road halted'), else the journey goes on (a passing event or a quiet leg).
 * A halt is emitted at once; any other decision waits for pulseFinish, which can still find a later exclusion (an open
 * price) and then draws nothing. A leg refused after its claim gives the claim back (pulseReleaseLeg).
 */
export function pulseClaimLeg(s, content, ctx, emit, c, go, ordered) {
    const P = ctx.pulse;
    if (!P) return null;
    pulseLeg(ctx, c, go, s);
    if (P.pauses.length || (P.legs.length>1 && !P.claim)) return null;
    const exposure = { type: 'travel', seq: c.seq ?? 0, leg: P.legs.at(-1) };
    const claim=P.claim?extendRoadClaim(s,content,ctx,ordered,exposure)
        :settle(s, content, ctx, emit, ordered, exposure, true);
    if(!claim)return null;
    P.claim=claim;
    P.legClaim = true;
    // the leg out of a Dungeon is out in the land: PULSE's own rule for newcomers there (the Dungeon's stays inside)
    if (P.claim.d) P.governs = true;
    const d = P.claim.d;
    if (d?.halt) {
        P.haltedAt = exposure.seq;
        go.halt = 'road';
        emitDecision(s, content, emit, P.claim);
    }
    return { halt: !!d?.halt, d };
}

/** .278 B1: the leg whose claim this was is refused after all (no journey): its window is the scene's again. */
export function pulseReleaseLeg(ctx, go) {
    const P = ctx.pulse;
    if (!P) return;
    P.legs = P.legs.filter((leg) => leg.go !== go);
    const last=P.claim?.parts?.at(-1)?.leg ?? P.claim?.exposure?.leg;
    if(P.legClaim && last?.go===go && !P.claim.emitted){
        P.claim=P.claim.prior??null;
        P.legClaim=!!P.claim;
    }
}

/**
 * §5.8: a contact he actively sought, registered only by a handler that authorized the GO or resolved the search with
 * success: {population: key (population.js popKey: its area and species)} or {contract: quest id}. Raw planner intent
 * registers nothing.
 */
export function pulseSought(ctx, entry) {
    const P = ctx.pulse;
    if (!P || !entry) return;
    if (!P.sought.some((x) => x.population === entry.population && x.contract === entry.contract)) P.sought.push(entry);
}

/**
 * The populations and contracts an authorized GO seeks: a local hunt exploration, a named hunting land, a hunt's ground.
 * Arch-Paket 3 (§13.4.5): populations are the areas'; the Umland of a town is the country around it, no hunt by itself.
 */
export function goSought(s, go, c) {
    const out = [];
    const add = (key) => { if (key && !out.some((x) => x.population === key)) out.push({ population: key }); };
    const named = (id) => isArea(s, id) && !s.places[id].umland_of ? populationsOf(s, id).filter(p=>!p.regional) : [];
    // a step within the area he is in (c.within, nothing booked) seeks its land's populations
    if (c.within) for (const p of named(c.within)) add(p.key);
    const to = typeof c.to === 'string' ? c.to : null;
    if (to) {
        // §5.8: the hunting land itself, or a place within the ground of a hunt he has taken on; never every place of an
        // area (going to a farm in the orchard country is no hunt)
        for (const p of named(to)) add(p.key);
        const line = lineage(s, to);
        for (const q of Object.values(s.quests || {})) if (q.status === 'active' && (q.taker || 'pc') === 'pc' && q.hunt?.area && line.includes(q.hunt.at))
            add(populationsOf(s, q.hunt.area).find((p) => p.species === q.hunt.species)?.key);
    }
    return out;
}

/**
 * The world hunts he has taken on whose habitat he stands in now: the contract the engine booked earlier is the
 * authorization (never his words alone). Only for the firewall's target exception (that population's creatures); it
 * neither blocks this turn's window nor covers anyone else.
 */
export function huntsHere(s) {
    const area = habitatOf(s, s.scene.at);
    return Object.values(s.quests || {}).filter((q) => q.status === 'active' && (q.taker || 'pc') === 'pc' && q.hunt?.area && q.hunt.area === area)
        .map((q) => ({ population: populationsOf(s, area).find((p) => p.species === q.hunt.species)?.key, hunt: q.id })).filter((x) => x.population);
}

/**
 * .163 (review of .162, R2): does a search's focus name this kind of creature? The engine's kind reading (namesKind:
 * noun phrase, stems, the kind words of the content) or the kind's head noun as a whole stemmed word of the focus
 * ("the next snapping turtle in the pond"). Never a part of a word ("broken boards" is no boar) and never a shared
 * adjective ("wild herbs" names no wild boar). It decides a firewall exception, so it reads words, not letters.
 */
export function focusNames(content, focus, kind, anchor = null) {
    const same = sameKinds(content);
    const one = (w) => same?.get(w) || w;
    const words = new Set([...kindWords(focus, { species: true }).words].map(one));
    const head = kindWords(kind, { species: true }).head;
    if (head && words.has(one(head))) return true;
    // the body plan's own kind words of the content (a boar's "swine"), as whole words too
    return (anchor?.kinds || []).some((k) => words.has(one(kindWords(k, { species: true }).head)));
}

/** What a successful search seeks: a population of the area here its words name, a contract's target kind. */
export function searchSought(s, content, focus, at = s.scene.at) {
    const out = [];
    if (!normText(focus)) return out;
    for (const pop of populationsOf(s, habitatOf(s, at))) {
        if (focusNames(content, focus, pop.species, content.anchors.get(pop.anchor))) out.push({ population: pop.key });
    }
    for (const q of Object.values(s.quests || {})) {
        if (q.status !== 'active' || (q.taker || 'pc') !== 'pc' || q.hunt) continue;
        if ((q.objectives || []).some((o) => KILL.has(o.verb) && o.what && focusNames(content, focus, o.what))) out.push({ contract: q.id });
    }
    // User30 .289 (C30-12/19): a search for stronger prey that names no kind ("something stronger") seeks the strongest
    // population of his land (the highest window; two alike: both), never anything fitted to his level
    if (!out.length && seeksStronger(focus)) {
        const pops = populationsOf(s, habitatOf(s, at)).filter((p) => Array.isArray(p.levels));
        const top = (p) => p.levels[1] * 100 + p.levels[0];
        const best = Math.max(...pops.map(top));
        for (const p of pops) if (top(p) === best) out.push({ population: p.key, strongest: true });
    }
    return out;
}

/**
 * .287 (GPT-287-03): a hunt – a search for living beings, a population of the place or above that its words name or a
 * contract's target (searchSought, the engine's kind reading), never inside a true Dungeon (its foes are the engine's).
 * Decided from its first try: it finds only what it seeks (commands.js), and it takes time (world.js, GPT-287-02).
 */
export const huntSearch = (s, content, place, focus) => !trueDungeonOf(s, place) && searchSought(s, content, focus, place).length > 0;

/**
 * .287 (GPT-287-03): the words of a hunt's focus besides what it seeks (keyOf words that are no word of a kind it seeks and
 * do not name that kind by the engine's kind reading): a combined search names its other thing by them ("the serpents and
 * the old snare"); "more ditch serpents along the ditch" names nothing else.
 */
export function besidesSought(s, content, focus, place) {
    const kinds = searchSought(s, content, focus, place).flatMap((x) => {
        if (x.population) { const pop = populationByKey(s, x.population); return pop ? [{ kind: pop.species, anchor: content.anchors.get(pop.anchor) }] : []; }
        return (s.quests[x.contract]?.objectives || []).filter((o) => KILL.has(o.verb) && o.what).map((o) => ({ kind: o.what, anchor: null }));
    });
    const own = new Set(kinds.flatMap((k) => keyOf(k.kind)));
    return keyOf(focus).filter((w) => !own.has(w) && !kinds.some((k) => focusNames(content, w, k.kind, k.anchor)));
}

/** N10-01 (ENT-443): what a hunt seeks, in words for the narrator ("grey wolves"), or null. */
export function huntPrey(s, content, focus, place) {
    const names = searchSought(s, content, focus, place).flatMap((x) => {
        if (x.population) { const pop = populationByKey(s, x.population); return pop ? [pop.species] : []; }
        return (s.quests[x.contract]?.objectives || []).filter((o) => KILL.has(o.verb) && o.what).map((o) => o.what);
    });
    return [...new Set(names)].join(' or ') || null;
}

/**
 * N10-01 (ENT-443): has he hunted this population (or, without one, what this focus seeks) in this habitat before, with
 * success? An ordinary hunt no longer rolls; one that goes on reaches its quarry (quarry.js, commands.js).
 */
export function huntedBefore(s, content, place, focus, population = null) {
    const area = habitatOf(s, place);
    const wanted = population ? [population] : searchSought(s, content, focus, place).map((x) => x.population).filter(Boolean);
    if (!wanted.length) return false;
    return (s.searches || []).some((x) => x.success && x.turn < s.turn && (area ? habitatOf(s, x.at) === area : x.at === place)
        && (wanted.includes(x.quarry?.population) || searchSought(s, content, (x.focus || []).join(' '), x.at).some((y) => wanted.includes(y.population))));
}

/**
 * .287 (GPT-U26-06): the same search again at an unchanged place (features.js searchedBefore) goes on when it is a hunt
 * (huntSearch) and time has passed since it: the animals of a habitat come and go, its features, traps and ways do not.
 * Such a repeat finds only the beings it seeks, no hidden feature, way or thing (commands.js); everything else stays
 * Patch 6's: no dice until something there has changed. GPT-287-02: every hunt he searched takes time (world.js).
 */
/**
 * K1 (GPT-K-02, ported in Arch-Paket 3): the incidental minimum a hunt he searched in this turn still owes – a search for
 * living beings (huntSearch) or one the engine chose a quarry for, rolled here or booked on his arrival – where no time
 * passed after it: one rule for the applied reply (world.js) and the reply the world never received (runtime.js), so the
 * same hunt goes on later and is never a free roll. None for a search not done (refused, searched already, held for an
 * arrival that did not come: no record).
 */
export function huntOwed(s, content, { used = 0, cap = Infinity } = {}) {
    const hunt = (s.searches || []).filter((x) => x.turn === s.turn && (x.quarry || huntSearch(s, content, x.at, (x.focus || []).join(' ')))).at(-1);
    if (!hunt || s.clock.minute > hunt.minute) return 0;
    return Math.min(content.rules.time.engine_clock.go_min_same_settlement, Math.max(0, cap - used));
}

export function searchGoesOn(s, content, prior, place, focus) {
    return !!prior && (prior.minute ?? s.clock.minute) < s.clock.minute && huntSearch(s, content, place, focus);
}

/**
 * World applier: is this new creature the contact his authorized seeking this turn was for, where he actually is now
 * (the population of the place he reached, after the arrivals this reply applied)?
 */
export function soughtMatch(s, content, sought, id) {
    const e = s.entities[id];
    if (!e || e.kind !== 'creature' || !(sought || []).length) return false;
    const area = habitatOf(s, s.scene.at);
    const member = populationOf(s, e);
    for (const x of sought) {
        if (x.population && member?.key === x.population && member.area === area) return true;
        if (x.contract && !member) {
            const q = s.quests?.[x.contract];
            const anchor = content.anchors.get(e.anchor || e.profile?.anchor);
            if (q?.status === 'active' && (q.objectives || []).some((o) => KILL.has(o.verb) && namesKind(o.what, e.species, anchor, sameKinds(content)))) return true;
        }
    }
    return false;
}

/** The frame (travel, wild, street, inside), the day part and the base chance of an exposure. */
function frameOf(s, content, exposure) {
    const R = content.rules.pulse;
    let frame, minute;
    if (exposure.type === 'travel') { frame = 'travel'; minute = exposure.leg.minute; }
    else if (exposure.type === 'pause') {
        frame = shopFront(s,s.scene.at) ? 'street' : sceneFrame(s, content);
        // An exposed plan touching night uses that phase once. Otherwise use the predominant phase.
        const count = { day: 0, evening: 0, night: 0 };
        for (let m = 0; m < exposure.pause.minutes; m += 15) count[phaseAt(exposure.pause.start + m)]++;
        minute = null;
        exposure.phase = exposure.window?.night != null && exposure.safety !== 'safe' ? 'night' : PHASES.reduce((a, b) => (count[b] > count[a] ? b : a), phaseAt(exposure.pause.start));
    } else { frame = sceneFrame(s, content); minute = s.clock.minute; }
    const phase = exposure.phase || phaseAt(minute);
    let base = R.base[frame][phase];
    // Patch 5's share stays the travel rule's: rules.travel.leg_event_pct scales the travel row
    const leg = content.rules.travel?.leg_event_pct;
    if (frame === 'travel' && Number.isFinite(leg) && R.base.travel.day) base = (base * leg) / R.base.travel.day;
    return { frame, phase, base };
}

/** The coarse kind of an open window: frame x day part weights, repetition, world evidence for danger. */
export function kindOf(s, content, frame, phase, exposure, recent, dz = null) {
    const R = content.rules.pulse;
    const i = PHASES.indexOf(phase);
    const w = Object.fromEntries(Object.entries(R.kinds[frame] || {}).map(([k, v]) => [k, v[i] ?? v[0]]));
    if (exposure.type === 'pause') for (const k of PAUSE_BARRED[exposure.safety] || PAUSE_BARRED.safe) delete w[k];
    // package B: in a Dungeon danger is a free minion slot of his level, a meeting a company inside on it; a share
    // with nothing behind it falls away (the draw spreads it over the rest)
    if (dz) {
        if (!dz.slot) delete w.danger;
        if (!dz.companies.length) delete w.meeting;
    } else if(exposure.road){
        const {type,danger}=exposure.road;
        if(w.danger)w.danger=Math.round(w.danger*danger);
        if(w.meeting)w.meeting=Math.round(w.meeting*(type==='highway'?1.6:type==='country'?1:.6));
        if(w.obstacle && ['pass','trail'].includes(type))w.obstacle*=2;
        if(w.trace && ['wild','forest'].includes(type))w.trace*=2;
    } else if (w.danger) {
        const line = lineage(s, s.scene.at);
        // Only campaign bookings carry the historical danger bonus. The atlas changes species only.
        const backed = populationsOf(s, habitatOf(s, s.scene.at)).some(p=>!p.regional) || line.some((id) => Array.isArray(s.places[id]?.encounter_levels));
        if (!backed) w.danger = Math.floor(w.danger / 2);
    }
    const last = recent.at(-1)?.kind;
    for (const r of recent.slice(0, -1)) if (w[r.kind]) w[r.kind] = Math.ceil(w[r.kind] / 2);
    if (last && w[last] != null && Object.entries(w).some(([k, v]) => k !== last && v > 0)) w[last] = 0;
    const entries = Object.entries(w).filter(([, v]) => v > 0);
    const total = entries.reduce((a, [, v]) => a + v, 0);
    if (!total) return null;
    let r = exposure.draw?exposure.draw('kind',total):draw(s, 'pulse.kind', total);
    for (const [k, v] of entries) { if (r < v) return k; r -= v; }
    return entries.at(-1)[0];
}

/**
 * Package B: what a Dungeon window can hold where he is: the level, the free minion slot that may come to him (none
 * when this turn already holds an encounter reference) and the companies inside on his level.
 */
function dungeonWindow(s, root) {
    const x = livingOf(s, root);
    const floor = Math.max(1, floorAt(s, s.scene.at));
    const bound = x?.ahead?.turn === s.turn; // a reference of this turn already: never a second one
    return { root, floor, cycle: x?.cycle ?? null, slot: x && !bound ? wanderSlot(s, root, floor) : null, companies: companiesHere(s, root, floor) };
}

/** Package B: has this turn already reserved the Dungeon's encounter (a wandering minion)? Then no DUNGEON AHEAD. */
export function aheadReserved(s, ctx, root) {
    const x = livingOf(s, root);
    return ctx.pulse?.reservedAhead === root || !!(x?.ahead?.wander && x.ahead.turn === s.turn);
}

/** The chance of this turn's window: base x the miss streak, capped (V3, plan §2 D). Since .269 the Dungeon's rule. */
export function pulseChance(content, base, misses) {
    const R = content.rules.pulse;
    return Math.min(R.cap_abs, R.cap_mult * base, base * (1 + R.step * misses));
}

/**
 * .269 (User19, rules.pulse.additive): the chance of a window outside a Dungeon, additive and capped:
 * base + environment + evening/night (travel and wilderness only) + the region's count (one point per closed roll,
 * capped). Returns the count-free part as base for the event. A Dungeon keeps pulseChance with its own count.
 */
export function pulseWindow(content, frame, phase, legacyBase, count) {
    const A = content.rules.pulse.additive;
    if (!A || frame === 'dungeon') return { base: legacyBase, p: pulseChance(content, legacyBase, count) };
    const base = A.base + (A.env[frame] ?? 0) + (A.phase_frames.includes(frame) ? (A.phase[phase] ?? 0) : 0);
    return { base, p: Math.min(A.cap, base + Math.min(A.count_cap, A.step * count)) };
}

const KIND_TEXT = {
    meeting: 'a MEETING: people or creatures of this place who do not attack him (travellers, locals, an animal, someone who wants something of him)',
    life: 'TOWN LIFE: news, a commotion, a procession, a request or a market scene he can take up or ignore',
    trouble: 'TROUBLE: tension close to him (a quarrel, a demand, an attempted theft); nobody strikes first or takes anything of his in this reply',
    obstacle: 'an OBSTACLE: the way or the weather turns against him (a washed-out ford, a fallen tree, a storm); no foe',
    trace: 'a TRACE or FIND: tracks, remains, a sign of something nearby, a thing lying here; nothing is taken, followed or entered unless he chooses',
    strange: 'something STRANGE: an odd light, sound, magic or wonder; it has no effect on him unless he acts on it',
    danger: 'DANGER: ONE group of this land\'s people or creatures turns on him or bars his way with hostile intent; its strength is the land\'s (AREA LEVELS, populations), never his; nobody else joins it',
};
// Use the existing window's roll to choose a visible prompt cue. No extra draw or world effect.
const CUES = {
    trace: [
        'A recent change with a concrete implication for a person or route',
        'A visible abandoned object or landmark with an immediate useful choice',
        'A sign of an event that can be understood from here and freely passed by',
    ],
    obstacle: [
        'An unstable crossing with a visible detour or a safe turn back',
        'A temporary route disruption caused by terrain or local activity',
        'A loss of visibility or footing that offers a clear way to continue safely at a cost',
    ],
};
// .278 B1 (1A, GPT-B-02): which obstacle cue of a leg blocks the way (a new decision of his is needed: a detour, another
// way, turning back) and which only makes the going hard (he goes on, at a cost); in the order of CUES.obstacle
const OBSTACLE_HALTS = [
    { key: 'crossing', halt: true },
    { key: 'disruption', halt: true },
    { key: 'footing', halt: false },
];
/** The obstacle cue of an open travel window: the same pick as its narrator cue (eventCue), no second die. */
export const travelObstacle = (d) => (d.forced_cue && OBSTACLE_HALTS.find((o) => o.key === d.forced_cue)) || OBSTACLE_HALTS[Math.round(d.roll * 100) % OBSTACLE_HALTS.length];

// .281 Etappe 10 (Fachplan B 2B, §4.2; WELT-20, ENT-68, ENT-148): the play kinds (rules.pulse.cues) of the kinds whose cue
// only shapes the event; obstacle keeps the three cues above (their order decides a leg's halt) and danger its rule
const PLAY_KINDS = new Set(['meeting', 'life', 'trouble', 'trace', 'strange']);
// 2E (§4.5, U5, ENT-61): the kinds an ongoing conversation keeps at the edge of the scene; a danger may interrupt it
const TALK_KINDS = PLAY_KINDS;
const roll100 = (d) => Math.round(Number(d?.roll || 0) * 100);

/**
 * 2B: the play kind of an open window, chosen with the window's own roll (roll x 100 mod n over the entries whose frames
 * fit, the pattern of the cues above; no second die, no deck memory): about one trace or strange window in rare_cue.every
 * out in the wild and in a Dungeon is the rare one (a place, a wonder or a sign; never a valuable thing, ENT-148).
 * Returns the rules entry {key, text} or null (another kind, or content without play kinds).
 */
export function playOf(content, d) {
    const R = content?.rules?.pulse;
    if (!d?.open || !PLAY_KINDS.has(d.kind) || !R?.cues?.[d.kind]) return null;
    const r = roll100(d);
    const rare = R.rare_cue;
    if (rare && rare.kinds?.includes(d.kind) && rare.frames?.includes(d.frame) && r % rare.every === 0) return rare;
    const list = R.cues[d.kind].filter((x) => !x.frames || x.frames.includes(d.frame));
    return list.length ? list[r % list.length] : null;
}

/**
 * 2B: the motif of the place an open window happens at (rules.pulse.place_motifs), its key or null. In this order: for a
 * leg the place he goes to, else the window's place and the places it lies in (never the realm): the head noun of the
 * name (settlement.js headNoun) against the motif's words; then a village, for a place in a settlement of that size; then,
 * for a leg with an end in a settlement, the road near the town. Inside a Dungeon none (its own text). Only a line for the
 * narrator: no decision of the engine rests on it.
 */
export function placeMotif(s, content, d, exposure = null) {
    const M = content?.rules?.pulse?.place_motifs;
    if (!M?.length || !d?.open || d.frame === 'dungeon') return null;
    const up = (id) => lineage(s, id).filter((x) => s.places[x].kind !== 'realm');
    const named = (ids) => {
        for (const id of ids) {
            const h = headNoun(s.places[id]?.name);
            const m = h && M.find((x) => x.words?.some((w) => h === w || h === `${w}s`));
            if (m) return m;
        }
        return null;
    };
    const village = (id) => (id && settlementOf(s, id) && settlementSize(s, content, id) === 'village' ? M.find((x) => x.size === 'village') : null);
    if (d.exposure === 'travel') {
        const to = typeof exposure?.leg?.go?.to === 'string' ? exposure.leg.go.to : null;
        const local=d.road?.site.at;
        const m = (local && named(up(local))) || (to && named(up(to))) || ([d.at, to].some((id) => id && settlementOf(s, id)) ? M.find((x) => x.leg) : null);
        return m?.key || null;
    }
    return (d.at && (named(up(d.at)) || village(d.at)))?.key || null;
}

/** The rules entry of a recorded play kind (or the rare one), else the pick of the window's roll (an older record). */
function playText(content, d) {
    const R = content.rules.pulse;
    const own = d.cue && [...(R.cues[d.kind] || []), ...(R.rare_cue ? [R.rare_cue] : [])].find((x) => x.key === d.cue);
    return (own || playOf(content, d))?.text || null;
}

/**
 * The cue line of an open window beside its PULSE line (PLAYER ACTIONS; the booked fact's own line, ENT-324): the play
 * kind with the motif of its place and his stance (2B: ignore, watch or follow up), and in a conversation the soft
 * protection (2E). opts: {content: the rules' play kinds and motifs (without them the cues above), talk: a person here
 * he is talking with (context.js, interlocutorScores >= 50; only a scene window, no threat here)}.
 */
export const eventCue = (d, { content = null, talk = false } = {}) => {
    if (!d?.open) return '';
    if (d.encounter) return encounterCue(d,talk);
    if (d.kind === 'danger') return 'Show visible numbers, weapons, bearing and signs of danger early enough for a choice between dealing, avoiding or fighting. Convey an evident advantage through what he sees; keep exact levels and HP hidden.';
    // .278 B1 (1D): an obstacle of a pause is its own cause (weather or the ground), not a cue of the road
    if (d.kind === 'obstacle' && d.exposure === 'pause') return '';
    // .281 Etappe 10: a pause the window cut short has the engine's cause as its line (lineFor); no play kind beside it
    // (until .281 only trace and obstacle had cues, and neither ever cuts a pause short)
    if (d.interrupt) return '';
    let cue;
    if (d.kind === 'obstacle' || !content?.rules?.pulse?.cues?.[d.kind]) {
        const cues = CUES[d.kind];
        if (!cues) return '';
        cue = cues[roll100(d) % cues.length].toLowerCase();
    } else cue = playText(content, d);
    if (!cue) return '';
    const motif = d.place_motif && content?.rules?.pulse?.place_motifs?.find((x) => x.key === d.place_motif);
    const at = motif ? ` (in keeping with the place: ${motif.text})` : '';
    // a passing event of a leg is noticed on the way and passed by (THE ROAD says how: once); .280 (Fable V5) a halt's
    // obstacle blocks the way on: the choice is his, never an arrival past it
    if (d.exposure === 'travel' && d.passing) return `Consider ${cue}${at}. Avoid repeating a recent incident. He may ignore or watch it; following it up is his own later choice.`;
    if (d.exposure === 'travel' && d.halt) return `Consider ${cue}. Avoid repeating a recent incident. The way on is blocked here: give the player a concrete choice (a detour, another way, turning back) without reaching the target in this reply.`;
    const conversation = talk && d.exposure === 'scene' && TALK_KINDS.has(d.kind) ? ' Keep the conversation first: this happens at the edge of the scene or is noticed in passing; it does not take the conversation over.' : '';
    return `Consider ${cue}${at}. Avoid repeating a recent incident. He may ignore it, watch it or follow it up: give the player a concrete choice and allow ignoring a clue when the route is clear.${conversation}`;
};
const FRAME_TEXT = { wild: 'out in the land', street: 'in the street', inside: 'indoors' };
// package B: the kinds inside a Dungeon (danger is its wandering minion, a meeting one of the companies inside)
const DUNGEON_TEXT = {
    meeting: (d) => `OTHER ADVENTURERS: ${d.company || 'a company inside'} of this level cross his way (the engine's company; they do not attack him)`,
    trace: () => 'a TRACE or FIND: tracks, remains, a sign of what lives on this level, a thing lying here; nothing is taken, followed or entered unless he chooses',
    strange: () => 'something STRANGE: an odd light, sound, draught or old magic of this place; it has no effect on him unless he acts on it',
};
const wanderCause = (who, many) => `${who} of this level ${many ? 'come' : 'comes'} upon him (the engine's encounter; exactly these, nothing else)`;

function toward(s, go) {
    return go?.to ? placeName(s, go.to) : go?.journey || go?.name || 'where he is going';
}

const watcherName = (s, id) => (id === 'pc' ? 'Alaric' : s.entities[id]?.name || s.entities[id]?.descriptors?.[0] || id);
/** .278 B1 (1D): the watch's part of an interrupted pause, as the engine decided it (cut.watch), for the narrator. */
function watchLine(s, x) {
    const w = x.watch;
    if (!w?.who?.length) return '';
    const names = w.who.map((id) => watcherName(s, id)).join(' and ');
    const keeps = `${names} ${w.who.length > 1 ? 'were' : 'was'} keeping watch (no rest of ${w.who.length > 1 ? 'theirs' : 'it'} for that time)`;
    if (w.seen === true) return ` ${keeps}: ${watcherName(s, w.by)} sees them coming in time (the engine's watch check): none of them comes on the camp unseen, and everyone is awake and ready as they close; how far off they are when seen is as the ground and the dark allow, nothing more.`;
    if (w.seen === false) return ` ${keeps}: ${watcherName(s, w.by)} does not see them before they are close (the engine's watch check); they may still come on the camp unseen.`;
    return ` ${keeps}.`;
}

/** The one narrator line of this turn's window (ctx.extra): none for a quiet scene. */
function lineFor(s, content, d, exposure, held, later) {
    if (exposure.type === 'travel') {
        // R3a (UI-1): a step whose walk a hidden trap stops never gets on the road (THE WAY tells where it ends)
        if (exposure.leg.go?.stop) return null;
        const to = toward(s, exposure.leg.go);
        // the held and quiet lines are Patch 5's own (ROAD AHEAD is this frame); only the open one is PULSE's
        if (held.length) return `THE ROAD — ${held.map((id) => sceneHandle(s, content, id)).join(', ')} ${held.length > 1 ? 'are' : 'is'} still here as he goes on toward ${to}: the story shows how they take it; nothing new meets him on this leg.`;
        if (d?.road) return roadLine(s,d,to);
        if (!d?.open) return `THE ROAD — this leg toward ${to} is uneventful: no ambush, attack or obstacle meets him on it. Scenery, weather, far-off animals and harmless travellers are atmosphere; carry the travel forward until he arrives or the day's travel ends, and leave every choice about it to him.`;
        // .278 B1 (1A, U1): a passing event happens on the way and the journey goes on; only a halt stops it
        if (d.passing) return `THE ROAD — PULSE (the engine's; ${d.phase}): on this leg toward ${to} he notices ONE thing in passing: ${d.kind === 'obstacle' ? 'hard going on the way (poor footing, mud, fog or a steep stretch), no foe: it costs him effort or time, he gets through' : KIND_TEXT[d.kind]}. It does not stop the journey: carry it on to ${to} in this reply. Tell where on the way it happens. He does not trade, follow, enter or turn aside for it unless he chose that himself; what he makes of it later is his decision.`;
        const blocked = d.kind === 'obstacle' ? 'an OBSTACLE that blocks the way on (a washed-out ford, a fallen tree across the track, a broken bridge, a closed road); no foe; the way is blocked' : KIND_TEXT[d.kind];
        return `THE ROAD — PULSE (the engine's; ${d.phase}): on this leg toward ${to} ONE concrete thing happens: ${blocked}. It is a real stop short of ${to} (the one exception to carrying the way forward): he does not reach ${to} in this reply, and nothing of his later steps happens; what he does about it is his decision.`;
    }
    if (held.length) return `STILL HERE (PULSE) — ${held.map((id) => sceneHandle(s, content, id)).join(', ')}: the threat is still present; no new foe is brought into this scene while it is.`;
    if (!d?.open) return null;
    const dungeon = d.frame === 'dungeon';
    const where = dungeon ? `level ${d.floor}` : `${d.phase}, ${FRAME_TEXT[d.frame] || d.frame}`;
    const cause = (x) => (x.who ? wanderCause(x.who, x.many) : x.cue ? PAUSE_OBSTACLE.find((o) => o.cue === x.cue)?.text || CAUSE_TEXT[x.cause] : CAUSE_TEXT[x.cause]);
    if (exposure.type === 'pause' && d.interrupt) {
        const x = d.interrupt;
        const resting = x.kind !== 'wait';
        const wait = x.later ? ' his later steps of this message wait (NOT DONE), and' : '';
        const watch = watchLine(s, x);
        if (x.at_end) return `REST INTERRUPTED (the engine's; ${where}) — at the end of his ${x.of_min} min ${x.kind} (booked in full${resting ? ', with its recovery' : ''}), at ${formatClock(x.minute)}: ${cause(x)}.${watch} Tell this cause as what meets him as his ${x.kind} ends;${wait} what he does now is his decision.`;
        return `REST INTERRUPTED (the engine's; ${where}) — at ${formatClock(x.minute)}, after ${x.after_min} of the ${x.of_min} min he chose for his ${x.kind} (booked: ${x.after_min} min${resting ? ', recovery for those minutes only' : ''}): ${cause(x)}.${watch} Tell this cause as what ends his ${x.kind}; he gets no more of it,${wait} what he does now is his decision.`;
    }
    // .278 B1 (1D, D3-B): the weather his shelter keeps off happens and passes; the rest goes on as booked
    if (exposure.type === 'pause' && d.sheltered) return `PULSE (the engine's; ${where}) — during his ${pauseWord(exposure.pause.kind)} the weather turns: a storm, driving rain or biting cold. His shelter (${typeof d.sheltered === 'string' ? d.sheltered : 'where he camps'}) keeps it off: he stays dry, the weather passes outside, and the ${pauseWord(exposure.pause.kind)} goes on as booked (it is not cut short).`;
    const what = dungeon && DUNGEON_TEXT[d.kind] ? `${DUNGEON_TEXT[d.kind](d)}. No foe: the level's foes come only as the engine adds them` : KIND_TEXT[d.kind];
    if (exposure.type === 'pause') {
        const at = later ? ` (at the end of step ${exposure.pause.seq}, before his next steps)` : '';
        return `PULSE (the engine's; ${where}) — before he settles or as his ${pauseWord(exposure.pause.kind)} ends${at}, ONE thing happens that he notices: ${what}. The ${pauseWord(exposure.pause.kind)} itself is as booked.`;
    }
    // package B: the wandering minion comes to him here (not ahead where he arrives); the one encounter of this turn
    if (dungeon && d.wander) return `PULSE (the engine's; ${where}) — DANGER: ${d.wander.who} of this level ${d.wander.many ? 'come' : 'comes'} to him here, where he is (the engine's encounter for this reply; exactly these, nothing else, and no other foe). What he does about it is his decision.`;
    if (dungeon) return `PULSE (the engine's; ${where}) — ONE thing happens around him that he notices: ${what}. It moves him nowhere and binds him to nothing; what he does about it is his decision.`;
    return `PULSE (the engine's; ${where}) — ONE concrete thing happens around him that he notices: ${KIND_TEXT[d.kind]}. It takes nothing of his, moves him nowhere and binds him to nothing; what he does about it is his decision. If nothing of this kind can fit the scene, nothing happens.`;
}

/** An open price or payment decision of this message: no window (plan §5.3). */
const hardStop = (s, ctx) => ctx.resolutions.some((r) => HARD_STOP.has(r.type) && r.status === 'pending')
    || (s.decisions || []).some((x) => x.kind === 'payment' && x.state === 'needs_confirmation' && x.turn === s.turn);

// A night is identified by its 22:00 start, including the stretch past midnight.
function pauseWindow(s, exposure) {
    const {start, minutes} = exposure.pause;
    const end = start + minutes;
    const dusk = Math.floor((end-1-1320)/1440)*1440+1320;
    const night = start < dusk + 480 ? dusk : null;
    const prev = s.pulse?.pause;
    const continued = !!prev && prev.at === s.scene.at && prev.turn === s.turn-1 &&
        prev.end === start && end <= prev.start+1440 && prev.safety === exposure.safety &&
        (night === null || prev.night === night);
    return {start:continued ? prev.start : start, end, night:continued ? prev.night : night,
        safety:exposure.safety, continued};
}

/** The dynamic exclusions after the handlers (the resolutions of this message). */
function dynamicReason(s, ctx, ordered, exposure, early = false) {
    const P = ctx.pulse;
    // .278 B1 (1B, U2): a leg that claimed the window before the Dungeon's reservation keeps it (the reservation is the
    // Dungeon's encounter, the leg's window the land's); any other turn with DUNGEON AHEAD draws nothing (U3)
    if (P.dungeonAhead && !(P.legClaim && exposure.type === 'travel')) return 'dungeon_ahead';
    // .278 B1 (1B): the leg out of a Dungeon has its window on the land outside, decided after the traps of its way
    // (until .277: 'dungeon_leg', no window on it)
    // GPR2 (UI-1): the walk of this leg stops at a hidden trap before it reaches the road: no window for a leg not taken
    if (exposure.type === 'travel' && exposure.leg.go?.stop) return 'halt';
    if (hardStop(s, ctx)) return 'hard_stop';
    const types = ordered.map((c) => c.type);
    if (types.includes('board.read') && types.every((t) => t === 'board.read' || t === 'go') && exposure.type !== 'travel') return 'board';
    // a pause claimed in its handler is booked: the message is not invalid (its own resolution follows)
    if (!early && ordered.length && !ctx.resolutions.some((r) => !['refused', 'clarify'].includes(r.status))) return 'invalid';
    if (P.sought.length && exposure.type !== 'travel') return 'sought';
    if (exposure.window?.continued) return 'pause_block';
    return null;
}

// One authorization, one narrator call and one primary decision. Forecast
// additional passing windows only up to the first real stop. The reducer
// applies streaks and memory only for the minutes subsequently booked.
export function roadPulse(s,content,exposure,plan,prior=[]){
    const start=exposure.leg.minute,frame='travel',region=PULSE_REGION[frame];
    const evidence=roadEvidence(s,plan),checks=[],passing=[],encounters={};
    let count=s.pulse?.counts?.[region]??0,recent=s.pulse?.recent||[],primary;
    for(const part of prior)for(const [after,kind] of part.checks){
        count=kind?0:count+1;
        if(kind)recent=[...recent,{kind,family:part.encounters?.[after]?.family}].slice(-4);
    }
    for(const {after,roll,draw} of roadWindows(seedOf(s),start,plan.minutes)){
        const road=evidence(after),phase=phaseAt(start+after);
        const {base:legacy}=frameOf(s,content,{...exposure,phase});
        const chance=pulseWindow(content,frame,phase,legacy,count);
        const cap=content.rules.pulse.additive?.cap??100;
        const p=Math.min(cap,Math.max(0,chance.p+road.modifier));
        const kind=roll<p?kindOf(s,content,frame,phase,{...exposure,road,draw},recent):null;
        const d={v:PULSE_VERSION,turn:s.turn,at:road.at||exposure.leg.from||s.scene.at,exposure:frame,frame,phase,
            base:chance.base,region,misses_before:count,p,roll,open:!!kind,kind,leg:exposure.leg.seq};
        classifyTravel(d);
        if(d.open){
            d.encounter=regionalEncounter(s,content,d,{road,recent,draw});
            encounters[after]=d.encounter;
        }
        checks.push([after,kind]);
        if(!primary || kind){
            const site={after,type:road.type,phase,kind};
            if(road.at)site.at=road.at;
            // Passing traces use the optional, version-locked hint slot.
            if(kind==='danger' && d.encounter?.group?.species)site.species=d.encounter.group.species;
            primary={...d,road:{minutes:plan.minutes,checks,site,encounters}};
            if(d.passing)passing.push({...site,glimpse:glimpse(d.encounter)});
        }
        if(d.halt)break;
        count=kind?0:count+1;
        if(kind)recent=[...recent,{kind,family:d.encounter.family}].slice(-4);
    }
    if(primary){
        if(primary.passing)passing.pop();
        primary.road.before=passing.slice(-3);
    }
    return primary;
}

function classifyTravel(d){
    const cue=d.open && d.kind==='obstacle'?travelObstacle(d):null;
    d.halt=!!d.open && (d.kind==='danger'||!!cue?.halt);
    d.passing=!!d.open && !d.halt;
    if(cue)d.cue=cue.key;
}

function roadLine(s,d,to){
    const {site,before,minutes}=d.road;
    const where=x=>`${x.step?'step '+x.step+' ':''}+${x.after} min (${x.phase}, ${x.type}${x.at?', '+placeName(s,x.at):''})`;
    const legs=d.road.stages?.map(x=>`step ${x.seq} ${x.minutes} min`).join(', ');
    const start=legs?`THE ROAD — ${legs}. The main window is on step ${d.leg} toward ${to}. No extra stops. `
        :`THE ROAD — ${minutes} min to ${to} on this leg. No visits or discoveries en route. `;
    if(!d.open)return start+'Quiet journey. Carry him through without interruption.';
    const prior=before.length?'Briefly in passing, no stops or actions: '+before.map(x=>where(x)+' '+(x.glimpse||x.kind)).join(', ')+'. ':'';
    const cue=d.kind==='obstacle'?(d.halt?'blocked way, no foe':'difficult footing, no foe'):KIND_TEXT[d.kind];
    const local=!d.encounter && site.species?' Local species if relevant: '+site.species+'.':'';
    const end=d.halt?`Stop here after ${site.after} min${legs?' of step '+d.leg:''}, short of ${to}. No later steps. His response is his choice.`:
        `In passing only. No turn aside, action or trade. Continue to ${to}${legs?' and complete the remaining authorized steps':''} in this reply.`;
    return start+prior+'PULSE at '+where(site)+' — '+cue+'.'+local+' '+end;
}


/**
 * The one decision for an exposure: the exclusions known now, held threats, the one draw, the kind, its event.
 * early: claimed by a pause's handler before its booking (the later steps of the message are not resolved yet).
 */
function settle(s, content, ctx, emit, ordered, exposure, early = false) {
    const P = ctx.pulse;
    const R = content.rules.pulse;
    if (exposure.type === 'pause') {
        exposure.safety = pauseSafety(s, content, s.scene.at, exposure.command || null);
        exposure.window = pauseWindow(s,exposure);
    }
    const target=exposure.leg?.go?.to;
    const plan=exposure.type==='travel' && typeof target==='string' && travelPlan(s,content,s.scene.at,target);
    const mapped=mappedRoad(plan);
    // Repeating "continue" cannot skip a paid stretch after a halt.
    let reason = ((mapped || exposure.type === 'pause') && P.reason==='repeat'?null:P.reason) || dynamicReason(s, ctx, ordered, exposure, early);
    const held = !reason ? heldThreats(s, exposure.leg?.go) : [];
    if (!reason && held.length) reason = 'held';
    let d = null;
    if (!reason) {
        // tests and scripted host smokes only (rules.pulse.force, null in the product): replaces the draw, optionally only
        // for a player message containing `when`; a list holds one such entry per message (the first that fits)
        const input = String(s.inputs?.at(-1)?.input || '');
        const forced = (Array.isArray(R.force) ? R.force : [R.force]).find((f) => f && typeof f.open === 'boolean' && (!f.when || input.includes(f.when))) || null;
        const { frame, phase, base: legacyBase } = frameOf(s, content, exposure);
        // Explicit fixtures can still exercise previously saved windows.
        // No ordinary scene advances the shared streak or supplies a cue.
        if (exposure.type==='scene' && !forced && !P.dungeon && frame!=='dungeon' && !huntsHere(s).length)
            return {exposure,reason:'narrator',held,d:null,emitted:true};
        const st = s.pulse || { misses: 0, recent: [] };
        const region = PULSE_REGION[frame];
        const count = st.counts?.[region] ?? 0;
        const chance = pulseWindow(content, frame, phase, legacyBase, count);
        const base = chance.base;
        const p = Math.round(chance.p * 100) / 100;
        const roll = draw(s, 'pulse', 10000) / 100;
        if(mapped && !forced){
            d=roadPulse(s,content,exposure,plan);
            const parts=[{leg:exposure.leg,minutes:plan.minutes,checks:d?.road.checks||[],encounters:d?.road.encounters||{}}];
            const out={exposure,reason:d?null:'between_windows',held,d:d||null,emitted:false,parts};
            if(!early)emitDecision(s,content,emit,out);
            return out;
        }
        const open = forced ? forced.open : roll < p;
        const barred = exposure.type === 'pause' ? PAUSE_BARRED[exposure.safety] : null;
        const dz = frame === 'dungeon' ? dungeonWindow(s, P.dungeon) : null;
        const available = (k) => !dz || (k === 'danger' ? !!dz.slot : k === 'meeting' ? dz.companies.length > 0 : true);
        const kind = open ? (forced?.kind && !barred?.has(forced.kind) && available(forced.kind) ? forced.kind : kindOf(s, content, frame, phase, exposure, st.recent || [], dz)) : null;
        d = { v: PULSE_VERSION, turn: s.turn, at: s.scene.at, exposure: exposure.type, frame, phase, base: Math.round(base * 100) / 100, region, misses_before: count, p, roll, open: open && !!kind, kind, leg: exposure.leg?.seq ?? null,
            ...(exposure.type === 'pause' ? { safety: exposure.safety, window:exposure.window } : {}), ...(dz ? { floor: dz.floor } : {}), ...(forced ? { forced: true } : {}),
            // tests and scripted host smokes only (rules.pulse.force.cue): the obstacle's cue instead of the roll's
            ...(forced?.cue ? { forced_cue: forced.cue } : {}) };
        // package B: an open danger in a Dungeon is its free minion slot, bound for this reply with the draw
        if (d.open && d.kind === 'danger' && dz?.slot) {
            d.wander = { dungeon: dz.root, cycle: dz.cycle, floor: dz.floor, slot: dz.slot.id, ref: dz.slot.ref, who: encounterRoster(s,dz.slot) || slotSay(dz.slot), many: (dz.slot.entities?.length ? dz.slot.entities.filter(id=>s.entities[id]?.status!=='dead' && !s.entities[id]?.fled && !s.entities[id]?.surrendered_to).length : dz.slot.count) > 1 };
            P.reservedAhead = dz.root;
        }
        if (d.open && d.kind === 'meeting' && dz) d.company = dz.companies[0].name;
        // .278 B1 (1A, U1, GPT-B-02): on a leg only a danger or an obstacle that blocks the way halts the journey; the
        // obstacle's cue is the one the narrator gets (eventCue: the same roll), so the stop and the story agree
        if (exposure.type === 'travel') classifyTravel(d);
        const encounter = regionalEncounter(s,content,d,{recent:st.recent || [],draw:(tag,n)=>draw(s,'pulse.'+tag,n)});
        if (encounter) d.encounter = encounter;
    }
    // early: the event goes out once a pause's cut is known (pulseClaimPause adds d.interrupt)
    const out = { exposure, reason, held, d, emitted: false };
    if (!early) emitDecision(s, content, emit, out);
    return out;
}

function emitDecision(s, content, emit, out) {
    if (out.emitted) return;
    out.emitted = true;
    // .281 Etappe 10 (Fachplan B 2A, §2.2, 1E): the world evidence of an open window that is no halt, decided once with the
    // window (its own roll, no second die; hint_slot.js anchorFor): diagnosis in pulse.rolled and auth.pulse, and the
    // occasion the hint slot may offer. A halt's event dominates: none; a window with no free evidence carries none
    if (out.d?.open && !out.d.halt) {
        const anchor = anchorFor(s, out.d, out.exposure);
        const pop = out.d.encounter?.group?.population;
        if (anchor && !(pop && anchor.type === 'population' && anchor.ref !== pop)) out.d.anchor = anchor;
        // 2B (§2.2: pulse.rolled.cue, the play kind's key): its play kind and the motif of its place, from the same roll;
        // the obstacle of a leg keeps the cue that decided its halt (settle), every halt its own cause
        const play = playOf(content, out.d);
        if (play && !out.d.cue) out.d.cue = play.key;
        const motif = placeMotif(s, content, out.d, out.exposure);
        if (motif) out.d.place_motif = motif;
    }
    if(out.d?.road && out.parts?.length>1){
        out.d.road.stages=out.parts.map(({leg,minutes,checks,encounters})=>({
            seq:leg.seq,minutes,checks,encounters,...(leg.go.booked_min?{booked:leg.go.booked_min}:{})
        }));
    }else if(out.d?.road && out.exposure.leg.go.booked_min)out.d.road.booked=out.exposure.leg.go.booked_min;
    if (out.d) emit({ t: 'pulse.rolled', d: out.d });
    // package B: the wandering minion's reservation, the turn's one encounter reference (living.js slotForNew reads it)
    const w = out.d?.wander;
    if (w) emit({ t: 'dungeon.ahead', d: { id: w.dungeon, ahead: { turn: s.turn, cycle: w.cycle, floor: w.floor, slot: w.slot, ref: w.ref, wander: true } } });
    // a later turn of the same pause block keeps the block going (no draw, no streak change)
    else if (out.reason === 'pause_block') emit({ t: 'pulse.pause', d: { at: s.scene.at, turn: s.turn, window:out.exposure.window } });
}

/** After the handlers: the one decision of this message, its event, its line and auth.pulse. */
export function pulseFinish(s, content, ctx, emit, ordered) {
    const P = ctx.pulse;
    if (!P) return;
    // a pause decided in its handler (package C) is this message's decision; else the first exposure in the order of
    // his message: a leg the engine authorized or a pause it booked; else the scene
    let out = P.claim;
    // .278 B1: a leg's window decided in its handler (no halt) still meets the exclusions of the whole message (an open
    // price of a later step, every step refused): then nothing was drawn, as before .278
    if (out && P.legClaim && !out.emitted) {
        // only what a later step can add: an open price, or nothing of the message done (a trap in the Dungeon after the
        // road does not take back the road's window)
        const late = hardStop(s, ctx) ? 'hard_stop'
            : ordered.length && !ctx.resolutions.some((r) => !['refused', 'clarify'].includes(r.status)) ? 'invalid' : null;
        if (late) out = { exposure: out.exposure, reason: late, held: [], d: null, emitted: false };
        if (late && P.dungeon) P.governs = false;
        emitDecision(s, content, emit, out);
    }
    if (!out) {
        const firsts = [...P.legs.map((leg) => ({ type: 'travel', seq: leg.seq, leg })), ...P.pauses.map((pause) => ({ type: 'pause', seq: pause.seq, pause }))]
            .sort((a, b) => a.seq - b.seq);
        out = settle(s, content, ctx, emit, ordered, firsts[0] || { type: 'scene' });
    }
    const { exposure, reason, held, d } = out;
    const hunts = reason==='narrator' ? [] : huntsHere(s);
    // .281 GR1 (ENT-311): a travel window names the step of its leg (leg: its seq, as pulse.rolled does), the one leg of
    // the reply the world reads (world.js leg); until then the world took the message's first step out on the land
    const auth = { v: PULSE_VERSION, governs: P.governs, rolled: false, exposure: exposure.type, ...(exposure.type === 'travel' ? { leg: exposure.seq } : {}),
        ...(P.sought.length ? { sought: P.sought } : {}), ...(hunts.length ? { hunts } : {}) };
    if (d) {
        Object.assign(auth, { rolled: true, eligible: true, frame: d.frame, phase: d.phase, p: d.p, roll: d.roll, misses: d.misses_before, open: d.open, kind: d.kind,
            ...(d.encounter ? { encounter: authorizedEncounter(d.encounter) } : {}),
            ...(d.road ? { road: {minutes:d.road.minutes,site:d.road.site,before:d.road.before} } : {}),
            ...(d.safety ? { safety: d.safety } : {}), ...(d.interrupt ? { interrupt: d.interrupt } : {}),
            // .278 B1 (1E): halt or passing event, the cue that decided it, a shelter that kept the weather off, the watch
            ...(typeof d.halt === 'boolean' ? { halt: d.halt } : {}), ...(typeof d.passing === 'boolean' ? { passing: d.passing } : {}),
            ...(d.cue ? { cue: d.cue } : {}), ...(d.sheltered ? { sheltered: d.sheltered } : {}), ...(d.watch ? { watch: d.watch } : {}),
            // .281 Etappe 10 (2A): the window's world evidence (diagnosis; the hint slot reads it: hint_slot.js); 2B: the
            // motif of its place (its play kind is cue above)
            ...(d.anchor ? { anchor: d.anchor } : {}), ...(d.place_motif ? { place_motif: d.place_motif } : {}) });
    } else {
        Object.assign(auth, { eligible: false, reason });
        if (reason === 'held') auth.held = held;
    }
    if (exposure.type === 'travel') ctx.auth.road = d?.open && d.kind === 'danger' ? 'open' : 'quiet';
    const later = exposure.type === 'pause' && ctx.resolutions.some((r) => r.seq > exposure.seq && !['refused', 'clarify'].includes(r.status));
    // a travel leg always has its one line (held, quiet or open), as ROAD AHEAD had; a scene or pause only when open or held
    const line = reason==='narrator' ? null : lineFor(s, content, d, exposure, reason === 'held' ? held : [], later);
    if (line) ctx.extra.push(line);
    ctx.auth.pulse = auth;
    // .281 Etappe 10 (2D): where the window happened, and for a leg the place he goes to, for the hint slot's sources
    // (hint_slot.js hintFinish, right after this; ctx.pulse goes with the turn)
    P.window = { at: d?.at ?? s.scene.at ?? null, to: exposure.type === 'travel' && typeof exposure.leg?.go?.to === 'string' ? exposure.leg.go.to : null };
}

/**
 * Package C (plan §6 C 5): the binding fact of a pause the last turn's window cut short, for the next story turn once
 * (host turnBlock, as paidCardFacts): from the stored pulse.rolled event, never from the reply.
 */
export function restCutFacts(events) {
    return (events || []).filter((e) => e?.t === 'pulse.rolled' && e.d?.interrupt).map((e) => {
        const x = e.d.interrupt;
        const stopped = x.later ? ' His later steps of that message were not done.' : '';
        const short = x.who ? `${x.who} of this level came upon him` : (x.cue && PAUSE_OBSTACLE.find((o) => o.cue === x.cue)?.short) || CAUSE_SHORT[x.cause];
        return x.at_end
            ? `REST ENDED BY AN EVENT (the engine's, last turn): his ${x.of_min} min ${x.kind} ran in full; at ${formatClock(x.minute)}, as it ended, ${short}.${stopped}`
            : `REST CUT SHORT (the engine's, last turn): at ${formatClock(x.minute)}, after ${x.after_min} of ${x.of_min} min of his ${x.kind}, ${short}; time${x.kind === 'wait' ? '' : ' and recovery'} as booked (${x.after_min} min).${stopped}`;
    });
}

/**
 * .281 Etappe 10 (Fachplan B §2.2, 1E; ENT-68): the motif of an open window's reply, at most 80 characters: the first
 * thread it booked, else the first place, else the first feature, else the first person or creature it brought in (their
 * description as the record holds it). Diagnosis of pulse.outcome and the projection s.pulse.recent[].motif (domain.js),
 * which the motif memory (2C) reads; null where the reply booked none of these. No reading of the prose.
 * Returns {text, ref}: ref names what the incident was (thread:<id>, place:<id>, feature:<id>, person:<id>, and for a
 * creature its population population:<place> or creature:<id>), so 2C can tell a related repetition (the same thread or
 * population) from an unrelated one.
 */
export function motifOf(s, events, before = null) {
    const ev = events || [];
    const clip = (t) => { const x = String(t || '').replace(/\s+/g, ' ').trim(); return x ? (x.length > 80 ? `${x.slice(0, 79)}…` : x) : null; };
    const of = (text, ref) => { const t = clip(text); return t ? { text: t, ref } : null; };
    // .282 K12 (GPT-281-E10-05): only what the reply makes happen counts – a new thread or new words of one (an unchanged
    // re-booking of a known one is none); the places of an arrival and the people met there are the arrival itself, no
    // incident; where nothing is left, the motif stays unknown (null)
    const old = (id) => before?.threads?.[id];
    const thread = ev.find((e) => e.t === 'thread.set' && e.d?.thread?.text && (!old(e.d.thread.id) || old(e.d.thread.id).text !== e.d.thread.text));
    if (thread) return of(thread.d.thread.text, `thread:${thread.d.thread.id}`);
    const arrivedAt = new Set(ev.filter((e) => e.t === 'scene.moved' && e.d?.at).flatMap((e) => [e.d.at, ...lineage(s, e.d.at)]));
    const place = ev.find((e) => e.t === 'place.created' && e.d?.place?.name && !e.d.place.directoryEntry && !arrivedAt.has(e.d.place.id));
    if (place) return of(place.d.place.name, `place:${place.d.place.id}`);
    const feature = ev.find((e) => e.t === 'feature.set' && e.d?.feature?.name);
    if (feature) return of(feature.d.feature.name, `feature:${feature.d.feature.id}`);
    const who = ev.find((e) => e.t === 'entity.created' && ['npc', 'creature'].includes(e.d?.entity?.kind) && !(arrivedAt.size && e.d.entity.kind === 'npc'))?.d.entity;
    if (!who) return null;
    if (who.kind !== 'creature') return of(who.descriptors?.[0] || who.role || who.name, `person:${who.id}`);
    // a creature's habitat is set right after its creation (world.js), so the state holds it: its population by its key
    const pop = s?.entities?.[who.id] ? populationOf(s, s.entities[who.id]) : null;
    return of(who.species || who.descriptors?.[0] || who.name, pop ? `population:${pop.key}` : `creature:${who.id}`);
}
