// Folds the archived User20 chat at given messages: place, sections, features, auth of the last outcome.
import fs from 'node:fs'; import path from 'node:path'; import {pathToFileURL} from 'node:url';
const [root, chatPath, ...idx] = process.argv.slice(2);
const {engineAt} = await import(pathToFileURL(path.join(root, 'tools/replay/replay.mjs')).href);
const {host} = await engineAt(root);
const chat = fs.readFileSync(chatPath, 'utf8').trim().split('\n').slice(1).map(JSON.parse);
for (const i of idx.map(Number)) {
  const s = host.foldChat(chat.slice(0, i + 1)).state;
  const dun = Object.values(s.places).filter(p => p.id.startsWith('loc.old_crown')).map(p => `${p.id}<${p.kind}>${p.parent}${p.visited?' v':''}`);
  console.log(JSON.stringify({i, at: s.scene.at, approaching: s.scene.approaching||null, minute: s.clock.minute,
    dun, links: Object.values(s.links||{}).filter(l=>/old_crown/.test(l.a+l.b)).map(l=>`${l.a}<->${l.b}`),
    features: Object.values(s.features||{}).map(f=>`${f.id}@${f.at}:${f.status}:${f.hidden?'hidden':''}:${f.name}`),
    quests: Object.values(s.quests||{}).map(q=>`${q.id}:${q.status}:${q.ready?'ready':''}`),
    auth: s.last?.outcome?.auth ? JSON.stringify(s.last.outcome.auth).slice(0,2500) : null}, null, 1));
}
