// Specialize the product's foot slot BEFORE its graph caches edge minutes. This keeps
// Dijkstra, rounding, saved steps and even a second reversal on the same clock.
// No edits to the checkout, global loader hooks or mutations of product exports.
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {atlasPlaces, parentOf} from '../../../src/v4/geography.js';

// The guard (GPT-Gegenreview ASL-07): the SHA-256 of routes.js as of A0 .314 (reviewed against .311: only the eight way
// labels translated, speeds, exposure and graph unchanged). A changed file stops the adapter until it has been reviewed against the new text: the anchors below must each be
// there once, and a reference route (travel/lab.test.mjs) must keep its minutes. The hash is never swapped blindly.
const url = new URL('../../../src/v4/routes.js', import.meta.url);
const source = readFileSync(url, 'utf8').replaceAll('\r\n', '\n');
if (createHash('sha256').update(source).digest('hex') !==
    'a6772efe32b535ed77f2abe3d677968d5900ab2e0f0bb64cd67121927a2ae185')
    throw Error('Review the lab adapter against changed routes.js (expected the .314 text; check the anchors and the reference route)');
for (const anchor of ['const scales=', 'const graph=new Map();', "if(!route && mode!=='foot')"])
    if (source.split(anchor).length !== 2) throw Error(`routes.js: the adapter's anchor ${anchor} is not there exactly once`);

const body = source.replaceAll("from './", "from '" + new URL('.', url).href)
    .replaceAll('export ', '')
    .replace('const scales=', 'export function create({speeds, walking, canWalk, links}) {\nconst scales=')
    .replace('const graph=new Map();', `
        for (const [type, row] of Object.entries(ways)) row.foot = speeds[type];
        scales.town.kph = walking.town;
        scales.wild.kph = walking.wild;
        const graph=new Map();
        // Explicit directed lab links, no invented geometry or map indices.
        for (const {from,to,km,type} of links) {
            ways[type] = {foot:speeds[type], exposure:1};
            if (!graph.has(from)) graph.set(from, []);
            graph.get(from).push({from,to,km,type,kind:'fixture',minutes:duration(type,km,'foot')});
        }`)
    .replace("if(!route && mode!=='foot')", "if(!route && !canWalk)");
const moduleText = body + '\nreturn {travelPlan, passageAt};\n}';
export const {create} = await import('data:text/javascript;base64,' + Buffer.from(moduleText).toString('base64'));

// Synthetic knowledge, not a fold or a route authorization. No hidden stops
// are added when known is specified. Ward/service addresses need their town.
export function fixtureState(from, to, known) {
    const ids = known ?? [...atlasPlaces.values()].filter(p => p.kind === 'settlement').map(p => p.id);
    const places = Object.create(null);
    for (const id of new Set([...ids, from, to])) {
        const p = atlasPlaces.get(id);
        if (!p) throw Error('Unknown Atlas id ' + id);
        const town = parentOf(p, 'settlement');
        places[id] = {id, atlas:id, name:p.name, kind:p.kind, realm:p.realm, known:'reported',
            parent:town && town !== p ? town.id : p.realm};
        if (town && town !== p && !places[town.id])
            places[town.id] = {...town, atlas:town.id, known:'reported', parent:town.realm};
    }
    return {places, scene:{at:from}};
}
