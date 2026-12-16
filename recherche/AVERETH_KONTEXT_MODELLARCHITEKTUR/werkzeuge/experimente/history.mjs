// Rebuild a narrator request with another history window from the captured chat snapshot (host.js projectPromptHistory,
// the same function SillyTavern's interceptor runs). Verified against the recorded request at keepTurns 4.
import zlib from 'node:zlib'; import fs from 'node:fs';
const { projectPromptHistory } = await import('/home/user/cma/avereth-engine/src/host.js');
const S = new URL('../cap/', import.meta.url).pathname;
export function chatAt(k, step, i) {
  const f = fs.readdirSync(`${S}${k}`).find(n => n === `chat_${step}_${i}.json.gz`);
  return f ? JSON.parse(zlib.gunzipSync(fs.readFileSync(`${S}${k}/${f}`))) : null;
}
export function historyMessages(chat, keepTurns) {
  const copy = chat.filter(m => m && !m.is_system); // SillyTavern hands the interceptor its chat without hidden (system) messages
  projectPromptHistory(copy, { keepTurns, currentInput: chat.at(-1) });
  return copy.filter(m => m && typeof m.mes === 'string').map(m => ({ role: m.is_user ? 'user' : 'assistant', content: m.mes }));
}
export function withHistory(messages, hist) {
  const start = messages.findIndex(m => m.content === '[Start a new Chat]');
  const eng = messages.findIndex(m => String(m.content).startsWith('[AVERETH ENGINE'));
  return [...messages.slice(0, start + 1), ...hist, ...messages.slice(eng)];
}
