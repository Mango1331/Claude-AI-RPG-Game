// Probe helpers (private copy only). Run from the engine copy root: node zz/<probe>.mjs
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import assert from 'node:assert/strict';
import { loadProductContent } from '../tests/helpers.js';
import { prepareGenerationAsync, processReplyAny, runExtraction } from '../src/v4/runtime.js';
import { rec, foldChat } from '../src/host.js';
import { actionPrefix } from '../src/action_input.js';

export const content = await loadProductContent();
export const SC = JSON.parse(gunzipSync(fs.readFileSync(new URL('../tests/ui/fixtures/scenarios.json.gz', import.meta.url)))).scenarios;
export const U20 = JSON.parse(gunzipSync(fs.readFileSync(new URL('../tests/v4/fixtures/user20_270.json.gz', import.meta.url))));
export const chatOf = (id) => structuredClone(SC[id].chat);
export const u20 = (n) => structuredClone(U20.chat.slice(0, n + 1));
export { rec, foldChat, prepareGenerationAsync, processReplyAny, runExtraction, actionPrefix };

/** An llm answering from a queue; records the purposes asked. An unexpected call is recorded and answered with '{}'. */
export function scripted(queue, calls = []) {
    return async ({ purpose }) => {
        calls.push(purpose);
        const next = queue.shift();
        if (!next || next.purpose !== purpose) { calls.push(`UNEXPECTED:${purpose}`); return '{}'; }
        return next.content;
    };
}
export const last = (chat) => rec(chat.at(-1));
export const outcome = (chat, i = chat.length - 1) => rec(chat[i])?.events?.findLast((e) => e.t === 'outcome.recorded')?.d.outcome;

export async function runGo(chat, id, { calls = [] } = {}) {
    chat.push({ mes: `#go ${id}`, is_user: true, is_system: false, extra: {} });
    const r = await prepareGenerationAsync(chat, content, { type: 'normal', llm: scripted([], calls) });
    return { r, calls, chat };
}
export async function runTyped(chat, selection, { text = null, mode = 'hud_roleplay', answers = [], calls = [], base = null } = {}) {
    const label = text ?? `Reise: ${selection.label || 'x'}`;
    chat.push({ mes: label, is_user: true, is_system: false, extra: { avereth_action_input: { v: 1, id: 'in-' + chat.length, revision: 1, base_revision: base ?? actionPrefix(chat), encounter: null, mode, selection, text: label, label } } });
    const r = await prepareGenerationAsync(chat, content, { type: 'normal', llm: scripted(structuredClone(answers), calls) });
    return { r, calls, chat };
}
export async function runPlanned(chat, text, commands, { calls = [], extra = {} } = {}) {
    chat.push({ mes: text, is_user: true, is_system: false, extra: {} });
    const r = await prepareGenerationAsync(chat, content, { type: 'normal', llm: scripted([{ purpose: 'plan', content: JSON.stringify({ commands, ...extra }) }], calls) });
    return { r, calls, chat };
}
export async function reply(chat, mes, extraction) {
    chat.push({ mes, is_user: false, is_system: false, extra: {} });
    const i = chat.length - 1;
    const p = processReplyAny(chat, i, content, {});
    if (p.extract) await runExtraction(chat, i, content, scripted([{ purpose: 'extract', content: JSON.stringify(extraction) }]));
    return { p, i };
}
export const selectionOf = (o, extra = {}) => ({ id: 'sel-' + Math.random().toString(36).slice(2, 8), kind: 'go', move: o.kind, ...(o.kind === 'go' ? { to: o.to } : {}), ...(o.gate ? { gate: true } : {}), ...(o.enter ? { enter: true } : {}), label: o.label, ...extra });
/** Events of the last player record without the input words. */
const DROP = ['quote', 'input', 'input_hash', 'why', 'ms'];
export const strip = (x) => JSON.parse(JSON.stringify(x ?? null, (k, v) => (DROP.includes(k) || (k === 'within' && v === null) ? undefined : v)));
export const events = (chat, i = chat.length - 1) => strip(rec(chat[i])?.events || []);
export function diff(a, b, path = '', out = []) {
    if (JSON.stringify(a) === JSON.stringify(b)) return out;
    if (a && b && typeof a === 'object' && typeof b === 'object' && Array.isArray(a) === Array.isArray(b)) {
        for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) diff(a[k], b[k], `${path}/${k}`, out);
    } else out.push(`${path}: ${JSON.stringify(a)?.slice(0, 220)}  !=  ${JSON.stringify(b)?.slice(0, 220)}`);
    return out;
}
export { assert };
