// s5 follow-up: hidden ways (exitsFrom with {hidden:true}) in the archived Dungeon states, and whether the map draws one.
import { ROOT, content, foldChat } from './h.mjs';
import { archive } from './arch.mjs';
const { dungeonMapModel } = await import(`${ROOT}/src/ui/model/dungeon_map.js`);
const { dungeonOf, roomsOf, exitsFrom } = await import(`${ROOT}/src/v4/dungeon.js`);
let states = 0, withHidden = 0, drawn = 0, seen = new Set(), ex = [];
for (const [name, chat] of archive()) {
  let st = null;
  for (let n = 1; n <= chat.length; n++) {
    const f = foldChat(chat, n, st ? { state: st, index: n - 1 } : null); st = f.state;
    const m = dungeonMapModel(st, content); if (!m) continue;
    const key = name.slice(0, 40) + JSON.stringify([st.scene.at, m.nodes.map((x) => x.id + x.visited)]);
    if (seen.has(key)) continue; seen.add(key); states++;
    const d = dungeonOf(st, st.scene.at);
    const hiddenIds = new Set([d, ...roomsOf(st, d).map((p) => p.id)].flatMap((id) => exitsFrom(st, id, { hidden: true }).filter((e) => e.hidden).map((e) => e.link.id)));
    if (hiddenIds.size) { withHidden++; if (ex.length < 3) ex.push([name.slice(0, 50), n, [...hiddenIds]]); }
    if (m.edges.some((e) => hiddenIds.has(e.id))) drawn++;
  }
}
console.log(JSON.stringify({ states, states_with_hidden_ways: withHidden, hidden_way_drawn: drawn, examples: ex }));
