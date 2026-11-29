// .269 check: re-apply the archived M18 X answer on the original prefix; is the T9 standpoint taken over now?
import fs from 'node:fs'; import path from 'node:path'; import {pathToFileURL} from 'node:url';
const [root, chatPath, answersPath] = process.argv.slice(2); const i = 18;
const {engineAt} = await import(pathToFileURL(path.join(root, 'tools/replay/replay.mjs')).href);
const {host, runtime, content} = await engineAt(root);
const chat = fs.readFileSync(chatPath, 'utf8').trim().split('\n').slice(1).map(JSON.parse).slice(0, i + 1);
const A = JSON.parse(fs.readFileSync(answersPath, 'utf8')).answers;
delete chat[i].extra.avereth;
runtime.processReplyAny(chat, i, content, {});
await runtime.runExtraction(chat, i, content, async () => A[i][0].content);
const ev = host.rec(chat[i]).events;
console.log(JSON.stringify({focus: ev.filter(e => e.t === 'scene.focus').map(e => e.d.text), moved: ev.filter(e => e.t === 'scene.moved').length,
  rejected: ev.filter(e => e.t === 'delta.rejected').map(e => e.d.rule), at: host.foldChat(chat).state.scene.at}));
