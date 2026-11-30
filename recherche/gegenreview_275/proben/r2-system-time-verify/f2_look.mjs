import { U20, foldChat, rec, clone } from './vlib.mjs';
for (let i = 0; i < 30; i++) {
  const m = U20[i]; const r = rec(m);
  const ev = (r?.events || []).map((e) => e.t).filter((t) => /died|status|combat|encounter|turn.begun|creature|object/.test(t));
  console.log(i, m.is_user ? 'U' : m.is_system ? 'S' : 'A', JSON.stringify(m.mes.slice(0, 90)), ev.slice(0, 12).join(','));
}
const s = foldChat(clone(U20.slice(0, 25))).state;
console.log('turn', s.turn, 'mode', s.mode, 'at', s.scene.at, 'enc', !!s.encounter);
for (const id of s.scene.present) { const e = s.entities[id]; console.log(' present', id, e?.kind, e?.status, e?.name); }
const objs = Object.values(s.objects || {}).filter((o) => o.at === s.scene.at || o.holder?.place === s.scene.at || o.location === s.scene.at);
console.log('objects here', objs.map((o) => o.id + ':' + o.name).join(' | '));
