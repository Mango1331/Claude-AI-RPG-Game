// Forschung G · gemeinsame Hilfen der Offline-Prototypen. Nur lesend; lädt Funktionen und Inhalte eines festen .276-
// Checkouts (d2a4ba58), dessen Pfad als Umgebungsvariable AVERETH_276 oder erstes Argument übergeben wird:
//   AVERETH_276=/pfad/zum/checkout node skripte/g06_unikat_caps.mjs
// Keine Produktänderung, kein Netz, keine Modellaufrufe. Alle Zufallsentscheidungen sind Hashes (wie die Engine).
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

export const ROOT = process.env.AVERETH_276 || process.argv[2];
if (!ROOT) {
    console.error('Pfad zum .276-Checkout fehlt (AVERETH_276=… oder erstes Argument).');
    process.exit(2);
}
const ENGINE = path.join(ROOT, 'avereth-engine');
export const engine = (rel) => import(pathToFileURL(path.join(ENGINE, rel)).href);

export async function content() {
    const { loadContentPack } = await engine('src/content.js');
    return loadContentPack(async (name) => JSON.parse(await readFile(path.join(ENGINE, 'content', name), 'utf8')));
}

export async function versionOf() {
    const pkg = JSON.parse(await readFile(path.join(ENGINE, 'package.json'), 'utf8'));
    return pkg.version;
}

/**
 * Hash der Engine (util.js hash32, FNV-1a) als Zahl in [0, 1). Methodischer Befund (siehe Bericht §Prototypen): Bei
 * Schlüsseln, die sich nur in den letzten Zeichen unterscheiden („…|q|17“), korrelieren die hohen Bits von FNV-1a
 * stark (mittlerer Nachbarabstand 0,04 statt 0,33). Die Engine liest ihre Würfe deshalb per Modulo (PULSE: % 10000)
 * oder mit festem Suffix nach der variablen Stelle. Dieser Prototyp nutzt dieselbe Modulo-Lesart.
 */
export async function hasher() {
    const { hash32 } = await engine('src/util.js');
    const u = (key) => (parseInt(hash32(String(key)), 16) % 1000003) / 1000003;
    return { u, hash32, pick: (key, list) => list[Math.floor(u(key) * list.length)] };
}

export const pct = (x, d = 1) => `${(100 * x).toFixed(d)} %`;
export const round = (x, d = 2) => Math.round(x * 10 ** d) / 10 ** d;
export function quantile(xs, q) {
    const s = [...xs].sort((a, b) => a - b);
    return s.length ? s[Math.min(s.length - 1, Math.floor(q * s.length))] : null;
}
export const mean = (xs) => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : 0);
