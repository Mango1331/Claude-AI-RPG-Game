// UI-R3: travel options deep inside a Dungeon (User20 M48, l1_s4), as archived and with a synthetic journey goal.
// node probe_ui1_inside.mjs <prototype engine root> testrun_10b/user-20261129-173129-270/originals/chat.jsonl
import fs from 'node:fs'; import path from 'node:path'; import {pathToFileURL} from 'node:url';
const [root, chatPath] = process.argv.slice(2);
const u = (p) => pathToFileURL(path.join(root, p)).href;
const {engineAt} = await import(u('tools/replay/replay.mjs'));
const {host, content} = await engineAt(root);
const {travelOptions} = await import(u('src/v4/travel_options.js'));
const chat = fs.readFileSync(chatPath, 'utf8').trim().split('\n').slice(1).map(JSON.parse);
const s = host.foldChat(chat.slice(0, 49)).state;
const show = (t, st) => console.log(t, JSON.stringify(travelOptions(st, content).groups.map(g => [g.key, g.options.map(o => o.label)])));
show('M48 wie archiviert:', s);
const t = structuredClone(s); t.scene.approaching = 'loc.alderwatch'; t.scene.approaching_at = 'realm.valedorn_crown';
show('mit approaching (synthetisch):', t);
