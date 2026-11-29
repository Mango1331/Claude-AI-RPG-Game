// UI-01 prototype on the User20 return: the turn card of M50 and the travel options from the stop (M50) and from M48.
import fs from 'node:fs'; import path from 'node:path'; import {pathToFileURL} from 'node:url';
const [root, chatPath] = process.argv.slice(2);
const u = (p) => pathToFileURL(path.join(root, p)).href;
const {engineAt} = await import(u('tools/replay/replay.mjs'));
const {host, content} = await engineAt(root);
const {turnChanges} = await import(u('src/ui01/turncard.js'));
const {travelOptions} = await import(u('src/v4/travel_options.js'));
const chat = fs.readFileSync(chatPath, 'utf8').trim().split('\n').slice(1).map(JSON.parse);
console.log('M50 card', JSON.stringify(turnChanges(chat, 50, content)));
for (const i of [48, 50]) {
  const s = host.foldChat(chat.slice(0, i + 1)).state;
  const o = travelOptions(s, content);
  console.log('options after M' + i, s.scene.at, JSON.stringify(o.groups.map(g => [g.key, g.options.map(x => `${x.label}${x.disabled ? ' (gesperrt)' : ''}`)])));
}
