// Forschung F · Dungeon-Kalibrierung: bytes and events per chat message inside a Living Dungeon versus outside, from
// natural chats (state folded after every message; inside = scene.at is a dungeon section or dungeon site).
//   ENGINE=<checkout>/avereth-engine node dungeon_kalibrierung.mjs <chat.jsonl> [...]
import fs from 'node:fs';
const E = process.env.ENGINE;
const { foldChat, messageEvents } = await import(E + '/src/host.js');
for (const f of process.argv.slice(2)) {
  const lines = fs.readFileSync(f, 'utf8').split('\n').filter(Boolean);
  const chat = lines.slice(1).map((l) => JSON.parse(l));
  const agg = { dungeon: { n: 0, b: 0, ev: 0 }, other: { n: 0, b: 0, ev: 0 } };
  for (let i = 1; i < chat.length; i++) {
    let at = null;
    try { at = foldChat(chat, i + 1).state.scene.at || ''; } catch { continue; }
    const k = /\.l\d+_s\d+$/.test(at) || /warrens|grotto|catacombs/.test(at) ? 'dungeon' : 'other';
    agg[k].n++; agg[k].b += lines[i + 1].length; agg[k].ev += messageEvents(chat[i]).length;
  }
  for (const k of ['dungeon', 'other']) agg[k].kb_per_msg = +(agg[k].b / Math.max(1, agg[k].n) / 1000).toFixed(1), agg[k].events_per_msg = +(agg[k].ev / Math.max(1, agg[k].n)).toFixed(1);
  console.log(f.split('/').slice(-3).join('/'), JSON.stringify(agg));
}
