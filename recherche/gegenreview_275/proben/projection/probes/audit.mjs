// Stamp soundness auditor. stampOf/sameStamp are copied verbatim from src/ui/projection.js:16-25 at d853050e (they are
// not exported). For every message whose stamp is element-wise identical to the one taken at the previous audit point,
// everything the fold and actionPrefix read of that message must be unchanged as well; a difference is an in-place write
// the projection cannot see.
import { rec } from './lib.mjs';
const noRecord = Object.freeze({});
export function stampOf(m) {
    const r = m?.extra?.avereth || noRecord;
    const x = r.extraction;
    return [m?.is_user ? 1 : 0, m?.is_system ? 1 : 0, m?.avereth_inactive ? 1 : 0, m?.avereth_unplayed ? 1 : 0, m?.swipe_id ?? 0,
        String(m?.mes ?? '').length, m?.mes, r, r.events ?? null, r.events?.length ?? -1, r.events?.at?.(-1) ?? null, x?.status ?? null, x ? x.events?.length ?? null : null,
        r.text_hash ?? null, r.input_hash ?? null, r.action_input_hash ?? null, m?.extra?.avereth_action_input ?? null];
}
export const sameStamp = (a, b) => a.length === b.length && a.every((v, i) => v === b[i]);
const canon = (x) => JSON.stringify(x, (_k, v) => v && typeof v === 'object' && !Array.isArray(v) ? Object.fromEntries(Object.keys(v).sort().map((k) => [k, v[k]])) : v);
function diffPath(a, b, p = '') {
    if (canon(a) === canon(b)) return null;
    if (a && b && typeof a === 'object' && typeof b === 'object' && Array.isArray(a) === Array.isArray(b)) {
        for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) { const d = diffPath(a[k], b[k], `${p}.${k}`); if (d) return d; }
    }
    return `${p}: ${canon(a)?.slice(0, 80)} -> ${canon(b)?.slice(0, 80)}`;
}
export class Auditor {
    constructor() { this.prev = null; this.findings = []; this.points = 0; }
    /** Take a snapshot at a point where the UI could read; report in-place changes since the previous point. */
    point(chat, label) {
        this.points++;
        const now = chat.map((m) => ({ m, stamp: stampOf(m), record: rec(m) ? structuredClone(rec(m)) : null, input: m.extra?.avereth_action_input ? structuredClone(m.extra.avereth_action_input) : null }));
        if (this.prev) {
            for (let i = 0; i < Math.min(now.length, this.prev.length); i++) {
                const a = this.prev[i], b = now[i];
                if (a.m !== b.m || !sameStamp(a.stamp, b.stamp)) continue;
                const d = diffPath(a.record, b.record, 'record') || diffPath(a.input, b.input, 'action_input');
                if (d) {
                    const foldRelevant = /^record\.events|^action_input/.test(d);
                    this.findings.push({ at: label, index: i, user: !!b.m.is_user, change: d, foldRelevant });
                }
            }
        }
        this.prev = now;
    }
}
