import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import path from 'node:path';
const ENGINE = process.env.ENGINE || new URL('../engine/', import.meta.url).pathname;
const { foldChat } = await import(path.join(ENGINE, 'src/host.js'));
const { travelSituation } = await import(path.join(ENGINE, 'src/v4/travel_options.js'));
const SC = JSON.parse(gunzipSync(fs.readFileSync(path.join(ENGINE, 'tests/ui/fixtures/scenarios.json.gz')))).scenarios;
for (const [k, v] of Object.entries(SC)) {
    const s = foldChat(v.chat).state;
    console.log(k, 'source', v.source, 'index', v.index, 'msgs', v.chat.length, 'at', s.scene?.at, s.scene?.place, 'sit', s.scene?.at && s.places?.[s.scene.at] ? travelSituation(s).kind : '-',
        'features', Object.values(s.features || {}).map(f => `${f.id}@${f.at}:${f.kind}:${f.hidden ? 'H' : 'v'}:${f.status}`).join(','), 'links', Object.keys(s.links || {}).length, 'hiddenlinks', Object.values(s.links || {}).filter(l => l.hidden).length,
        'encounter', !!s.encounter, 'dungeons', Object.keys(s.dungeons || {}).join(','));
}
