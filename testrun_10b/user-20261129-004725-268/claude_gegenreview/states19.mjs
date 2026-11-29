// Folds the archived User19 chat after each message and prints location, approach target, journey, clock and threads.
import fs from 'node:fs'; import path from 'node:path'; import {pathToFileURL} from 'node:url';
const [root, chatPath] = process.argv.slice(2);
const {engineAt} = await import(pathToFileURL(path.join(root, 'tools/replay/replay.mjs')).href);
const {host} = await engineAt(root);
const chat = fs.readFileSync(chatPath, 'utf8').trim().split('\n').slice(1).map(JSON.parse);
for (const i of [14, 16, 18, 20, 22]) {
  const s = host.foldChat(chat.slice(0, i + 1)).state;
  console.log(JSON.stringify({i, at: s.scene.at, approaching: s.scene.approaching || null, focus: s.scene.focus || null,
    journey: s.journey ? {to: s.journey.to, from: s.journey.from} : null, minute: s.clock.minute, present: s.scene.present,
    threads: Object.values(s.threads || {}).map(t => t.id + ':' + t.kind + ':' + t.text.slice(0, 50)),
    features: Object.keys(s.features || {}), mossback: s.places['loc.mossback_warrens'] ? {parent: s.places['loc.mossback_warrens'].parent, kind: s.places['loc.mossback_warrens'].kind} : null,
    links: Object.values(s.links || {}).filter(l => /mossback|fork|den/.test(l.a + l.b)).map(l => l.a + '<->' + l.b)}));
}
