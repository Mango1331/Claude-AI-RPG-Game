import fs from 'node:fs'; import path from 'node:path'; import {pathToFileURL} from 'node:url';
const [root, chatPath, upto] = process.argv.slice(2);
const url = (p) => pathToFileURL(path.join(root, p)).href;
const {engineAt} = await import(url('tools/replay/replay.mjs'));
const {host, content} = await engineAt(root);
let chat = fs.readFileSync(chatPath, 'utf8').trim().split('\n').slice(1).map(JSON.parse);
if (upto) chat = chat.slice(0, Number(upto) + 1);
const s = host.foldChat(chat).state;
const D = await import(url('src/v4/dungeon.js'));
const S = await import(url('src/v4/sections.js'));
const F = await import(url('src/v4/features.js'));
const PB = await import(url('src/v4/place_book.js'));
const KR = await import(url('src/v4/known_routes.js'));
const C = await import(url('src/commands.js'));
console.log('=== #map via runCommands ===');
console.log(C.runCommands(s, content, '#map').panels.join('\n'));
const d = D.dungeonOf(s, s.scene.at);
console.log('=== dungeonOf', d, 'trueDungeonOf', D.trueDungeonOf(s, s.scene.at), 'roomLabel', D.roomLabel(s, s.scene.at));
console.log('=== dungeonText (player)', D.dungeonText(s, d), '\n   all:', D.dungeonText(s, d, {all:true}), '\n   guild:', D.dungeonText(s, d, {guild:true}));
for (const p of [s.places[d], ...D.roomsOf(s, d)]) {
  console.log(p.id, 'known', D.roomKnown(s, p.id), 'visited', D.visited(s, p.id), 'pos', JSON.stringify(S.positionOf(s, p.id)),
   'exits', D.exitsFrom(s, p.id).map(e => D.exitText(s, e)).join(' | '),
   'sectionExits', JSON.stringify(S.sectionExits(s, p.id)),
   'features(player)', F.featuresAt(s, p.id).map(F.featureText).join(' ; '), '| all:', F.featuresAt(s, p.id, {hidden:true}).length);
}
for (const n of [1,2]) console.log('level', n, 'trackOf', JSON.stringify(S.trackOf(s.dungeons[d], n)), 'trackLength', S.trackLength(s, d, n), 'sectionsOf', S.sectionsOf(s, d, n));
console.log('sectionStep on:', JSON.stringify(S.sectionStep(s, 'on')), 'back:', JSON.stringify(S.sectionStep(s, 'back')), 'down:', JSON.stringify(S.sectionStep(s, 'down')));
console.log('knownRoutes', KR.knownRoutes(s));
console.log('knownPlaceIds', PB.knownPlaceIds(s));
const x = s.dungeons[d];
console.log('DUNGEON living (trimmed):', JSON.stringify({id:x.id,name:x.name,gate:x.gate,capacity:x.capacity,reset_min:x.reset_min,cycle:x.cycle,cycle_start:x.cycle_start,inside:x.inside,pass:x.pass,ahead:x.ahead,clears:x.clears,parties:x.parties,
  floors: Object.fromEntries(Object.entries(x.floors).map(([n,f])=>[n,{rank:f.rank,sealed:f.sealed,pace:f.pace,spans:f.spans,slots:f.slots}])),
  run: x.run}, null, 1));
