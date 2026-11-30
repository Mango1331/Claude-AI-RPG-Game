// Verifier helpers (r2-system-time-verify). ENGINE selects the engine root (default: R/p275/avereth-engine, read-only).
// Fixtures are always read from the .275 checkout (data only).
import fs from 'node:fs'; import zlib from 'node:zlib'; import path from 'node:path';
import { pathToFileURL } from 'node:url';
export const R = '/tmp/claude-0/-home-user-Claude-AI-RPG-Game/03cc9e30-4747-5268-b433-1a213f9614d1/scratchpad/r275';
export const ROOT = process.env.ENGINE || path.join(R, 'p275/avereth-engine');
const FIXROOT = path.join(R, 'p275/avereth-engine');
export const imp = (rel) => import(pathToFileURL(path.join(ROOT, rel)).href);
export const { loadProductContent } = await imp('tests/helpers.js');
export const RT = await imp('src/v4/runtime.js');
export const { rec, foldChat } = await imp('src/host.js');
export const content = await loadProductContent();
export const U20 = JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(FIXROOT, 'tests/v4/fixtures/user20_270.json.gz')))).chat;
export const SC = JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(FIXROOT, 'tests/ui/fixtures/scenarios.json.gz')))).scenarios;
export const clone = (x) => structuredClone(x);
export function loadJsonl(file) {
  const text = /\.gz$/.test(file) ? zlib.gunzipSync(fs.readFileSync(file)).toString('utf8') : fs.readFileSync(file, 'utf8');
  return text.split('\n').filter((l) => l.trim()).map((l) => JSON.parse(l)).filter((o) => 'mes' in o);
}
/** Send a player message; llm records every purpose and answers from the map (or throws). */
export async function send(chat, text, answers = {}) {
  chat.push({ mes: text, is_user: true, is_system: false, extra: {} });
  const calls = [];
  const llm = async ({ purpose }) => { calls.push(purpose); if (purpose in answers) return typeof answers[purpose] === 'function' ? answers[purpose]() : answers[purpose]; throw new Error('unexpected model call ' + purpose); };
  let r, err = null;
  try { r = await RT.prepareGenerationAsync(chat, content, { type: 'normal', llm }); } catch (e) { err = String(e.message || e); r = {}; }
  const index = chat.length - 1;
  if (r.action === 'panels') { chat[index].is_system = true; chat.push({ name: 'Avereth System', is_user: false, is_system: true, mes: '```\n' + r.panels.join('\n\n') + '\n```', extra: { type: 'comment', avereth_panel: true } }); }
  return { r, err, calls, index, events: rec(chat[index])?.events || [] };
}
export const outcomeOf = (events) => events.findLast((e) => e.t === 'outcome.recorded')?.d.outcome;
export const mins = (events) => events.filter((e) => e.t === 'time.advanced').reduce((n, e) => n + e.d.minutes, 0);
export function pulseOf(events) {
  const p = outcomeOf(events)?.auth?.pulse;
  if (!p) return 'no PULSE ctx';
  return p.rolled ? `rolled p=${p.p} roll=${p.roll} open=${p.open}${p.kind ? ' ' + p.kind : ''}` : `no draw (${p.reason}${p.held ? ': ' + p.held.join(',') : ''})`;
}
