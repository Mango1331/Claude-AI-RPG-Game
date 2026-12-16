// Runtime V4 .281 Etappe 12 Teil B – the objective blocks of a Guild contract v2 and the latch (D1a; Fachplan D §2.3 E3,
// §3.3, §8.1, §8.2, §9.3, §9.4; GPT-D-01; ENT-123 O7-A). Pure readers of the folded state, no second stock:
//
//   evaluate(s, content, q, o) -> {met, impossible, why, evidence, perf}
//     REACH    Alaric arrived at the anchor's place or under it after he took the contract: a transient state, read
//              from its latch (q.latched[o.id], booked by quest.objective in event order); impossible only where the place
//              proved a false report (known 'false')
//     RECOVER  the thing bound to the anchor (s.anchors[..].bound.self.ref) is in Alaric's hands or worn by him, not used
//              up: read at the turn-in, never latched (a sale or a hand-over is no impossibility, GPT-D-02: he may get it
//              back; wearing it is having it, Gegenreview 2); impossible once it is used up, destroyed or gone for good
//              (object.consumed by anything but the Guild's turn-in and his wearing it: anchors.js goneForGood)
//     DEFEAT   adapter of the existing hunt: the engine's count (guild.js countShort), unchanged
//     CLEAR    adapter of the existing clearance: his credited clear (living.js clearDone), unchanged
//     TARGET   (Questarchitektur, research 09 §3.4) the named head of a Dungeon level (q.target: dungeon, floor, slot):
//              the individual of that slot in any instance of the level, its end in his fight after he took the contract
//              (killed in the engine's combat, fled from it, surrendered); read from the individual's own record, which
//              a renewal of the level keeps (entity.slot, status; living.js expiry changes no end), so no latch is needed.
//              A death the story only tells, a head a company took and one ended before he took the contract never count
//
//   latchEvents(s, events, {haltAt}) -> quest.objective events
//     the ordered events of this record (the reply's world application), from the first: each REACH of a contract that
//     was his active one at that point latches at the first arrival (scene.moved with a place) at its place or under
//     it; nothing at or after a halt (a PULSE halt or a trap that caught him, D9/U1/U2); idempotent (a latched objective
//     stays as it was, the fold reads a repetition as nothing). Before every step that depends on it in the same record
//     (the turn-in on arriving at the hall, the deferred turn-in, the slip marks) its caller runs it (GPT-D-01).
import { lineage } from './domain.js';
import { clearDone, sinceTaken } from './living.js';
import { truth } from '../knowledge.js';
import { countShort, tallyText, clearCreditKey } from './guild.js';
import { isV2, objectiveAnchor } from './contract_terms.js';
import { wornByPc, goneForGood } from './anchors.js';

/** The blocks that latch at the event that shows them (D1a: REACH; FIND, BRING, HANDOVER, GUARD come later). */
export const LATCHING = new Set(['REACH']);

/** "reach:<place>" of "reach:<place>:<turn>.<seq>": the performance without its evidence (O7-A: an arrival again is no new performance). */
export const perfBase = (key) => String(key || '').replace(/:\d+\.\d+$/, '');

/** The objectives a contract is judged by: its own (v2), else the adapter of its existing work (a clearance, a counted hunt). */
export function blocksOf(q) {
    if (isV2(q)) return q.objectives || [];
    if (q?.clear) return [{ id: 'clear', block: 'CLEAR' }];
    if (q?.count_rule) return [{ id: (q.objectives || [])[0]?.id || 'o1', block: 'DEFEAT' }];
    return [];
}

const none = (why = null) => ({ met: false, impossible: false, why, evidence: null, perf: null });

/** One objective's state now (Fachplan D §3.3: evaluate(state, contract, objective)). */
export function evaluate(s, content, q, o) {
    switch (o?.block) {
        case 'REACH': {
            const l = q.latched?.[o.id];
            if (l) return { met: true, impossible: false, why: null, evidence: l, perf: l.perf || null };
            const a = s.anchors?.[objectiveAnchor(q, o)];
            if (a && s.places?.[a.place]?.known === 'false') return { ...none(`${s.places[a.place].name} proved a false report`), impossible: true, evidence: { place: a.place } };
            return none(`he has not arrived at ${o.what || 'the place'} since he took the contract`);
        }
        case 'RECOVER': {
            const a = s.anchors?.[objectiveAnchor(q, o)];
            const ref = a?.bound?.self?.ref || null;
            const x = ref ? s.objects?.[ref] : null;
            if (!x) return none(`${o.what || 'the thing'} has not been found`);
            // .281 Gegenreview 2 (§3.3 "in Alarics Besitz", N12, GPT-D-02): in his hands or worn by him (the equip handler
            // holds it as consumed 'equipped'; taking it off gives it back as it is): his, never gone; the turn-in takes it
            // off before the Guild takes it (guild.js completeContract)
            if (x.holder?.entity === 'pc' || wornByPc(x)) return { met: true, impossible: false, why: null, evidence: { ref }, perf: `recover:${ref}` };
            // the Guild's own taking at a turn-in is the turn-in; any other end of the thing is its end for good (N12)
            if (x.holder?.consumed === 'guild') return { met: false, impossible: false, why: `${x.name} is with the Guild`, evidence: { ref }, perf: `recover:${ref}` };
            if (goneForGood(x)) return { ...none(`${x.name} is gone for good (${x.holder.consumed})`), impossible: true, evidence: { ref, consumed: x.holder.consumed } };
            return none(`${x.name} is not in his hands`);
        }
        case 'DEFEAT': {
            const short = countShort(s, content, q);
            return short.length ? none(`the engine counts ${tallyText(short)}`) : { met: true, impossible: false, why: null, evidence: null, perf: null };
        }
        case 'CLEAR': {
            const r = clearDone(s, q);
            return r?.ok ? { met: true, impossible: false, why: null, evidence: q.clear_credit || null, perf: clearCreditKey(q) } : none(r?.text || 'not cleared');
        }
        case 'TARGET': {
            const t = q.target;
            const after = sinceTaken(s);
            const head = t && Object.values(s.entities || {}).find((e) => e.slot?.dungeon === t.dungeon && Number(e.slot.floor) === Number(t.floor)
                && e.slot.id === t.slot && e.slot.role === t.role && ownEnd(s, e) && after(q, e.id));
            if (head) return { met: true, impossible: false, why: null, evidence: { ref: head.id, instance: head.slot.instance ?? null },
                perf: `target:${t.dungeon}:${t.floor}:${head.slot.instance ?? head.slot.cycle}:${t.slot}` };
            return none(`${o.what || 'the target'} has not fallen in his fight since he took the contract`);
        }
        default:
            return none(`no block ${o?.block}`);
    }
}

/** An end of his fight: killed in the engine's combat, fled from it, surrendered (never a death the story only tells). */
function ownEnd(s, e) {
    const f = truth(s, e.id, 'status')[0];
    if (f?.o === 'dead') return f.source?.kind === 'engine' && !!f.source.encounter;
    return !!e.fled?.encounter || !!e.surrendered_to;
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
export function latchEvents(s, events, { haltAt = null } = {}) {
    const out = [];
    const open = [];
    for (const q of Object.values(s.quests || {})) {
        if (!isV2(q) || q.kind !== 'guild_contract') continue;
        for (const o of q.objectives || []) if (LATCHING.has(o.block) && !q.latched?.[o.id]) open.push({ q, o, place: s.anchors?.[objectiveAnchor(q, o)]?.place });
    }
    if (!open.length) return out;
    for (let i = 0; i < events.length; i++) {
        const e = events[i];
        if ((haltAt !== null && i >= haltAt) || isHalt(e)) break;
        if (e.t !== 'scene.moved' || typeof e.d?.at !== 'string') continue;
        const up = lineage(s, e.d.at);
        for (const x of open) {
            if (x.done || !x.place || !up.includes(x.place) || !activeAt(s, x.q, events, i)) continue;
            x.done = true;
            out.push({ t: 'quest.objective', d: { id: x.q.id, objective: x.o.id, state: 'met', turn: s.turn, seq: i, at: e.d.at, by: 'scene.moved', perf: `reach:${x.place}:${s.turn}.${i}` } });
        }
    }
    return out;
}
