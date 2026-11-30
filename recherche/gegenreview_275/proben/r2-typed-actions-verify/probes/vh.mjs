// Own harness (r2-typed-actions-verify). ROOT = the checkout under test (default: the accepted .275, read-only use).
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
export const ROOT = process.env.ROOT || '/tmp/claude-0/-home-user-Claude-AI-RPG-Game/03cc9e30-4747-5268-b433-1a213f9614d1/scratchpad/r275/p275/avereth-engine';
export const { loadProductContent } = await import(`${ROOT}/tests/helpers.js`);
export const RT = await import(`${ROOT}/src/v4/runtime.js`);
export const HOST = await import(`${ROOT}/src/host.js`);
export const AI = await import(`${ROOT}/src/action_input.js`);
export const content = await loadProductContent();
export const SC = JSON.parse(gunzipSync(fs.readFileSync(`/tmp/claude-0/-home-user-Claude-AI-RPG-Game/03cc9e30-4747-5268-b433-1a213f9614d1/scratchpad/r275/p275/avereth-engine/tests/ui/fixtures/scenarios.json.gz`))).scenarios;
export const { rec, foldChat } = HOST;
export function llm(queue, calls) {
  return async ({ purpose }) => { calls.push(purpose); const k = queue.findIndex((q) => q.purpose === purpose); if (k < 0) throw new Error('unexpected ' + purpose); return queue.splice(k, 1)[0].content; };
}
export async function send(chat, { text, selection = null, mode = 'hud_roleplay', plan = null, answers = [] }) {
  const calls = [];
  const extra = selection ? { avereth_action_input: { v: 1, id: 'in-v', revision: 1, base_revision: AI.actionPrefix(chat), encounter: null, mode, selection: { id: 'sel-v', ...selection }, text, label: text } } : {};
  chat.push({ mes: text, is_user: true, is_system: false, extra });
  const queue = [...(plan ? [{ purpose: 'plan', content: JSON.stringify(plan) }] : []), ...answers];
  let error = null;
  try { await RT.prepareGenerationAsync(chat, content, { type: 'normal', llm: llm(queue, calls) }); } catch (e) { error = String(e.message || e); }
  const r = rec(chat.at(-1));
  return { calls, error, action_error: r?.action_error || null, resolved: (r?.events || []).filter((e) => e.t === 'cmd.resolved').map((e) => `${e.d.type}:${e.d.status}${e.d.reason ? '(' + String(e.d.reason).slice(0, 60) + ')' : ''}`), events: (r?.events || []).map((e) => e.t) };
}
export const reply = (chat, text = 'The narrator tells it.') => chat.push({ mes: text, is_user: false, is_system: false, extra: {} });
export const hhmm = (m) => `d${Math.floor(m / 1440) + 1} ${String(Math.floor((m % 1440) / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
