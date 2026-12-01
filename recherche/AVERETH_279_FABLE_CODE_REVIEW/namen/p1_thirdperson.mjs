import { atHall, say, rej, nameK, K } from './lib.mjs';
const CASES = [
  ['baseline (test case D)', 'I wait by the counter.'],
  ['third-person player style', 'Alaric waits by the counter and says nothing.'],
  ['a thought, name withheld', '*I keep quiet. Nobody here needs to know I am Alaric.* I wait by the counter.'],
  ['explicit refusal', 'I refuse to give the woodcutter my name. "None of your business," I say. (OOC: Alaric stays anonymous)'],
];
for (const [label, input] of CASES) {
  const { g, clerk, wood } = await atHall();
  await say(g, input, { type: 'other', what: 'wait', quote: input });
  const x = await g.reply('"Alaric, is it?" the woodcutter says, guessing.', { expected: {}, deltas: [{ seq: 1, type: 'learn', s: 'Alaric', p: 'name', o: 'Alaric', who: wood, from: null, how: 'witnessed' }] });
  const s = g.state();
  console.log(label, '=>', JSON.stringify(nameK(s, wood)), rej(x).join(' | ').slice(0, 160));
}
