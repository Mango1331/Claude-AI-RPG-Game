// Rot/Grün am Original (stage sheet E1 point 7, case 13): User20 M48–M50 with the archived planner and extractor
// answers, on a given checkout (read only: modules are only imported). Usage: node probe_red_green.mjs <engine dir>
import fs from 'node:fs'; import assert from 'node:assert/strict'; import { gunzipSync } from 'node:zlib'; import path from 'node:path'; import { pathToFileURL } from 'node:url';
const dir = path.resolve(process.argv[2]);
const imp = (rel) => import(pathToFileURL(path.join(dir, rel)).href);
const { loadProductContent } = await imp('tests/helpers.js');
const { prepareGenerationAsync, processReplyAny, runExtraction } = await imp('src/v4/runtime.js');
const { rec, foldChat } = await imp('src/host.js');
const { ENGINE_VERSION } = await imp('src/util.js');
const content = await loadProductContent();
const FX = JSON.parse(gunzipSync(fs.readFileSync(new URL('../engine/tests/v4/fixtures/user20_270.json.gz', import.meta.url))));
const scripted = (queue) => async ({ purpose }) => { const next = queue.shift(); assert.equal(next?.purpose, purpose, `unexpected ${purpose} call`); return next.content; };
const chat = structuredClone(FX.chat.slice(0, 51));
delete chat[49].extra.avereth;
await prepareGenerationAsync(chat, content, { type: 'normal', llm: scripted(structuredClone(FX.answers['49'])) });
const o = rec(chat[49]).events.findLast((e) => e.t === 'outcome.recorded').d.outcome;
const lines = [...o.actions, ...o.extra].join('\n');
delete chat[50].extra.avereth;
processReplyAny(chat, 50, content, {});
await runExtraction(chat, 50, content, scripted(structuredClone(FX.answers['50'])));
const s = foldChat(chat).state, ev = (t) => rec(chat[50]).events.filter((e) => e.t === t);
console.log(JSON.stringify({ build: ENGINE_VERSION, stop: o.auth.gos.map((g) => g.stop || null), springs: o.conditionals.filter((k) => k.kind === 'spring').map((k) => [k.feature, k.success, k.record?.roll]),
    lines: { walkStops: /walk stops/.test(lines), untilHeArrives: /until he arrives/.test(lines), theRoad: /THE ROAD/.test(lines), turnsIn: /TURNS IN, when he reaches/.test(lines) },
    after: { at: s.scene.at, minutes: ev('time.advanced').reduce((n, e) => n + e.d.minutes, 0), feat1: s.features['feat.1'] && [s.features['feat.1'].at, s.features['feat.1'].status], feat2: s.features['feat.2'] ? [s.features['feat.2'].at, s.features['feat.2'].name] : null,
        quest: s.quests['quest.clear_old_crown_catacombs_level_1'].status, coin: ev('coin.changed').reduce((n, e) => n + e.d.delta, 0), rejected: ev('delta.rejected').map((e) => e.d.rule), expired: ev('cmd.expired').map((e) => e.d.seq) } }, null, 1));
