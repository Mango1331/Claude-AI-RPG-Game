// growth274 mapSameRooms: does the smoke's room regex find any room in mapText at s01_stadt 61? (vacuity check)
import fs from 'node:fs'; import path from 'node:path'; import { gunzipSync } from 'node:zlib';
const E = path.resolve(process.argv[2]); const imp = (p) => import(path.join(E, p));
const { loadProductContent } = await imp('tests/helpers.js'); const { foldChat } = await imp('src/host.js');
const { mapText, dungeonOf } = await imp('src/v4/dungeon.js');
const { dungeonMapModel } = await imp('src/ui/model/dungeon_map.js'); const { dungeonMapHtml } = await imp('src/ui/view/dungeon_map_svg.js');
const content = await loadProductContent();
const SC = JSON.parse(gunzipSync(fs.readFileSync(path.join(E, 'tests/ui/fixtures/scenarios.json.gz')))).scenarios;
const s = foldChat(structuredClone(SC.s01_stadt.chat.slice(0, 61))).state;
const text = mapText(s, dungeonOf(s, s.scene.at));
const rooms = [...text.matchAll(/^- (.+?)(?: \(seen, not entered\))?(?::|$)/gm)].map((x) => x[1]);
const html = dungeonMapHtml(dungeonMapModel(s, content));
const nodes = [...html.matchAll(/class="av-map-node[^"]*"[^>]*>[\s\S]*?<title>([^<]*)<\/title>/g)].map((m) => m[1].split(' (')[0].split(' · ')[0]);
console.log('mapText:\n' + text.slice(0, 900));
console.log('rooms by the smoke regex:', rooms.length, JSON.stringify(rooms));
console.log('nodes:', nodes.length, JSON.stringify(nodes));
console.log('every room a node:', rooms.every((r) => nodes.includes(r)));
