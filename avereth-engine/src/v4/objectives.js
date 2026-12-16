// Runtime V4 .281 Etappe 12 Teil B – the objective blocks of a Guild contract v2 and the latch (D1a; Fachplan D §2.3 E3,
// §3.3, §8.1, §8.2, §9.3, §9.4; GPT-D-01; ENT-123 O7-A). Pure readers of the folded state, no second stock. The blocks
// themselves (REACH, RECOVER, DEFEAT, CLEAR, TARGET and any a family adds) are defined once in ./quests/blocks.js; this
// file judges a contract by them:
//
//   evaluate(s, content, q, o) -> {met, impossible, why, evidence, perf}: the objective's block (blocks.js evaluate),
//     inside its time window where the terms give one (below)
//
//   the time window of an objective (Questarchitektur, research 11 §3; terms fixed at publication): o.window =
//   {end, judge}, end in minutes after he took the contract (q.history), judge 'by' or 'at':
//     by   met in time: met before the end it latches (windowEvents) and stays met; the reply that crosses the end
//          still counts (the engine judges at the end of a reply); unmet after it, impossible
//     at   held to the end: judged once the end has passed (windowEvents latches it if its block holds then); before it
//          never met, impossible as soon as its block is (the thing to keep destroyed); unmet then, impossible
//     the blocks know nothing of time: one rule for every block (Retten, Geleit, Unterbrechen: by; Halten, Vertreiben: at)
//
//   latchEvents(s, events, {haltAt}) -> quest.objective events
//     the ordered events of this record (the reply's world application), from the first: each objective of a block that
//     latches (blocks.js latch; REACH: the first arrival at its place or under it) of a contract that was his active one
//     at that point latches at the first event that shows it; nothing at or after a halt (a PULSE halt or a trap that
//     caught him, D9/U1/U2); idempotent (a latched objective stays as it was, the fold reads a repetition as nothing).
//     Before every step that depends on it in the same record (the turn-in on arriving at the hall, the deferred
//     turn-in, the slip marks) its caller runs it (GPT-D-01).
import { lineage, contracts } from './domain.js';
import { isV2, objectiveAnchor } from './contract_terms.js';
import { blockOf, none } from './quests/blocks.js';
import { formatClock } from '../util.js';
import { following } from '../party.js';

/** Whether objectives of this block latch at the event that shows them (blocks.js latch). */
export const latches = (block) => typeof blockOf(block)?.latch === 'function';

/** "reach:<place>" of "reach:<place>:<turn>.<seq>": the performance without its evidence (O7-A: an arrival again is no new performance). */
export const perfBase = (key) => String(key || '').replace(/:\d+\.\d+$/, '');

/** The objectives a contract is judged by: its own (v2), else the adapter of its existing work (a clearance, a counted hunt). */
export function blocksOf(q) {
    if (isV2(q)) return q.objectives || [];
    if (q?.clear) return [{ id: 'clear', block: 'CLEAR' }];
    if (q?.count_rule) return [{ id: (q.objectives || [])[0]?.id || 'o1', block: 'DEFEAT' }];
    return [];
}

/** The minute he took the contract (its last acceptance), or null while it is not taken. */
export function takenAt(q) {
    const h = (q?.history || []).filter((x) => x.status === 'active').at(-1);
    return h && Number.isFinite(h.minute) ? h.minute : null;
}
/** The end of an objective's window as a minute of the world, or null (no window, the contract not taken). */
export function windowEnd(q, o) {
    const t = o?.window ? takenAt(q) : null;
    return t === null ? null : t + o.window.end;
}
/** Why a window of the terms is no window, or null. */
export function windowWhy(w) {
    if (w === undefined || w === null) return null;
    if (!Number.isSafeInteger(w.end) || w.end <= 0) return 'a window ends a whole number of minutes (> 0) after the contract is taken';
    if (!['by', 'at'].includes(w.judge)) return 'a window is judged by its end (by) or at its end (at)';
    return null;
}

/** One objective's state now (Fachplan D §3.3: evaluate(state, contract, objective)). */
export function evaluate(s, content, q, o) {
    const b = blockOf(o?.block);
    if (!b) return none(`no block ${o?.block}`);
    if (!o.window) return b.evaluate(s, content, q, o);
    const l = q.latched?.[o.id];
    if (l) return { met: true, impossible: false, why: null, evidence: l, perf: l.perf || null };
    const end = windowEnd(q, o);
    const late = (why) => ({ ...none(why), impossible: true, evidence: { until: end } });
    if (q.impossible?.[o.id]) return late(q.impossible[o.id].why || 'its time ran out');
    const st = b.evaluate(s, content, q, o);
    if (end === null || st.impossible) return st;
    if (s.clock.minute < end) return o.window.judge === 'at' && st.met ? none(`it holds; judged at ${formatClock(end)}`) : st;
    // the end has passed: what its block holds now decides (windowEvents latches it in this reply), else too late
    return st.met ? st : late(`${o.window.judge === 'at' ? 'it did not hold to' : 'not done by'} ${formatClock(end)}`);
}

/**
 * The window's judgement at the end of a reply (world.js, before impossibleEvents): an objective with a window met in
 * time ('by': now; 'at': its end passed and its block holds) latches as quest.objective; one too late is booked by
 * impossibleEvents from evaluate. Once per (contract, objective).
 */
export function windowEvents(s, content, emit) {
    for (const q of contracts(s)) {
        if (!isV2(q) || q.status !== 'active' || (q.taker || 'pc') !== 'pc') continue;
        for (const o of q.objectives || []) {
            if (!o.window || q.latched?.[o.id] || q.impossible?.[o.id]) continue;
            const end = windowEnd(q, o);
            if (end === null || (o.window.judge === 'at' && s.clock.minute < end)) continue;
            const st = blockOf(o.block)?.evaluate(s, content, q, o);
            if (!st?.met) continue;
            emit({ t: 'quest.objective', d: { id: q.id, objective: o.id, state: 'met', turn: s.turn, seq: null, at: s.scene?.at ?? null, by: `window.${o.window.judge}`,
                perf: st.perf || `${o.block.toLowerCase()}:${q.id}:${o.id}` } });
        }
    }
}

/**
 * Nutzertest D4 (recovery contracts, variant C; ENT-431): the full tiers a contract is judged by. In a recover contract
 * (a RECOVER of a client's thing, at most one REACH of the place it was lost at) the REACH only forced the presumed place
 * of the find: the thing is central, found anywhere it counts (recovery.js). Its REACH stays an objective (progress, the
 * partial tier "the place reached although the thing cannot be recovered"), no condition of the full goal. A reach
 * contract (its goal is the place) keeps it. Read anew, so contracts published before D4 are judged so too.
 */
export function fullTiers(q) {
    const full = q?.tiers?.full || [];
    const os = q?.objectives || [];
    if (!os.some((o) => o.block === 'RECOVER')) return full;
    const reach = new Set(os.filter((o) => o.block === 'REACH').map((o) => o.id));
    return full.map((alt) => { const kept = alt.filter((id) => !reach.has(id)); return kept.length ? kept : alt; });
}

/**
 * The state of a contract's goal: each objective's, whether a full tier is met (ready), a full tier can no longer be
 * met (impossible: every alternative has an impossible objective), the partial tier is reached. perf: the performance
 * keys of the met full alternative (or of the partial tier).
 */
export function goalState(s, content, q) {
    const os = blocksOf(q);
    const st = Object.fromEntries(os.map((o) => [o.id, evaluate(s, content, q, o)]));
    const full = isV2(q) ? fullTiers(q) : [os.map((o) => o.id)];
    const metAt = full.findIndex((alt) => alt.length && alt.every((id) => st[id]?.met));
    // D4: the performance of a met goal is its stored tier's objectives as far as they are met (a REACH he did make counts
    // as before; one he did not make is no condition of it)
    const stored = isV2(q) ? (q.tiers?.full || [])[metAt] : null;
    const met = metAt >= 0 ? (stored ? stored.filter((id) => st[id]?.met) : full[metAt]) : null;
    const impossible = !met && full.length > 0 && full.every((alt) => alt.some((id) => st[id]?.impossible));
    const part = isV2(q) ? q.tiers?.partial : null;
    const partial = !!part && part.needs.every((id) => st[id]?.met);
    const keys = (ids) => ids.map((id) => st[id]?.perf).filter(Boolean);
    return { objectives: st, ready: !!met, impossible, partial, perf: met ? keys(met) : partial ? keys(part.needs) : [] };
}

// ------------------------------------------------------------------------------------------------ the latch
/** A halt in this record's events: a PULSE window that halted him, a trap that caught him (D9, U1/U2). */
export function isHalt(e) {
    if (e?.t === 'pulse.rolled') return e.d?.halt === true;
    if (e?.t === 'feature.set') return (e.d?.feature?.history || []).at(-1)?.what === 'sprung, it caught him';
    return false;
}

/** Whether this contract was his active one at position i of the events (its acceptance and end by their own position). */
function activeAt(s, q, events, i) {
    const steps = events.map((e, j) => [e, j]).filter(([e]) => e.t === 'quest.status' && e.d?.id === q.id);
    const before = steps.filter(([, j]) => j < i).at(-1);
    if (before) return before[0].d.to === 'active' && (before[0].d.taker ?? q.taker ?? 'pc') === 'pc';
    const first = steps[0]?.[0];
    const start = first ? first.d.from : q.status;
    return start === 'active' && (q.taker || 'pc') === 'pc';
}

/**
 * The latch over a record's ordered events (Fachplan D §8.1). Returns the quest.objective events not booked yet; the
 * caller emits them. haltAt: the position of a halt its caller booked (the stop of a halted leg), else only the halts
 * the events themselves show.
 */
export function latchEvents(s, events, { haltAt = null, company = null } = {}) {
    const out = [];
    const open = [];
    for (const q of Object.values(s.quests || {})) {
        if (!isV2(q) || q.kind !== 'guild_contract') continue;
        for (const o of q.objectives || []) {
            const latch = !q.latched?.[o.id] && blockOf(o.block)?.latch;
            if (latch) open.push({ q, o, latch, place: s.anchors?.[objectiveAnchor(q, o)]?.place });
        }
    }
    if (!open.length) return out;
    for (let i = 0; i < events.length; i++) {
        const e = events[i];
        if ((haltAt !== null && i >= haltAt) || isHalt(e)) break;
        let up = null; // the place's lineage, read once per event and only if a block asks
        const x0 = { s, e, i, up: () => (up ??= typeof e.d?.at === 'string' ? lineage(s, e.d.at) : []),
            company: () => company?.(i) ?? following(s).map((m) => m.who) };
        for (const x of open) {
            if (x.done) continue;
            const hit = x.latch({ ...x0, q: x.q, o: x.o, place: x.place });
            if (!hit || !activeAt(s, x.q, events, i)) continue;
            x.done = true;
            out.push({ t: 'quest.objective', d: { id: x.q.id, objective: x.o.id, state: 'met', turn: s.turn, seq: i, at: hit.at, by: hit.by, perf: hit.perf } });
        }
    }
    return out;
}
