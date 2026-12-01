// memory text keeps "Red" after {pc}: an NPC who knows no name of his gets the surname in their card
import { atHall, say, rej, nameK, K, turnContext, content } from './lib.mjs';
const { g, clerk, wood } = await atHall({ register: 'Register me, please; my name is Alaric Red. Here are the 2 silver.', regLearn: false });
let s = g.state();
console.log('after registration: clerk', JSON.stringify(nameK(s, clerk)), 'wood', JSON.stringify(nameK(s, wood)), 'registered_name:', s.guild?.membership?.registered_name);
await say(g, 'I wait by the counter.', { type: 'other', what: 'wait', quote: 'I wait by the counter.' });
const x = await g.reply('The clerk stamps the ledger. The woodcutter watches from the door.', { expected: {}, deltas: [
  { seq: 1, type: 'memory', text: 'Alaric Red argued loudly with the clerk about the mud on the counter', who: [clerk, wood], imp: 7 }] });
s = g.state();
console.log('rejected:', rej(x));
const m = s.memories.at(-1); console.log('stored memory text:', m.text, '| who', m.who, '| wit', m.witnesses);
console.log('wood knows names:', JSON.stringify(K.pcNamesKnown(s, wood)), '| identity:', JSON.stringify(K.pcIdentityFor(s, wood)));
console.log('memoryText as woodcutter:', K.memoryText(s, m, wood));
const ctx = turnContext(structuredClone(s), content, { input: 'I nod to the woodcutter.', budget: 2400 }).text;
console.log(ctx.split('\n').filter((l) => /toward Alaric|last meaningful|last personal|also remembers|stranger/.test(l)).join('\n'));
