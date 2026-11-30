// The mechanical stop (GPR2, R3): does a reply that reports the stop room and THEN a place beyond it move him past the
// stop? User20 M48–M50, the trap in part 2 catches him (.275: forced failure; .270: its stop at the avoided trap).
// Usage: node probe_stop_bypass.mjs <engine dir>   (read only: modules are only imported)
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
const S3 = 'loc.old_crown_catacombs.l1_s3', S2 = 'loc.old_crown_catacombs.l1_s2', S1 = 'loc.old_crown_catacombs.l1_s1', HALL = 'loc.alderwatch.guild_hall', TOWN = 'loc.alderwatch';
const fail = !ENGINE_VERSION.endsWith('.270');
const was = { ...content.rules.checks.difficulty_scores };
async function run(name, arrivals, expected) {
    if (fail) content.rules.checks.difficulty_scores.moderate = 1e9;
    try {
        const chat = structuredClone(FX.chat.slice(0, 51));
        delete chat[49].extra.avereth;
        await prepareGenerationAsync(chat, content, { type: 'normal', llm: scripted(structuredClone(FX.answers['49'])) });
        const o = rec(chat[49]).events.findLast((e) => e.t === 'outcome.recorded').d.outcome;
        delete chat[50].extra.avereth;
        processReplyAny(chat, 50, content, {});
        await runExtraction(chat, 50, content, scripted([{ purpose: 'extract', content: JSON.stringify({ scene: 'here', expected, deltas: arrivals.map((at, n) => ({ seq: n + 1, type: 'arrive', at, with: null, forced_by: null })), memory: null }) }]));
        const s = foldChat(chat).state, ev = (t) => rec(chat[50]).events.filter((e) => e.t === t);
        console.log(`${ENGINE_VERSION} ${name}: stop=${o.auth.gos.map((g) => g.stop?.split('.').at(-1) || '-').join('/')} trap ${o.conditionals.filter((k) => k.kind === 'spring').map((k) => k.success ? 'avoided' : 'catches him').join()} | reported ${arrivals.map((a) => a.split('.').at(-1)).join(' > ')} | booked moves ${ev('scene.moved').map((e) => e.d.at).filter(Boolean).map((a) => a.split('.').at(-1)).join(' > ')} | FINAL ${s.scene.at.split('.').at(-1)} | rejected ${ev('delta.rejected').map((e) => e.d.rule).join(',') || '-'} | quest ${s.quests['quest.clear_old_crown_catacombs_level_1'].status} coin ${ev('coin.changed').reduce((n, e) => n + e.d.delta, 0)}`);
    } finally { Object.assign(content.rules.checks.difficulty_scores, was); }
}
const exp2 = { 1: { arrived: true, at: S3, with: null }, 2: { arrived: true, at: HALL, with: null }, 3: { handled_by: null } };
await run('A part 3, then the hall            ', [S3, HALL], exp2);
await run('B part 3, part 2 (stop), the hall  ', [S3, S2, HALL], exp2);
await run('C part 3, the town, the hall       ', [S3, TOWN, HALL], exp2);
await run('D part 3, part 2, part 1           ', [S3, S2, S1], { 1: { arrived: true, at: S3, with: null }, 2: { arrived: false, at: null, with: null }, 3: { handled_by: null } });
