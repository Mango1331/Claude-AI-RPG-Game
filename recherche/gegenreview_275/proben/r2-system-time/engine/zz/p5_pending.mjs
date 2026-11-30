// P5: system actions at a pending fight (combat.pending injected into the last record of s06_dungeon: a risen bone has
// committed to attack, no encounter yet) and for a dead PC.
import { content, SC, clone, system, foldChat, rec } from './lib2.mjs';
import { inventoryModel } from '../src/ui/model/panes.js';
function inject(chat, events) { const i = chat.findLastIndex((m) => m.extra?.avereth?.events?.length); chat[i].extra.avereth.events.splice(-1, 0, ...events); return chat; }
const base = clone(SC.s06_dungeon.chat);
const s0 = foldChat(base).state;
const foe = s0.scene.present.find((id) => s0.entities[id]?.kind === 'creature' && s0.entities[id].status !== 'dead');
const pend = () => inject(clone(base), [{ t: 'combat.pending', d: { by: foe, reason: 'probe: it lunges' } }]);
const sp = foldChat(pend()).state;
console.log(`pending ${JSON.stringify(sp.pending_combat)} encounter ${!!sp.encounter}`);
const inv = inventoryModel(sp, content);
console.log(`pane: calm ${inv.calm}; worn unequip ${inv.worn.map((w) => w.unequip)}; items useAs ${inv.groups.flatMap((g) => g.items).map((i) => `${i.name}:${i.useAs}/${i.equippable}/${i.drop}`).join(', ')}`);
for (const cmd of ['#unequip weapon', '#equip item.starter_arcane_staff_r2', '#rest 30', '#rest until dawn', '#take obj.nothing', '#use obj.t23.trail_ration']) {
    const c = pend(); const r = await system(c, cmd);
    console.log(`pending: ${cmd.padEnd(36)} -> ${r.action} | events ${r.events.length} | ${(r.panels || []).join(' / ').replace(/\n/g, ' ⏎ ').slice(0, 140)}`);
}
// dead PC
const dead = () => inject(clone(SC.s07_kampf.chat.slice(0, 25)), [{ t: 'resource.changed', d: { id: 'pc', resource: 'hp', value: 0 } }, { t: 'entity.status', d: { id: 'pc', status: 'dead' } }]);
let sd; try { sd = foldChat(dead()).state; console.log(`\ndead: status ${sd.entities.pc.status}, hp ${sd.entities.pc.sheet.hp}`); } catch (e) { console.log('dead inject failed', e.message); }
if (sd?.entities.pc.status === 'dead') for (const cmd of ['#use obj.t23.trail_ration', '#rest 60', '#unequip weapon']) {
    const c = dead(); const r = await system(c, cmd);
    console.log(`dead: ${cmd.padEnd(30)} -> ${r.action} | events ${r.events.length} | ${(r.panels || []).join(' / ').replace(/\n/g, ' ⏎ ').slice(0, 140)}${r.notice ? ' notice ' + r.notice : ''}`);
}
