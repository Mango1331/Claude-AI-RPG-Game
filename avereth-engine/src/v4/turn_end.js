// Fachplan Reise/Ort/Szene §4.9 (main: recherche/AVERETH_FACHPLAN_EINHEITLICHE_REISE_ORT_SZENE.md, E1, L10): the turn end.
// World decides it once per reply (world.js turnEnd: where he is, the places the reply put him that the engine did not
// book, each with the class of its reason, what fell with them); the reply's record keeps it (record.end). This module
// only words it, the same for every reader: the player's panel line and turn card in the same turn, the next narrator's
// WHERE with its bridge, the engine line of the prompt history. A record from before (no end) keeps its old lines.
import { placeName } from './domain.js';

const REASON = {
    blocked: 'the way in is barred',
    limit: 'he chose to go only up to it',
    chosen: 'it is not the place he chose',
    area: 'it lies beyond the area of his way',
    not_chosen: 'he did not choose to go there',
    combat: 'not during a fight',
    halt: 'he was stopped on the way',
    unclear: 'the place is unclear',
    identity: 'it is no place of its own',
    way: 'his way does not lead there',
    unconfirmed: 'his arrival there is not confirmed',
    // Fachplan Reise/Ort/Szene §4.6/6 (E3): a way he made wait for a prerequisite or a guide, without that in the reply
    condition: 'what his way waited for did not happen first',
};
const GRUND = {
    blocked: 'versperrt', limit: 'nur bis dorthin gewählt', chosen: 'nicht sein gewähltes Ziel', area: 'außerhalb des Gebiets seines Wegs',
    not_chosen: 'nicht von ihm gewählt', combat: 'Kampf', halt: 'unterwegs aufgehalten', unclear: 'Ort unklar', identity: 'kein eigener Ort',
    way: 'sein Weg führt nicht dorthin', unconfirmed: 'Ankunft nicht bestätigt', condition: 'Bedingung nicht erfüllt',
};
export const endReason = (cls) => REASON[cls] || REASON.unconfirmed;
export const endGrund = (cls) => GRUND[cls] || GRUND.unconfirmed;

/**
 * What of a turn end the story and the booking disagree on: a place the reply told him at that was not booked, a goal it
 * left without any booking (it may have told him there), what fell with them. A goal still ahead of where the reply booked
 * him on his way (`partial`) is no disagreement: the turn card names it, the narrator is not told to correct anything.
 */
export const endDeviations = (end) => (end?.missed || []).filter((m) => m.told !== false || !m.partial);
/** §4.2/6 (P2, E2): the companions the reply took along to an arrival not every way of which brings them (they stayed). */
const stayed = (end) => (Array.isArray(end?.dropped?.with) ? end.dropped.with : []);
const scenes = (end) => Object.keys(end?.dropped || {}).some((k) => k !== 'with');
const stayedText = (end) => (stayed(end).length ? ` ${stayed(end).join(' and ')} did not come along: not every way of his that may have taken him there takes ${stayed(end).length > 1 ? 'them' : 'that one'} along.` : '');
/** Whether a turn end has something to reconcile (a place not reached, or what fell with one). */
export const endOpen = (end) => !!end && (endDeviations(end).length > 0 || !!end.dropped);

const here = (state, end) => (state?.places?.[end.at] ? placeName(state, end.at) : placeName(state, state?.scene?.at));
const list = (items, f) => items.map(f).join('; ');

/** The player's panel line (same turn), or null. */
export function endPanelLine(end, state) {
    if (!endOpen(end)) return null;
    const missed = endDeviations(end);
    const told = missed.filter((m) => m.told !== false);
    if (!missed.length && !scenes(end)) return `NOT WITH HIM — Alaric is at ${here(state, end)}.${stayedText(end)}`;
    const fell = told.length || scenes(end) ? ' What the last reply told there did not happen.' : '';
    const parts = missed.length ? ` Not reached: ${list(missed, (m) => `${m.name} (${endReason(m.cls)})`)}.` : ' Part of the last reply was told at a place he did not reach.';
    return `NOT ARRIVED — Alaric is at ${here(state, end)}.${parts}${fell}${stayedText(end)}`;
}

/** The turn card's items (German, the 'where' group), each {tone, text}. */
export function endCardItems(end, state) {
    if (!end || (!(end.missed || []).length && !end.dropped)) return [];
    const at = here(state, end);
    // a halt on his way (a trap, an encounter, the road) is a journey cut short where he stands (UI-1, .275: "Halt in …")
    const items = (end.missed || []).map((m) => (m.cls === 'halt'
        ? { tone: 'warn', text: `Reise unterbrochen: ${m.name} nicht erreicht (Halt in ${at})` }
        : m.told === false
            ? { tone: 'warn', text: `Reise unterbrochen: ${m.name} nicht erreicht (jetzt in ${at})` }
            : { tone: 'warn', text: `Nicht angekommen: ${m.name} (${endGrund(m.cls)}) · jetzt in ${at}` }));
    for (const name of stayed(end)) items.push({ tone: 'warn', text: `Nicht mitgekommen: ${name} · jetzt in ${at}` });
    // what fell with a place he did not reach is said beside a journey still underway or a companion who stayed, as the
    // panel line says it (endPanelLine: no deviation, something fell)
    if (!items.length || (scenes(end) && !endDeviations(end).length)) items.push({ tone: 'warn', text: `Nicht gebucht: Teile der Antwort an einem nicht erreichten Ort · jetzt in ${at}` });
    return items;
}

// a companion the reply took along who did not come (§4.2/6): named beside every other deviation too (§4.9, one source)
const stayedBridge = (end) => (stayed(end).length ? ` ${stayed(end).join(' and ')} did not come along with him and ${stayed(end).length > 1 ? 'are' : 'is'} not here.` : '');
const stayedMark = (end) => (stayed(end).length ? ` ${stayed(end).join(' and ')} did not come along with him.` : '');

/** The next narrator's bridge after WHERE (one sentence group), or null. */
export function endBridge(end, state) {
    if (!endOpen(end)) return null;
    const missed = endDeviations(end);
    if (!missed.length && !scenes(end)) return `${stayed(end).join(' and ')} did not come along with him and ${stayed(end).length > 1 ? 'are' : 'is'} not here. Open by showing him where he actually is, in the story's own terms.`;
    if (!missed.length) return `Part of the last reply was told at a place he did not reach: none of it happened.${stayedBridge(end)} Open by showing him where he actually is, in the story's own terms.`;
    const names = missed.map((m) => m.name);
    return `He did not get to ${list(missed, (m) => `${m.name} (${endReason(m.cls)})`)}.${stayedBridge(end)} Open by showing him where he actually is, in the story's own terms; nothing the last reply told of him at ${names.join(' or ')} happened.`;
}

/** The engine line a reply carries in the prompt history, or null. */
export function endHistoryMark(end) {
    if (!endOpen(end)) return null;
    const missed = endDeviations(end);
    const names = missed.map((m) => m.name);
    if (!names.length && !scenes(end)) return `[ENGINE: in this reply ${stayed(end).join(' and ')} did not come along with Alaric; he is at ${end.atName || end.at}. Everything else stands as the engine booked it.]`;
    const where = names.length ? `did not reach ${names.join(', ')}` : 'did not reach every place it told';
    return `[ENGINE: in this reply Alaric ${where}; he is at ${end.atName || end.at}.${stayedMark(end)} What it told there was not booked; everything else stands as the engine booked it.]`;
}
