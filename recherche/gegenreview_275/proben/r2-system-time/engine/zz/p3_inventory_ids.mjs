import { content, SC, U20, clone, foldChat } from './lib2.mjs';
import { inventoryModel } from '../src/ui/model/panes.js';
for (const [name, chat] of [['U20@25', U20.slice(0, 25)], ['s01_stadt end', SC.s01_stadt.chat], ['s08_handel end', SC.s08_handel.chat], ['s10 end', SC.s10_charakter.chat]]) {
    const s = foldChat(clone(chat)).state;
    const inv = inventoryModel(s, content);
    console.log(name, '| HP', s.entities.pc.sheet.hp, '| sheet.inventory', JSON.stringify(s.entities.pc.sheet.inventory || null).slice(0, 200));
    for (const g of inv.groups) for (const i of g.items) console.log('   ', g.key.padEnd(10), i.id.padEnd(48), i.name.padEnd(34), 'units', i.units, 'useAs', i.useAs, i.quest ? 'QUEST' : '');
}
