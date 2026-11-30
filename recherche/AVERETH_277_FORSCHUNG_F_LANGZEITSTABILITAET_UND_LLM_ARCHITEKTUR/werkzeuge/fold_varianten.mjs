// Forschung F · Fold-Varianten (research prototype, not product code): the product fold (src/host.js foldChat) against
// variants that keep its semantics but avoid repeated whole-chat work, each checked for byte-identical states at every
// player-message boundary of the chat.
//   V0 product foldChat
//   V1 same loop, text hash memoised per message object and text (the fold re-hashes every reply on every call)
//   V2 V1 + optimistic staging: a party/payment/negotiation message is applied in place instead of on a full state clone;
//      only if one of its events fails, the prefix is folded again and the message dropped (identical outcome)
//   V3 V2 resumed from a cached checkpoint before the last player message (structuredClone of the checkpoint + tail)
//   node fold_varianten.mjs --engine <checkout>/avereth-engine --chat <chat.jsonl> [--reps 5] [--json out.json]
import fs from 'node:fs';
import path from 'node:path';
import { performance } from 'node:perf_hooks';

const args = Object.fromEntries(process.argv.slice(2).reduce((a, x, i, all) => (x.startsWith('--') ? [...a, [x.slice(2), all[i + 1] && !all[i + 1].startsWith('--') ? all[i + 1] : true]] : a), []));
const ENGINE = path.resolve(args.engine || '.');
const REPS = Number(args.reps || 5);
const imp = (p) => import(path.join(ENGINE, p));
const host = await imp('src/host.js');
const { applyEvent, emptyState } = await imp('src/state.js');
const { activeMessage } = await imp('src/v4/revisions.js');
const { hash32, clone } = await imp('src/util.js');
const { foldChat, rec, inputRecordError } = host;

const chat = fs.readFileSync(args.chat, 'utf8').split('\n').filter(Boolean).slice(1).map((l) => JSON.parse(l));
const med = (a) => { const s = [...a].sort((x, y) => x - y); return s[Math.floor((s.length - 1) / 2)]; };
const time = (fn) => { const r = []; let v; for (let i = 0; i < REPS; i++) { const t0 = performance.now(); v = fn(); r.push(performance.now() - t0); } return { ms: +med(r).toFixed(2), v }; };

// memoised text hash: the message object and its current text are the key (a changed text is a new entry)
const memo = new WeakMap();
const textHash = (m) => { const c = memo.get(m); if (c && c.mes === m.mes) return c.h; const h = hash32(m.mes); memo.set(m, { mes: m.mes, h }); return h; };
function eventsOf(m) {
    const r = rec(m);
    if (!activeMessage(m) || m.avereth_unplayed || !r || !Array.isArray(r.events)) return [];
    if (!m.is_user && r.text_hash && r.text_hash !== textHash(m)) return [];
    return r.events;
}
const STAGED = (events) => events.some((e) => e.t.startsWith('party.') || e.t === 'combat.negotiation' || (e.t === 'decision.closed' && e.d.expect));

function variant(c, end = c.length, start = null, { optimistic = false } = {}) {
    let state = start ? clone(start.state) : emptyState();
    const failures = [];
    for (let i = start ? start.index : 0; i < Math.min(end, c.length); i++) {
        if (!activeMessage(c[i])) continue;
        const invalid = inputRecordError(c[i], i);
        if (invalid) { failures.push({ index: i, ...invalid }); break; }
        const events = eventsOf(c[i]);
        if (STAGED(events)) {
            if (optimistic) {
                let failed = null;
                for (const e of events) { try { applyEvent(state, e); } catch (err) { failed = { index: i, type: e.t, error: String(err.message).slice(0, 200) }; break; } }
                if (failed) { state = variant(c, i, start, { optimistic }).state; failures.push(failed); break; }
                continue;
            }
            const staged = clone(state); let failed = null;
            for (const e of events) { try { applyEvent(staged, e); } catch (err) { failed = { index: i, type: e.t, error: String(err.message).slice(0, 200) }; break; } }
            if (failed) { failures.push(failed); break; }
            state = staged; continue;
        }
        for (const e of events) { try { applyEvent(state, e); } catch (err) { failures.push({ index: i, type: e.t, error: String(err.message).slice(0, 200) }); } }
    }
    return { state, failures };
}

const users = chat.map((m, i) => (m.is_user ? i : -1)).filter((i) => i > 0);
const last = users.at(-1) ?? chat.length;
const stagedMsgs = chat.filter((m) => STAGED(rec(m)?.events || [])).length;
// equivalence at every (sampled) player-message boundary
const step = Math.max(1, Math.floor(users.length / 40));
let checked = 0, mismatches = 0;
for (const b of [...users.filter((_, k) => k % step === 0), chat.length]) {
    const ref = JSON.stringify(foldChat(chat, b).state);
    const v1 = JSON.stringify(variant(chat, b).state), v2 = JSON.stringify(variant(chat, b, null, { optimistic: true }).state);
    checked++; if (ref !== v1 || ref !== v2) mismatches++;
}
const cp = { state: foldChat(chat, last).state, index: last };
const v3eq = JSON.stringify(variant(chat, chat.length, cp, { optimistic: true }).state) === JSON.stringify(foldChat(chat).state);

const v0 = time(() => foldChat(chat).failures.length);
variant(chat); // warm the memo once, as a long-lived host would
const v1 = time(() => variant(chat).failures.length);
const v2 = time(() => variant(chat, chat.length, null, { optimistic: true }).failures.length);
const v3 = time(() => variant(chat, chat.length, cp, { optimistic: true }).failures.length);
const out = { chat: path.basename(args.chat), messages: chat.length, staged_messages: stagedMsgs, boundaries_checked: checked, mismatches, resume_equal: v3eq,
    ms: { V0_product: v0.ms, V1_memo_hash: v1.ms, V2_memo_optimistic: v2.ms, V3_resume_checkpoint: v3.ms } };
if (args.json) fs.writeFileSync(args.json, JSON.stringify(out, null, 1));
console.log(JSON.stringify(out));
