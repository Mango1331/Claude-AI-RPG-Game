import { SC, foldChat, clone, rec } from './vlib.mjs';
for (const [k, v] of Object.entries(SC)) {
  const chat = v.chat; let s;
  try { s = foldChat(clone(chat)).state; } catch (e) { console.log(k, 'fold error', e.message); continue; }
  const dead = s.scene.present.filter((id) => s.entities[id]?.status === 'dead');
  console.log(k, 'src', v.source, 'idx', v.index, 'len', chat.length, 'turn', s.turn, 'mode', s.mode, 'at', s.scene.at, 'enc', !!s.encounter, 'dead here', dead.length, 'present', s.scene.present.length);
}
