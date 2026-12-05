// Replay one recorded turn's extraction with the given engine (its own content rules) and print what it booked.
//   node probe_turn.mjs <engine root> <run dir> <turn>...
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
const [engine, dir, ...turns] = process.argv.slice(2);
const imp = (p) => import(pathToFileURL(path.join(engine, p)).href);
const { loadProductContent } = await imp('tests/helpers.js');
const { processReplyAny, runExtraction } = await imp('src/v4/runtime.js');
const { foldChat } = await imp('src/host.js');
const { assertOwnership } = await imp('src/v4/world.js');
assertOwnership(false);
const content = await loadProductContent();
const chat = fs.readFileSync(path.join(dir, 'chat.jsonl'), 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l)).filter((m) => !m.chat_metadata);
for (const T of turns.map(Number)) {
    let n = 0, u = -1;
    for (let i = 0; i < chat.length; i++) if (chat[i].is_user && ++n === T) { u = i; break; }
    const x = u + 1, raw = chat[x].extra.avereth.extraction?.raw;
    const c2 = structuredClone(chat.slice(0, x));
    c2.push({ ...structuredClone(chat[x]), extra: {} });
    processReplyAny(c2, x, content, {});
    await runExtraction(c2, x, content, async () => JSON.stringify(raw));
    const r = c2[x].extra.avereth, st = foldChat(c2).state;
    const ev = (r.events || []).filter((e) => ['scene.moved', 'place.created', 'delta.rejected', 'scene.entered', 'scene.left'].includes(e.t));
    console.log(`T${T} at ${st.scene.at} present ${JSON.stringify(st.scene.present)}`);
    for (const e of ev) console.log('   ', e.t, JSON.stringify(e.t === 'delta.rejected' ? [e.d.item?.type, e.d.rule, String(e.d.why || e.d.reason || JSON.stringify(e.d).slice(0,200)).slice(0, 160)] : e.t === 'place.created' ? [e.d.place.id, e.d.place.parent, e.d.place.kind] : e.d).slice(0, 220));
    console.log('   corrections:', JSON.stringify(r.extraction?.corrections || r.corrections || []).slice(0, 400));
}
