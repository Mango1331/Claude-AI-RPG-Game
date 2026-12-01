// Equip / unequip / drop / take cycles on the product path; the product's own invariants (validateState) after each step.
import { fixture, loadProductContent, say, reply, st, resolutions, itemEvents, validateState, inv } from './lib.mjs';
const content = await loadProductContent();
const f = fixture('batch26_gear_alias.json.gz');
const chat = structuredClone(f.prefix);
const count = () => { const s = st(chat); const sh = s.entities.pc.sheet; return { tplInv: Object.fromEntries(Object.entries(sh.inventory).filter(([k]) => !k.startsWith('obj.'))), eq: Object.fromEntries(Object.entries(sh.equipment).map(([k, v]) => [k, typeof v === 'string' ? v : v.object])), mail: Object.values(s.objects).filter(o => /chain mail|longsword/i.test(o.name)).map(o => `${o.id.replace('obj.', '')}:${JSON.stringify(o.holder)}`) }; };
async function step(text, commands) {
    const a = await say(chat, content, text, commands);
    console.log(`\n> ${text}`); console.log(resolutions(a.record).join('\n')); console.log(itemEvents(a.record).join('\n'));
    console.log('invariants:', JSON.stringify(validateState(st(chat), content)));
    await reply(chat, content, 'Done.');
}
console.log(JSON.stringify(count()));
await step('I draw the old starter longsword instead.', [{ type: 'equip', object: 'item.starter_longsword_r2', slot: null }]);
console.log(JSON.stringify(count()));
await step('I take off everything I am wearing.', [{ type: 'unequip', object: null }]);
console.log(JSON.stringify(count()));
await step('I put the superior mail on and the fine sword back in my hand.', [{ type: 'equip', object: 'obj.t475.superior_f_rank_chain_mail', slot: 'armor' }, { type: 'equip', object: 'obj.t331.fine_f_rank_longsword', slot: null }]);
console.log(JSON.stringify(count()));
await step('I lay my sword on the ground.', [{ type: 'drop', object: 'item.obj.t331.fine_f_rank_longsword', qty: null }]);
await step('I pick my sword up again and ready it.', [{ type: 'take', object: 'obj.t331.fine_f_rank_longsword', qty: null }, { type: 'equip', object: 'obj.t331.fine_f_rank_longsword', slot: null }]);
console.log(JSON.stringify(count()));
await step('I drop the starter longsword.', [{ type: 'drop', object: 'item.starter_longsword_r2', qty: null }]);
const dropped = Object.values(st(chat).objects).find(o => o.source?.item === 'starter_longsword_r2');
console.log('dropped template as object:', JSON.stringify(dropped));
await step('I pick the starter longsword up and equip it.', [{ type: 'take', object: dropped.id, qty: null }, { type: 'equip', object: dropped.id, slot: null }]);
console.log(JSON.stringify(count()));
await step('I put it away again.', [{ type: 'unequip', object: 'item.starter_longsword_r2' }]);
console.log(JSON.stringify(count()));
console.log('the dropped-template object now:', JSON.stringify(st(chat).objects[dropped.id].holder));
