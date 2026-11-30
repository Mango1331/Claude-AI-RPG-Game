// Shared helpers for the probes of reviewer soll-e6-e10 (private copy of the product only).
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import assert from 'node:assert/strict';
import { loadProductContent } from '../engine/tests/helpers.js';
import { prepareGenerationAsync, processReplyAny, runExtraction } from '../engine/src/v4/runtime.js';
import { rec, foldChat } from '../engine/src/host.js';
import { actionPrefix } from '../engine/src/action_input.js';

export const content = await loadProductContent();
const E = new URL('../engine/', import.meta.url);
export const SC = JSON.parse(gunzipSync(fs.readFileSync(new URL('tests/ui/fixtures/scenarios.json.gz', E)))).scenarios;
export const U20 = JSON.parse(gunzipSync(fs.readFileSync(new URL('tests/v4/fixtures/user20_270.json.gz', E)))).chat;
export { rec, foldChat, actionPrefix, prepareGenerationAsync, processReplyAny, runExtraction, assert };

export function scripted(queue, calls = []) {
    return async ({ purpose }) => {
        calls.push(purpose);
        const next = queue.shift();
        if (!next || next.purpose !== purpose) throw new Error(`unexpected ${purpose} call`);
        return next.content;
    };
}
export async function system(chat, text) {
    chat.push({ mes: text, is_user: true, is_system: false, extra: {} });
    const calls = [];
    const r = await prepareGenerationAsync(chat, content, { type: 'normal', llm: scripted([], calls) });
    return { r, calls };
}
export async function planned(chat, command, quote, more = []) {
    chat.push({ mes: quote, is_user: true, is_system: false, extra: {} });
    const calls = [];
    const r = await prepareGenerationAsync(chat, content, { type: 'normal', llm: scripted([{ purpose: 'plan', content: JSON.stringify({ commands: [{ seq: 1, ...command, quote }, ...more] }) }], calls) });
    return { r, calls };
}
export async function typed(chat, selection, { text = 'Aktion', mode = 'hud_roleplay', answers = [] } = {}) {
    const calls = [];
    chat.push({ mes: text, is_user: true, is_system: false, extra: { avereth_action_input: { v: 1, id: 'in-1', revision: 1, base_revision: actionPrefix(chat), encounter: null, mode, selection: { id: 'sel-1', ...selection }, text, label: text } } });
    const r = await prepareGenerationAsync(chat, content, { type: 'normal', llm: scripted(structuredClone(answers), calls) });
    return { r, calls };
}
export const events = (chat) => rec(chat.at(-1))?.events || [];
export const types = (chat) => events(chat).map((e) => e.t);
const IGNORE = ['turn.begun', 'cmd.interpreted', 'cmd.resolved', 'outcome.recorded', 'intent.set'];
export const booked = (chat) => events(chat).filter((e) => !IGNORE.includes(e.t)).map((e) => ({ ...e, d: { ...e.d, quote: undefined, input: undefined } }));
export const outcome = (chat) => events(chat).findLast((e) => e.t === 'outcome.recorded')?.d.outcome;
export const st = (chat, n) => foldChat(chat, n).state;
export const out = (label, v) => console.log(label, typeof v === 'string' ? v : JSON.stringify(v));
