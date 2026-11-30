// A7: how often is a contract's own thing (for_quests) a restorative or food, i.e. offered as "Benutzen" (system action,
// no second step) while "Fallen lassen" of the same thing asks again? Scans object.created events of archived chats.
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib';
const E = path.resolve(process.argv[2]); const imp = (p) => import(path.join(E, p));
const { loadProductContent } = await imp('tests/helpers.js');
const { restoreOf, useOf } = await imp('src/v4/items.js');
const content = await loadProductContent();
const root = '/home/user/Claude-AI-RPG-Game/testrun_10b';
const files = [];
const walk = (d) => { for (const f of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, f.name); if (f.isDirectory()) walk(p); else if (/\.jsonl(\.gz)?$/.test(f.name)) files.push(p); } };
walk(root);
let chats = 0, bound = 0; const hits = new Map();
const seen = new Set();
for (const f of files) {
  let text; try { text = /\.gz$/.test(f) ? zlib.gunzipSync(fs.readFileSync(f)).toString('utf8') : fs.readFileSync(f, 'utf8'); } catch { continue; }
  const msgs = text.split('\n').filter((l) => l.trim()).map((l) => { try { return JSON.parse(l); } catch { return null; } }).filter((m) => m && 'mes' in m);
  chats++;
  for (const m of msgs) for (const e of m.extra?.avereth?.events || []) {
    if (e.t !== 'object.created' || !(e.d?.object?.for_quests || []).length) continue;
    const o = e.d.object, key = `${o.id}|${o.name}`;
    if (seen.has(key)) continue; seen.add(key); bound++;
    let r = null, u = null; try { r = restoreOf(content, o); u = useOf(content, o); } catch {}
    if (r || u === 'food') hits.set(key, { name: o.name, use: u, restore: !!r, file: path.relative(root, f) });
  }
}
console.log('chats', chats, 'distinct contract-bound objects', bound, 'of them restorative/food', hits.size);
for (const h of [...hits.values()].slice(0, 25)) console.log(' ', JSON.stringify(h));
