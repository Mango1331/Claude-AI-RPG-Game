import { truth } from '../knowledge.js';
import { keyOf } from './features.js';
import { sceneRelation, scopeOf } from './movement.js';
import { searchSought, focusNames } from './pulse.js';
import { narratedEvent } from './narration_evidence.js';

// Only the accepted delta's actual world events can witness a free search. Capturing the
// observer at emission time also covers a find before a later legitimate move in this reply.
export function searchWitnesses(state) {
    const checks = (state.last?.outcome?.search_checks || []).filter((c) => c.search && c.success && !c.found);
    if (!checks.length) return null;
    return { checks, origins: new WeakMap() };
}

// World supplies the owner only after its arrival gates and only for the endpoint actually reached.
// Older records have a roam bit instead of local steps. A single authorized search confined to
// its original habitat is the only historical shape with a recoverable, unambiguous owner.
export function arrivedSearch(trace, state, content, from, local, auth, delta) {
    if (delta.forced_by || state.scene.at === from) return null;
    if (local) return local.relation === 'search' ? local.seq : null;
    if (auth.local || !auth.roam || auth.go || auth.gos?.length || delta.step != null) return null;
    const actions = (state.last?.outcome?.resolutions || []).filter(r => r.status === 'authorized');
    const check = trace.checks.find(c => c.seq === actions[0]?.seq && c.at === from);
    if (actions.length !== 1 || actions[0].type !== 'activity' || !check) return null;
    const area = scopeOf(state, content, from);
    return area.kind === 'habitat' && scopeOf(state, content, state.scene.at).id === area.id ? check.seq : null;
}

const openRoll = (check) => ({ actor_score: check.actor, opposition: check.opposition, chance: check.chance, roll: check.roll, success: true });

// A successful check may bridge one immediate follow-up. A later action the player
// actually took or a second answer without a find ends that opportunity.
function unwitnessed(check, state, lastCompleted = 0) {
    const laterAction = state.last.outcome.resolutions?.some(r => r.seq > check.seq && r.status === 'resolved');
    const laterSearch = state.searches?.some(s => s.turn === state.turn && s.seq > check.seq);
    if (check.resumed != null || lastCompleted > check.seq || laterAction || laterSearch) return { kind: 'unconfirmed' };
    return { kind: 'open', open: openRoll(check) };
}

// A failed extraction cannot confirm arrival. Only an already executed, otherwise free success stays resumable.
export function missingSearchResults(state) {
    const held = state.last?.outcome?.conditionals || [];
    return (searchWitnesses(state)?.checks || []).filter((c) => !held.some((k) => k.kind === 'search' && k.seq === c.seq))
        .map((c) => ({ t: 'search.outcome', d: { seq: c.seq, turn: state.turn, at: c.at, focus: c.focus || keyOf(c.what), ...unwitnessed(c, state) } }));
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
        if (['sign', 'threat'].includes(t.kind) && t.status === 'open' && t.text && before.threads?.[t.id]?.text !== t.text
            && state.threads[t.id]?.status === 'open' && state.threads[t.id].text === t.text
            && sceneRelation(state, content, t.at, observer)?.scene)
            return { kind: 'lead', ref: t.id, names: [t.text], threat: t.kind === 'threat' };
    }
    if (e.t === 'fact.asserted' && delta.type === 'fact') {
        const f = state.facts[d.fact.id];
        const place = state.places[f?.s];
        if (place && f.visibility === 'public' && !f.until && !before.facts[f.id] && typeof f.o === 'string' && f.o.trim()
            && (place.id === observer || place.parent === observer))
            return { kind: 'lead', ref: f.id, names: [f.o], predicate: keyOf(f.p), below: place.id !== observer, place: place.name };
    }
    if (e.t === 'object.created') {
        const o = d.object;
        if (o.holder?.loc === observer && state.objects[o.id]?.holder?.loc === observer) return { kind: 'object', ref: o.id, names: [o.name] };
    }
    return null;
}

export function finishSearches(trace, before, state, content, answer, conditionals, events, emit, prose, reachedGoals) {
    if (!trace) return [];
    const notices = [];
    // A proposed way or a held action only interrupts an earlier search if World booked it.
    const lastCompleted = Math.max(0, ...reachedGoals.keys(), ...conditionals.filter(k => k.done).map(k => k.seq ?? 0));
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
        // The displayed check description is capped at 80 characters. Its recorded
        // focus retains the full search, including the quarry named at the end.
        const want = c.focus?.length ? c.focus : keyOf(c.what);
        const quarry = searchSought(before, content, want.join(' '), c.at).flatMap((q) => q.population ? [state.places[q.population].population.species]
            : (state.quests?.[q.contract]?.objectives || []).filter((o) => o.what).map((o) => o.what));
        const people = Object.values(before.entities).filter(e => e.kind === 'npc' && want.includes(keyOf(e.known_name ?? e.name ?? '')[0]));
        const inStep = (w) => w.index > since && (w.search === c.seq || sceneRelation(state, content, c.at, w.at)?.scene);
        const facts = witnessed.filter(w => w.predicate?.length && inStep(w) && w.predicate.every(k => want.includes(k)));
        const matches = witnessed.filter((w) => {
            if (!inStep(w) || (cited != null && cited !== w.seq)) return false;
            // A public property answering the question at his feet is a playable lead. A
            // property of a child site cannot put him there. It can corroborate an actual
            // local threat report, when he named that site and both reports share the focus.
            if (w.predicate) return !w.below && facts.includes(w);
            if (w.threat) return facts.some(f => f.at === w.at && (!f.below || keyOf(f.place).some(k => want.includes(k)))
                && f.predicate.some(k => keyOf(w.names[0]).includes(k)));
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
        const d = { seq: c.seq, turn: state.turn, at: c.at, focus: c.focus || keyOf(c.what), ...(result ? { kind: result.kind } : unwitnessed(c, state, lastCompleted)) };
        if (result) {
            // One search may genuinely turn up several people. Keep all equally actionable handles without choosing for the player.
            const refs = [...new Set(distinct.filter(w => w.kind === result.kind).map(w => w.ref))];
            if (refs.length === 1) d.ref = result.ref;
            else d.refs = refs;
        } else if (d.open) {
            notices.push(`SEARCH RESULT OPEN — ${c.what}: the search succeeded, but its concrete result is unconfirmed. Keep the existing scene; following up this same search here as the next action keeps its successful roll.`);
        } else {
            notices.push(`SEARCH RESULT UNCONFIRMED — ${c.what}: no concrete find was confirmed for this search. Its roll does not carry forward.`);
        }
        emit({ t: 'search.outcome', d });
    }
    return notices;
}
