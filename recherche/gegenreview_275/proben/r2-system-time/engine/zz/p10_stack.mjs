// P10: stacks and quantities through #drop / #take / #use (s07_kampf@25, the market stall, a trader here): units are
// conserved, the laid-down part comes back, the pane lists what he holds.
import { content, SC, clone, system, foldChat } from './lib2.mjs';
import { itemTraits } from '../src/v4/items.js';
import { heldUnits } from '../src/v4/trade.js';
import { inventoryModel, presentModel } from '../src/ui/model/panes.js';
const P = 'obj.test.healing_potion';
const c = clone(SC.s07_kampf.chat.slice(0, 25)), s0 = foldChat(c).state, i = c.findLastIndex((m) => m.extra?.avereth?.events?.length);
c[i].extra.avereth.events.splice(-1, 0, { t: 'object.created', d: { object: { id: P, name: 'healing potion', kind: 'item', stack: true, qty: 3, unit: null, ...itemTraits(content, { name: 'healing potion' }, s0.clock.minute), holder: { entity: 'pc' }, marks: [], for_quests: [], source: { turn: s0.turn, how: 'bought' } } } }, { t: 'resource.changed', d: { id: 'pc', resource: 'hp', value: 20 } });
const units = () => { const s = foldChat(c).state; const all = Object.values(s.objects).filter((o) => /healing_potion/.test(o.id)); return all.map((o) => `${o.id}:${o.qty}@${o.holder?.entity || o.holder?.loc || JSON.stringify(o.holder)}${o.laid_by_pc ? '(laid)' : ''}`).join(' ') + ` | pane units ${inventoryModel(s, content).groups.flatMap((g) => g.items).filter((x) => /healing/.test(x.name)).map((x) => x.units).join('+')}`; };
console.log('start:', units());
for (const cmd of [`#drop ${P} 2`, null, `#use ${P}`, `#use ${P} 2`]) {
    let text = cmd;
    if (!text) { const s = foldChat(c).state; const laid = Object.values(s.objects).find((o) => o.laid_by_pc && o.holder?.loc === s.scene.at); const g = presentModel(s, content).ground.find((x) => x.id === laid.id); console.log(`   ground: ${laid.id} take button ${g?.take} (${g?.why || ''})`); text = `#take ${laid.id} 1`; }
    const r = await system(c, text);
    console.log(`${text.padEnd(44)} -> ${(r.panels || []).join(' / ').replace(/\n/g, ' ⏎ ').slice(0, 110)}\n   ${units()} | HP ${foldChat(c).state.entities.pc.sheet.hp}`);
}
