import { content, SC, system, events, fold, clone, rec, lastUser } from './lib.mjs';
import { carriedObjects } from '../src/v4/trade.js';
const MARKET = SC.s07_kampf.chat;
for (const flag of [false, true]) {
    const c = clone(MARKET.slice(0, 25));
    const r1 = await system(c, '#unequip weapon');
    console.log('flag', flag, '| unequip:', r1.action, JSON.stringify(r1.panels), '| posted', rec(c.at(-1)).command.posted);
    if (flag) { c.at(-1).is_system = true; c.push({ mes: 'p', is_user: false, is_system: true, extra: { avereth_panel: true } }); }
    const s = fold(c).state;
    console.log('  inventory', JSON.stringify(s.entities.pc.sheet.inventory), 'equipment', JSON.stringify(s.entities.pc.sheet.equipment));
    console.log('  carried ids', carriedObjects(s, content).map((o) => o.id).join(', '));
    const r2 = await system(c, '#equip item.starter_arcane_staff');
    console.log('  equip:', r2.action, JSON.stringify(r2.panels), '| equipment', JSON.stringify(fold(c).state.entities.pc.sheet.equipment));
}
