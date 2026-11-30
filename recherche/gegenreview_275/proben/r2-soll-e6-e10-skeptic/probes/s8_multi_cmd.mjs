// Row #68 (GPR5: a refused system action is immediately understandable): two administration commands in one message,
// story mode, no fight, no creation (s07_kampf@25, the market stall). What does the player read?
import { content, SC, foldChat, rec, system } from './h.mjs';
const s = foldChat(SC.s07_kampf.chat, 25).state;
console.log('mode', s.mode, 'encounter', !!s.encounter, 'pending', (s.pending_combat || []).length);
for (const text of ['#use obj.t23.trail_ration #drop obj.t23.trail_ration', '#unequip weapon\n#rest 60', '#use obj.t23.trail_ration']) {
  const chat = structuredClone(SC.s07_kampf.chat.slice(0, 25));
  const { r, calls } = await system(chat, text);
  const ev = (rec(chat.at(-1))?.events || []).map((e) => e.t);
  console.log(JSON.stringify({ text, action: r.action, panel: (r.panels || []).join(' | ').slice(0, 220), events: ev.length, calls }));
}
