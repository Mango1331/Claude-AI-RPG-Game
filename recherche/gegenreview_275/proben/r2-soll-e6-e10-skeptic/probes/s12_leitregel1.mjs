// Completeness row "§4 Leitregel 1 for the E6-E10 panes" ("nur wo handlungsfähig; bekannte Sperren mit Grund statt stillem
// Verstecken"): does a pane offer an action as open that the engine refuses for a reason it already knows?
// (1) gear above his rank (U20@25, F-rank hero, an injected D-rank longsword): inventoryModel "Ausrüsten" vs the handler
//     preview; (2) a manual above his rank (U20@25, an injected E-rank primer): growthModel "Studieren" vs the selection check.
import { ROOT, content, U20, foldChat, AI, inject } from './h.mjs';
const { inventoryModel } = await import(`${ROOT}/src/ui/model/panes.js`);
const { growthModel } = await import(`${ROOT}/src/ui/model/growth.js`);
const { systemPreview } = await import(`${ROOT}/src/ui/model/system_actions.js`);
const { itemTraits } = await import(`${ROOT}/src/v4/items.js`);
const mk = (id, name, extra) => ({ id, name, stack: false, qty: 1, unit: null, ...itemTraits(content, { name, ...extra }, 0), holder: { entity: 'pc' }, marks: [], for_quests: [], source: { turn: 1, how: 'loot' } });
const sword = mk('obj.probe.sword', 'D-Rank Longsword', { kind: 'weapon', rank: 'D' });
const primer = mk('obj.probe.primer', 'E-Rank Primer of the Bolt', { kind: 'document', rank: 'E', teaches: { source: 'manual', fn: 'bolt', tags: ['Arcane'], aspects: null } });
const chat = inject(structuredClone(U20.chat.slice(0, 25)), [{ t: 'object.created', d: { object: sword } }, { t: 'object.created', d: { object: primer } }]);
const s = foldChat(chat).state;
console.log('objects', JSON.stringify([s.objects['obj.probe.sword']?.rank, s.objects['obj.probe.primer']?.rank, s.objects['obj.probe.primer']?.name]));
const inv = inventoryModel(s, content).groups.flatMap((g) => g.items);
const sw = inv.find((i) => i.id === 'obj.probe.sword');
console.log('(1) pane offers Ausrüsten:', JSON.stringify({ equippable: sw?.equippable, compare: sw?.compare }), '| handler preview:', JSON.stringify(systemPreview(s, content, { type: 'equip', object: 'obj.probe.sword' })));
const g = growthModel(s, content);
const man = g.learning.manuals.find((m) => m.id === 'obj.probe.primer');
const v = AI.validateActionSelection({ id: 'x', kind: 'study', material: 'obj.probe.primer', minutes: 60 }, s, content);
console.log('(2) pane lists Studieren:', !!man, '| selection check:', JSON.stringify(v.ok ? 'ok' : v.reason));
