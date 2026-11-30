import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib';
const E = path.resolve(process.argv[2]); const imp = (p) => import(path.join(E, p));
const { loadProductContent } = await imp('tests/helpers.js'); const { restoreOf, useOf, itemTraits } = await imp('src/v4/items.js');
const content = await loadProductContent();
// sanity: a restorative made the way the world applier makes one
const potion = { id: 'x', name: 'healing potion', kind: 'item', ...itemTraits(content, { name: 'healing potion' }, 0) };
const bread = { id: 'y', name: 'loaf of bread', kind: 'item', ...itemTraits(content, { name: 'loaf of bread' }, 0) };
console.log('sanity: potion restore', !!restoreOf(content, potion), 'bread use', useOf(content, bread));
const root = '/home/user/Claude-AI-RPG-Game/testrun_10b'; const files = [];
const walk = (d) => { for (const f of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, f.name); if (f.isDirectory()) walk(p); else if (/\.jsonl(\.gz)?$/.test(f.name)) files.push(p); } };
walk(root); const names = new Map();
for (const f of files) { let t; try { t = /\.gz$/.test(f) ? zlib.gunzipSync(fs.readFileSync(f)).toString() : fs.readFileSync(f, 'utf8'); } catch { continue; }
  for (const l of t.split('\n')) { if (!l.includes('for_quests')) continue; let m; try { m = JSON.parse(l); } catch { continue; }
    for (const e of m?.extra?.avereth?.events || []) if (e.t === 'object.created' && (e.d?.object?.for_quests || []).length) { const o = e.d.object; names.set(o.name, `${useOf(content, o)}${restoreOf(content, o) ? '+restore' : ''}`); } } }
console.log([...names].map(([n, u]) => `${n} [${u}]`).join('; '));
