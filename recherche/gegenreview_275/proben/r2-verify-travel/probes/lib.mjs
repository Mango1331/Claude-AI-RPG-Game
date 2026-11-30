// r2-verify-travel probe helpers. The engine root comes from the environment variable ENGINE (p270 or p275 checkout or
// a private copy); every import is dynamic, nothing is written to the checkout (chats are cloned in memory).
import fs from 'node:fs'; import zlib from 'node:zlib'; import path from 'node:path'; import { pathToFileURL } from 'node:url';
export const R = '/tmp/claude-0/-home-user-Claude-AI-RPG-Game/03cc9e30-4747-5268-b433-1a213f9614d1/scratchpad/r275';
export const ROOT = process.env.ENGINE || `${R}/p275/avereth-engine`;
export const BUILD = /p270|engine270/.test(ROOT) ? '270' : '275';
const mod = (p) => import(pathToFileURL(path.join(ROOT, p)).href);
const helpers = await mod('tests/helpers.js');
export const content = await helpers.loadProductContent();
const runtime = await mod('src/v4/runtime.js');
const host = await mod('src/host.js');
const ai = await mod('src/action_input.js');
export const { prepareGenerationAsync, processReplyAny, runExtraction } = runtime;
export const { rec, foldChat } = host;
export const { actionPrefix } = ai;
export const travel = BUILD === '275' ? await mod('src/v4/travel_options.js') : null;
export const turnChanges = BUILD === '275' ? (await mod('src/ui/model/turn_changes.js')).turnChanges : null;
export const load = (p) => mod(p);
const FXDIR = `${R}/p275/avereth-engine`;
export const SC = JSON.parse(zlib.gunzipSync(fs.readFileSync(`${FXDIR}/tests/ui/fixtures/scenarios.json.gz`))).scenarios;
export const U20 = JSON.parse(zlib.gunzipSync(fs.readFileSync(`${FXDIR}/tests/v4/fixtures/user20_270.json.gz`)));
export const chatOf = (id) => structuredClone(SC[id].chat);
export const u20 = (n) => structuredClone(U20.chat.slice(0, n + 1));

/** An llm answering from a queue; an unexpected purpose is recorded and answered with '{}'. */
export function scripted(queue, calls = []) {
    return async ({ purpose }) => {
        calls.push(purpose);
        const next = queue.shift();
        if (!next || next.purpose !== purpose) { calls.push(`UNEXPECTED:${purpose}`); return '{}'; }
        return typeof next.content === 'string' ? next.content : JSON.stringify(next.content);
    };
}
export const last = (chat) => rec(chat.at(-1));
export const outcome = (chat, i = chat.length - 1) => rec(chat[i])?.events?.findLast((e) => e.t === 'outcome.recorded')?.d.outcome;
export async function runGo(chat, id) {
    chat.push({ mes: `#go ${id}`, is_user: true, is_system: false, extra: {} });
    const calls = [];
    const r = await prepareGenerationAsync(chat, content, { type: 'normal', llm: scripted([], calls) });
    return { r, calls };
}
export async function runTyped(chat, selection, { text = null, mode = 'hud_roleplay', answers = [] } = {}) {
    const label = text ?? `Reise: ${selection.label || 'x'}`;
    chat.push({ mes: label, is_user: true, is_system: false, extra: { avereth_action_input: { v: 1, id: 'in-' + chat.length, revision: 1, base_revision: actionPrefix(chat), encounter: null, mode, selection, text: label, label } } });
    const calls = [];
    const r = await prepareGenerationAsync(chat, content, { type: 'normal', llm: scripted(structuredClone(answers), calls) });
    return { r, calls };
}
export async function runPlanned(chat, text, commands, extra = {}) {
    chat.push({ mes: text, is_user: true, is_system: false, extra: {} });
    const calls = [];
    const r = await prepareGenerationAsync(chat, content, { type: 'normal', llm: scripted([{ purpose: 'plan', content: { commands, ...extra } }], calls) });
    return { r, calls };
}
export async function reply(chat, mes, extraction) {
    chat.push({ mes, is_user: false, is_system: false, extra: {} });
    const i = chat.length - 1;
    const p = processReplyAny(chat, i, content, {});
    const calls = [];
    if (p.extract) await runExtraction(chat, i, content, scripted([{ purpose: 'extract', content: extraction }], calls));
    return { p, i, calls };
}
/** The selection the composer makes from a travel option (src/action_composer.js proposeTravel). */
export const selectionOf = (o, extra = {}) => ({ id: 'sel-' + Math.random().toString(36).slice(2, 8), kind: 'go', move: o.kind, ...(o.kind === 'go' ? { to: o.to } : {}), ...(o.gate ? { gate: true } : {}), ...(o.enter ? { enter: true } : {}), label: o.label, ...extra });
export const pulseOf = (chat, i = chat.length - 1) => { const p = outcome(chat, i)?.auth?.pulse; return p ? { rolled: !!p.rolled, reason: p.reason ?? null, frame: p.frame ?? null, p: p.p ?? null, roll: p.roll ?? null, open: p.open ?? null, misses: p.misses ?? null } : null; };
