import { SC, foldChat, content } from './h.mjs';
const { passiveSlots, passivesOf } = await import(`${process.env.ROOT || '/tmp/claude-0/-home-user-Claude-AI-RPG-Game/03cc9e30-4747-5268-b433-1a213f9614d1/scratchpad/r275/agents/r2-typed-actions/engine'}/src/passives.js`);
for (const [name, sc] of Object.entries(SC)) {
  const chat = sc.chat; const s = foldChat(chat).state;
  console.log(name, 'len', chat.length, 'clock', s.clock?.minute, 'at', s.scene?.at, 'mode', s.mode, 'decisions', (s.decisions || []).map(d => `${d.kind}:${d.id}`).join(','), 'passives', passivesOf(s.entities.pc.sheet).length, '/', passiveSlots(content), 'goals', Object.keys(s.growth?.goals || {}).join(','), 'quests', Object.values(s.quests||{}).filter(q=>q.status==='active').map(q=>q.id).join(','));
}
const c = SC.s10_charakter.chat;
for (const n of [83, 89, c.length]) { const s = foldChat(c, n).state; console.log('s10@', n, s.decisions.map(d => [d.kind, d.id, d.quality || '', d.options?.map(o=>o.id).join('|') || ''].join(':')), 'pc level', s.entities.pc.sheet.level, 'clock', s.clock.minute); }
