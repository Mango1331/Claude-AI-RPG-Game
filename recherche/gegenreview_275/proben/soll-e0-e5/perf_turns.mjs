// Reviewer probe (read-only): per-message cost of the projection against a plain full fold, warm, over the last N
// messages of a chat (appended one by one, as the host sees them). Also the cost of copying the state.
// usage: node perf_turns.mjs <engine root> <chat.jsonl(.gz)|fixture:user20|fixture:s01> [N]
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { pathToFileURL } from 'node:url';
import { performance } from 'node:perf_hooks';

const [root, file, nArg = '40'] = process.argv.slice(2);
const N = Number(nArg);
const mod = (p) => import(pathToFileURL(path.join(root, p)).href);
const { foldChat } = await mod('src/host.js');
let createProjection = null;
try { ({ createProjection } = await mod('src/ui/projection.js')); } catch { /* .270 has none */ }
let original;
if (file.startsWith('fixture:')) {
    const gz = (p) => JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(root, p))));
    original = file === 'fixture:user20' ? gz('tests/v4/fixtures/user20_270.json.gz').chat : gz('tests/ui/fixtures/scenarios.json.gz').scenarios.s01_stadt.chat;
} else {
    const text = /\.gz$/.test(file) ? zlib.gunzipSync(fs.readFileSync(file)).toString('utf8') : fs.readFileSync(file, 'utf8');
    original = text.split('\n').filter((l) => l.trim()).map((l) => JSON.parse(l)).filter((m) => m && typeof m === 'object' && 'mes' in m);
}
const ms = (x) => Math.round(x * 100) / 100;
const median = (xs) => { const s = [...xs].sort((a, b) => a - b); return s.length ? s[Math.floor(s.length / 2)] : null; };
const sum = (xs) => xs.reduce((a, b) => a + b, 0);

// warm up the fold
for (let i = 0; i < 8; i++) foldChat(original);
const full = []; for (let i = 0; i < 9; i++) { const t = performance.now(); foldChat(original); full.push(performance.now() - t); }
const state = foldChat(original).state;
const sc = []; for (let i = 0; i < 9; i++) { const t = performance.now(); structuredClone(state); sc.push(performance.now() - t); }
const js = []; for (let i = 0; i < 9; i++) { const t = performance.now(); JSON.parse(JSON.stringify(state)); js.push(performance.now() - t); }
const out = { engine: path.basename(path.dirname(root)), messages: original.length, fullFoldMs: ms(median(full)), structuredCloneStateMs: ms(median(sc)), jsonCloneStateMs: ms(median(js)), stateKB: Math.round(JSON.stringify(state).length / 1024) };

if (createProjection) {
    let calls = 0, folded = 0, fullCalls = 0;
    const fold = (chat, end = chat.length, start = null) => { calls++; if (!start) fullCalls++; folded += end - (start?.index ?? 0); return foldChat(chat, end, start); };
    // two passes: the first warms the code, the second is measured
    let rows = [];
    for (let pass = 0; pass < 2; pass++) {
        rows = [];
        const chat = structuredClone(original.slice(0, original.length - N));
        const p = createProjection({ fold });
        p.current(chat);
        for (const m of original.slice(original.length - N)) {
            chat.push(structuredClone(m));
            calls = 0; folded = 0; fullCalls = 0;
            const t = performance.now(); p.current(chat); const d = performance.now() - t;
            const t2 = performance.now(); foldChat(chat); const f = performance.now() - t2;
            rows.push({ user: !!m.is_user, projMs: d, fullMs: f, calls, folded, fullCalls });
        }
    }
    out.appended = N;
    out.projectionPerMessage = { medianMs: ms(median(rows.map((r) => r.projMs))), maxMs: ms(Math.max(...rows.map((r) => r.projMs))), foldCallsPerMessage: ms(sum(rows.map((r) => r.calls)) / rows.length), messagesFoldedPerMessage: ms(sum(rows.map((r) => r.folded)) / rows.length), fullFolds: sum(rows.map((r) => r.fullCalls)) };
    out.plainFullFoldPerMessage = { medianMs: ms(median(rows.map((r) => r.fullMs))) };
    out.ratioProjectionToFullFold = ms(median(rows.map((r) => r.projMs)) / median(rows.map((r) => r.fullMs)));
}
console.log(JSON.stringify(out, null, 1));
