// Is a place id in the extractor's PLACES catalog before a turn, with and without continuity.catalog_visited?
//   node catalog_probe.mjs <engine root> <run dir> <turn> <place id>
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
const [engine, dir, T, id] = process.argv.slice(2);
const imp = (p) => import(pathToFileURL(path.join(engine, p)).href);
const { loadProductContent } = await imp('tests/helpers.js');
const { foldChat } = await imp('src/host.js');
const { extractorCatalog } = await imp('src/v4/catalog.js');
const content = await loadProductContent();
const chat = fs.readFileSync(path.join(dir, 'chat.jsonl'), 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l)).filter((m) => !m.chat_metadata);
let n = 0, u = -1; for (let i = 0; i < chat.length; i++) if (chat[i].is_user && ++n === Number(T)) { u = i; break; }
const st = foldChat(chat.slice(0, u + 1)).state;
for (const on of [true, false]) {
    content.rules.continuity = { ...content.rules.continuity, catalog_visited: on };
    const cat = extractorCatalog(st, content, { c: true });
    const text = cat.text || JSON.stringify(cat);
    console.log('catalog_visited', on, '→', id, text.includes(id) ? 'LISTED' : 'not listed');
}
