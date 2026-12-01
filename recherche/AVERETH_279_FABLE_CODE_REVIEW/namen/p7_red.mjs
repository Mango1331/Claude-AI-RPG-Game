// the surname "Red" is a common word: a correct, unrelated report whose value is "red" becomes knowledge of his surname
import { atHall, say, rej, nameK, K, turnContext, content } from './lib.mjs';
for (const [label, input, delta] of [
  ['witnessed colour fact', 'I pull my red scarf tighter and wait by the counter.', (c) => ({ type: 'learn', who: c.clerk, s: 'Alaric', p: 'scarf_colour', o: 'red', how: 'witnessed', from: null })],
  ['same, input without the word', 'I pull my scarf tighter and wait by the counter.', (c) => ({ type: 'learn', who: c.clerk, s: 'Alaric', p: 'scarf_colour', o: 'red', how: 'witnessed', from: null })],
]) {
  const { g, clerk, wood } = await atHall();
  await say(g, input, { type: 'other', what: 'wait', quote: input });
  const x = await g.reply('The clerk glances at the red scarf at his throat and goes back to her ledger.', { expected: {}, deltas: [{ seq: 1, ...delta({ clerk, wood }) }] });
  const s = g.state();
  console.log(label, '=>', JSON.stringify(nameK(s, clerk)), '| identity', JSON.stringify(K.pcIdentityFor(s, clerk)), '|', rej(x).join(' | ').slice(0, 200));
  console.log('   accepted:', (x.record.accepted || x.accepted || []).join?.(' ; ') ?? '');
  const ctx = turnContext(structuredClone(s), content, { input: 'I ask the clerk about contracts.', budget: 2400 }).text;
  console.log('   ', ctx.split('\n').filter((l) => /toward Alaric/.test(l))[0]);
}
