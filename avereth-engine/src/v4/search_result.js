import { truth } from '../knowledge.js';
import { keyOf } from './features.js';
import { sceneRelation } from './movement.js';
import { searchSought, focusNames } from './pulse.js';
import { narratedEvent } from './narration_evidence.js';

// Only the accepted delta's actual world events can witness a free search. Capturing the
// observer at emission time also covers a find before a later legitimate move in this reply.
export function searchWitnesses(state) {
    const checks = (state.last?.outcome?.search_checks || []).filter((c) => c.search && c.success && !c.found);
    if (!checks.length) return null;
    return { checks, origins: new WeakMap() };
}

const openRoll = (check) => ({ actor_score: check.actor, opposition: check.opposition, chance: check.chance, roll: check.roll, success: true });

// A failed extraction cannot confirm arrival. Only an already executed, otherwise free success stays resumable.
export function missingSearchResults(state) {
    const held = state.last?.outcome?.conditionals || [];
    return (searchWitnesses(state)?.checks || []).filter((c) => !held.some((k) => k.kind === 'search' && k.seq === c.seq))
        .map((c) => ({ t: 'search.outcome', d: { seq: c.seq, turn: state.turn, at: c.at, focus: c.focus || keyOf(c.what), kind: 'open', open: openRoll(c) } }));
}

function candidate(e, delta, state, before, content, observer, prose, present) {
    const d = e.d;
    if (e.t === 'scene.entered' || e.t === 'scene.awareness' || e.t === 'scene.position' || e.t === 'entity.created') {
        const ref = e.t === 'entity.created' ? d.entity.id : d.id;
        const person = state.entities[ref];
        if (ref === 'pc' || !person || !['npc', 'creature'].includes(person.kind)) return null;
        const seen = delta.present === false;
        if (seen) {
            if (!narratedEvent(prose, delta.across || delta.evidence).ok) return null;
        } else if (e.t === 'entity.created' || !present) return null;
        // Someone seen here may then leave or die. Preserve the sighting without promising a live contact for the next turn.
        const here = !seen && person.status !== 'dead' && state.scene.present.includes(ref);
        const role = person.kind === 'npc' ? truth(state, ref, 'occupation').find(f => (f.visibility || 'public') === 'public')?.o : null;
        return { kind: here ? 'contact' : 'sighting', ref, names: [person.species, person.known_name ?? person.name, role], role, creature: person.kind === 'creature' };
    }
    if (e.t === 'thread.set') {
        const t = d.thread;
        if (t.kind === 'sign' && t.status === 'open' && t.text && before.threads?.[t.id]?.text !== t.text
            && sceneRelation(state, content, t.at, observer)?.scene)
            return { kind: 'lead', ref: t.id, names: [t.text] };
    }
    if (e.t === 'object.created') {
        const o = d.object;
        if (o.holder?.loc === observer && state.objects[o.id]?.holder?.loc === observer) return { kind: 'object', ref: o.id, names: [o.name] };
    }
    return null;
}

export function finishSearches(trace, before, state, content, answer, conditionals, events, emit, prose) {
    if (!trace) return [];
    const notices = [];
    const reports = new Map();
    for (const delta of answer.deltas || []) reports.set(delta.seq, reports.has(delta.seq) ? null : delta);
    const witnessed = [];
    for (const [index, e] of events.entries()) {
        const origin = trace.origins.get(e);
        if (!origin || !reports.get(origin.seq)) continue;
        const item = candidate(e, reports.get(origin.seq), state, before, content, origin.at, prose, origin.present);
        if (item) witnessed.push({ ...item, ...origin, index });
    }
    const possible = [];
    for (const c of trace.checks) {
        const held = conditionals.find((k) => k.kind === 'search' && k.seq === c.seq);
        if (held && !held.done) continue;
        const since = held ? events.findIndex((e) => e.t === 'check.recorded' && e.d.search && e.d.seq === c.seq) : -1;
        const cited = answer.expected?.[c.seq]?.result_delta;
        const quarry = searchSought(before, content, c.what, c.at).flatMap((q) => q.population ? [state.places[q.population].population.species]
            : (state.quests?.[q.contract]?.objectives || []).filter((o) => o.what).map((o) => o.what));
        const want = keyOf(c.what);
        const people = Object.values(before.entities).filter(e => e.kind === 'npc' && want.includes(keyOf(e.known_name ?? e.name ?? '')[0]));
        const matches = witnessed.filter((w) => {
            if (w.index <= since || !sceneRelation(state, content, c.at, w.at)?.scene || (cited != null && cited !== w.seq)) return false;
            const words = w.names.filter(Boolean).join(' ');
            if (people.length && (w.kind === 'contact' || w.kind === 'sighting')) return people.some(e => e.id === w.ref);
            if (quarry.length && (w.creature || w.kind === 'lead')) return quarry.some((q) => focusNames(content, words, q));
            // A time receipt, a bystander, an unrelated earlier search or merely having someone in the catalog is insufficient.
            return (!quarry.length && cited === w.seq) || (w.role && focusNames(content, c.what, w.role)) || keyOf(words).some((key) => want.includes(key));
        });
        possible.push({ c, matches });
    }
    // Do not credit one observed find to several different searches just because they share a word or a reference.
    for (const { c, matches } of possible) {
        const distinct = matches.filter((w) => !possible.some((other) => other.c !== c && other.matches.some((x) => x.ref === w.ref)));
        const result = distinct.find((w) => w.kind === 'contact') || distinct[0];
        const d = { seq: c.seq, turn: state.turn, at: c.at, focus: c.focus || keyOf(c.what), kind: result?.kind || 'open' };
        if (result) {
            // One search may genuinely turn up several people. Keep all equally actionable handles without choosing for the player.
            const refs = [...new Set(distinct.filter(w => w.kind === result.kind).map(w => w.ref))];
            if (refs.length === 1) d.ref = result.ref;
            else d.refs = refs;
        } else {
            d.open = openRoll(c);
            notices.push(`SEARCH RESULT OPEN — ${c.what}: the search succeeded, but its concrete result is unconfirmed. Keep the existing scene; following up this same search here as the next action keeps its successful roll.`);
        }
        emit({ t: 'search.outcome', d });
    }
    return notices;
}
