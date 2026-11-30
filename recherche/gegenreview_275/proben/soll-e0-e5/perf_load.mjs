// Reviewer probe (read-only): the cost of a chat change to a long chat (first read, revision stamp, first turn cards),
// warm: the third of three runs with a fresh projection each.
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib'; import { pathToFileURL } from 'node:url'; import { performance } from 'node:perf_hooks';
const [root, file] = process.argv.slice(2);
const mod = (p) => import(pathToFileURL(path.join(root, p)).href);
const { foldChat } = await mod('src/host.js');
const { createProjection } = await mod('src/ui/projection.js');
const { turnChanges } = await mod('src/ui/model/turn_changes.js');
const { turnPairs } = await mod('src/ui/view/turncard.js');
const { loadProductContent } = await mod('tests/helpers.js');
const content = await loadProductContent();
const text = zlib.gunzipSync(fs.readFileSync(file)).toString('utf8');
const chat = text.split('\n').filter((l) => l.trim()).map((l) => JSON.parse(l)).filter((m) => m && typeof m === 'object' && 'mes' in m);
const ms = (x) => Math.round(x * 10) / 10;
const runs = [];
for (let i = 0; i < 4; i++) {
    let calls = 0, folded = 0;
    const p = createProjection({ fold: (c, end = c.length, start = null) => { calls++; folded += end - (start?.index ?? 0); return foldChat(c, end, start); } });
    const t0 = performance.now(); p.current(chat); const t1 = performance.now(); p.revision(chat); const t2 = performance.now();
    p.turns(chat, turnPairs(chat), (b, a, u, r) => turnChanges(b, a, chat[u].extra?.avereth || null, chat[r].extra?.avereth || null, content)); const t3 = performance.now();
    const f0 = performance.now(); foldChat(chat); const f1 = performance.now();
    runs.push({ firstReadMs: ms(t1 - t0), revisionMs: ms(t2 - t1), turnCardsFirstMs: ms(t3 - t2), totalMs: ms(t3 - t0), plainFullFoldMs: ms(f1 - f0), foldCalls: calls, messagesFolded: folded });
}
console.log(JSON.stringify({ messages: chat.length, runs }, null, 1));
