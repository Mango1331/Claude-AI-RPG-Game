import { load, scenarios } from './lib.mjs';
const E = await load('p275'); const SC = scenarios();
const chat = SC.s01_stadt.chat;
for (let i = 90; i < Math.min(chat.length, 102); i++) console.log(`[${i}] ${chat[i].is_user ? 'U' : chat[i].is_system ? 'S' : 'A'}: ${String(chat[i].mes).replace(/\n+/g, ' ').slice(0, 700)}\n`);
const s = E.foldChat(chat, 99).state;
const o = Object.values(s.objects).find((x) => /weir basket/.test(x.name));
console.log(JSON.stringify(o));
console.log('quests:', Object.values(s.quests).filter(q => q.status === 'active').map(q => `${q.id}: ${q.title} :: ${JSON.stringify(q.objectives || []).slice(0, 300)}`));
