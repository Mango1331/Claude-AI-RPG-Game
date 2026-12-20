import {rescueEvents} from './rescue.js';
// Runtime V4 .281 Etappe 12 Teil B – the objective blocks of a Guild contract v2 and the latch (D1a; Fachplan D §2.3 E3,
// §3.3, §8.1, §8.2, §9.3, §9.4; GPT-D-01; ENT-123 O7-A). Pure readers of the folded state, no second stock. The blocks
// themselves (REACH, RECOVER, DEFEAT, CLEAR, TARGET and any a family adds) are defined once in ./quests/blocks.js; this
// file judges a contract by them:
//
//   evaluate(s, content, q, o) -> {met, impossible, why, evidence, perf}: the objective's block (blocks.js evaluate),
//     inside its time window where the terms give one (below)
//
//   window.end is relative to acceptance. by: first success through that minute, at: snapshot at expiry,
//   hold: continuously true from acceptance. Only open windows observe events. No clock ticks or replay-time decisions.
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
import { blockOf, none, searchSite } from './quests/blocks.js';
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
export function windowWhy(w, block) {
    if (w === undefined || w === null) return null;
    if (!Number.isSafeInteger(w.end) || w.end <= 0) return 'a window ends a whole number of minutes (> 0) after the contract is taken';
    if (!['by', 'at', 'hold'].includes(w.judge)) return 'a window needs by, at or hold';
    if (block?.latch && w.judge !== 'by') return 'an event goal needs a by window, not a sustained state';
    return null;
}

/** One objective's state now (Fachplan D §3.3: evaluate(state, contract, objective)). */
export function evaluate(s, content, q, o) {
    const b = blockOf(o?.block);
    if (!b) return none(`no block ${o?.block}`);
    if (!o.window) return b.evaluate(s, content, q, o);
    const end = windowEnd(q, o);
    const late = (why) => ({ ...none(why), impossible: true, evidence: { until: end } });
    if (q.impossible?.[o.id]) return late(q.impossible[o.id].why || 'its time ran out');
    const l = q.latched?.[o.id];
    // Meeting a deadline never substitutes for having the goods at the desk.
    if (l) return b.handover ? b.evaluate(s, content, q, o) : { met: true, impossible: false, why: null, evidence: l, perf: l.perf || null };
    if (end === null) return none('not taken');
    if (s.clock.minute > end) return late(`not met by ${formatClock(end)}`);
    const st = b.evaluate(s, content, q, o);
    if (st.impossible) return st;
    if (o.window.judge === 'hold' && !st.met) return late(st.why || 'protection interrupted');
    if (s.clock.minute < end && o.window.judge !== 'by' && st.met) return none(`it holds; judged at ${formatClock(end)}`);
    return st;
}

const timed = (q) => isV2(q) && q.status === 'active' && (q.taker || 'pc') === 'pc' && q.objectives?.some((o) => o.window);

/**
 * Observe the ordinary folded event stream, including commands and combat. Rebuild the small watch list only on
 * acceptance. The caller emits judgements as engine events, never as effects owned by a narrator delta.
 */
export function watchWindows(s, content, emit) {
    let active, watched;
    const refresh = () => {
        const all = contracts(s);
        active = all.filter(timed);
        watched = all.filter(q => isV2(q) && q.status === 'active' && (q.taker || 'pc') === 'pc')
            .flatMap(q => q.objectives.filter(o => blockOf(o.block)?.observe).map(o => ({ q, o })));
    };
    refresh();
    let observing = false;
    return (event) => {
        if (observing) return;
        // Settle due independent steps before judging the inclusive window.
        // Generated events use the same engine-owned emitter, even on a world delta.
        if(s.rescues && ['time.advanced','scene.moved','entity.status','helper.agreement','party.member'].includes(event.t)){
            observing=true;
            try { for(const step of rescueEvents(s,content,event))emit(step); }
            finally { observing=false; }
        }
        const change = event.t === 'quest.status';
        if (change && event.d.to === 'active') refresh();
        if (watched.length && (change || ['quest.objective', 'scene.moved', 'time.advanced', 'rescue.arrived'].includes(event.t))) {
            // Complete world effects before sampling the boundary (also for a jump over it).
            observing = true;
            try {
                for (const { q, o } of watched) {
                    if (change && event.d.id !== q.id) continue;
                    blockOf(o.block).observe(s, content, q, o, emit, event, windowEnd(q, o));
                }
            } finally { observing = false; }
        }
        if (change && event.d.to !== 'active') refresh();
        if (!active.length || event.t === 'quest.objective' || event.t === 'quest.impossible') return;
        windowEvents(s, content, emit, event, active);
    };
}

/** A jump past an endpoint samples its state at the boundary, before any subsequent change. An event goal is
 * decided by latchEvents in record order, so its expiry waits for that pass. A failure is sticky per objective,
 * even while a different alternative is viable. Only impossibleEvents decides whether the whole contract fails. */
export function windowEvents(s, content, emit, event = null, active = contracts(s).filter(timed)) {
    const now = s.clock.minute;
    for (const q of active) {
        for (const o of q.objectives) {
            if (!o.window || q.latched?.[o.id] || q.impossible?.[o.id]) continue;
            const end = windowEnd(q, o);
            if (end === null) continue;
            const b = blockOf(o.block);
            if (event && b?.latch) continue;
            const judge = o.window.judge;
            const crossed = event?.t === 'time.advanced' && now > end && now - event.d.minutes < end;
            const atEnd = crossed && judge !== 'by';
            const view = atEnd ? { ...s, clock: { ...s.clock, minute: end } } : s;
            const st = evaluate(view, content, q, o);
            const minute = view.clock.minute;
            if (st.met) {
                emit({ t: 'quest.objective', d: { id: q.id, objective: o.id, state: 'met', turn: s.turn, minute, seq: null,
                    at: s.scene?.at ?? null, by: `window.${judge}`, perf: st.perf || `${o.block.toLowerCase()}:${q.id}:${o.id}` } });
            } else if (st.impossible || (judge !== 'by' && minute === end)) {
                emit({ t: 'quest.impossible', d: { id: q.id, objective: o.id, turn: s.turn, minute: Math.min(minute, end),
                    cause: { t: event?.t || 'window', until: end }, why: st.why || `not met by ${formatClock(end)}` } });
            }
        }
    }
}

/** ENT-431: only an explicitly advisory search site may be omitted. An independent trip remains binding. */
export function fullTiers(q) {
    const full = q?.tiers?.full || [];
    const hints = new Set((q?.objectives || []).filter((o) => searchSite(q, o)).map((o) => o.id));
    if (!hints.size) return full;
    return full.map((alt) => alt.filter((id) => !hints.has(id)));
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
    // Reserve fixed identities first. Each alternative gets its own stock, including partial turn-ins.
    const allocate = ids => {
        const items = os.filter(o => ids.includes(o.id) && blockOf(o.block)?.handover);
        const available = new Map(), result = {};
        for (const o of items) {
            const ref = st[o.id]?.evidence?.ref;
            if (ref) available.set(ref, 0);
        }
        const specificity = o => Number(!!o.source?.how) + Number(!!o.source?.at);
        for (const o of items.sort((a, b) => specificity(b) - specificity(a))) {
            const take = blockOf(o.block).allocate;
            if (take && st[o.id]?.met) result[o.id] = take(s, o, available, content);
        }
        return result;
    };
    const allocations = full.map(allocate);
    const meets = (ids, a) => ids.every(id => (a[id] || st[id])?.met);
    let metAt = full.findIndex((alt, i) => alt.length && meets(alt, allocations[i]));
    // An incident has independent one-event paths. First achieved wins even when both
    // are met at the desk. A tie stays in the posted order. Never reorder stored terms.
    if (q.fieldJob && metAt >= 0) {
        const when = i => q.latched?.[full[i][0]];
        for(let i=metAt+1; i<full.length; i++) {
            if(!meets(full[i],allocations[i])) continue;
            const a=when(i), b=when(metAt);
            if(a && b && (a.turn<b.turn || (a.turn===b.turn && a.seq<b.seq))) metAt=i;
        }
    }
    // D4: the performance of a met goal is its stored tier's objectives as far as they are met (a REACH he did make counts
    // as before; one he did not make is no condition of it)
    const stored = isV2(q) ? (q.tiers?.full || [])[metAt] : null;
    const met = metAt >= 0 ? (stored ? stored.filter((id) => st[id]?.met) : full[metAt]) : null;
    const impossible = !met && full.length > 0 && full.every((alt) => alt.some((id) => st[id]?.impossible));
    const part = isV2(q) ? q.tiers?.partial : null;
    const partStock = part && allocate(part.needs);
    const partial = !!part && meets(part.needs, partStock);
    Object.assign(st, allocations[metAt] || (partial ? partStock : allocations[0]));
    const keys = (ids) => ids.map((id) => st[id]?.perf).filter(Boolean);
    return { objectives: st, full: full[metAt] || null, ready: !!met, impossible, partial, perf: met ? keys(met) : partial ? keys(part.needs) : [] };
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
export function latchEvents(s, events, { haltAt = null, company = null, arriving = false } = {}) {
    const out = [];
    const open = [];
    for (const q of Object.values(s.quests || {})) {
        if (!isV2(q) || q.kind !== 'guild_contract' || q.status !== 'active') continue;
        for (const o of q.objectives || []) {
            const latch = !q.latched?.[o.id] && !q.impossible?.[o.id] && blockOf(o.block)?.latch;
            if (latch) open.push({ q, o, latch, place: s.anchors?.[objectiveAnchor(q, o)]?.place });
        }
    }
    if (!open.length) return out;
    // A leg books scene.moved, then its travel time. Charge that time to this arrival, but never a later wait.
    // The hall can check mid-leg, before the travel event exists. Its deferred check sees the completed leg.
    const minutes = [];
    if (open.some((x) => x.o.window)) {
        let clock = s.clock.minute, arrival = arriving ? Infinity : null;
        for (let i = events.length - 1; i >= 0; i--) {
            const e = events[i];
            if (e.t === 'time.advanced') {
                arrival = e.d.why === 'travel' ? clock : null;
                clock -= e.d.minutes;
            }
            minutes[i] = e.t==='rescue.arrived' ? e.d.arrivedAt : e.t === 'scene.moved' ? arrival ?? clock : clock;
        }
    }
    // A cut pause or road leg names the halt BEFORE charging elapsed
    // minutes. Only an independent arrival during those paid minutes may
    // count. PC steps after the halt, including REACH, stay blocked.
    let cutMinute=null, charged=false;
    for (let i = 0; i < events.length; i++) {
        const e = events[i];
        if (i===haltAt || isHalt(e)) {
            if (cutMinute!==null || !s.rescues) break;
            cutMinute=Math.min(e.d?.interrupt?.minute ?? Infinity,s.clock.minute);
        }
        if (cutMinute!==null) {
            if (e.t==='time.advanced' && e.d.minutes>0) charged=true;
            if (!charged || e.t!=='rescue.arrived' || !(e.d.arrivedAt<=cutMinute)) continue;
        }
        let up = null; // the place's lineage, read once per event and only if a block asks
        const x0 = { s, e, i, up: () => (up ??= typeof e.d?.at === 'string' ? lineage(s, e.d.at) : []),
            company: () => company?.(i) ?? following(s).map((m) => m.who) };
        for (const x of open) {
            if (x.done) continue;
            if (x.o.window && minutes[i] > windowEnd(x.q, x.o)) continue;
            const hit = x.latch({ ...x0, q: x.q, o: x.o, place: x.place });
            if (!hit || !activeAt(s, x.q, events, i)) continue;
            x.done = true;
            out.push({ t: 'quest.objective', d: { id: x.q.id, objective: x.o.id, state: 'met', turn: s.turn, seq: i, ...(x.o.window ? { minute: minutes[i] } : {}), at: hit.at, by: hit.by, perf: hit.perf } });
        }
    }
    return out;
}
