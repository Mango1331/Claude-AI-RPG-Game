// GPR5 NPC autonomy of #use/#drop/#unequip beside hostile people outside a fight (s09_party@37, three ambushers):
// the product's own #take guard ("the world could not answer a system action", native_actions.js:21-25) against the rest.
import { ROOT, content, SC, foldChat, rec, system, booked, inject } from './h.mjs';
const { tacticalHere } = await import(`${ROOT}/src/v4/scene_handles.js`);
const { awarenessOf } = await import(`${ROOT}/src/knowledge.js`).catch(() => ({}));
const { itemTraits } = await import(`${ROOT}/src/v4/items.js`);
const base0 = SC.s09_party.chat.slice(0, 37), s = foldChat(base0).state;
const foes = tacticalHere(s, { friendly: false });
console.log('foes', JSON.stringify(foes.map((id) => ({ id, band: s.scene.positions?.[id]?.band, aware: awarenessOf ? awarenessOf(s, id) : '?', side: s.entities[id]?.kind }))));
const carried = Object.values(s.objects || {}).filter((o) => o.holder?.entity === 'pc').map((o) => o.id);
console.log('carried', JSON.stringify(carried));
const ration = { id: 'obj.probe.ration', name: 'trail ration', kind: 'food', stack: true, qty: 2, unit: 'portion', ...itemTraits(content, { name: 'trail ration', kind: 'food' }, 0), holder: { entity: 'pc' }, marks: [], for_quests: [], source: { turn: 1, how: 'loot' } };
const ground = Object.values(s.objects || {}).find((o) => o.holder?.loc === s.scene.at);
for (const cmd of ['#use obj.probe.ration', `#drop ${carried[0]}`, '#unequip weapon', ground ? `#take ${ground.id}` : '#take obj.probe.ration']) {
  const chat = inject(structuredClone(base0), [{ t: 'object.created', d: { object: structuredClone(ration) } }]);
  if (cmd.startsWith('#take') && !ground) { await system(chat, '#drop obj.probe.ration'); }
  const { r, calls } = await system(chat, cmd);
  console.log(cmd, JSON.stringify({ action: r.action, calls, panel: (r.panels || []).join(' | ').slice(0, 140), booked: booked(chat).map((e) => e.t), encounter_after: !!foldChat(chat).state.encounter }));
}
