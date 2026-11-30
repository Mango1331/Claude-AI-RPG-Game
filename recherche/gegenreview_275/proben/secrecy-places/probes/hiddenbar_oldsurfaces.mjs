// A hidden bar (an obstacle he has not found, standing in a known way): the older player surfaces that are unchanged
// since .270 (world HUD "Exits", #map) against the new ones (.275: Wege & Ziele, Karte).
import fs from 'node:fs';
import path from 'node:path';
import { gunzipSync } from 'node:zlib';
const ENGINE = process.env.ENGINE;
const imp = (p) => import(path.join(ENGINE, p));
const { foldChat } = await imp('src/host.js');
const { loadProductContent } = await imp('tests/helpers.js');
const content = await loadProductContent();
const HUD = await imp('src/hud.js');
const CMD = await imp('src/commands.js');
const U20 = JSON.parse(gunzipSync(fs.readFileSync(path.join(process.env.FIXTURES, 'tests/v4/fixtures/user20_270.json.gz')))).chat;
const s = structuredClone(foldChat(U20, 49).state);
const l = Object.values(s.links).find((x) => [x.a, x.b].includes(s.scene.at));
s.features['feat.h'] = { id: 'feat.h', at: l.a, name: 'SECRETBAR portcullis', kind: 'obstacle', hidden: true, status: 'active', trigger: null, history: [] };
l.feature = 'feat.h';
console.log('HUD Exits :', HUD.worldRows(s, content).find(([k]) => k === 'Exits')?.[1]);
console.log('#map      :', CMD.runCommands(s, content, '#map').panels.join('\n').split('\n').filter((x) => /SECRETBAR/.test(x)).join(' / ') || '(no mention)');
try {
    const T = await imp('src/v4/travel_options.js'); const M = await imp('src/ui/model/dungeon_map.js'); const MS = await imp('src/ui/view/dungeon_map_svg.js');
    console.log('Wege&Ziele:', T.travelOptions(s, content).options.map((o) => `${o.label}${o.disabled ? ` [GESPERRT: ${o.disabled}]` : ''}`).join(' | '));
    console.log('Karte     : SECRETBAR in the markup:', /SECRETBAR/.test(MS.dungeonMapHtml(M.dungeonMapModel(s, content))));
} catch { console.log('(no Wege & Ziele, no Karte in this build)'); }
