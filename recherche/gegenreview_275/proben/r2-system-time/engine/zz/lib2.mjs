// Shared helpers (private copy of .275; ENGINE_DIR env selects another engine root for comparisons).
import fs from 'node:fs'; import zlib from 'node:zlib'; import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
const HERE = path.dirname(fileURLToPath(import.meta.url));
export const ROOT = process.env.ENGINE_DIR || path.join(HERE, '..');
const imp = (rel) => import(pathToFileURL(path.join(ROOT, rel)).href);
export const { loadProductContent } = await imp('tests/helpers.js');
export const { prepareGenerationAsync, processReplyAny, runExtraction } = await imp('src/v4/runtime.js');
export const { rec, foldChat } = await imp('src/host.js');
export const content = await loadProductContent();
export const FIX = path.join(HERE, '..');
export const SC = JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(FIX, 'tests/ui/fixtures/scenarios.json.gz')))).scenarios;
export const U20 = JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(FIX, 'tests/v4/fixtures/user20_270.json.gz')))).chat;
export const clone = (x) => structuredClone(x);
export function loadChat(file) {
    const text = /\.gz$/.test(file) ? zlib.gunzipSync(fs.readFileSync(file)).toString('utf8') : fs.readFileSync(file, 'utf8');
    return text.split('\n').filter((l) => l.trim()).map((l) => JSON.parse(l)).filter((o) => 'mes' in o);
}
export const noModel = (calls) => async ({ purpose }) => { calls.push(purpose); throw new Error(`unexpected model call: ${purpose}`); };
/** A system command as the composer sends it, with the system panel posted as the host does. */
export async function system(chat, text) {
    chat.push({ mes: text, is_user: true, is_system: false, extra: {} });
    const calls = [];
    const r = await prepareGenerationAsync(chat, content, { type: 'normal', llm: noModel(calls) });
    const index = chat.length - 1;
    if (r.action === 'panels') { chat[index].is_system = true; chat.push({ name: 'Avereth System', is_user: false, is_system: true, mes: '```\n' + r.panels.join('\n\n') + '\n```', extra: { type: 'comment', avereth_panel: true } }); }
    return { ...r, calls, index, events: rec(chat[index])?.events || [] };
}
export async function planned(chat, cmds, quote, more = {}) {
    chat.push({ mes: quote, is_user: true, is_system: false, extra: {} });
    const calls = [];
    const list = (Array.isArray(cmds) ? cmds : [cmds]).map((c, i) => ({ seq: i + 1, quote, ...c }));
    const r = await prepareGenerationAsync(chat, content, { type: 'normal', llm: async ({ purpose }) => { calls.push(purpose); if (purpose === 'plan') return JSON.stringify({ commands: list, ...more }); if (purpose === 'forge' || purpose === 'forge_repair') return '{}'; throw new Error('unexpected ' + purpose); } });
    const index = chat.length - 1;
    return { ...r, calls, index, events: rec(chat[index])?.events || [] };
}
export const outcomeOf = (events) => events.findLast((e) => e.t === 'outcome.recorded')?.d.outcome;
export const minutes = (events) => events.filter((e) => e.t === 'time.advanced').reduce((n, e) => n + e.d.minutes, 0);
export const clock = (m) => `d${Math.floor(m / 1440)} ${String(Math.floor((m % 1440) / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
export function pulseText(events) {
    const p = outcomeOf(events)?.auth?.pulse;
    if (!p) return 'no PULSE context';
    return p.rolled ? `rolled p=${p.p} roll=${p.roll} open=${p.open}${p.kind ? ' ' + p.kind : ''}` : `no draw (${p.reason})`;
}
