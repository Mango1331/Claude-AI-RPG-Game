// Probe 6: edge cases of the native parser (several commands, quantities, ids, creation, fight, negotiation, refusals).
import { content, SC, U20, system, planned, events, fold, clone, rec } from './lib.mjs';
import { itemTraits } from '../src/v4/items.js';
import { systemPreview } from '../src/ui/model/system_actions.js';
import { inventoryModel, presentModel } from '../src/ui/model/panes.js';
import { heldUnits, carriedObjects } from '../src/v4/trade.js';
const MARKET = SC.s07_kampf.chat;
const SWORD = 'obj.t20.rusted_old_sword', RATION = 'obj.t23.trail_ration';
const show = async (label, chat, text) => {
    const before = fold(chat).state;
    const r = await system(chat, text);
    const after = fold(chat).state;
    const ev = events(chat).map((e) => e.t);
    console.log(` ${label.padEnd(44)} | ${JSON.stringify(text).padEnd(40)} → ${r.action}${r.notice ? ' notice=' + JSON.stringify(r.notice) : ''} | turn ${before.turn}→${after.turn} | events ${ev.length ? ev.join(',') : '-'}\n      panel: ${JSON.stringify((r.panels || []).join(' / ')).slice(0, 230)}`);
    return r;
};
function withPotions(hp = 30, qty = 2) {
    const chat = clone(MARKET.slice(0, 25)), s = fold(chat).state;
    const potion = { id: 'obj.test.healing_potion', name: 'healing potion', kind: 'item', stack: true, qty, unit: null, ...itemTraits(content, { name: 'healing potion' }, s.clock.minute), holder: { entity: 'pc' }, marks: [], for_quests: [], source: { turn: s.turn, how: 'bought' } };
    chat.at(-1).extra.avereth.events.splice(-1, 0, { t: 'object.created', d: { object: potion } }, { t: 'resource.changed', d: { id: 'pc', resource: 'hp', value: hp } });
    return chat;
}
console.log('--- several commands in one message (story mode)');
await show('two admin commands', clone(U20.slice(0, 25)), `#take ${SWORD} #status`);
await show('take + drop', withPotions(30), `#use obj.test.healing_potion #drop ${RATION}`);
await show('status + take (display first)', clone(U20.slice(0, 25)), `#status #take ${SWORD}`);
await show('words after the id', clone(U20.slice(0, 25)), `#take ${SWORD} and then I walk on`);
await show('two lines', withPotions(30), `#use obj.test.healing_potion\n#rest 60`);
console.log('--- ids and quantities');
await show('unknown id', clone(U20.slice(0, 25)), '#take obj.nothing');
await show('no argument', clone(U20.slice(0, 25)), '#take');
await show('by name instead of id', clone(U20.slice(0, 25)), '#take rusted old sword');
await show('quantity above the stack (take)', clone(U20.slice(0, 25)), `#take ${SWORD} 3`);
await show('quantity 0', clone(U20.slice(0, 25)), `#take ${SWORD} 0`);
await show('drop more than carried', withPotions(30), '#drop obj.test.healing_potion 5');
await show('drop one of two', withPotions(30), '#drop obj.test.healing_potion 1');
await show('use with a quantity', withPotions(30), '#use obj.test.healing_potion 2');
await show('use by name', withPotions(30), '#use healing potion');
await show('potion at full HP (typed, no preview)', withPotions(80), '#use obj.test.healing_potion');
await show('equip a non-gear thing (typed)', withPotions(30), '#equip obj.test.healing_potion');
await show('unequip nothing', withPotions(30), '#unequip ring');
await show('drop worn template gear', withPotions(30), '#drop item.starter_arcane_staff');
console.log('--- other modes');
const fight = clone(SC.s07_kampf.chat.slice(0, 81));
await show('running fight', fight, `#use ${RATION}`);
// pending combat: find a scenario state with pending_combat
for (const [k, v] of Object.entries(SC)) {
    let found = false;
    for (let i = 1; i <= v.chat.length && !found; i++) {
        const s = fold(v.chat, i).state;
        if (s.pending_combat?.length && !s.encounter && v.chat[i]?.is_user) { found = true; const c = clone(v.chat.slice(0, i)); await show(`pending combat (${k}@${i})`, c, '#rest 30'); const c2 = clone(v.chat.slice(0, i)); await show(`pending combat (${k}@${i})`, c2, '#unequip weapon'); }
    }
}
// creation: the first messages of a scenario
for (let i = 1; i < 8; i++) { const s = fold(SC.s01_stadt.chat, i).state; if (s.mode === 'creation') { await show(`creation (s01@${i})`, clone(SC.s01_stadt.chat.slice(0, i)), '#take obj.x'); await show(`creation (s01@${i})`, clone(SC.s01_stadt.chat.slice(0, i)), '#rest 60'); break; } }
