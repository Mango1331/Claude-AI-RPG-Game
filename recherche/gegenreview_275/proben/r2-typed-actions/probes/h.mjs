// Shared probe harness (r2-typed-actions). ROOT = engine checkout to test (default: private copy of .275).
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
export const ROOT = process.env.ROOT || '/tmp/claude-0/-home-user-Claude-AI-RPG-Game/03cc9e30-4747-5268-b433-1a213f9614d1/scratchpad/r275/agents/r2-typed-actions/engine';
export const { loadProductContent } = await import(`${ROOT}/tests/helpers.js`);
export const RT = await import(`${ROOT}/src/v4/runtime.js`);
export const HOST = await import(`${ROOT}/src/host.js`);
export const AI = await import(`${ROOT}/src/action_input.js`);
export const CMD = await import(`${ROOT}/src/v4/commands.js`);
export const content = await loadProductContent();
export const SC = JSON.parse(gunzipSync(fs.readFileSync(`${ROOT}/tests/ui/fixtures/scenarios.json.gz`))).scenarios;
export const U20 = JSON.parse(gunzipSync(fs.readFileSync(`${ROOT}/tests/v4/fixtures/user20_270.json.gz`)));
export const { rec, foldChat } = HOST;
export function scripted(queue, calls = []) {
  return async ({ purpose }) => {
    calls.push(purpose);
    const k = queue.findIndex((q) => q.purpose === purpose);
    if (k < 0) throw new Error(`unexpected ${purpose} call`);
    return queue.splice(k, 1)[0].content;
  };
}
export async function typed(chat, selection, { text = 'Aktion', mode = 'hud_roleplay', answers = [], calls = [] } = {}) {
  chat.push({ mes: text, is_user: true, is_system: false, extra: { avereth_action_input: { v: 1, id: 'in-1', revision: 1, base_revision: AI.actionPrefix(chat), encounter: null, mode, selection: { id: 'sel-1', ...selection }, text, label: text } } });
  const r = await RT.prepareGenerationAsync(chat, content, { type: 'normal', llm: scripted(structuredClone(answers), calls) });
  return { r, calls };
}
export async function planned(chat, commands, quote, { answers = [], calls = [] } = {}) {
  chat.push({ mes: quote, is_user: true, is_system: false, extra: {} });
  const cmds = (Array.isArray(commands) ? commands : [commands]).map((c, i) => ({ seq: i + 1, quote, ...c }));
  const r = await RT.prepareGenerationAsync(chat, content, { type: 'normal', llm: scripted([{ purpose: 'plan', content: JSON.stringify({ commands: cmds }) }, ...structuredClone(answers)], calls) });
  return { r, calls };
}
export async function mixed(chat, selection, plan, { text = 'x', answers = [], calls = [] } = {}) {
  chat.push({ mes: text, is_user: true, is_system: false, extra: { avereth_action_input: { v: 1, id: 'in', revision: 1, base_revision: AI.actionPrefix(chat), encounter: null, mode: 'hud_free', selection: { id: 'sel', ...selection }, text, label: text } } });
  const r = await RT.prepareGenerationAsync(chat, content, { type: 'normal', llm: scripted([{ purpose: 'plan', content: JSON.stringify(plan) }, ...structuredClone(answers)], calls) });
  return { r, calls };
}
export const IGNORE = ['turn.begun', 'cmd.interpreted', 'cmd.resolved', 'outcome.recorded', 'intent.set'];
export const booked = (chat) => (rec(chat.at(-1))?.events || []).filter((e) => !IGNORE.includes(e.t)).map((e) => ({ ...e, d: { ...e.d, quote: undefined, input: undefined } }));
export const outcome = (chat) => (rec(chat.at(-1))?.events || []).findLast((e) => e.t === 'outcome.recorded')?.d.outcome;
export const resolved = (chat) => (rec(chat.at(-1))?.events || []).filter((e) => e.t === 'cmd.resolved').map((e) => `${e.d.type}:${e.d.status}${e.d.reason ? '(' + e.d.reason + ')' : ''}`);
export const types = (chat) => (rec(chat.at(-1))?.events || []).map((e) => e.t);
export const sha = (x) => JSON.stringify(x);
