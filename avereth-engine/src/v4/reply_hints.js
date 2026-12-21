// Arch-Paket 4 (§13.7.4, §13.7.5): what the player is told under a reply, and what the next narrator context is told.
//
// A hint under the reply, each with the swipe hint, for: overreach (an invented P change), a contradiction of a coupled
// journey (§13.4.2) or – by the same rule – of a booked purchase, an incomplete world takeover (lines of the report dropped, or no usable line at all: the engine's
// standard results stand) and a P booking left open because of an unclear identity. The correction block of the next
// narrator context keeps only P corrections: a correction that belongs to a D/V/S refusal is dropped there.
// Display and context only: nothing here changes a record or the world.
import { unresolvedSighting } from './rejection_visibility.js';

/**
 * The refusal reasons classed D/V/S (tests/corpus/target/klassifikation.json, `ablehnungsregeln`, Paket 1); every other
 * reason is P. tests/v4/arch4_failsoft.test.js keeps this list equal to the classification.
 */
export const DVS_RULES = new Set(['ambient', 'area', 'attitude_social', 'collective_person', 'creature_continuity', 'elsewhere', 'entity_fact',
    'guild_branch', 'identity_subject', 'knowledge_source', 'npc_continuity', 'npc_presence', 'object', 'object_identity', 'passage', 'place',
    'plan_evidence', 'plan_people', 'plan_place', 'population', 'scene_context', 'thread_source', 'unknown', 'world_canon', 'world_rule']);

// corrections of a D/V/S refusal that do not repeat its reason (world.js: deniedPresence). Arch-P5 (Rückbau §13.8): the
// scene_context texts (the scene a step did not reach) are no longer written since Arch-Paket 3; their pattern is gone
const DVS_TEXT = {
    npc_presence: /\bis absent from the confirmed scene\.$/,
};

/**
 * The corrections of a reply record that reach the next narrator context: only P. A correction is D/V/S when it
 * carries the reason of a D/V/S refusal of the same reply (or is the fixed text of one) and no P refusal's reason; the
 * player's own way (a refused GO step) stays P whatever its reason. Engine notices without a refusal stay.
 */
export function pCorrections(record) {
    const all = Array.isArray(record?.corrections) ? record.corrections : [];
    const refused = Array.isArray(record?.rejected) ? record.rejected : [];
    const dvs = refused.filter((x) => DVS_RULES.has(x?.rule) && x.type !== 'go');
    if (!dvs.length) return all;
    const pWhy = refused.filter((x) => !dvs.includes(x) && x?.why).map((x) => String(x.why));
    const dvsWhy = dvs.filter((x) => x.why).map((x) => String(x.why));
    const fixed = [...new Set(dvs.map((x) => DVS_TEXT[x.rule]).filter(Boolean))];
    return all.filter((c) => {
        const text = String(c);
        if (pWhy.some((w) => text.includes(w))) return true;
        return !(dvsWhy.some((w) => text.includes(w)) || fixed.some((re) => re.test(text)));
    });
}

/** Arch-P5 fix (GPT-P34-06): why a takeover is incomplete, in the panel's words. */
function incompleteWhy(h) {
    if (h.total) return 'no line of the report could be read';
    const why = [
        ...(h.dropped || (!h.missing && !h.cut) ? [`${h.dropped || 'some'} line${h.dropped === 1 ? '' : 's'} of the report could not be read`] : []),
        ...(h.missing?.length ? [`the answer line for step${h.missing.length === 1 ? '' : 's'} ${h.missing.join(', ')} ${h.missing.length === 1 ? 'is' : 'are'} missing`] : []),
        ...(h.cut ? ['the report broke off at the length limit'] : []),
    ];
    return why.join('; ');
}

/** An incomplete world takeover of a reply record: {dropped, total, missing?, cut?} (total: no usable line, standard results), or null. */
export function incompleteOf(extraction) {
    if (!extraction) return null;
    if (extraction.status === 'failed' && extraction.incomplete) return { dropped: extraction.dropped || 0, total: true, ...(extraction.llm?.some(call=>call.error_kind==='remote_unknown') ? {remote:true} : {}), ...(extraction.negotiation ? {negotiation:true} : {}) };
    // Arch-P5 fix (GPT-P34-06): and the answer lines it left out, and whether it broke off at the length limit
    if (extraction.status === 'applied' && extraction.partial) return { dropped: extraction.dropped || 0, total: false, ...(extraction.missing?.length ? { missing: extraction.missing } : {}), ...(extraction.cut ? { cut: true } : {}) };
    return null;
}

const OPEN_P = 'open_p_identity';
/**
 * The P bookings a reply left open because it was unclear who was meant (the world diagnostic `open_p_identity` of the
 * line-wise application): read from an event of that name or kind, from the summary's diagnosis (count or list) or from
 * the record itself. Each: {what} (what was left open, when named).
 */
export function openPBookings(reply) {
    const out = [];
    const take = (x) => {
        if (Array.isArray(x)) for (const y of x) out.push({ what: typeof y === 'string' ? y : y?.what ?? y?.reason ?? null });
        else if (Number.isInteger(x) && x > 0) for (let i = 0; i < x; i++) out.push({ what: null });
    };
    for (const e of reply?.events || []) {
        if (e?.t === OPEN_P || e?.d?.kind === OPEN_P || e?.d?.rule === OPEN_P) out.push({ what: e.d?.what ?? e.d?.reason ?? null });
        else if (e?.t === 'extract.applied') { take(e.d?.[OPEN_P]); take(e.d?.moves?.[OPEN_P]); }
    }
    take(reply?.[OPEN_P]);
    return out;
}

/**
 * The hints under a reply, from its record or world result ({events, system, extraction | incomplete}): in this order
 * overreach, coupled travel, a purchase told otherwise than booked, incomplete takeover, open P booking. Each {kind, ...}.
 */
export function replyHints(reply) {
    const hints = [];
    const events = reply?.events || [];
    const over = events.filter((e) => e?.t === 'overreach.noted').map((e) => String(e.d?.what || '').slice(0, 120)).filter(Boolean);
    if (over.length) hints.push({ kind: 'overreach', what: over });
    const summary = events.findLast((e) => e?.t === 'extract.applied');
    const coupled = summary?.d?.moves?.coupled_contradiction || (reply?.system || []).filter((x) => String(x).startsWith('COUPLED TRAVEL —')).length;
    if (coupled) hints.push({ kind: 'coupled', count: coupled });
    // the same rule for a purchase of this turn the reply told otherwise than booked (§13.8 trade): the booking stands,
    // the contradiction is shown with the swipe hint (world.js tradeContradictions)
    const trade = summary?.d?.moves?.trade_contradiction || (reply?.system || []).filter((x) => String(x).startsWith('PURCHASE AS BOOKED —')).length;
    if (trade) hints.push({ kind: 'trade', count: trade });
    const incomplete = reply?.incomplete || incompleteOf(reply?.extraction);
    if (incomplete) hints.push({ kind: 'incomplete', ...incomplete });
    const open = openPBookings(reply);
    if (open.length) hints.push({ kind: 'open_p', what: open.map((x) => x.what).filter(Boolean) });
    if (events.some(e => e?.t === 'delta.rejected' && unresolvedSighting(e.d))) hints.push({ kind: 'unresolved_target' });
    return hints;
}

const TARGET_HINT = 'Unclear identity. No separate target was added. Check the scene or swipe to retell.';
const clean = (x) => String(x).replace(/[<>`]/g, '');
/** The System lines of the hints (the world panel, English as its other lines); the coupled journey has its own line. */
export function hintPanelLines(reply) {
    const lines = [];
    for (const h of replyHints(reply)) {
        if (h.kind === 'unresolved_target') { lines.push(TARGET_HINT); continue; }
        if (h.kind === 'overreach') lines.push(`OVERREACH — the reply decided for Alaric what he had not decided (${clean(h.what.slice(0, 2).join('; '))}); it was not applied · swipe to retell`);
        else if (h.kind === 'incomplete' && h.remote) lines.push('WORLD TAKEOVER INCOMPLETE — provider did not confirm completion. Check the provider status below before retrying.');
        else if (h.kind === 'incomplete' && h.negotiation) lines.push('OFFER OPEN — the reply could not be verified. Apply again reads this reply without spending a turn. Ending negotiations resumes combat.');
        else if (h.kind === 'incomplete') lines.push(`WORLD TAKEOVER INCOMPLETE — ${incompleteWhy(h)}. This turn’s results stand · Apply again · Swipe`);
        else if (h.kind === 'open_p') lines.push(`BOOKING OPEN — ${h.what.length ? clean(h.what.slice(0, 2).join('; ')) : 'a transfer of the reply'}: unclear who was meant, nothing was booked · swipe to retell`);
    }
    return lines;
}

/** The turn card's notes of the hints (German as the card). */
export function hintCardItems(reply) {
    const items = [];
    for (const h of replyHints(reply)) {
        if (h.kind === 'unresolved_target') { items.push({ tone: 'warn', text: TARGET_HINT }); continue; }
        if (h.kind === 'overreach') items.push({ tone: 'warn', text: `Unauthorized action ignored${h.what.length ? `: ${h.what[0].slice(0, 60)}` : ''} · Swipe` });
        else if (h.kind === 'coupled') items.push({ tone: 'warn', text: 'Journey conflict · Swipe' });
        else if (h.kind === 'trade') items.push({ tone: 'warn', text: 'Purchase conflict · Swipe' });
        else if (h.kind === 'incomplete' && h.remote) items.push({tone:'warn',text:h.negotiation?'Offer still open · Provider unconfirmed':'Turn recorded · World update incomplete · Check provider'});
        else if (h.kind === 'incomplete' && h.negotiation) items.push({tone:'warn',text:'Offer still open · Apply again to read this reply'});
        else if (h.kind === 'incomplete') items.push({ tone: 'warn', text: 'Incomplete world update · Apply again · Swipe' });
        else if (h.kind === 'open_p') items.push({ tone: 'warn', text: 'Unclear recipient · Swipe' });
    }
    return items;
}
