// Gemeinsamer Einstieg der Proben: Pfad zum Produkt-Checkout (avereth-engine) aus AVERETH_ENGINE.
// Beispiel: AVERETH_ENGINE=/pfad/zum/checkout/avereth-engine node probe_share.mjs
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { pathToFileURL } from 'node:url';
import path from 'node:path';

export const ENGINE = process.env.AVERETH_ENGINE;
if (!ENGINE || !fs.existsSync(path.join(ENGINE, 'src', 'host.js'))) {
    console.error('AVERETH_ENGINE muss auf das Verzeichnis avereth-engine eines Checkouts von 646f13ad zeigen.');
    process.exit(2);
}
export const mod = (rel) => import(pathToFileURL(path.join(ENGINE, rel)).href);
/** Der Originalchat von User22 (.277), wie ihn die Produkttests verwenden. */
export function user22() {
    return gunzipSync(fs.readFileSync(path.join(ENGINE, 'tests/v4/fixtures/user22_277.jsonl.gz'))).toString()
        .split('\n').filter(Boolean).slice(1).map((l) => JSON.parse(l));
}
