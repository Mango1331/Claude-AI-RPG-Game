import { atHall, say, rej, K, turnContext, content } from './lib.mjs';
const { g, clerk, wood } = await atHall();
const texts = ['carrying crates to the wharf', 'sweeping the hall floor', 'counting coin for the evening tally'];
for (const o of texts) {
  await say(g, 'I wait by the counter.', { type: 'other', what: 'wait', quote: 'I wait by the counter.' });
  const x = await g.reply(`The woodcutter is ${o}.`, { expected: {}, deltas: [{ seq: 1, type: 'fact', s: wood, p: 'occupation', o }] });
  if (rej(x).length) console.log('rej', rej(x));
}
// a woodcutter never given a role, first role fact with a past in it
await say(g, 'I wait by the counter.', { type: 'other', what: 'wait', quote: 'I wait by the counter.' });
await g.reply('The clerk, it turns out, is a scribe who once served as a soldier.', { expected: {}, deltas: [{ seq: 1, type: 'fact', s: clerk, p: 'occupation', o: 'Guild scribe, once a soldier' }] });
const s = g.state();
console.log('woodcutter occupation:', K.truth(s, wood, 'occupation').map((f) => f.o), '| current "doing" facts:', K.truth(s, wood, 'doing').map((f) => f.o));
console.log('clerk occupation:', K.truth(s, clerk, 'occupation').map((f) => f.o), '| experience:', K.truth(s, clerk, 'experience').map((f) => f.o));
s.clock.minute += 5 * 24 * 60; // five days later
const ctx = turnContext(structuredClone(s), content, { input: 'I ask the woodcutter about crates, the hall floor and the tally.', budget: 2600 }).text;
console.log(ctx.split('\n').filter((l) => /doing|carrying|sweeping|counting/.test(l)).map((l) => l.slice(0, 200)).join('\n'));
