// GPR5 downstream processing of one system action: a reply whose arrival the engine refused (no_go) makes the next planner
// call say "PREVIOUS ARRIVAL (engine): X was not reached" (runtime.js:392). Does one click (#use food, #unequip) between
// that reply and the next free text change what the planner gets? Emulates the host: the command message becomes
// is_system and a System panel follows (as index.js does for r.action === 'panels').
import { ROOT, content, SC, foldChat, rec, RT } from './h.mjs';
const calls = [];
const llmQ = (q) => async (x) => { calls.push({ purpose: x.purpose, messages: x.messages }); const n = q.shift(); if (!n || n.purpose !== x.purpose) throw new Error('unexpected ' + x.purpose); return n.content; };
async function free(chat, text, commands) { chat.push({ mes: text, is_user: true, is_system: false, extra: {} }); return RT.prepareGenerationAsync(chat, content, { type: 'normal', llm: llmQ([{ purpose: 'plan', content: JSON.stringify({ commands }) }]) }); }
async function sys(chat, text) { chat.push({ mes: text, is_user: true, is_system: false, extra: {} }); const r = await RT.prepareGenerationAsync(chat, content, { type: 'normal', llm: llmQ([]) });
  if (r.action === 'panels') { chat[r.index].is_system = true; chat.push({ name: 'Avereth System', is_user: false, is_system: true, mes: '```\n' + r.panels.join('\n\n') + '\n```', extra: { type: 'comment', avereth_panel: true } }); } return r; }
async function reply(chat, text, deltas) { chat.push({ name: 'Narrator', is_user: false, is_system: false, mes: text, extra: {} }); const i = chat.length - 1;
  const p = RT.processReplyAny(chat, i, content, {}); if (p?.extract) await RT.runExtraction(chat, i, content, llmQ([{ purpose: 'extract', content: JSON.stringify({ expected: {}, deltas }) }])); return i; }
for (const between of [null, '#use obj.t23.trail_ration', '#unequip weapon', '#status']) {
  const chat = structuredClone(SC.s07_kampf.chat.slice(0, 25));
  await free(chat, '*I stroll through the market and keep walking*', []);
  const i = await reply(chat, 'He walks on and on until the spires of Crownheart rise before him; he passes its gate.', [{ seq: 1, type: 'arrive', at: 'loc.crownheart', evidence: 'he passes its gate' }]);
  const rej = (rec(chat[i])?.events || []).filter((e) => e.t === 'delta.rejected').map((e) => `${e.d.rule}:${e.d.item?.type}`);
  let sr = null; if (between) sr = await sys(chat, between);
  calls.length = 0;
  await free(chat, '*I look for an inn here*', []);
  const prompt = (calls[0]?.messages || []).map((m) => m.content).join('\n');
  const hint = prompt.split('\n').filter((l) => /PREVIOUS ARRIVAL/.test(l));
  console.log(JSON.stringify({ between: between || 'nothing', system_result: sr?.action || null, at: foldChat(chat).state.scene.at, rejected: rej, planner_hint: hint }));
}
