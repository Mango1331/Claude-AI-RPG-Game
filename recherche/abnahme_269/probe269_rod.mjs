// .269 AP7: M8 re-applied with the archived answer (red) and with the rod reported as equipment:false held by the clerk
// (green), then a synthetic TAKE after M10 (mocked planner). No provider.
import fs from 'node:fs'; import path from 'node:path'; import {pathToFileURL} from 'node:url';
const [root, chatPath, answersPath] = process.argv.slice(2);
const {engineAt} = await import(pathToFileURL(path.join(root, 'tools/replay/replay.mjs')).href);
const {host, runtime, content} = await engineAt(root);
const A = JSON.parse(fs.readFileSync(answersPath, 'utf8')).answers;
for (const variant of ['archived', 'tool_of_clerk', 'tool_here']) {
  const chat = fs.readFileSync(chatPath, 'utf8').trim().split('\n').slice(1).map(JSON.parse).slice(0, 11);
  const raw = JSON.parse(A[8][0].content);
  for (const d of raw.deltas) if (d.type === 'object.new' && /rod/.test(d.name) && variant !== 'archived') { d.equipment = false; if (variant === 'tool_of_clerk') d.holder = 'npc.ashbridge_clerk'; }
  delete chat[8].extra.avereth; runtime.processReplyAny(chat.slice(0, 9), 8, content, {});
  await runtime.runExtraction(chat.slice(0, 9), 8, content, async () => JSON.stringify(raw));
  for (const i of [9, 10]) {                       // later records as archived (fold from stored events)
  }
  chat.push({name: 'User', is_user: true, is_system: false, send_date: 'x', mes: '*i pick up the brass rod from the counter and keep it*', extra: {}});
  const rod = Object.values(host.foldChat(chat.slice(0, 11)).state.objects).find(o => /rod/.test(o.name));
  const plan = JSON.stringify({commands: [{seq: 1, type: 'take', object: rod.id, qty: null, quote: 'i pick up the brass rod from the counter and keep it'}]});
  await runtime.prepareGenerationAsync(chat, content, {type: 'normal', llm: async ({purpose}) => purpose === 'plan' ? plan : null});
  const s = host.foldChat(chat).state, o = s.objects[rod.id];
  console.log(JSON.stringify({variant, use: o.use, profile: o.profile, holder_after_take: o.holder, line: s.last?.outcome?.actions?.[0]?.slice(0, 160)}));
}
