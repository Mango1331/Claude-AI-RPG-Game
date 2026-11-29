// U19: from the archived end state (den), does a native #go to Mossback Warrens route (journey resumption)?
import fs from 'node:fs'; import path from 'node:path'; import {pathToFileURL} from 'node:url';
const [root, chatPath] = process.argv.slice(2);
const {engineAt} = await import(pathToFileURL(path.join(root, 'tools/replay/replay.mjs')).href);
const {host, runtime, content} = await engineAt(root);
const {knownRoutes} = await import(pathToFileURL(path.join(root, 'src/v4/known_routes.js')).href);
const chat = fs.readFileSync(chatPath, 'utf8').trim().split('\n').slice(1).map(JSON.parse);
const s = host.foldChat(chat).state;
console.log('routes from den:', JSON.stringify(knownRoutes(s)));
chat.push({name: 'User', is_user: true, is_system: false, send_date: 'x', mes: '#go loc.mossback_warrens', extra: {}});
const r = await runtime.prepareGenerationAsync(chat, content, {type: 'normal', llm: async () => { throw new Error('no llm'); }});
const out = host.foldChat(chat).state.last?.outcome;
console.log('action:', r?.action, '| lines:', JSON.stringify(out?.actions || r?.notice || null).slice(0, 400));
