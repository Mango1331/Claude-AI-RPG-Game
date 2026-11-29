// What the engine tells the narrator for a planner answer at a chosen point (no provider: the plan is given).
// node probe20_plan.mjs <engineRoot> <chat.jsonl> <atMessage> <userText> <planJson>
import fs from 'node:fs'; import path from 'node:path'; import {pathToFileURL} from 'node:url';
const [root, chatPath, at, text, plan] = process.argv.slice(2);
const u = (p) => pathToFileURL(path.join(root, p)).href;
const {engineAt} = await import(u('tools/replay/replay.mjs'));
const {host, runtime, content} = await engineAt(root);
const chat = fs.readFileSync(chatPath, 'utf8').trim().split('\n').slice(1).map(JSON.parse).slice(0, Number(at) + 1);
chat.push({name: chat.find(m => m.is_user).name, is_user: true, is_system: false, send_date: 'probe', mes: text, extra: {}});
const llm = async ({purpose}) => { if (purpose !== 'plan') throw new Error('unexpected ' + purpose); return plan; };
await runtime.prepareGenerationAsync(chat, content, {type: 'normal', llm});
const o = host.foldChat(chat).state.last?.outcome || {};
console.log(JSON.stringify({actions: o.actions, extra: o.extra, conditionals: (o.conditionals || []).map(c => c.condition || c.kind), gos: (o.auth?.gos || []).map(g => ({to: g.to, mode: g.mode, stop: g.stop || null})), pulse: o.auth?.pulse}, null, 1));
