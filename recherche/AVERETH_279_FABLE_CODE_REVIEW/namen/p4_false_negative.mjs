// legit sources the reply shows that the regex source model does not see
import { atHall, say, rej, nameK } from './lib.mjs';
const CASES = [
  ['indirect speech, teller reported', 'The clerk introduces him to the woodcutter as Alaric, the new Novice.', (c) => ({ from: c.clerk, how: 'told' })],
  ['single-quote dialogue', "'This is Alaric,' the clerk tells the woodcutter.", (c) => ({ from: c.clerk, how: 'told' })],
  ['clerk calls the name across the hall', 'The clerk cups her hands and calls his name across the hall: Alaric! The woodcutter turns.', (c) => ({ from: c.clerk, how: 'told' })],
  ['plate read, called "tag"', 'The woodcutter leans in and reads the name off the brass tag at his collar.', (c) => ({ from: 'obj.guild_plate', how: 'witnessed' })],
  ['PC speaks in the reply (narrator wrote his line)', 'He turns to the woodcutter. "Alaric," he says, offering a hand.', (c) => ({ from: 'pc', how: 'told' })],
  ['quote then action beat naming a knower (false positive?)', '"Alaric, is it?" The clerk does not look up from her ledger as the woodcutter grins.', (c) => ({ from: null, how: 'witnessed' })],
];
for (const [label, prose, item] of CASES) {
  const { g, clerk, wood } = await atHall();
  await say(g, 'I wait by the counter.', { type: 'other', what: 'wait', quote: 'I wait by the counter.' });
  const x = await g.reply(prose, { expected: {}, deltas: [{ seq: 1, type: 'learn', s: 'Alaric', p: 'name', o: 'Alaric', who: wood, ...item({ clerk, wood }) }] });
  const s = g.state();
  console.log(`${label} => ${s.knowledge[wood]?.['f.pc.name']?.source || null} ${rej(x).join(' | ').slice(0, 170)}`);
}
