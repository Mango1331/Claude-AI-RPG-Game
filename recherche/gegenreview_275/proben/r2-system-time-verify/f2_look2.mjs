import { U20, foldChat, rec, clone } from './vlib.mjs';
for (const i of [20, 23]) for (const e of rec(U20[i]).events.filter((e) => /object.created|entity.status/.test(e.t))) console.log(i, JSON.stringify(e).slice(0, 300));
const s = foldChat(clone(U20.slice(0, 25))).state;
for (const o of Object.values(s.objects || {})) console.log('obj', o.id, JSON.stringify(o).slice(0, 250));
for (const id of s.scene.present.filter((x) => x !== 'pc')) console.log(id, JSON.stringify(s.entities[id]).slice(0, 400));
console.log(JSON.stringify(s.entities.pc.sheet.equipment));
