import { ROOT } from './lib.mjs';
const { roleReading } = await import(`${ROOT}/src/v4/world.js`);
const { threadEvents } = await import(`${ROOT}/src/threads.js`);
for (const t of ['Guild clerk', 'Guild clerk on the night desk tonight', 'blacksmith, once a soldier', 'former soldier, innkeeper of the Two Stools', 'retired ferryman', 'ferryman who has worked the weir for twenty years', 'gate sergeant on this watch', 'selling charms at the market', 'healer for the Guild', 'works the ferry now', 'is the new ferryman', 'quartermaster since the old one was appointed captain', 'hunter who has seen the wolves'])
  console.log(roleReading(t).padEnd(11), '|', t);
const at = { turn: 30, minute: 1700 };
const state = { turn: 30, clock: { minute: 1700 }, scene: { at: 'loc.two_stools' }, threads: { 'thread.t20.1': { id: 'thread.t20.1', text: 'Mira asked Alaric to meet her at the Two Stools by evening to hear about the courier job', kind: 'request', status: 'open', since: { turn: 20, minute: 1200 }, updated: { turn: 20, minute: 1200 }, at: 'loc.two_stools', recall_at: 'loc.two_stools', who: ['pc', 'npc.mira'] } } };
for (const [text, recall] of [
  ['Mira still waits for Alaric at the Two Stools; he has not moved from the Guild hall', 'loc.guild_hall'],
  ['Mira is now at the Two Stools waiting for Alaric', 'loc.two_stools'],
  ['Alaric has not changed his mind: he will meet Mira this evening', 'loc.guild_hall'],
  ['Mira reminded Alaric of the courier job, not at all pleased he is late', 'loc.market'],
  ['Mira wants to meet at the mill at midnight', 'loc.mill'],
]) {
  const t = threadEvents(state, { id: 't20.1', text, kind: 'request', status: 'open', recall_at: recall }, { at, src: { kind: 'narration' } }).events[0].d.thread;
  console.log(t.text === text ? 'REPLACED' : 'kept    ', '| recall_at', t.recall_at, '|', text);
}
