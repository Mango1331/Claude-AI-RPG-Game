// R4: what Alaric carries (inventory, equipment) at chosen messages, and objects lying at his place.
import fs from 'node:fs'; import path from 'node:path'; import {pathToFileURL} from 'node:url';
const [root, chatPath, ...idx] = process.argv.slice(2);
const {engineAt} = await import(pathToFileURL(path.join(root, 'tools/replay/replay.mjs')).href);
const {host} = await engineAt(root);
const chat = fs.readFileSync(chatPath, 'utf8').trim().split('\n').slice(1).map(JSON.parse);
for (const i of idx.map(Number)) {
  const s = host.foldChat(chat.slice(0, i + 1)).state, sh = s.entities.pc.sheet;
  console.log(i, JSON.stringify({inv: sh.inventory, eq: sh.equipment, coin: sh.coin_cp, here: Object.values(s.objects || {}).filter(o => o.at === s.scene.at).map(o => o.id + ':' + o.name)}));
}
