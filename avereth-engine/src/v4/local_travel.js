// Local travel (setting travelNarration): a HUD walk to a place he has already been to is told by the engine, like a
// hunt search on a known trail (runtime.js, the hud_roleplay branch) — no narrator, no extractor.
//
// Why: in the last personal playtest (U38) 18 of 25 narrations were HUD travel, 588 of 780 s of narrator+extractor
// waiting; 7 of them were walks back to a place already arrived at (the guild hall five times, to turn in and take
// contracts), 228 s. A return to a known place carries no new story the extractor could read: the narrated path books
// exactly the standard arrival for such a walk when the reply holds nothing new (Arch-Paket 3: ways arrive by
// default). This path books the same arrival without asking anybody: the turn end of an empty reply (localTurnEnd, the
// same applyWorld the reply runs) plus the arrival board the reply would read.
//
// Only when nothing could be told differently: no own words, no PULSE window opened on the way, no fight or pending
// fight, no party member changing, not into or inside a Dungeon, one go and nothing else, the destination a place he
// has stood at before. Anything else is narrated as before (a first arrival keeps its story and its settlement line).
//
//   'always'  every walk is narrated (SillyTavern's default: index.js leaves the setting unset)
//   'visited' a walk back to a place he has been to is local (the standalone client, online and offline)
import { localTurnEnd, worldLines } from './combat_director.js';
import { readArrivalBoard } from './guild_routine.js';
import { dungeonOf } from './dungeon.js';
import { after } from './growth.js';
import { formatClock } from '../util.js';

export const TRAVEL_NARRATION = Object.freeze(['always', 'visited']);

/** The destination may be told locally under `mode` (a place of the state before the walk). */
export function localDestination(before, to, mode) {
    const place = before?.places?.[to];
    if (!place || dungeonOf(before, to) || dungeonOf(before, before.scene?.at)) return false;
    // he has stood there: an arrival booked it (known 'visited', a room's visited, the scene's history). Start knowledge
    // alone (no status, settlement.js settlementVisited) is not enough: his first walk into the Guild hall is told
    if (mode === 'visited') return place.known === 'visited' || !!place.visited || (before.scene?.history || []).includes(to);
    return false;
}

const partyFollows = (s) => Object.values(s?.party?.members || {}).some((m) => m && m.mode !== 'left');

/**
 * Try the local path for a HUD walk. On success the record `r` gets the arrival booked (r.events) and a System panel
 * (r.command), exactly as a local hunt search does, and `true` is returned; otherwise `r` is untouched.
 * @param {object} p
 * @param {object} p.before the state before the player message
 * @param {object} p.r the player message's record after the walk was resolved (executeMappedTurn)
 * @param {object} p.outcome the walk's outcome (outcome.recorded)
 * @param {object} p.settings the host settings (travelNarration, combatStage)
 * @param {object} p.content
 * @param {boolean} p.plain the input carries no own words and is the generated sentence of the selection
 */
export function localTravel({ before, r, outcome, settings, content, plain }) {
    const mode = settings?.travelNarration;
    if (mode !== 'visited') return false;
    if (!plain || r.command || r.action_error || before.mode !== 'story') return false;
    if (before.encounter || before.pending_combat?.length || partyFollows(before)) return false;
    const res = outcome?.resolutions || [];
    const go = outcome?.auth?.go;
    if (res.length !== 1 || res[0].type !== 'go' || res[0].status !== 'authorized' || !go?.to || go.enter) return false;
    // from here on it is a plain walk: why it is told after all is kept on the record (diagnosis; the standalone host only)
    const told = (why) => { r.travel_told = why; return false; };
    if ((outcome.auth.gos || []).length !== 1) return told('several ways');
    if (outcome.auth.pulse?.open) return told('pulse');
    if (outcome.auth.take?.length || outcome.auth.rest || outcome.auth.gather || outcome.conditionals?.length) return told('more than a walk');
    if (!localDestination(before, go.to, mode)) return told(before.places?.[go.to] ? 'first visit' : 'unknown place');
    const s1 = after(before, r.events);
    const end = localTurnEnd(s1, content);
    if (end.opened) return told('a fight opens');
    if (end.corrections.length || end.rejected.length) return told('turn end corrections');
    if (end.state.scene?.at !== go.to) return told('not arrived');
    // the arrival board, read as the reply's world reading reads it (runtime.js applyExtraction, readGuildOnArrival)
    const result = { state: end.state, events: [...end.events, { t: '__end' }] };
    if (settings.combatStage !== false) readArrivalBoard(s1, result, content);
    result.events.pop();
    const minutes = result.events.filter((e) => e.t === 'time.advanced').reduce((n, e) => n + (Number(e.d?.minutes) || 0), 0);
    r.events.push(...result.events);
    const clock = Number.isFinite(end.state.clock?.minute) ? formatClock(end.state.clock.minute) : null;
    const line = `ARRIVED — ${go.name}${minutes ? ` · ${minutes} min on the way` : ''}${clock ? ` · now ${clock}` : ''}`;
    r.command = { panels: [[line, ...worldLines(end.state, end)].join('\n')], llm: null };
    r.travel_local = { v: 1, to: go.to, minutes, mode };
    return true;
}
