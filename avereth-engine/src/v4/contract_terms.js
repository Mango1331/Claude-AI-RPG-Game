// The terms of a Guild contract v2 (.281 Etappe 12 Teil B, D1a; Fachplan D §3.1, §3.4, §3.6; research 09
// Questarchitektur). A contract v2 is the EXISTING contract object (kind 'guild_contract', s.quests) with `terms_v: 2`: no
// second stock. Its terms are fixed at publication and never change after: `family`, `objectives` ([{id, block, …}] of
// the registered blocks, src/v4/quests/blocks.js), the fields a hunt, a clearance and a head bind (q.hunt, q.clear, q.target), the `anchors` a
// site and a thing bind (key -> the global id of an anchor in the one stock s.anchors, src/v4/anchors.js) with their
// `anchor_terms` ({disclose, scope}), `tiers` ({full: [[ids]], partial: null | {name, needs, share}}) and `settle` (the
// engine's amounts: src/v4/quests/core.js, never computed again). What happens later is the contract's lifecycle (status,
// history), its latched objectives (q.latched, src/v4/objectives.js) and the anchors' own bindings (s.anchors).
import { goneForGood } from './anchors.js';
import { blockOf } from './quests/blocks.js';
import { windowWhy, windowEnd, takenAt } from './objectives.js';

export const TERMS_V = 2;
/** T1 (E-B2, Fachplan D §3.4): the share of the partial tier, in percent, fixed. */
export const PARTIAL_SHARE = 50;

export const isV2 = (q) => q?.terms_v === TERMS_V;
/** The global anchor id an objective of a contract refers to. */
export const objectiveAnchor = (q, o) => (o?.anchor ? q?.anchors?.[o.anchor] || null : null);

/**
 * .281 Gegenreview 2 / .282 K3 (GPT-281-E12-02): a thing the Guild already took at a turn-in, or one gone for good, cannot
 * be recovered again: the one reader for a notice (quests/core.js offerWhy) and for taking a listed contract (guild.js
 * acceptContract). A thing sold or lying somewhere can still be recovered. Returns why not, or null.
 */
export function recoverableWhy(s, anchor, name = anchor?.spec?.name) {
    const ref = anchor?.bound?.self?.ref;
    if (!ref) return null;
    const thing = s.objects?.[ref];
    if (thing && thing.holder?.consumed !== 'guild' && !goneForGood(thing)) return null;
    return `${name} ${thing?.holder?.consumed === 'guild' ? 'was handed to the Guild already' : 'is gone for good'}: it cannot be recovered again`;
}

// ------------------------------------------------------------------------------------------------ validation
/**
 * What a whole fold must never hold of a contract v2 (Fachplan D §3.6 validateState; src/validate.js): objectives of
 * registered blocks with the contract field or the existing anchor of the right kind each reads (blocks.js field,
 * anchor, check); tiers of its own objectives, a partial tier a strict
 * part of the full goal; the amounts by the formula (T1 floor, fixed); a latched objective only of an objective that
 * latches, only once his contract was active; a partial result only where there is a partial tier. (content: unused,
 * the amounts are checked as they were fixed, never against a later build's content)
 */
export function termsProblems(state, content = null) {
    const p = [];
    for (const q of Object.values(state.quests || {})) {
        if (!isV2(q)) continue;
        const ids = new Set((q.objectives || []).map((o) => o.id));
        const singles = new Set();
        for (const o of q.objectives || []) {
            const b = blockOf(o.block);
            if (!b) { p.push(`quest ${q.id} objective ${o.id}: block ${o.block} is no registered block`); continue; }
            if (b.single && singles.has(o.block)) p.push(`quest ${q.id}: at most one ${o.block} per contract`);
            if (b.single) singles.add(o.block);
            const bad = b.check?.(q, o) || windowWhy(o.window, b);
            if (bad) p.push(`quest ${q.id} objective ${o.id}: ${bad}`);
            // a hunt, a clearance and a head are bound by the contract's own field (q.hunt, q.clear, q.target), a site and a
            // thing by an anchor of the one stock
            if (b.field && !q[b.field]) p.push(`quest ${q.id} objective ${o.id}: ${o.block} without the contract's ${b.field}`);
            if (!b.anchor && !o.anchor) continue;
            const id = objectiveAnchor(q, o);
            const a = id && state.anchors?.[id];
            if (!a) p.push(`quest ${q.id} objective ${o.id}: anchor ${o.anchor} (${id}) is in no stock`);
            else if (b.anchor && a.kind !== b.anchor) p.push(`quest ${q.id} objective ${o.id}: ${o.block} on a ${a.kind} anchor`);
        }
        for (const [key, id] of Object.entries(q.anchors || {})) if (!state.anchors?.[id]) p.push(`quest ${q.id} anchor ${key}: ${id} is in no stock`);
        const full = q.tiers?.full;
        if (!Array.isArray(full) || !full.length || full.length > 2 || full.some((alt) => !Array.isArray(alt) || !alt.length || alt.some((x) => !ids.has(x)))) p.push(`quest ${q.id}: full tiers of its own objectives (one or two)`);
        const part = q.tiers?.partial;
        if (part && (part.share !== PARTIAL_SHARE || !Array.isArray(part.needs) || !part.needs.length || part.needs.some((x) => !ids.has(x))
            || (full || []).some((alt) => alt.every((x) => part.needs.includes(x))))) p.push(`quest ${q.id}: partial tier no strict part of its goal`);
        // the amounts as fixed at publication: the full pay is the notice's payout, the Quest XP a whole number of its own
        // (never computed again from the content of a later build), the partial tier's exactly half of both, rounded down
        const st = q.settle;
        const half = (n) => Math.floor((n * PARTIAL_SHARE) / 100);
        if (!st || st.promotion !== 'full_only' || st.full?.pay_gold !== (q.payout_gold || 0) || !Number.isSafeInteger(st.full?.xp) || st.full.xp < 0
            || JSON.stringify(st.partial ?? null) !== JSON.stringify(part ? { pay_gold: half(st.full.pay_gold), xp: half(st.full.xp) } : null)) p.push(`quest ${q.id}: settle is not the formula's (T1, fixed at publication)`);
        const active = (q.history || []).find((h) => h.status === 'active');
        for (const [oid, l] of Object.entries(q.latched || {})) {
            const o = (q.objectives || []).find((x) => x.id === oid);
            if (!o || (typeof blockOf(o.block)?.latch !== 'function' && !o.window)) p.push(`quest ${q.id}: latched ${oid}, which is no objective that latches`);
            if (o?.window && (l.minute < takenAt(q) || l.minute > windowEnd(q, o)
                || (o.window.judge !== 'by' && l.minute !== windowEnd(q, o)))) p.push(`quest ${q.id}: ${oid} latched outside its window`);
            if (!active || (l.turn ?? 0) < active.turn) p.push(`quest ${q.id}: ${oid} latched before he took the contract`);
        }
        if (q.result === 'partial' && !part) p.push(`quest ${q.id}: a partial result without a partial tier`);
        // .281 Etappe 12 Teil C (Fachplan D §3.5, §8.4): settled by a tier of its own; impossible only of its own
        // objectives; failed only for a goal found impossible (N12)
        if (q.status === 'completed' && q.result && q.tier !== (q.result === 'full' ? 'full' : part?.name)) p.push(`quest ${q.id}: settled ${q.result} by no tier of its own (${q.tier})`);
        for (const oid of Object.keys(q.impossible || {})) if (!ids.has(oid)) p.push(`quest ${q.id}: impossible ${oid}, which is no objective of it`);
        if (q.status === 'failed' && !Object.keys(q.impossible || {}).length) p.push(`quest ${q.id}: failed without an impossibility`);
    }
    return p;
}
