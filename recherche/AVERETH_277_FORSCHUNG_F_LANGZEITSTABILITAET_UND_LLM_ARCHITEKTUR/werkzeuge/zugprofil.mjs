// Forschung F · Zugprofil: one ordinary narrated turn (player message, planner, narrator reply, extraction) played on top
// of an existing campaign chat through the product runtime, with scripted model answers. Run with node --cpu-prof to see
// where the host time of a turn goes at a given campaign length.
//   node --cpu-prof --cpu-prof-dir <dir> zugprofil.mjs --engine <checkout>/avereth-engine --chat <chat.jsonl> [--turns 5]
import fs from 'node:fs';
import path from 'node:path';
import { performance } from 'node:perf_hooks';
const args = Object.fromEntries(process.argv.slice(2).reduce((a, x, i, all) => (x.startsWith('--') ? [...a, [x.slice(2), all[i + 1] && !all[i + 1].startsWith('--') ? all[i + 1] : true]] : a), []));
const ENGINE = path.resolve(args.engine);
const imp = (p) => import(path.join(ENGINE, p));
const { foldStats } = await imp('src/host.js');
const { prepareGenerationAsync, processReplyAny, runExtraction } = await imp('src/v4/runtime.js');
const { loadContentPack } = await imp('src/content.js');
const content = await loadContentPack(async (n) => JSON.parse(fs.readFileSync(path.join(ENGINE, 'content', n), 'utf8')));
const chat = fs.readFileSync(args.chat, 'utf8').split('\n').filter(Boolean).slice(1).map((l) => JSON.parse(l));
const llm = async ({ purpose }) => (purpose.startsWith('plan') ? '{"commands":[]}' : purpose.startsWith('extract') ? '{"expected":{},"deltas":[{"seq":1,"type":"time","during":"scene","evidence":"a while","minutes":5}]}' : null);
const rows = [];
for (let t = 0; t < Number(args.turns || 5); t++) {
    const f0 = foldStats(), t0 = performance.now();
    chat.push({ name: 'Alaric', is_user: true, is_system: false, mes: `*I look around the room for a moment (${t}).*`, extra: {} });
    const r = await prepareGenerationAsync(chat, content, { type: 'normal', settings: { planner: true }, llm });
    const t1 = performance.now();
    const text = 'The room went on with its evening: voices, a dropped cup, the smell of stew. Nobody paid him any mind.';
    chat.push({ name: 'Avereth', is_user: false, is_system: false, mes: text, extra: {}, swipes: [text], swipe_id: 0, swipe_info: [{ extra: {} }] });
    const id = chat.length - 1;
    const p = processReplyAny(chat, id, content, {});
    const t2 = performance.now();
    if (p.extract) await runExtraction(chat, id, content, llm);
    const t3 = performance.now(), f1 = foldStats();
    rows.push({ prepare_ms: +(t1 - t0).toFixed(1), reply_ms: +(t2 - t1).toFixed(1), extraction_ms: +(t3 - t2).toFixed(1), total_ms: +(t3 - t0).toFixed(1), folds: f1.calls - f0.calls, fold_ms: +(f1.ms - f0.ms).toFixed(1), action: r.action });
}
console.log(JSON.stringify({ chat: path.basename(path.dirname(path.resolve(args.chat))) + '/' + path.basename(args.chat), messages: chat.length, rows }));
