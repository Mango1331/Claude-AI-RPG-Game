import { pathToFileURL } from 'node:url';
import path from 'node:path';
const ENGINE = process.env.AVERETH_ENGINE;
if (!ENGINE) { console.error('AVERETH_ENGINE muss auf das Verzeichnis avereth-engine eines Checkouts von eddeb001 zeigen.'); process.exit(2); }
export const P = ENGINE;
export const imp = (rel) => import(pathToFileURL(path.join(P, rel)).href);
