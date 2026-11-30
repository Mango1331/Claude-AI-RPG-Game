// Compare two probe output files block by block (ignoring the card, which .270 does not have, and the ENGINE line).
import fs from 'node:fs';
const parse = (f) => Object.fromEntries(fs.readFileSync(f, 'utf8').split(/\n== /).slice(1).map((b) => { const nl = b.indexOf('\n'); let j = null; try { j = JSON.parse(b.slice(nl + 1)); } catch { /* */ } return [b.slice(0, nl), j]; }));
const A = parse(process.argv[2]), B = parse(process.argv[3]);
let same = 0;
for (const [label, b] of Object.entries(B)) {
    const a = A[label];
    if (!a || !b) { console.log(`?? ${label}`); continue; }
    const strip = (x) => { const y = structuredClone(x); delete y.card; if (y.extra) delete y.extra.res; return y; };
    const sa = strip(a), sb = strip(b);
    const keys = [...new Set([...Object.keys(sa), ...Object.keys(sb)])].filter((k) => JSON.stringify(sa[k]) !== JSON.stringify(sb[k]));
    if (!keys.length) { same++; console.log(`== ${label}: same`); continue; }
    console.log(`!! ${label}: differs in ${keys.join(', ')}`);
    for (const k of keys) console.log(`     ${k}\n        A: ${JSON.stringify(sa[k]).slice(0, 600)}\n        B: ${JSON.stringify(sb[k]).slice(0, 600)}`);
}
console.log(`same ${same} of ${Object.keys(B).length}`);
