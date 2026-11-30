import { ROOT, content, U20, foldChat, rec } from './h.mjs';
const { statusOf } = await import(`${ROOT}/src/knowledge.js`);
const { truth } = await import(`${ROOT}/src/v4/world.js`).catch(async () => await import(`${ROOT}/src/knowledge.js`));
const chat = U20.chat;
for (let n = 20; n <= 30; n++) {
  const s = foldChat(chat, n).state;
  const dead = (s.scene.present || []).filter((id) => ['creature', 'npc'].includes(s.entities[id]?.kind) && statusOf(s, id) === 'dead');
  const m = chat[n - 1];
  console.log(n, 'turn', s.turn, 'at', s.scene.at, 'enc', !!s.encounter, 'dead', dead.join(','), '| last msg user?', m.is_user, String(m.mes).slice(0, 60).replace(/\n/g, ' '));
}
const s = foldChat(chat, 25).state;
console.log('equip', JSON.stringify(s.entities.pc.equipment || s.entities.pc.sheet?.equipment));
console.log('carried', Object.values(s.objects || {}).filter((o) => o.holder?.entity === 'pc').map((o) => o.id + ':' + o.name).join(' | '));
console.log('ground', Object.values(s.objects || {}).filter((o) => o.holder?.at === s.scene.at || o.holder?.place === s.scene.at).map((o) => o.id + ':' + o.name + JSON.stringify(o.holder)).join(' | '));
