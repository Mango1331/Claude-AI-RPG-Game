// U19-R6: after M10 (registration paid), would a TAKE of the brass measuring rod on the counter succeed mechanically?
// Synthetic player message with a mocked planner answer; no narration, no provider.
import fs from 'node:fs'; import path from 'node:path'; import {pathToFileURL} from 'node:url';
const [root, chatPath] = process.argv.slice(2);
const {engineAt} = await import(pathToFileURL(path.join(root, 'tools/replay/replay.mjs')).href);
const {host, runtime, content} = await engineAt(root);
const chat = fs.readFileSync(chatPath, 'utf8').trim().split('\n').slice(1).map(JSON.parse).slice(0, 11);
chat.push({name: 'User', is_user: true, is_system: false, send_date: 'x', mes: '*i pick up the brass rod from the counter and keep it*', extra: {}});
const plan = JSON.stringify({commands: [{seq: 1, type: 'take', object: 'obj.t8.brass_measuring_rod', qty: null, quote: 'i pick up the brass rod from the counter and keep it'}]});
await runtime.prepareGenerationAsync(chat, content, {type: 'normal', llm: async ({purpose}) => purpose === 'plan' ? plan : null});
const s = host.foldChat(chat).state, o = s.objects['obj.t8.brass_measuring_rod'];
console.log(JSON.stringify({actions: s.last?.outcome?.actions, holder: o?.holder, profile: o?.profile && {matk: o.profile.matk, value: o.profile.value_cp}}));
