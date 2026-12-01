// A lot of two identical pieces of gear (one object, qty 2): equip one, give one; do the parts keep the profile, is any unit lost?
import { fixture, loadProductContent, say, reply, st, resolutions, itemEvents, rejected, validateState } from './lib.mjs';
const content = await loadProductContent();
const f = fixture('batch26_gear_alias.json.gz');
const chat = structuredClone(f.prefix);
await say(chat, content, 'Thank you.', []);
const g = await reply(chat, content, 'The smith hands Alaric a matched pair of fine daggers as thanks.', { expected: {}, deltas: [
    { seq: 1, type: 'object.new', name: 'fine dagger', kind: 'item', qty: 2, unit: null, holder: 'npc.npcalderwatch_smith', for_quest: null, in: null, effect: null, equipment: true, teaches: null },
    { seq: 2, type: 'object.move', object: { new: 'fine dagger' }, qty: null, to: 'pc' }] });
console.log('refused:', rejected(g.record));
const D = Object.values(st(chat).objects).find(o => o.name === 'fine dagger').id;
const show = () => Object.values(st(chat).objects).filter(o => o.name === 'fine dagger').map(o => `${o.id}×${o.qty} ${JSON.stringify(o.holder)} atk=${o.profile?.atk} q=${o.profile?.quality}`);
console.log(show());
let a = await say(chat, content, 'I ready one dagger and give the boy the other.', [{ type: 'equip', object: D, slot: null }, { type: 'give', object: D, qty: 1, to: 'npc.npcalderwatch_smith_boy' }]);
console.log(resolutions(a.record)); console.log(itemEvents(a.record).map(x => x.slice(0, 200)).join('\n'));
console.log(show(), 'weapon slot:', JSON.stringify(st(chat).entities.pc.sheet.equipment.weapon).slice(0, 160));
console.log('invariants:', JSON.stringify(validateState(st(chat), content)));
await reply(chat, content, 'Done.');
a = await say(chat, content, 'I put the dagger away.', [{ type: 'unequip', object: `item.${st(chat).entities.pc.sheet.equipment.weapon.object}` }]);
console.log(resolutions(a.record)); console.log(show()); console.log('invariants:', JSON.stringify(validateState(st(chat), content)));
