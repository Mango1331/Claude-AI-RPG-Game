// secrecy-places F1: every Dungeon classification in the archive by any event (place.created with a dungeon, any
// place.updated setting one), with its hidden fields: is there a natural path to real:true with a hidden classification?
import { listChatFiles, loadChat } from './lib_chats.mjs';
const T = { chats: 0, created: 0, updated: 0, withHidden: 0, real: 0, hiddenKinds: {}, by: {}, ex: [] };
const seen = new Set();
for (const f of listChatFiles()) {
  let chat; try { chat = loadChat(f); } catch { continue; } T.chats++;
  for (const m of chat) for (const e of m?.extra?.avereth?.events || []) {
    const d = e.t === 'place.created' ? e.d?.place?.dungeon : e.t === 'place.updated' ? e.d?.set?.dungeon : null;
    if (!d) continue;
    const id = e.t === 'place.created' ? e.d.place.id : e.d.id;
    const key = id + JSON.stringify(d); if (seen.has(key)) continue; seen.add(key);
    e.t === 'place.created' ? T.created++ : T.updated++;
    if (d.real) T.real++;
    const by = e.t === 'place.created' ? e.d.place.by : 'update'; T.by[by] = (T.by[by] || 0) + 1;
    if ((d.hidden || []).length) { T.withHidden++; const k = JSON.stringify(d.hidden); T.hiddenKinds[k] = (T.hiddenKinds[k] || 0) + 1; if (T.ex.length < 5) T.ex.push(`${f.split('testrun_10b/')[1]} ${id} ${JSON.stringify(d).slice(0, 200)}`); }
  }
}
console.log(JSON.stringify(T, null, 1));
