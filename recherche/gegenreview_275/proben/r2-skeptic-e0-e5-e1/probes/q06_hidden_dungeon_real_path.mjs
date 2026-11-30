// F1 through the product's own booking path: the archived User20 reply 12 (he reads the Guild board in Alderwatch) is
// read again by the extractor; its archived answer gets ONE more delta of the extractor contract (content/deltas.json
// "dungeon", how: "hidden" = "true, Alaric does not know") about a hunting site he only knows by report. Nothing else is
// touched: the engine books it (src/v4/world.js dungeonClass), the state is the fold of the chat.
import fs from 'node:fs';
import path from 'node:path';
import { gunzipSync } from 'node:zlib';
const ENGINE = process.env.ENGINE || new URL('../engine/', import.meta.url).pathname;
const imp = (p) => import(path.join(ENGINE, p));
const { foldChat, rec } = await imp('src/host.js');
const { loadProductContent } = await imp('tests/helpers.js');
const { processReplyAny, runExtraction } = await imp('src/v4/runtime.js');
const content = await loadProductContent();
const FX = JSON.parse(gunzipSync(fs.readFileSync(path.join(new URL('../engine/', import.meta.url).pathname, 'tests/v4/fixtures/user20_270.json.gz'))));
const SITE = 'realm.valedorn_crown.the_old_barrow_fields_north_of_the_river';
async function play(extra) {
    const chat = structuredClone(FX.chat.slice(0, 13));
    const answer = JSON.parse(FX.answers['12'][0].content);
    if (extra) answer.deltas.push(extra);
    delete chat[12].extra.avereth;
    const p = processReplyAny(chat, 12, content, {});
    if (!p.extract) throw new Error('no extraction expected?');
    await runExtraction(chat, 12, content, async ({ purpose }) => { if (purpose !== 'extract') throw new Error('unexpected ' + purpose); return JSON.stringify(answer); });
    return { chat, s: foldChat(chat).state };
}
const plain = await play(null);
const hidden = await play({ seq: 2, type: 'dungeon', place: SITE, theme: 'barrow wights under the old mounds', rank_min: 'D', rank_max: 'C', level: null, control: null, how: 'hidden' });
const r = rec(hidden.chat[12]);
console.log('booked by the engine:', JSON.stringify(r.events.filter((e) => e.t === 'place.updated' && e.d.id === SITE)));
console.log('rejected:', JSON.stringify((r.rejected || []).map((x) => x.reason || x)).slice(0, 300));
console.log('state: dungeon =', JSON.stringify(hidden.s.places[SITE].dungeon), '| rooms =', hidden.s.places[SITE].rooms);
const D = await imp('src/v4/dungeon.js');
console.log('what Alaric knows of it by the engine\'s own text (dungeonText):', JSON.stringify(D.dungeonText(hidden.s, SITE)), '| all:', JSON.stringify(D.dungeonText(hidden.s, SITE, { all: true })));
const HUD = await imp('src/hud.js'); const CAT = await imp('src/v4/catalog.js'); const KR = await imp('src/v4/known_routes.js');
for (const [name, x] of [['without the hidden classification', plain.s], ['with it', hidden.s]]) {
    console.log(`\n-- ${name}`);
    console.log('   planner list (catalogPlaces):', JSON.stringify(CAT.catalogPlaces(x).find((p) => p.id === SITE)));
    console.log('   .270 "#go" set (knownRoutes):', JSON.stringify(KR.knownRoutes(x, Infinity)));
    try { const T = await imp('src/v4/travel_options.js'); const o = T.travelOptions(x, content).options.find((y) => y.to === SITE); console.log('   .275 Wege & Ziele card:', JSON.stringify({ label: o.label, sub: o.sub, tags: o.tags, key: o.key, gate: o.gate, group: o.group, more: o.more }), '\n   #go command:', JSON.stringify(T.travelCommands(T.travelById(x, content, SITE)))); } catch (e) { console.log('   (no Wege & Ziele in this build)'); }
}
