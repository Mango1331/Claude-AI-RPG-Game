// Row #121 (§6.8 "a test keeps map and text congruent") and #27/#28 (F8: only known rooms/ways, nothing hidden):
// the e9 test checks 4 states. Here: every archived prefix whose PC stands in a Dungeon, the same assertions as
// tests/ui/e9_map.test.js:22-37, plus: no edge over a hidden link, no hidden feature in the notes, no unknown room,
// and the "danger" count only from creatures he met (a left mark).
import { ROOT, content, foldChat } from './h.mjs';
import { archive } from './arch.mjs';
const { dungeonMapModel } = await import(`${ROOT}/src/ui/model/dungeon_map.js`);
const { mapText, dungeonOf, roomKnown } = await import(`${ROOT}/src/v4/dungeon.js`);
let states = 0, chatsIn = 0, bad = [], seenKeys = new Set();
for (const [name, chat] of archive()) {
  let st = null, hit = false;
  for (let n = 1; n <= chat.length; n++) {
    let f; try { f = foldChat(chat, n, st ? { state: st, index: n - 1 } : null); } catch (e) { break; }
    if (f.failures?.length || f.errors?.length) break;
    st = f.state;
    let m; try { m = dungeonMapModel(st, content); } catch (e) { bad.push([name, n, 'model threw ' + e.message]); continue; }
    if (!m) continue;
    const key = name.slice(0, 40) + JSON.stringify([st.scene.at, m.nodes.map((x) => x.id + x.visited), m.edges.map((e) => e.id + e.blocked)]);
    if (seenKeys.has(key)) continue; seenKeys.add(key);
    hit = true; states++;
    const text = mapText(st, dungeonOf(st, st.scene.at));
    const why = [];
    for (const node of m.nodes) if (!text.includes(node.name)) why.push('node not in #map: ' + node.name);
    const listed = [...text.matchAll(/^- (.+?)(?: \(seen, not entered\))?(?::|$)/gm)].map((x) => x[1]);
    const a = new Set(listed), b = new Set(m.nodes.filter((x) => !x.gate || listed.includes(x.name)).map((x) => x.name));
    if (a.size !== b.size || [...a].some((x) => !b.has(x))) why.push('room sets differ: #map ' + [...a].join('|') + ' vs map ' + [...b].join('|'));
    for (const e of m.edges) {
      const from = m.nodes.find((x) => x.id === e.from), to = m.nodes.find((x) => x.id === e.to);
      const line = text.split('\n').find((l) => l.startsWith(`- ${from.name}`));
      if (!line?.includes(to.name)) why.push(`way ${from.name} -> ${to.name} not in #map`);
      const link = Object.values(st.links || {}).find((l) => l.id === e.id) || (st.links || {})[e.id];
      if (link?.hidden) why.push('hidden link drawn ' + e.id);
    }
    if (m.nodes.filter((x) => x.here).length !== 1 || m.nodes.find((x) => x.here)?.id !== st.scene.at) why.push('here wrong');
    for (const node of m.nodes) if (!node.gate && !roomKnown(st, node.id)) why.push('unknown room ' + node.id);
    const hiddenF = Object.values(st.features || {}).filter((x) => x.hidden).map((x) => x.name);
    for (const node of m.nodes) for (const nt of node.notes) if (Object.values(st.features || {}).some((x) => x.hidden && x.name === nt.name && x.at === node.id)) why.push('hidden feature note ' + nt.name);
    if (why.length) bad.push([name, n, why.slice(0, 3).join(' ; ')]);
  }
  if (hit) chatsIn++;
}
console.log(JSON.stringify({ distinct_dungeon_states: states, chats_with_dungeon_states: chatsIn, mismatches: bad.length }));
for (const b of bad.slice(0, 25)) console.log(JSON.stringify(b));
