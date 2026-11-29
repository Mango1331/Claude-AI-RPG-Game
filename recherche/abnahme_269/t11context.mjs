// .269 check: the narrator block of T11 (M21) on the original save: JOURNEY line, quest memory, corrections, sections.
import fs from 'node:fs'; import path from 'node:path'; import {pathToFileURL} from 'node:url';
const [root, chatPath, answersPath] = process.argv.slice(2); const i = 21;
const {engineAt} = await import(pathToFileURL(path.join(root, 'tools/replay/replay.mjs')).href);
const {host, runtime, content} = await engineAt(root);
const A = JSON.parse(fs.readFileSync(answersPath, 'utf8')).answers;
const chat = fs.readFileSync(chatPath, 'utf8').trim().split('\n').slice(1).map(JSON.parse).slice(0, i + 1);
if (process.env.REEXTRACT_M20) {   // re-apply M20 on this engine first (its correction belongs to the next narration)
  delete chat[20].extra.avereth; runtime.processReplyAny(chat.slice(0, 21), 20, content, {});
  await runtime.runExtraction(chat.slice(0, 21), 20, content, async () => A[20][0].content);
}
delete chat[i].extra.avereth;
const q = structuredClone(A[i]);
const r = await runtime.prepareGenerationAsync(chat, content, {type: 'normal', llm: async () => q.shift().content, settings: {budget: 1400, rulesBudget: 800, recentTurns: 4}});
const text = JSON.stringify(r);
const block = (r.injection || r.prompt || r.context?.text || '');
console.log(Object.keys(r));
const m = /\[AVERETH ENGINE[\s\S]*/.exec(typeof block === 'string' && block ? block : text);
const t = m ? m[0] : text;
for (const key of ['JOURNEY', 'ACTIVE QUEST', 'not an established way', 'Open thread', 'RELEVANT']) { const k = t.indexOf(key); console.log(key, k >= 0 ? t.slice(k, k + 260).replace(/\\n/g, ' | ') : '-'); }
console.log(JSON.stringify(host.rec(chat[i])?.narration?.context?.delivered?.map(x => x.name + ':' + x.tokens) || r.diagnostics || null));
