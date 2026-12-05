// Replay one recorded turn's extraction under each movement policy with the given engine; report errors per policy.
//   node do_probe.mjs <engine root> <run dir> <turn> [<turn>...]
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
const [engine, dir, ...turns] = process.argv.slice(2);
const imp = (p) => import(pathToFileURL(path.join(engine, p)).href);
const { loadProductContent } = await imp('tests/helpers.js');
const { processReplyAny, runExtraction } = await imp('src/v4/runtime.js');
const { foldChat } = await imp('src/host.js');
const content = await loadProductContent();
const chat = fs.readFileSync(path.join(dir, 'chat.jsonl'), 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l)).filter((m) => !m.chat_metadata);
for (const T of turns.map(Number)) {
    let n = 0, u = -1;
    for (let i = 0; i < chat.length; i++) if (chat[i].is_user && ++n === T) { u = i; break; }
    const x = u + 1, raw = chat[x].extra.avereth.extraction?.raw;
    for (const pol of [null, { authority: 'strict' }, { authority: 'open' }, { authority: 'open', identity: 'checked' }]) {
        const saved = content.rules.movement;
        if (pol) content.rules.movement = pol;
        try {
            const c2 = structuredClone(chat.slice(0, x));
            c2.push({ ...structuredClone(chat[x]), extra: {} });
            processReplyAny(c2, x, content, {});
            await runExtraction(c2, x, content, async () => JSON.stringify(raw));
            const r = c2[x].extra.avereth;
            console.log(`T${T}`, JSON.stringify(pol), 'ok', r.extraction?.status, 'at', foldChat(c2).state.scene.at);
        } catch (e) { console.log(`T${T}`, JSON.stringify(pol), 'ERROR', String(e.message).slice(0, 200)); }
        finally { content.rules.movement = saved; }
    }
    const rec = chat[x].extra.avereth;
    console.log(`T${T} recorded: status`, rec.extraction?.status, 'events', (rec.events || []).map((e) => e.t).filter((t) => /object|memory|leave|party/.test(t)).join(','));
}
