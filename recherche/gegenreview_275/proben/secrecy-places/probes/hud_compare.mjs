// What the per-reply world HUD (src/hud.js worldRows, unchanged since .270) tells of the same states: run with
// ENGINE=<checkout> to compare .270 and .275. Cases: the sealed end of a level; a hidden bar on the way next to him;
// a place whose Dungeon classification is hidden from him (far away, and where he stands).
import fs from 'node:fs';
import path from 'node:path';
import { gunzipSync } from 'node:zlib';
const ENGINE = process.env.ENGINE;
const imp = (p) => import(path.join(ENGINE, p));
const { foldChat } = await imp('src/host.js');
const { loadProductContent } = await imp('tests/helpers.js');
const content = await loadProductContent();
const HUD = await imp('src/hud.js');
const KR = await imp('src/v4/known_routes.js');
const CAT = await imp('src/v4/catalog.js');
const CMD = await imp('src/commands.js');
let T = null; try { T = await imp('src/v4/travel_options.js'); } catch { /* .270 has none */ }
const FXDIR = process.env.FIXTURES || ENGINE;
const U20 = JSON.parse(gunzipSync(fs.readFileSync(path.join(FXDIR, 'tests/v4/fixtures/user20_270.json.gz')))).chat;
const SC = JSON.parse(gunzipSync(fs.readFileSync(path.join(process.env.SCEN || FXDIR, 'tests/ui/fixtures/scenarios.json.gz')))).scenarios;
const rows = (s, want) => HUD.worldRows(s, content).filter(([k]) => want.includes(k)).map(([k, v]) => `      HUD ${k}: ${v}`).join('\n');
const WANT = ['Location', 'Dungeon level', 'Dungeon', 'Exits', 'Levels', 'Dungeon cycle', 'On the ground', 'Known here'];
const show = (title, s) => {
    console.log(`\n== ${title} (at ${s.scene.at})`);
    console.log(rows(s, WANT));
    console.log('      #go accepted in .270 (knownRoutes):', JSON.stringify(KR.knownRoutes(s, Infinity)));
    if (T) { const t = T.travelOptions(s, content); console.log('      .275 Wege & Ziele:', t.options.map((o) => `${o.label}${o.disabled ? ` [GESPERRT: ${o.disabled}]` : ''}${o.tags.length ? ` {${o.tags.join(',')}}` : ''}`).join(' | ')); }
};
// 1 the sealed end of level 1 (User20 message 40: he has just entered part 4, the Warden stands)
show('U20@40 sealed end of level 1', foldChat(U20, 41).state);
// 2 a hidden bar on the way next to him
{ const s = structuredClone(foldChat(U20, 49).state); const l = Object.values(s.links).find((x) => [x.a, x.b].includes(s.scene.at)); s.features['feat.h'] = { id: 'feat.h', at: l.a, name: 'SECRETBAR portcullis', kind: 'obstacle', hidden: true, status: 'active', trigger: null, history: [] }; l.feature = 'feat.h'; show('U20@48 + a hidden bar on the way to part 3', s); }
// 3 a hidden Dungeon classification: far away, then where he stands
{ const s = structuredClone(foldChat(SC.s01_stadt.chat, 111).state); const id = 'realm.duskreach.the_old_quarry_track_east_of_ashbridge'; s.places[id].dungeon = { real: true, theme: 'SECRETTHEME', rank: { min: 'D', max: 'C' }, levels: {}, control: null, hidden: ['theme', 'rank'], heard: [], guild: [] }; s.places[id].rooms = true; show('s01@110 town + the old quarry track is a true Dungeon he does not know of', s);
  console.log('      planner list entry (.270 catalogPlaces):', JSON.stringify(CAT.catalogPlaces(s).find((p) => p.id === id) || null)); }
{ const s = structuredClone(foldChat(SC.s01_stadt.chat, 91).state); const p = s.places[s.scene.at]; p.dungeon = { real: true, theme: 'SECRETTHEME', rank: { min: 'D', max: 'C' }, levels: {}, control: null, hidden: ['theme', 'rank'], heard: [], guild: [] }; p.rooms = true; show('s01@90 out + the place he stands at is a true Dungeon he does not know of', s);
  console.log('      #map:', CMD.runCommands(s, content, '#map').panels.join(' / ').replace(/\n/g, ' ⏎ ')); }
