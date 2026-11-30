import { ROOT, content, SC, foldChat, rec } from './h.mjs';
const { hallOf } = await import(`${ROOT}/src/v4/domain.js`);
for (const [name, n] of [['s02_gildenbrett', 15], ['s01_stadt', 67], ['s08_handel', 31]]) {
  const s = foldChat(SC[name].chat, n).state;
  console.log(name, n, 'clock', s.clock.minute, 'day', Math.floor(s.clock.minute / 1440) + 1, 'at', s.scene.at, 'hall', !!hallOf(s, s.scene.at), 'boards', JSON.stringify(Object.fromEntries(Object.entries(s.guild?.boards || {}).map(([k, v]) => [k, { day: v.day }]))), 'member', JSON.stringify(s.guild?.membership || s.guild?.member || null));
}
// board answers recorded in the scenario chats
for (const [name, sc] of Object.entries(SC)) for (const [i, m] of sc.chat.entries()) { const r = rec(m); if (r?.board) console.log('board record', name, i, JSON.stringify(r.board).slice(0, 200)); }
