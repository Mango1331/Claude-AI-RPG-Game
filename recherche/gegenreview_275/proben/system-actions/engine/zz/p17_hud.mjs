// Probe 17: which system actions return a fresh character HUD with their panel (runtime.js updateHud list).
import { content, SC, U20, system, fold, clone } from './lib.mjs';
import { itemTraits } from '../src/v4/items.js';
const MARKET = SC.s07_kampf.chat, RATION = 'obj.t23.trail_ration';
function withPotions(hp = 30) {
    const chat = clone(MARKET.slice(0, 25)), s = fold(chat).state;
    const potion = { id: 'obj.test.healing_potion', name: 'healing potion', kind: 'item', stack: true, qty: 2, unit: null, ...itemTraits(content, { name: 'healing potion' }, s.clock.minute), holder: { entity: 'pc' }, marks: [], for_quests: [], source: { turn: s.turn, how: 'bought' } };
    chat.at(-1).extra.avereth.events.splice(-1, 0, { t: 'object.created', d: { object: potion } }, { t: 'resource.changed', d: { id: 'pc', resource: 'hp', value: hp } });
    return chat;
}
for (const [base, cmd] of [[clone(U20.slice(0, 25)), '#take obj.t20.rusted_old_sword'], [withPotions(), `#drop ${RATION}`], [withPotions(), `#use ${RATION}`], [withPotions(), '#drop item.small_pouch'], [withPotions(), '#use obj.test.healing_potion'], [withPotions(), '#unequip weapon']]) {
    const r = await system(base, cmd);
    console.log(cmd.padEnd(36), '→', r.action, '| HUD with the panel:', !!r.hud, r.hud ? '(Carried line: ' + JSON.stringify((/Carried[^<]*<[^>]*>[^<]*/.exec(r.hud) || [''])[0].slice(0, 90)) + ')' : '');
}
