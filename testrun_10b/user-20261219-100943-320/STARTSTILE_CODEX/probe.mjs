// Exakte Reproduktion siehe CODEX_KREATIVE_STARTSTILE.md. Schreibt nur nach stdout.
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {kits,ENGINE_VERSION} from './adapter.mjs';
import {catalog,json} from './catalog.mjs';
import {comparison,interactions,poolChecks} from './combat.mjs';
import {acquisition,progression,switchTest,bowLogistics} from './growth.mjs';
import {variants,spacing} from './variants.mjs';
import {contentExport,verifyInterface} from './export.mjs';

const read = async name=>JSON.parse(await readFile(new URL(name,import.meta.url),'utf8'));
assert.deepEqual(json(contentExport()),await read('content.json'),'Export und Rezepte unterscheiden sich');
const summary = catalog();
const p1 = process.argv[3] ? await verifyInterface(process.argv[3]) : null;
if (p1) assert.equal(summary.styles.reduce((n,x)=>n+x.pairs,0),p1.pairs);
const report = {
    engine:ENGINE_VERSION,base:kits.base,interface:p1,catalog:summary,
    poolChecks:kits.styles.map(poolChecks),interactions:interactions(),
    comparison:comparison(),variants:variants(),spacing:spacing(),
    acquisition:acquisition(),progression:kits.styles.map(progression),
    weaponSwitch:switchTest(),bow:bowLogistics()
};
if (process.argv[4]==='--verify') {
    assert.deepEqual(json(report),await read('results.json'));
    console.log('OK · Katalog, Schnittstelle, Kampf, Erwerb und Growth reproduziert.');
} else {
    // Kompakte Zeilen pro Versuch.
    console.log(JSON.stringify(report,null,2).replace(/\[\s+("[^"\n]*"|[0-9]+)(,\s+("[^"\n]*"|[0-9]+))*\s+\]/g,
        a=>JSON.stringify(JSON.parse(a))));
}
