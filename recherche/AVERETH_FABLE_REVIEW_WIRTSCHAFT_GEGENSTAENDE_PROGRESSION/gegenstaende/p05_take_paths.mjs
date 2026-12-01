// TAKE of a newly shown thing on the product path: same name as a thing he already carries; bare confirmation; qty 0.
import { fixture, loadProductContent, say, reply, st, resolutions, itemEvents, rejected, outcomeOf } from './lib.mjs';
const content = await loadProductContent();
const f = fixture('batch26_gear_alias.json.gz');
const held = (chat, re) => Object.values(st(chat).objects).filter(o => re.test(o.name)).map(o => `${o.id} "${o.name}" ×${o.qty} ${JSON.stringify(o.holder)}`);
async function scene(title, text, commands, prose, answer) {
    const chat = structuredClone(f.prefix);
    console.log(`\n=== ${title}`);
    const a = await say(chat, content, text, commands);
    console.log('engine:', resolutions(a.record));
    const r = await reply(chat, content, prose, answer);
    console.log('booked:', itemEvents(r.record)); console.log('refused:', rejected(r.record));
    return chat;
}
// (a) he already carries "room key" (obj.t278.room_key); the smith's boy lays a second room key on the anvil and he takes it
let chat = await scene('a) second thing of a name he already carries, lying here (in: null)', 'I take the room key from the anvil.', [{ type: 'take', object: { new: 'room key' }, qty: null }],
    'The boy sets a second room key on the anvil. Alaric picks it up and pockets it beside his own.', { expected: { 1: { taken: true } }, deltas: [{ seq: 1, type: 'object.new', name: 'room key', kind: 'item', qty: 1, unit: null, holder: 'pc', for_quest: null, in: null, effect: null, equipment: null, teaches: null }] });
console.log('room keys now:', held(chat, /room key/));
// (a2) the same with a named source
chat = await scene('a2) the same, the reply names where it lay (in: "anvil")', 'I take the room key from the anvil.', [{ type: 'take', object: { new: 'room key' }, qty: null }],
    'The boy sets a second room key on the anvil. Alaric picks it up and pockets it beside his own.', { expected: { 1: { taken: true } }, deltas: [{ seq: 1, type: 'object.new', name: 'room key', kind: 'item', qty: 1, unit: null, holder: 'pc', for_quest: null, in: 'anvil', effect: null, equipment: null, teaches: null }] });
console.log('room keys now:', held(chat, /room key/));
// (b) the extractor only confirms the take (no object delta): the engine's fallback object
chat = await scene('b) bare confirmation, no object delta', 'I take three horseshoe nails from the bench.', [{ type: 'take', object: { new: 'three horseshoe nails' }, qty: 3 }],
    'Alaric scoops three horseshoe nails off the bench.', { expected: { 1: { taken: true } }, deltas: [] });
console.log('nails now:', held(chat, /nail/));
// (c) qty 0 (the delta schema allows min 0)
chat = await scene('c) object.new with qty 0', 'I take the empty oil flask from the bench.', [{ type: 'take', object: { new: 'oil flask' }, qty: null }],
    'Alaric takes the empty oil flask from the bench.', { expected: { 1: { taken: true } }, deltas: [{ seq: 1, type: 'object.new', name: 'oil flask', kind: 'item', qty: 0, unit: null, holder: 'pc', for_quest: null, in: 'bench', effect: null, equipment: null, teaches: null }] });
const s = st(chat); const fl = Object.values(s.objects).find(o => o.name === 'oil flask');
console.log('flask:', fl && JSON.stringify({ id: fl.id, qty: fl.qty, holder: fl.holder, use: fl.use }), 'sheet inventory entry:', s.entities.pc.sheet.inventory[fl?.id]);
const { buildCatalog } = await (await import('./lib.mjs')).imp('src/v4/catalog.js');
console.log('catalog entry:', JSON.stringify(buildCatalog(s, content, { c: true }).objects.find(o => o.id === fl?.id)));
const u = await say(chat, content, 'I use the oil flask.', [{ type: 'use', object: fl.id, qty: 1 }]);
console.log('use:', resolutions(u.record), itemEvents(u.record));
