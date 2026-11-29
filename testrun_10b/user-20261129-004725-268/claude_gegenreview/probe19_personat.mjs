// U19 M16: re-apply the archived X answer with person.new.at corrected (nested {new:{name,kind,parent}} or null).
// node probe19_personat.mjs <engineRoot> <chat.jsonl> <answers.json> <variant: original|nested|null>
import fs from 'node:fs'; import path from 'node:path'; import {pathToFileURL} from 'node:url';
const [root, chatPath, answersPath, variant] = process.argv.slice(2); const i = 16;
const {engineAt} = await import(pathToFileURL(path.join(root, 'tools/replay/replay.mjs')).href);
const {host, runtime, content} = await engineAt(root);
const chat = fs.readFileSync(chatPath, 'utf8').trim().split('\n').slice(1).map(JSON.parse).slice(0, i + 1);
const raw = JSON.parse(JSON.parse(fs.readFileSync(answersPath, 'utf8')).answers[i][0].content);
for (const d of raw.deltas) if (d.type === 'person.new') {
    if (variant === 'nested') d.at = {new: {name: d.at.new, kind: d.at.kind, parent: d.at.parent}};
    if (variant === 'null') d.at = null;
}
delete chat[i].extra.avereth;
runtime.processReplyAny(chat, i, content, {});
const calls = [];
await runtime.runExtraction(chat, i, content, async ({purpose}) => { calls.push(purpose); return JSON.stringify(raw); });
const ev = host.rec(chat[i]).events, st = host.foldChat(chat).state;
console.log(JSON.stringify({variant, calls, at: st.scene.at, present: st.scene.present,
  persons: ev.filter(e => e.t === 'entity.created').map(e => e.d.entity.id),
  threads: Object.values(st.threads || {}).map(t => `${t.id}: ${t.text.slice(0, 60)} who=${t.who}`),
  facts: ev.filter(e => e.t === 'fact.asserted').map(e => `${e.d.fact.s} ${e.d.fact.p}`),
  aware: st.scene.awareness, rejected: ev.filter(e => e.t === 'delta.rejected').map(e => `${e.d.item.type}:${e.d.rule}`),
  pulse: ev.filter(e => e.t === 'pulse.outcome').map(e => e.d.persisted)}, null, 1));
