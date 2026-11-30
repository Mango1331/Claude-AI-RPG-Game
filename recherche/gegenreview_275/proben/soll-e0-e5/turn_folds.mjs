// Reviewer probe (read-only): E2 acceptance "the surface folds at most three times per turn (once per changed state)".
// One real turn of User20 (player message 49, reply 50, archived planner and extractor answers) is played offline as the
// host plays it; after each step the projection is read as renderDebug() reads it, and the turn cards are asked for.
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib'; import { pathToFileURL } from 'node:url';
const [root, uArg = '49'] = process.argv.slice(2);
const U = Number(uArg);
const mod = (p) => import(pathToFileURL(path.join(root, p)).href);
const { foldChat, foldStats } = await mod('src/host.js');
const { prepareGenerationAsync, processReplyAny, runExtraction } = await mod('src/v4/runtime.js');
const { createProjection } = await mod('src/ui/projection.js');
const { turnChanges } = await mod('src/ui/model/turn_changes.js');
const { turnPairs } = await mod('src/ui/view/turncard.js');
const { loadProductContent } = await mod('tests/helpers.js');
const content = await loadProductContent();
const FX = JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(root, 'tests/v4/fixtures/user20_270.json.gz'))));
const scripted = (queue) => async ({ purpose }) => { const next = queue.shift(); if (next?.purpose !== purpose) throw new Error(`unexpected ${purpose} call`); return next.content; };

let calls = 0, folded = 0, full = 0;
const fold = (chat, end = chat.length, start = null) => { calls++; if (!start) full++; folded += end - (start?.index ?? 0); return foldChat(chat, end, start); };
const take = () => { const v = { foldCalls: calls, fullFolds: full, messagesFolded: folded }; calls = 0; folded = 0; full = 0; return v; };
const p = createProjection({ fold, verify: true });
const chat = structuredClone(FX.chat.slice(0, U));
const cards = () => p.turns(chat, turnPairs(chat), (b, a, u, r) => turnChanges(b, a, chat[u].extra?.avereth || null, chat[r].extra?.avereth || null, content));
const read = (label) => { p.current(chat); p.current(chat); p.revision(chat); const head = take(); cards(); const card = take(); steps.push({ step: label, head, cards: card }); };
const steps = [];
p.current(chat); cards(); take();
const auth0 = foldStats().calls;
// 1 the player message is sent (no record yet)
const user = structuredClone(FX.chat[U]); delete user.extra.avereth;
chat.push(user); p.invalidate(chat.length - 1); read('player message sent');
// 2 the interceptor books the player turn
const r = await prepareGenerationAsync(chat, content, { type: 'normal', llm: scripted(structuredClone(FX.answers[String(U)] || [])) });
read(`player turn booked (${r.action})`);
// 3 the reply arrives and is taken (world reading pending)
const reply = structuredClone(FX.chat[U + 1]); delete reply.extra.avereth;
chat.push(reply); p.invalidate(chat.length - 1);
const pr = processReplyAny(chat, U + 1, content, {});
read(`reply received (extract: ${!!pr.extract})`);
// 4 the world reading is applied
if (pr.extract) { await runExtraction(chat, U + 1, content, scripted(structuredClone(FX.answers[String(U + 1)] || []))); read('world reading applied'); }
const total = steps.reduce((a, s) => ({ foldCalls: a.foldCalls + s.head.foldCalls + s.cards.foldCalls, fullFolds: a.fullFolds + s.head.fullFolds + s.cards.fullFolds, messagesFolded: a.messagesFolded + s.head.messagesFolded + s.cards.messagesFolded }), { foldCalls: 0, fullFolds: 0, messagesFolded: 0 });
console.log(JSON.stringify({ turn: `${U}/${U + 1}`, messagesBefore: U, steps, uiTotal: total, authoritativePathFoldsCountedByHost: foldStats().calls, sameAsFullFold: p.verify(chat).same, mismatches: p.stats().mismatches.length }, null, 1));
