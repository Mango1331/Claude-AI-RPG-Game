// Gemeinsamer Einstieg der Proben: Pfad zum Produkt-Checkout (avereth-engine) aus AVERETH_ENGINE.
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';
import path from 'node:path';
export const ENGINE = process.env.AVERETH_ENGINE;
if (!ENGINE || !fs.existsSync(path.join(ENGINE, 'src', 'host.js'))) {
    console.error('AVERETH_ENGINE muss auf das Verzeichnis avereth-engine eines Checkouts von eddeb001 zeigen.');
    process.exit(2);
}
export const mod = (rel) => import(pathToFileURL(path.join(ENGINE, rel)).href);
