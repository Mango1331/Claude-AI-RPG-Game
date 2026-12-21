// The approach is conditional until World confirms its actual landing. Use
// the same arrival events and the same check as the booking, without moving
// anybody, creating occupants or advancing the campaign's random cursor.
import { stealthEvents } from '../checks.js';
import { arrivalEvents } from './arrival.js';
import { trueDungeonOf } from './dungeon.js';
import { witnessedOccupants } from './living.js';
import { sceneHandle } from './scene_handles.js';

export const sneaking = g => g.sneak || g.manner?.kind === 'stealth';

function knownScene(s, content, go) {
    if (!go || go.booked) return s;
    const at = go.to;
    if (!at || !s.places[at] || go.stop || go.halt || go.after || go.guide) return null;
    const scene = { ...s.scene, at, present: ['pc'], positions: {}, awareness: {}, concealed: [] };
    const view = { ...s, scene };
    for (const { t, d } of arrivalEvents(s, content, { to: at, party: go.with || [] })) {
        if (t !== 'scene.entered') continue;
        scene.present.push(d.id);
        scene.positions[d.id] = {band:d.band};
    }
    const root = trueDungeonOf(view, at);
    if (root) for (const id of witnessedOccupants(view, root, at)) {
        scene.present.push(id);
        scene.positions[id] = {band:'MEDIUM'};
    }
    return view;
}

export function detectionResult(s, content, { check, events }) {
    const name = id => s.scene.concealed.includes(id) ? 'An unseen observer' : sceneHandle(s, content, id, { c:true });
    const wary = events.filter(e => e.t === 'scene.awareness' && e.d.level === 'suspicious');
    const result = check.success ? 'SUCCESS. Alaric is concealed.' : 'FAILURE. ' + name(check.observer) + ' spots Alaric.';
    const labels = wary.slice(0, 5).map(e => name(e.d.id));
    if (wary.length > labels.length) labels.push('and ' + (wary.length - labels.length) + ' more');
    return result + (labels.length ? ' Suspicious only — ' + labels.join(', ') + '.' : '');
}

export function stealthBrief(s, content, auth, dice) {
    const go = auth.gos.findLast(sneaking);
    if (!go && !auth.sneak) return null;
    const scope = go?.manner?.scope === 'destination' ? 'Only on reaching the destination, never en route.'
        : go ? 'Only this leg.' : 'Only this step here.';
    const header = (go ? 'SNEAKING TRAVEL' : 'LOCAL STEALTH') + ' — ' + scope;
    const here = go ? go === auth.gos.at(-1) : !auth.gos.length && auth.sneak.at === s.scene.at;
    const view = dice && here && !s.encounter && knownScene(s, content, go);
    if (view) {
        const projected = stealthEvents(view, content, dice, { roll: dice.peekD100() });
        if (!projected.check.automatic) return header + ' On contact with these observers show the result — '
            + detectionResult(view, content, projected) + ' No attack or extra step.';
    }
    // A dungeon slot or a rumour is not a present observer. Even an empty
    // projection cannot promise automatic success until the scene resolves.
    return header + ' Detection is PENDING. Show the approach and occupants. Stop before anyone reacts to Alaric or shows whether they noticed him. No attack, Ambush or extra step.';
}
