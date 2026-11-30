// secrecy-places F1: how often does the extractor report a Dungeon classification at all (raw deltas of type "dungeon"),
// with which "how", and does any booked record carry dungeon.hidden? Reads stored records only (no folding).
import { listChatFiles, loadChat } from './lib_chats.mjs';
const files = listChatFiles();
const seenPair = new Set();
const T = { files: files.length, chats: 0, replies: 0, repliesUnique: 0, rawDeltas: 0, dungeonDeltas: 0, how: {}, bookedHidden: 0, bookedDungeon: 0, ex: [] };
for (const f of files) {
  let chat; try { chat = loadChat(f); } catch { continue; }
  if (!chat.length) continue; T.chats++;
  chat.forEach((m, i) => {
    const r = m?.extra?.avereth; if (!r || m.is_user) return;
    const raw = r.extraction?.raw; if (!raw) return;
    T.replies++;
    const key = String(m.mes).slice(0, 300) + '|' + JSON.stringify(raw).slice(0, 300);
    if (seenPair.has(key)) return; seenPair.add(key); T.repliesUnique++;
    for (const d of raw.deltas || []) { T.rawDeltas++; if (d?.type === 'dungeon') { T.dungeonDeltas++; T.how[d.how] = (T.how[d.how] || 0) + 1; if (T.ex.length < 8) T.ex.push(`${f.replace('/home/user/Claude-AI-RPG-Game/testrun_10b/', '')}#${i} ${JSON.stringify(d).slice(0, 200)}`); } }
    for (const e of r.events || []) if (e.t === 'place.updated' && e.d?.set?.dungeon) { T.bookedDungeon++; if ((e.d.set.dungeon.hidden || []).length) T.bookedHidden++; }
  });
}
console.log(JSON.stringify(T, null, 1));
