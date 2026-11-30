// Shared harness of r2-soll-e6-e10-skeptic. ROOT = engine checkout (default: my private copy of d853050e).
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
export const ROOT = process.env.ROOT || '/tmp/claude-0/-home-user-Claude-AI-RPG-Game/03cc9e30-4747-5268-b433-1a213f9614d1/scratchpad/r275/agents/r2-soll-e6-e10-skeptic/engine';
export const { loadProductContent } = await import(`${ROOT}/tests/helpers.js`);
export const RT = await import(`${ROOT}/src/v4/runtime.js`);
export const HOST = await import(`${ROOT}/src/host.js`);
export const AI = await import(`${ROOT}/src/action_input.js`);
export const content = await loadProductContent();
export const SC = JSON.parse(gunzipSync(fs.readFileSync(`${ROOT}/tests/ui/fixtures/scenarios.json.gz`))).scenarios;
export const U20 = JSON.parse(gunzipSync(fs.readFileSync(`${ROOT}/tests/v4/fixtures/user20_270.json.gz`)));
export const { rec, foldChat } = HOST;
export function scripted(queue, calls = []) {
  return async (q) => {
    calls.push(q.purpose);
    const k = queue.findIndex((x) => x.purpose === q.purpose);
    if (k < 0) throw new Error(`unexpected ${q.purpose} call`);
    const c = queue.splice(k, 1)[0].content;
    return typeof c === 'function' ? c(q) : c;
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
export async function system(chat, text, { calls = [] } = {}) {
  chat.push({ mes: text, is_user: true, is_system: false, extra: {} });
  const r = await RT.prepareGenerationAsync(chat, content, { type: 'normal', llm: scripted([], calls) });
  return { r, calls };
}
export function inject(chat, events) { const r = rec(chat.findLast((m) => m.extra?.avereth?.events?.length)); r.events.splice(-1, 0, ...events); return chat; }
export const IGNORE = ['turn.begun', 'cmd.interpreted', 'cmd.resolved', 'outcome.recorded', 'intent.set'];
export const evs = (chat) => rec(chat.at(-1))?.events || [];
export const booked = (chat) => evs(chat).filter((e) => !IGNORE.includes(e.t));
export const outcome = (chat) => evs(chat).findLast((e) => e.t === 'outcome.recorded')?.d.outcome;
export const fmt = (min) => `day ${Math.floor(min / 1440) + 1} ${String(Math.floor((min % 1440) / 60)).padStart(2, '0')}:${String(min % 60).padStart(2, '0')}`;
