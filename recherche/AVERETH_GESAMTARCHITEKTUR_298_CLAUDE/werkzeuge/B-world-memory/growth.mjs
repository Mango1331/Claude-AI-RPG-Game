import fs from 'node:fs';
import { foldChat } from '/home/user/a0/avereth-engine/src/host.js';
const f = process.argv[2];
const chat = fs.readFileSync(f, 'utf8').split('\n').filter(Boolean).slice(1).map(l => JSON.parse(l));
const sz = (x) => Buffer.byteLength(JSON.stringify(x ?? null));
const rows = [];
let start = null;
for (let end = 1; end <= chat.length; end++) {
  const r = foldChat(chat, end, start); start = { state: r.state, index: end };
  const s = r.state;
  if (end % 20 === 0 || end === chat.length) rows.push({ msg: end, turn: s.turn, total: sz(s), ent: Object.keys(s.entities).length, facts: Object.keys(s.facts).length, mem: s.memories.length, kn: Object.values(s.knowledge).reduce((a, x) => a + Object.keys(x).length, 0), places: Object.keys(s.places).length, objs: Object.keys(s.objects).length, quests: Object.keys(s.quests).length, offers: Object.keys(s.offers).length, relHist: Object.values(s.relations).reduce((a, r) => a + (r.history?.length || 0), 0) });
}
console.table(rows);
