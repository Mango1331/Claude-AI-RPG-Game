// A shortcut for a confirmed HUD walk only. Reuse the resolved PULSE draw,
// Atlas price and normal world fold. A declined preview commits no events.
import { naturalText } from '../action_text.js';
import { formatClock } from '../util.js';
import { localTurnEnd, worldLines } from './combat_director.js';
import { hallOf, settlementOf } from './domain.js';
import { onTheWay } from './arrival.js';
import { dungeonOf, trueDungeonOf } from './dungeon.js';
import { after } from './growth.js';
import { readArrivalBoard } from './guild_routine.js';
import { heldThreats } from './pulse.js';
import { travelPlan } from './routes.js';
import { staffedDesk } from './shop_staff.js';

export function familiarWay(s, content, to) {
    const from = s.scene.at, dest = s.places[to], origin = s.places[from];
    if (!origin || !dest || from === to || s.scene.passage || s.scene.approaching || onTheWay(s) ||
        dungeonOf(s, from) || dungeonOf(s, to) || trueDungeonOf(s, from) || trueDungeonOf(s, to)) return false;
    // scene.history records actual departures in order (last 16). Require
    // adjacent endpoints, in either direction, never just a visited marker.
    const path = [...(s.scene.history || []), from];
    if (!path.some((at,i) => (at === from && path[i+1] === to) || (at === to && path[i+1] === from))) return false;
    if ([origin,dest].some(p => ['unknown','false','reported'].includes(p.known) ||
        (p.danger && p.danger !== 'settled') || p.reports?.some(r => r.danger && r.danger !== 'low'))) return false;
    const plan = travelPlan(s, content, from, to);
    if (!plan?.minutes || plan.paid || !plan.legs.length) return false;
    // No off-map estimate, new intermediate stop, wilderness exploration
    // or mountain pass. A settled hunting ground allows its direct way home.
    const town = settlementOf(s, to);
    if (!town) return false;
    if (origin.umland_of === town && origin.danger === 'settled')
        return plan.legs.every(l => ['town','wild'].includes(l.kind));
    if (settlementOf(s, from) === town) return plan.legs.every(l => l.kind === 'town');
    return plan.legs.filter(l => l.kind === 'road').length === 1 &&
        plan.legs.every(l => l.kind === 'town' || (l.kind === 'road' && ['country','highway'].includes(l.type)));
}

function quiet(s) {
    return s.mode === 'story' && !s.encounter && !s.pending_combat?.length && !heldThreats(s).length &&
        !s.scene.threats?.length && !s.scene.passage &&
        !Object.values(s.party?.members || {}).some(m => m && m.mode !== 'left');
}

export function localTravel({ before, r, outcome, settings, content, input }) {
    const choice = input?.selection, auth = outcome?.auth, go = auth?.go, steps = outcome?.resolutions;
    if (settings.travelNarration !== 'visited' || input?.mode !== 'hud_roleplay' || input.generated !== true ||
        input.narrate || choice?.kind !== 'go' || choice.move !== 'go' || choice.stealth || choice.enter || choice.gate ||
        typeof choice.to !== 'string' || choice.to !== go?.to || input.text !== naturalText(choice,before,content)) return false;
    if (!quiet(before) || r.command || r.action_error || r.forge || steps?.length !== 1 ||
        steps[0].type !== 'go' || steps[0].status !== 'authorized' || go.enter || go.booked || go.newName ||
        auth.localInitiative || auth.journey || go.journey || go.guild_candidate ||
        go.stop || go.halt || go.front || go.nearby || go.after || go.guide || go.with?.length || go.followers?.length ||
        !['local','travel'].includes(go.mode) || auth.gos?.length !== 1 || auth.sneak ||
        auth.take?.length || auth.rest || auth.gather || outcome.conditionals?.length ||
        Object.values(outcome.expected_keys || {}).some(k => k !== 'go')) return false;
    if (!auth.pulse || auth.pulse.open || auth.pulse.halt || auth.pulse.kind ||
        r.events.some(e => e.t === 'pulse.rolled' && (e.d.open || e.d.halt)) ||
        !familiarWay(before,content,go.to)) return false;
    if (Object.values(before.entities).some(e => e.kind === 'creature' && e.status !== 'dead' &&
        e.threat !== false && (e.at === go.to || e.left?.at === go.to))) return false;
    const start = after(before, r.events);
    const end = localTurnEnd(start,content);
    if (end.opened || end.corrections.length || end.rejected.length || !quiet(end.state) ||
        end.state.scene.at !== go.to || end.events.filter(e => e.t === 'scene.moved').length !== 1 ||
        end.events.some(e => ['place.created','place.reported','feature.created','dungeon.entered'].includes(e.t))) return false;
    // A real vacancy needs a story. Never invent a second employee.
    if (hallOf(end.state,go.to) && !staffedDesk(end.state)) return false;
    if (settings.combatStage) readArrivalBoard(start,end,content);
    const minutes = end.state.clock.minute - before.clock.minute;
    const line = `ARRIVED — ${go.name} · ${minutes} min on the way · now ${formatClock(end.state.clock.minute)}`;
    r.events.push(...end.events);
    r.command = { panels: [[line,...worldLines(end.state,end)].join('\n')], llm:null };
    r.travel_local = { v:1, to:go.to, minutes };
    return true;
}
