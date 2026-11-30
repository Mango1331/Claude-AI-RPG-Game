// P6: "Ausrüsten" is the one E7 inventory action sent without the handler preview (action_composer.js:273 sendSystem):
// a piece above his Power-Rank is offered and its refusal is booked as a turn (turn.begun ... outcome.recorded).
import { content, U20, clone, system, foldChat } from './lib2.mjs';
import { itemTraits } from '../src/v4/items.js';
import { inventoryModel } from '../src/ui/model/panes.js';
import { systemPreview } from '../src/ui/model/system_actions.js';
function inject(chat, events) { const i = chat.findLastIndex((m) => m.extra?.avereth?.events?.length); chat[i].extra.avereth.events.splice(-1, 0, ...events); return chat; }
const base = () => {
    const c = clone(U20.slice(0, 25)), s = foldChat(c).state;
    const name = 'D-Rank steel longsword';
    return inject(c, [{ t: 'object.created', d: { object: { id: 'obj.test.d_sword', name, kind: 'item', stack: false, qty: 1, unit: null, ...itemTraits(content, { name }, s.clock.minute), holder: { entity: 'pc' }, marks: [], for_quests: [], source: { turn: s.turn, how: 'loot' } } } }]);
};
const s0 = foldChat(base()).state;
console.log(`PC level ${s0.entities.pc.sheet.level}; object profile ${JSON.stringify(s0.objects['obj.test.d_sword'].profile)}`);
const it = inventoryModel(s0, content).groups.flatMap((g) => g.items).find((x) => x.id === 'obj.test.d_sword');
console.log(`pane: equippable ${it.equippable}; compare "${it.compare}"`);
console.log(`systemPreview (not used by the equip button): ${JSON.stringify(systemPreview(s0, content, { type: 'equip', object: 'obj.test.d_sword' }))}`);
const c = base();
const r = await system(c, '#equip obj.test.d_sword');
const s1 = foldChat(c).state;
console.log(`#equip -> ${r.action} | turn ${s0.turn} -> ${s1.turn} | events ${r.events.map((e) => e.t).join(',')} | ${(r.panels || []).join(' / ').replace(/\n/g, ' ⏎ ')}`);
