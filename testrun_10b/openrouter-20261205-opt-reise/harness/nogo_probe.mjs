// For every arrive refused no_go in a run: its target (known id or new), and whether a known target is in the extractor's
// PLACES catalog with continuity.catalog_visited on / off (state before the reply).  node nogo_probe.mjs <engine> <run dir>
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
const [engine, dir] = process.argv.slice(2);
const imp = (p) => import(pathToFileURL(path.join(engine, p)).href);
const { loadProductContent } = await imp('tests/helpers.js');
const { foldChat } = await imp('src/host.js');
const { extractorCatalog } = await imp('src/v4/catalog.js');
const content = await loadProductContent();
const chat = fs.readFileSync(path.join(dir, 'chat.jsonl'), 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l)).filter((m) => !m.chat_metadata);
let n = 0; const rows = [];
for (let i = 0; i < chat.length; i++) {
    if (chat[i].is_user) { n++; continue; }
    for (const e of chat[i].extra?.avereth?.events || []) {
        if (e.t !== 'delta.rejected' || e.d.rule !== 'no_go' || e.d.item?.type !== 'arrive') continue;
        const at = e.d.item.at;
        if (typeof at !== 'string') { rows.push(`T${n} new "${at?.new?.name || JSON.stringify(at).slice(0, 40)}"`); continue; }
        const st = foldChat(chat.slice(0, i)).state;
        const listed = [];
        for (const on of [true, false]) { content.rules.continuity = { ...content.rules.continuity, catalog_visited: on }; listed.push(extractorCatalog(st, content, { c: true }).text.includes(at)); }
        rows.push(`T${n} known ${at} | in X catalog with B1: ${listed[0]}, without: ${listed[1]}`);
    }
}
console.log(rows.join('\n'));
