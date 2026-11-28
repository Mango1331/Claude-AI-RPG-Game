// Prints the M37 TURNS IN line of the replay (needs U18_FIX=1 and the analysis diff for the variant).
// node settlement_line266.mjs <engineRoot> <chat.jsonl> <answers.json>
import fs from 'node:fs'; import path from 'node:path'; import {pathToFileURL} from 'node:url';
const [root, chatPath, answersPath] = process.argv.slice(2); const i = 37;
const {engineAt} = await import(pathToFileURL(path.join(root, 'tools/replay/replay.mjs')).href);
const {host, runtime, content} = await engineAt(root);
const chat = fs.readFileSync(chatPath, 'utf8').trim().split('\n').slice(1).map(JSON.parse).slice(0, i + 1);
const queue = structuredClone(JSON.parse(fs.readFileSync(answersPath, 'utf8')).answers[i]);
delete chat[i].extra.avereth;
await runtime.prepareGenerationAsync(chat, content, {type: 'normal', llm: async () => queue.shift().content});
console.log(host.foldChat(chat).state.last.outcome.actions.join('\n'));
