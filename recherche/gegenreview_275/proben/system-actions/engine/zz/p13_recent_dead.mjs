// Probe 13: the turn counter. A system action begins a turn (turn.begun); rules that count turns see it.
// RECENT DEAD of the extractor catalog (src/v4/catalog.js:422-423): the dead of the last three turns here.
import { content, SC, U20, system, planned, events, fold, clone, rec, lastUser } from './lib.mjs';
import { extractorCatalog } from '../src/v4/catalog.js';
import { inventoryModel, presentModel } from '../src/ui/model/panes.js';
const post = (chat, r) => { if (r.action !== 'panels') return; chat[r.index].is_system = true; chat.push({ name: 'Avereth System', is_user: false, is_system: true, mes: 'p', extra: { avereth_panel: true } }); };
const dead = (s) => { const t = extractorCatalog(s, content, { c: true }).text || ''; const m = /RECENT DEAD[^\n]*/.exec(t); return m ? m[0].slice(0, 160) : '(no RECENT DEAD line)'; };
const c = clone(U20.slice(0, 25));
let s = fold(c).state;
console.log(`U20@25: turn ${s.turn}; dead here: ${s.scene.present.filter((id) => s.entities[id]?.status === 'dead').length}`);
console.log(' extractor catalog:', dead(s));
const inv = inventoryModel(s, content);
const cmds = ['#take obj.t20.rusted_old_sword', '#unequip weapon', '#equip item.starter_arcane_staff_r2', '#drop obj.t20.rusted_old_sword'];
for (const cmd of cmds) {
    const r = await system(c, cmd); post(c, r);
    s = fold(c).state;
    console.log(` after ${cmd.padEnd(38)} (${r.action}) turn ${s.turn}: ${dead(s)}`);
}
