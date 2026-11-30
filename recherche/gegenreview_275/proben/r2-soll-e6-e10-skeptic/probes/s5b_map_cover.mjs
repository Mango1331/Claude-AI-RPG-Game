// Coverage of s5: how many chats fold to the end; in how many distinct Dungeon states hidden links / hidden features of
// that Dungeon exist (so the secrecy checks had something to catch); how links are stored.
import { ROOT, content, foldChat } from './h.mjs';
import { archive } from './arch.mjs';
const { dungeonMapModel } = await import(`${ROOT}/src/ui/model/dungeon_map.js`);
const { dungeonOf, roomsOf, exitsFrom } = await import(`${ROOT}/src/v4/dungeon.js`);
let full = 0, broke = [], withHiddenLink = 0, withHiddenFeat = 0, states = 0, shape = null, seen = new Set();
for (const [name, chat] of archive()) {
  let st = null, ok = true;
  for (let n = 1; n <= chat.length; n++) {
    let f; try { f = foldChat(chat, n, st ? { state: st, index: n - 1 } : null); } catch (e) { ok = false; broke.push([name, n, 'threw']); break; }
    if (f.failures?.length || f.errors?.length) { ok = false; broke.push([name, n, (f.errors || [])[0]?.slice?.(0, 80) || 'failure']); break; }
    st = f.state;
    const m = dungeonMapModel(st, content); if (!m) continue;
    const key = name.slice(0, 40) + JSON.stringify([st.scene.at, m.nodes.map((x) => x.id + x.visited)]);
    if (seen.has(key)) continue; seen.add(key); states++;
    const d = dungeonOf(st, st.scene.at), rooms = new Set([d, ...roomsOf(st, d).map((p) => p.id)]);
    if (!shape) shape = { links_type: Array.isArray(st.links) ? 'array' : typeof st.links, sample: JSON.stringify(Object.values(st.links || {})[0] || null).slice(0, 200) };
    const links = Object.values(st.links || {});
    if (links.some((l) => l.hidden && (rooms.has(l.from) || rooms.has(l.to) || rooms.has(l.a) || rooms.has(l.b)))) withHiddenLink++;
    if (Object.values(st.features || {}).some((x) => x.hidden && rooms.has(x.at))) withHiddenFeat++;
  }
  if (ok) full++;
}
console.log(JSON.stringify({ chats: archive().length, folded_to_end: full, broke: broke.length, states, withHiddenLink, withHiddenFeat, shape }));
console.log(JSON.stringify(broke.slice(0, 12)));
