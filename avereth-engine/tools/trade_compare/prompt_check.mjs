// Handel Stufe 3 (Auftrag 15, Abschluss): die Produktanfrage des Planners gegen den gemessenen Arm S3P, ohne Modellaufruf.
// Für jeden der 151 Sätze des Vergleichs (out/trade_compare/material.json) baut die Engine dieses Standes ihre Planner-
// anfrage auf demselben Präfix (Trockenlauf, keine Antwort), und sie wird mit der Anfrage verglichen, die S3P gesendet hat
// (stage3System/stage3User aus der A0-Anfrage, BOOK mit Personen-IDs). Gleich heißt: das Produkt fragt das Modell genau so,
// wie es gemessen wurde. Abweichungen werden mit Stelle gemeldet, nicht verdeckt.
//   node tools/trade_compare/prompt_check.mjs [--show N]
import path from 'node:path';
import { OUT, prefixOf, readJson, writeJson, bookText } from './lib.mjs';
import { stage3System, stage3User } from './stage3.mjs';
import { a0Request } from './material.mjs';

const show = Number(process.argv[process.argv.indexOf('--show') + 1]) || 3;
const material = readJson(path.join(OUT, 'material.json'));
const systems = readJson(path.join(OUT, 'systems.json'));

function firstDiff(a, b) {
    let i = 0;
    while (i < a.length && i < b.length && a[i] === b[i]) i++;
    if (i === a.length && i === b.length) return null;
    return { at: i, product: a.slice(Math.max(0, i - 80), i + 160), measured: b.slice(Math.max(0, i - 80), i + 160) };
}

const rows = [];
for (const e of material) {
    if (e.error) { rows.push({ id: e.id, skipped: e.error }); continue; }
    const measured = [
        stage3System(systems[e.system], { partner: true }).system,
        stage3User(e.user, bookText(e.book, { ids: true })),
        ...(e.extra || []).map((m) => m.content),
    ];
    const { req } = await a0Request(prefixOf(e.run, e.index), e.text);
    const product = req ? req.messages.map((m) => m.content) : [];
    const parts = ['system', 'user', ...(e.extra || []).map((_, i) => `extra${i}`)];
    const diffs = [];
    if (product.length !== measured.length) diffs.push({ part: 'messages', product: product.length, measured: measured.length });
    for (let i = 0; i < Math.min(product.length, measured.length); i++) {
        const d = firstDiff(product[i], measured[i]);
        if (d) diffs.push({ part: parts[i], ...d });
    }
    rows.push({ id: e.id, equal: !diffs.length, diffs });
    process.stdout.write(diffs.length ? 'x' : '.');
}
console.log();
const equal = rows.filter((r) => r.equal).length;
const bad = rows.filter((r) => r.diffs?.length);
console.log(`gleich ${equal}/${rows.length}; abweichend ${bad.length}; übersprungen ${rows.filter((r) => r.skipped).length}`);
const parts = {};
for (const r of bad) for (const d of r.diffs) parts[d.part] = (parts[d.part] || 0) + 1;
console.log('abweichende Teile', parts);
for (const r of bad.slice(0, show)) console.log(JSON.stringify(r, null, 1).slice(0, 2500));
writeJson(path.join(OUT, 'prompt_check.json'), { equal, total: rows.length, rows });
