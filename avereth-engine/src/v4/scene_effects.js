// A stop is a visit in this reply: 0 is the departure, positive numbers name an arrive.seq.
// Neither a claimed visit nor an expected receipt authorizes movement. World confirms visits
// after its normal transition checks; all effects still go through their normal handlers.
import { placeKey } from './place_refs.js';
import { normText } from '../util.js';

const nonlocal = new Set(['time', 'arrive', 'overreach', 'place.reported', 'dungeon', 'area', 'guild.branch']);
export const acceptsStop = type => !nonlocal.has(type);
export const localSceneDelta = d => acceptsStop(d.type) && !(['person.new', 'creature.new'].includes(d.type) && d.present === false);
export const effectPlace = d => (d.type === 'person.new' ? d.at : null) ?? d.scene;
const observations = new Set(['enter', 'person.new', 'creature.new', 'fact', 'learn', 'memory', 'aware', 'position']);
const observation = d => d.present !== false && (observations.has(d.type) ||
    (d.type === 'object.new' && d.holder === 'here' && !d.anchor && !d.quest));
const subject = d => ['aware', 'position'].includes(d.type) && typeof d.who === 'string' ? normText(d.who) : null;

/** Keep seq as the evidence ID. Delay only observations belonging to the immediately upcoming
 * visit, across other observations. Time, departures, trade, ownership and other actions are
 * barriers. Direct links to a newly introduced subject keep perception with its introduction. */
export function sceneSteps(deltas, start, state, content, explicit) {
    const rows = (Array.isArray(deltas) ? deltas : []).map((d, i) => ({ d, i }))
        .filter(row => row.d && typeof row.d === 'object').sort((a, b) => (a.d.seq ?? 0) - (b.d.seq ?? 0));
    if (!explicit) return rows;
    const seqs = new Set();
    const arrivals = new Map(), visits = new Map(), introductions = new Map();
    for (const {d} of rows) {
        if (!Number.isInteger(d.seq) || seqs.has(d.seq)) {
            for (const row of rows) if (row.d.stop != null) row.error = 'stop references require unique sequence numbers';
            return rows;
        }
        seqs.add(d.seq);
        if (d.type === 'arrive') {
            arrivals.set(d.seq, d);
            const key = placeKey(state, d.at, content);
            visits.set(key, visits.has(key) ? null : d);
        } else if (['person.new', 'creature.new'].includes(d.type) && d.present !== false && d.ref) {
            const key = normText(d.ref);
            introductions.set(key, introductions.has(key) ? null : d);
        }
    }
    const byDelta = new Map(rows.map(row => [row.d, row]));
    let next = null;
    for (let i = rows.length - 1; i >= 0; i--) {
        const row = rows[i], d = row.d;
        if (d.type === 'arrive') { next = d; continue; }
        if (d.stop != null) {
            row.stop = d.stop;
            if (d.stop !== 0 && !arrivals.has(d.stop)) row.error = 'the named stop is not an arrival of this reply';
        }
        // Only a passive observation can wait for an arrival. Ordinary independent facts retain
        // their position when other observations wait. A second visit needs an explicit stop.
        if (!observation(d)) { next = null; continue; }
        row.next = next;
        const place = effectPlace(d);
        if (row.stop == null && next && place != null && place !== 'here') {
            const key = placeKey(state, place, content);
            if (key !== start && visits.get(key) === next) row.stop = next.seq;
        }
    }
    let window = 0;
    for (const row of rows) {
        if (!observation(row.d)) window++;
        row.window = window;
    }
    const children = new Map(), afterArrival = new Map();
    const append = (map, key, row) => {
        if (!map.has(key)) map.set(key, []);
        map.get(key).push(row);
    };
    for (const row of rows) {
        const {d} = row;
        const parent = introductions.get(subject(d));
        if (parent) {
            const creator = byDelta.get(parent);
            // Do not infer the meaning of a later sighting on another leg. For a common stop
            // the subject must actually be admitted before its perception or range is applied.
            if (creator.window === row.window || (creator.stop != null && creator.stop === row.stop)) {
                if (creator.stop != null && row.stop != null && creator.stop !== row.stop) row.error = 'the subject and its perception name different stops';
                if (creator.stop != null && row.stop == null) row.stop = creator.stop;
                row.subject = parent;
                if (creator.window === row.window && row.stop === creator.stop &&
                    ((row.next && creator.stop === row.next.seq) || d.seq < parent.seq)) {
                    append(children, parent, row);
                    continue;
                }
            }
        }
        if (row.next && row.stop === row.next.seq) append(afterArrival, row.next, row);
    }
    const deferred = new Set([...afterArrival.values(), ...children.values()].flat());
    const ordered = [];
    const submit = row => {
        ordered.push(row);
        for (const child of children.get(row.d) || []) ordered.push(child);
    };
    for (const row of rows) if (!deferred.has(row)) {
        submit(row);
        for (const waiting of afterArrival.get(row.d) || []) submit(waiting);
    }
    return ordered;
}

/** Later chosen ways with no matching reported transition. A dangling implicit "here" after
 * the last accounted-for leg cannot distinguish an item at that stop from one at the missing
 * next stop. A real independent fact can still identify its own place or actual visit. */
export function unreportedWays(gos, evidence) {
    if (gos.length < 2) return () => false;
    const reports = [...evidence].map(([d, e]) => ({
        seq: d.seq, indices: e.steps.map(key => gos.findIndex(g => String(g.seq) === key)),
    }));
    const missing = gos.map((_, index) => index).filter(index => !reports.some(r => r.indices.includes(index)));
    const name = text => normText(text || '').replace(/^the /, '');
    return (seq, travel, state) => missing.some(index => {
        // Old receipts sometimes attribute an arrival at the second named destination to
        // the first command. The concrete visit can still support local observations there.
        const goal = gos[index];
        const here = state.places[state.scene.at];
        if (goal.to === here?.id || (!goal.to && goal.newName && !goal.within && !goal.journey && !goal.intent
            && name(goal.newName) === name(here?.name)
            && Object.values(state.places).filter(p => name(p.name) === name(goal.newName)).length === 1)) return false;
        // A later destination only becomes ambiguous once an earlier leg actually took him
        // away. Before that, an independent local action may still happen at the departure.
        const earlierVisit = reports.some(r => r.seq < seq && r.indices.some(i => i >= 0 && i < index)
            && travel.some(t => t.seq === r.seq && t.ok && !t.cut));
        return earlierVisit && !reports.some(r => (r.seq < seq && r.indices.every(i => i >= index))
            || (r.seq > seq && r.indices.every(i => i < index)));
    });
}
