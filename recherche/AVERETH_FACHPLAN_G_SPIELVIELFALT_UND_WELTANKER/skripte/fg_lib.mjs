// Fachplan G · gemeinsame Hilfen der Planungsprototypen. Nur lesend; lädt den Hash eines festen .277-Checkouts
// (Produkt cd5a9536), Pfad als Umgebungsvariable AVERETH_277 oder erstes Argument. Keine Produktänderung, kein Netz.
import path from 'node:path';
import { pathToFileURL } from 'node:url';

export const ROOT = process.env.AVERETH_277 || process.argv[2];
if (!ROOT) { console.error('Pfad zum .277-Checkout fehlt (AVERETH_277=…)'); process.exit(2); }
export const engine = (rel) => import(pathToFileURL(path.join(ROOT, 'avereth-engine', rel)).href);

/** hash32 der Engine in Modulo-Lesart (wie PULSE, siehe Forschung G Beleg 01 §5): Zahl in [0, 1). */
export async function hasher() {
    const { hash32 } = await engine('src/util.js');
    const u = (key) => (parseInt(hash32(String(key)), 16) % 1000003) / 1000003;
    return { u, pick: (key, list) => list[Math.floor(u(key) * list.length)] };
}
export const mean = (xs) => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : 0);
export const round = (x, d = 2) => Math.round(x * 10 ** d) / 10 ** d;
