// Shared helpers of the system-actions review probes (private copy only).
import fs from 'node:fs';
import assert from 'node:assert/strict';
import { gunzipSync } from 'node:zlib';
import { loadProductContent } from '../tests/helpers.js';
import { prepareGenerationAsync } from '../src/v4/runtime.js';
import { rec, foldChat } from '../src/host.js';

export const content = await loadProductContent();
export const SC = JSON.parse(gunzipSync(fs.readFileSync(new URL('../tests/ui/fixtures/scenarios.json.gz', import.meta.url)))).scenarios;
export const U20 = JSON.parse(gunzipSync(fs.readFileSync(new URL('../tests/v4/fixtures/user20_270.json.gz', import.meta.url)))).chat;
export { rec, foldChat, prepareGenerationAsync };

export function scripted(queue, calls = []) {
    return async ({ purpose }) => {
        calls.push(purpose);
        const next = queue.shift();
        if (!next || next.purpose !== purpose) throw new Error(`unexpected ${purpose} call`);
        return next.content;
    };
}
/** A system command as the composer sends it; returns {r, calls}. */
export async function system(chat, text, c = content) {
    chat.push({ mes: text, is_user: true, is_system: false, extra: {} });
    const calls = [];
    const r = await prepareGenerationAsync(chat, c, { type: 'normal', llm: scripted([], calls) });
    return Object.assign(r, { calls });
}
/** The same command as the planner would return it (one plan call). */
export async function planned(chat, command, quote, c = content, extraCalls = []) {
    chat.push({ mes: quote, is_user: true, is_system: false, extra: {} });
    const calls = [];
    const r = await prepareGenerationAsync(chat, c, { type: 'normal', llm: scripted([{ purpose: 'plan', content: JSON.stringify({ commands: [{ seq: 1, ...command, quote }] }) }, ...extraCalls], calls) });
    return Object.assign(r, { calls });
}
export const events = (chat, i = chat.length - 1) => rec(chat[i])?.events || [];
export const types = (chat, i) => events(chat, i).map((e) => e.t);
export const lastUser = (chat) => { for (let i = chat.length - 1; i >= 0; i--) if (chat[i].is_user) return i; return -1; };
export const outcomeOf = (chat, i = lastUser(chat)) => events(chat, i).findLast((e) => e.t === 'outcome.recorded')?.d.outcome;
export const fold = (chat, n) => foldChat(chat, n ?? chat.length);
export const clone = (x) => structuredClone(x);
/** Strip what legitimately differs between the two inputs (the words, their hash, the quote). */
export function normEvent(e) {
    const j = JSON.parse(JSON.stringify(e));
    const scrub = (o) => {
        if (!o || typeof o !== 'object') return;
        for (const k of Object.keys(o)) {
            if (['quote', 'input', 'input_hash', 'ms'].includes(k)) delete o[k];
            else scrub(o[k]);
        }
    };
    scrub(j);
    return j;
}
export function diffStates(a, b, path = '', out = [], limit = 60) {
    if (out.length >= limit) return out;
    if (a === b) return out;
    if (typeof a !== typeof b || a === null || b === null || typeof a !== 'object') { out.push(`${path}: ${JSON.stringify(a)?.slice(0, 120)} != ${JSON.stringify(b)?.slice(0, 120)}`); return out; }
    const keys = new Set([...Object.keys(a), ...Object.keys(b)]);
    for (const k of keys) diffStates(a[k], b[k], path ? `${path}.${k}` : k, out, limit);
    return out;
}
export { assert };
