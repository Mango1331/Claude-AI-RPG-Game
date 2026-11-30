// Reviewer probe (read-only): projection == full fold for every prefix of the 33 chats of the modern replay corpus
// (tests/replay/modern), which the product's projection test does not use.
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib'; import { pathToFileURL } from 'node:url';
const [root] = process.argv.slice(2);
const mod = (p) => import(pathToFileURL(path.join(root, p)).href);
const { foldChat } = await mod('src/host.js');
const { createProjection } = await mod('src/ui/projection.js');
const gz = (p) => JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(root, p))));
const dir = 'tests/replay/modern';
const pool = gz(`${dir}/messages.json.gz`), sources = JSON.parse(fs.readFileSync(path.join(root, dir, 'sources.json')));
let chats = 0, prefixes = 0, different = 0, failing = 0, resumed = 0, full = 0; const bad = [];
const t0 = Date.now();
for (const arm of Object.keys(sources)) {
    const chat = gz(`${dir}/${arm}.json.gz`).messages.map((k) => pool[k]);
    const p = createProjection(), growing = [];
    chats++;
    for (const m of chat) {
        growing.push(structuredClone(m));
        const head = p.current(growing), f = foldChat(growing);
        prefixes++;
        if (f.failures.length) failing++;
        if (JSON.stringify(head.state) !== JSON.stringify(f.state) || head.failures.length !== f.failures.length) { different++; if (bad.length < 5) bad.push(`${arm}@${growing.length}`); }
    }
    resumed += p.stats().resumed; full += p.stats().full;
}
console.log(JSON.stringify({ chats, prefixes, different, bad, prefixesWithFoldFailures: failing, resumedFolds: resumed, fullFolds: full, seconds: Math.round((Date.now() - t0) / 100) / 10 }));
