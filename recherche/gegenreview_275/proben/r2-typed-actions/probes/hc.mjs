// Learning fixtures on s10_charakter@83 (an E Mage at the Catacombs, 13:05): a primer of the bolt in his pack.
import { ROOT, content, SC, foldChat, rec, AI, RT } from './h.mjs';
const { itemTraits } = await import(`${ROOT}/src/v4/items.js`);
export const CHAR = SC.s10_charakter.chat;
export function withPrimer(extra = []) {
  const chat = structuredClone(CHAR.slice(0, 83)), r = rec(chat.findLast((m) => m.extra?.avereth?.events?.length));
  const name = 'Primer of the Bolt', teaches = { source: 'manual', fn: 'bolt', tags: ['Arcane'], aspects: null };
  r.events.splice(-1, 0, { t: 'object.created', d: { object: { id: 'obj.primer', name, kind: 'document', stack: false, qty: 1, unit: null, ...itemTraits(content, { name, kind: 'document', teaches }, 0), holder: { entity: 'pc' }, marks: [], for_quests: [], source: { turn: 1, how: 'loot' } } } }, ...extra);
  return chat;
}
export function inject(chat, events) { const r = rec(chat.findLast((m) => m.extra?.avereth?.events?.length)); r.events.splice(-1, 0, ...events); return chat; }
export const forgeAnswer = (q, name = 'Arc Dart') => JSON.stringify({ skills: JSON.parse(q.messages[1].content).drafts.map((d, i) => ({ key: d.key, name: i ? `${name} ${String.fromCharCode(65 + i)}` : name, flavor: 'A thin arc of light.' })) });
export function llmWith(plan, calls = []) {
  return async (q) => { calls.push(q.purpose); if (q.purpose.startsWith('forge')) return forgeAnswer(q); if (q.purpose.startsWith('plan') && plan) return typeof plan === 'string' ? plan : JSON.stringify(plan); throw new Error('unexpected ' + q.purpose); };
}
export async function typedL(chat, selection, { text = 'Lernen', mode = 'hud_roleplay', plan = null } = {}) {
  chat.push({ mes: text, is_user: true, is_system: false, extra: { avereth_action_input: { v: 1, id: 'in-1', revision: 1, base_revision: AI.actionPrefix(chat), encounter: null, mode, selection: { id: 'sel-1', ...selection }, text, label: text } } });
  const calls = []; const r = await RT.prepareGenerationAsync(chat, content, { type: 'normal', llm: llmWith(plan, calls) }); return { r, calls };
}
export async function plannedL(chat, commands, quote) {
  chat.push({ mes: quote, is_user: true, is_system: false, extra: {} });
  const cmds = (Array.isArray(commands) ? commands : [commands]).map((c, i) => ({ seq: i + 1, quote, ...c }));
  const calls = []; const r = await RT.prepareGenerationAsync(chat, content, { type: 'normal', llm: llmWith({ commands: cmds }, calls) }); return { r, calls };
}
export const ACT = (kind, more = {}) => ({ type: 'activity', kind, what: null, minutes: null, until: null, learn: null, learn_rank: null, teacher: null, tags: null, aspects: null, material: null, ...more });
