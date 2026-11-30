// Q2: the typed give's check on states changed by hand (the turn path runs the same function on the folded state).
import { load, scenarios, root } from './lib.mjs';
import { makeTurns } from './turn.mjs';
const E = await load('p275'); const T = makeTurns(E); const SC = scenarios();
const panes = await import(`${root('p275')}/src/ui/model/panes.js`);
const people = await import(`${root('p275')}/src/ui/model/people.js`);
const base = E.foldChat(SC.s07_kampf.chat, 25).state, RATION = 'obj.t23.trail_ration';
const check = (s, to, extra = {}) => { const v = T.validateActionSelection({ id: 'x', kind: 'give', object: RATION, to, ...extra }, s, E.content); return v.ok ? 'ok -> ' + JSON.stringify(v.mapped.commands[0]) : 'REFUSED ' + v.reason; };
const card = (s, id) => JSON.stringify(people.peopleModel(s, E.content).find((p) => p.id === id)?.actions || null);
const list = (s) => JSON.stringify(panes.inventoryModel(s, E.content).people.map((p) => p.id));
console.log('as archived: Ossen', check(base, 'npc.ossen'), '| recipients', list(base));
{ const s = structuredClone(base); s.entities['npc.ossen'].status = 'dead'; console.log('the companion dead:', check(s, 'npc.ossen'), '| card', card(s, 'npc.ossen'), '| recipients', list(s)); }
{ const s = structuredClone(base); s.scene.present = s.scene.present.filter((id) => id !== 'npc.ossen'); s.party.members['npc.ossen'].mode = 'wait'; s.party.members['npc.ossen'].at = 'loc.alderwatch.guild_hall'; console.log('the companion waits elsewhere:', check(s, 'npc.ossen'), '| recipients', list(s)); }
{ const s = structuredClone(base); s.party.members['npc.ossen'].mode = 'wait'; console.log('the companion waits here:', check(s, 'npc.ossen'), '| recipients', list(s)); }
{ const s = structuredClone(base); s.scene.awareness = { ...(s.scene.awareness || {}), 'npc.npcstallholder': 'unaware' }; console.log('the merchant unaware of him:', check(s, 'npc.npcstallholder'), '| card', card(s, 'npc.npcstallholder')); }
{ const s = structuredClone(base); s.scene.present = s.scene.present.filter((id) => id !== 'npc.npcstallholder'); console.log('the merchant gone:', check(s, 'npc.npcstallholder'), '| recipients', list(s)); }
{ const s = structuredClone(base); s.pending_combat = [{ by: 'npc.npcstallholder' }]; console.log('an attack about to begin:', check(s, 'npc.ossen'), '| recipients', list(s), '| card', card(s, 'npc.ossen')); }
{ const s = structuredClone(base); s.entities.pc.status = 'dead'; console.log('Alaric dead:', check(s, 'npc.ossen')); }
{ const s = structuredClone(base); console.log('an unknown field in the selection:', (() => { const v = T.validateActionSelection({ id: 'x', kind: 'give', object: RATION, to: 'npc.ossen', price_cp: 5 }, s, E.content); return v.ok ? 'ok' : 'REFUSED ' + v.reason; })(), '| no id:', (() => { const v = T.validateActionSelection({ kind: 'give', object: RATION, to: 'npc.ossen' }, s, E.content); return v.ok ? 'ok' : 'REFUSED ' + v.reason; })()); }
