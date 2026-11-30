// Reviewer probe (read-only): E2 acceptance criterion "projection equal to the full fold for every prefix" on archived
// chats the product test does not use (the test takes User20 and the eight scenario fixtures, at most 111 messages).
// usage: node prefix_equal.mjs <engine root> <chat.jsonl(.gz)> [step]
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { pathToFileURL } from 'node:url';

const [root, file, stepArg = '1'] = process.argv.slice(2);
const step = Number(stepArg);
const mod = (p) => import(pathToFileURL(path.join(root, p)).href);
const { foldChat } = await mod('src/host.js');
const { createProjection } = await mod('src/ui/projection.js');
const { actionPrefix } = await mod('src/action_input.js');
const text = /\.gz$/.test(file) ? zlib.gunzipSync(fs.readFileSync(file)).toString('utf8') : fs.readFileSync(file, 'utf8');
const chat = text.split('\n').filter((l) => l.trim()).map((l) => JSON.parse(l)).filter((m) => m && typeof m === 'object' && 'mes' in m);
const p = createProjection();
const growing = [];
let checked = 0, different = 0, firstDiff = null, failing = 0, revisionChecked = 0, revisionDifferent = 0;
const t0 = Date.now();
for (const m of chat) {
    growing.push(structuredClone(m));
    const head = p.current(growing); // read after every message, as the host does
    if (growing.length % step && growing.length !== chat.length) continue;
    const full = foldChat(growing);
    checked++;
    if (full.failures.length) failing++;
    if (JSON.stringify(head.state) !== JSON.stringify(full.state) || head.failures.length !== full.failures.length) { different++; firstDiff ??= growing.length; }
    if (growing.length % (step * 25) === 0 || growing.length === chat.length) { revisionChecked++; if (p.revision(growing) !== actionPrefix(growing)) revisionDifferent++; }
}
const st = p.stats();
console.log(JSON.stringify({ file: path.basename(file), messages: chat.length, step, prefixesChecked: checked, different, firstDiff, prefixesWithFoldFailures: failing,
    revisionChecked, revisionDifferent, stats: { reads: st.reads, folds: st.folds, full: st.full, resumed: st.resumed, checkpoints: st.checkpoints }, seconds: Math.round((Date.now() - t0) / 100) / 10 }, null, 1));
