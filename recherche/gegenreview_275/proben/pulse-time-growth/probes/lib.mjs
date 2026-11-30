// Shared probe helpers. ENGINE env selects the private copy (engine = .275, engine270 = .270).
import fs from 'node:fs';
import path from 'node:path';
import { gunzipSync } from 'node:zlib';
import { fileURLToPath, pathToFileURL } from 'node:url';
const HERE = path.dirname(fileURLToPath(import.meta.url));
export const ENGINE = process.env.ENGINE || 'engine';
export const ROOT = path.join(HERE, '..', ENGINE);
export const ROOT275 = path.join(HERE, '..', 'engine');
const imp = (rel) => import(pathToFileURL(path.join(ROOT, rel)).href);
export const helpers = await imp('tests/helpers.js');
export const runtime = await imp('src/v4/runtime.js');
export const host = await imp('src/host.js');
export const actionInput = await imp('src/action_input.js');
export const commands = await imp('src/v4/commands.js');
export const util = await imp('src/util.js');
export const content = await helpers.loadProductContent();
export const { prepareGenerationAsync, processReplyAny, runExtraction } = runtime;
export const { rec, foldChat } = host;
export const { actionPrefix, validateActionSelection } = actionInput;
// fixtures always from the .275 copy (the .270 copy has no tests/ui fixtures)
export const SC = JSON.parse(gunzipSync(fs.readFileSync(path.join(ROOT275, 'tests/ui/fixtures/scenarios.json.gz')))).scenarios;
export const U20 = JSON.parse(gunzipSync(fs.readFileSync(path.join(ROOT275, 'tests/v4/fixtures/user20_270.json.gz'))));
export const clone = (x) => structuredClone(x);
export function scripted(queue, calls = []) {
    return async ({ purpose }) => {
        calls.push(purpose);
        const next = queue.shift();
        if (!next || next.purpose !== purpose) throw new Error(`unexpected ${purpose} call (next: ${next?.purpose})`);
        return next.content;
    };
}
/** An llm that records every call and answers by purpose from a map (function or string); unknown -> throws. */
export function byPurpose(map, calls = []) {
    return async (req) => {
        calls.push(req.purpose);
        const a = map[req.purpose];
        if (a === undefined) throw new Error(`unexpected ${req.purpose} call`);
        return typeof a === 'function' ? a(req) : a;
    };
}
export async function system(chat, text, calls = []) {
    chat.push({ mes: text, is_user: true, is_system: false, extra: {} });
    return prepareGenerationAsync(chat, content, { type: 'normal', llm: scripted([], calls) });
}
export async function planned(chat, cmds, quote, { calls = [], extra = {} } = {}) {
    chat.push({ mes: quote, is_user: true, is_system: false, extra: {} });
    const list = (Array.isArray(cmds) ? cmds : [cmds]).map((c, i) => ({ seq: i + 1, quote, ...c }));
    return prepareGenerationAsync(chat, content, { type: 'normal', llm: byPurpose({ plan: JSON.stringify({ commands: list, ...extra }), forge: () => { throw new Error('forge'); } }, calls) });
}
export async function typed(chat, selection, { text = 'Aktion', mode = 'hud_roleplay', plan = null, calls = [] } = {}) {
    chat.push({ mes: text, is_user: true, is_system: false, extra: { avereth_action_input: { v: 1, id: 'in-1', revision: 1, base_revision: actionPrefix(chat), encounter: null, mode, selection: { id: 'sel-1', ...selection }, text, label: text } } });
    return prepareGenerationAsync(chat, content, { type: 'normal', llm: byPurpose(plan ? { plan: JSON.stringify(plan) } : {}, calls) });
}
/** Add a narrator reply and run the extraction with this answer object. */
export async function reply(chat, prose, answer, { calls = [] } = {}) {
    chat.push({ mes: prose, is_user: false, is_system: false, extra: {} });
    const i = chat.length - 1;
    const p = processReplyAny(chat, i, content, {});
    let x = null;
    if (p?.extract) x = await runExtraction(chat, i, content, byPurpose({ extract: JSON.stringify(answer), extract_repair: JSON.stringify(answer) }, calls));
    return { p, x, i };
}
export const evs = (chat, i, t) => (rec(chat.at(i))?.events || []).filter((e) => !t || e.t === t);
export const outcomeOf = (chat, i = -1) => (rec(chat.at(i))?.events || []).findLast((e) => e.t === 'outcome.recorded')?.d.outcome;
export const minutesOf = (chat, i = -1) => evs(chat, i, 'time.advanced').reduce((n, e) => n + e.d.minutes, 0);
export const clockStr = (m) => `d${Math.floor(m / 1440)} ${String(Math.floor((m % 1440) / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
/** One row of facts about the last player message of a chat. */
export function facts(chat, r, calls, base) {
    const record = rec(chat.at(-1)) || {};
    const ev = record.events || [];
    const o = outcomeOf(chat);
    const pulse = o?.auth?.pulse;
    const types = ev.map((e) => e.t);
    const s0 = base ? foldChat(base).state : null, s1 = foldChat(chat).state;
    return {
        action: r?.action, error: record.action_error || null,
        minutes: minutesOf(chat),
        clock: s0 ? `${clockStr(s0.clock.minute)} -> ${clockStr(s1.clock.minute)}` : clockStr(s1.clock.minute),
        pulse: pulse ? (pulse.rolled ? `rolled p=${pulse.p} roll=${pulse.roll} open=${pulse.open}${pulse.kind ? ' ' + pulse.kind : ''} (${pulse.exposure}/${pulse.frame})` : `no draw: ${pulse.reason} (${pulse.exposure})`) : 'none (no PULSE context)',
        pulseEvent: types.includes('pulse.rolled'),
        growth: types.filter((t) => /^growth\.|^skill\.|^passive\.|^feat\.|^class\./.test(t)),
        calls: [...(calls || [])],
        resolutions: (o?.resolutions || []).map((x) => `${x.type}:${x.status}${x.reason ? '(' + x.reason + ')' : ''}`),
        turn: `${s0?.turn ?? '?'} -> ${s1.turn}`,
        events: types,
    };
}
