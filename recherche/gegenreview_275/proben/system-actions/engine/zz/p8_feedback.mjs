// Probe 8: what the player is shown for each system action: the system panel (chat) and the turn card (German).
import { content, SC, U20, system, planned, events, fold, clone, rec, lastUser } from './lib.mjs';
import { itemTraits } from '../src/v4/items.js';
import { turnChanges } from '../src/ui/model/turn_changes.js';
import { systemPreview } from '../src/ui/model/system_actions.js';
import { inventoryModel, presentModel } from '../src/ui/model/panes.js';
const MARKET = SC.s07_kampf.chat;
const SWORD = 'obj.t20.rusted_old_sword', RATION = 'obj.t23.trail_ration';
function withPotions(hp = 30, extra = []) {
    const chat = clone(MARKET.slice(0, 25)), s = fold(chat).state;
    const potion = { id: 'obj.test.healing_potion', name: 'healing potion', kind: 'item', stack: true, qty: 2, unit: null, ...itemTraits(content, { name: 'healing potion' }, s.clock.minute), holder: { entity: 'pc' }, marks: [], for_quests: [], source: { turn: s.turn, how: 'bought' } };
    chat.at(-1).extra.avereth.events.splice(-1, 0, { t: 'object.created', d: { object: potion } }, { t: 'resource.changed', d: { id: 'pc', resource: 'hp', value: hp } }, ...extra);
    return chat;
}
async function show(label, chat, text) {
    const r = await system(chat, text);
    const u = lastUser(chat);
    const card = turnChanges(fold(chat, u).state, fold(chat).state, rec(chat[u]), null, content);
    console.log(`\n${label}: ${text} → ${r.action}`);
    console.log('  panel:', JSON.stringify((r.panels || []).join(' / ')).slice(0, 330));
    console.log('  turn card:', JSON.stringify({ items: card.items?.map((i) => i.text), details: card.details?.map?.((d) => d.text || d) , empty: card.empty }).slice(0, 500));
}
await show('take', clone(U20.slice(0, 25)), `#take ${SWORD}`);
await show('use potion', withPotions(30), '#use obj.test.healing_potion');
await show('use food', withPotions(30), `#use ${RATION}`);
await show('drop', withPotions(30), `#drop ${RATION}`);
await show('unequip', withPotions(30), '#unequip weapon');
{ const c = withPotions(30); await system(c, '#unequip weapon'); c.at(-1).is_system = true; c.push({ mes: 'p', is_user: false, is_system: true, extra: { avereth_panel: true } }); await show('equip', c, '#equip item.starter_arcane_staff'); }
await show('rest 60 (PULSE as drawn)', withPotions(30), '#rest 60');
await show('typed refusal: potion at full HP', withPotions(80), '#use obj.test.healing_potion');
await show('typed refusal: trader', clone(SC.s10_charakter.chat.slice(0, 43)), '#take obj.t42.e_rank_frost_ward_skill_stone_grey_with_a_pale_blue_thread');
// equip: gear above his rank in the pack: does the pane offer "Ausrüsten", what does the click do?
{
    const s0 = fold(MARKET, 25).state;
    const gear = { id: 'obj.test.e_sword', name: 'E-Rank iron longsword', kind: 'item', stack: false, qty: 1, unit: null, ...itemTraits(content, { name: 'E-Rank iron longsword' }, s0.clock.minute), holder: { entity: 'pc' }, marks: [], for_quests: [], source: { turn: s0.turn, how: 'loot' } };
    const chat = withPotions(30, [{ t: 'object.created', d: { object: gear } }]);
    const s = fold(chat).state;
    const it = inventoryModel(s, content).groups.flatMap((g) => g.items).find((i) => i.id === gear.id);
    console.log('\nrank-barred gear in the pack: profile', JSON.stringify(s.objects[gear.id].profile), '| level', s.entities.pc.sheet.level);
    console.log('  pane: equippable', it?.equippable, '| compare', JSON.stringify(it?.compare)?.slice(0, 160));
    console.log('  preview (not called by the pane for equip):', JSON.stringify(systemPreview(s, content, { type: 'equip', object: gear.id })));
    await show('equip above rank (as the pane sends it)', chat, `#equip ${gear.id}`);
    console.log('  turn after', fold(chat).state.turn, 'before', s.turn);
}
