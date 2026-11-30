// Row #52 (#use, downstream world processing): U20@25 after the skeleton fight; a stack of 3 rations injected; k times
// "#use" (the inventory's one-click "Benutzen"), then one narrated free-text turn; the extractor request is searched for
// the RECENT DEAD line (src/v4/catalog.js:421-423: dead whose status since.turn >= state.turn - 3).
import { ROOT, content, U20, foldChat, rec, RT, system, planned, inject } from './h.mjs';
const { itemTraits } = await import(`${ROOT}/src/v4/items.js`);
const ration = { id: 'obj.probe.ration', name: 'trail ration', kind: 'food', stack: true, qty: 3, unit: 'portion', ...itemTraits(content, { name: 'trail ration', kind: 'food' }, 0), holder: { entity: 'pc' }, marks: [], for_quests: [], source: { turn: 1, how: 'loot' } };
for (const k of [0, 2, 3]) {
  const chat = inject(structuredClone(U20.chat.slice(0, 25)), [{ t: 'object.created', d: { object: structuredClone(ration) } }]);
  const steps = [];
  for (let i = 0; i < k; i++) { const { r, calls } = await system(chat, '#use obj.probe.ration'); steps.push(`${r.action}/turn ${foldChat(chat).state.turn}/calls ${calls.length}`); chat[chat.length - 1].is_system = true; chat.push({ mes: '```\n' + (r.panels || []).join('\n') + '\n```', is_user: false, is_system: true, extra: {} }); }
  await planned(chat, [], 'I look over the scattered bones on the floor.');
  chat.push({ mes: 'He looked over the scattered bones of the three skeletons he had just destroyed; nothing stirred.', is_user: false, is_system: false, extra: {} });
  RT.processReplyAny(chat, chat.length - 1, content, {});
  const req = RT.extractionRequest(chat, chat.length - 1, content);
  const m = JSON.stringify(req?.messages || '').match(/RECENT DEAD[^\\]*/);
  console.log(`uses=${k}`, JSON.stringify({ steps, recentDead: m ? m[0].slice(0, 100) : null }));
}
