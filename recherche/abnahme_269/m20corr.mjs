// .269 check: re-apply the archived M20 X answer; corrections for the next narration and the detour state after M20.
import fs from 'node:fs'; import path from 'node:path'; import {pathToFileURL} from 'node:url';
const [root, chatPath, answersPath] = process.argv.slice(2); const i = 20;
const {engineAt} = await import(pathToFileURL(path.join(root, 'tools/replay/replay.mjs')).href);
const {host, runtime, content} = await engineAt(root);
const {approachingHere} = await import(pathToFileURL(path.join(root, 'src/v4/domain.js')).href);
const {thresholdSlot} = await import(pathToFileURL(path.join(root, 'src/v4/living.js')).href);
const chat = fs.readFileSync(chatPath, 'utf8').trim().split('\n').slice(1).map(JSON.parse).slice(0, i + 1);
const A = JSON.parse(fs.readFileSync(answersPath, 'utf8')).answers;
delete chat[i].extra.avereth;
runtime.processReplyAny(chat, i, content, {});
await runtime.runExtraction(chat, i, content, async () => A[i][0].content);
const r = host.rec(chat[i]); const s = host.foldChat(chat).state;
console.log(JSON.stringify({corrections: r.corrections, rejected: r.events.filter(e => e.t === 'delta.rejected').map(e => e.d.rule),
  at: s.scene.at, approaching: s.scene.approaching, approaching_at: s.scene.approaching_at, here: approachingHere(s), threshold: thresholdSlot(s)?.ref || null}, null, 1));
