import { fixture, loadProductContent, say, reply, st, validateState } from './lib.mjs';
const content = await loadProductContent();
const f = fixture('batch26_gear_alias.json.gz');
const chat = structuredClone(f.prefix);
console.log('validateState before:', JSON.stringify(validateState(st(chat), content)));
await say(chat, content, 'I take the empty oil flask from the bench.', [{ type: 'take', object: { new: 'oil flask' }, qty: null }]);
await reply(chat, content, 'Alaric takes the empty oil flask from the bench.', { expected: { 1: { taken: true } }, deltas: [{ seq: 1, type: 'object.new', name: 'oil flask', kind: 'item', qty: 0, unit: null, holder: 'pc', for_quest: null, in: 'bench', effect: null, equipment: null, teaches: null }] });
console.log('validateState after qty-0 object:', JSON.stringify(validateState(st(chat), content)));
