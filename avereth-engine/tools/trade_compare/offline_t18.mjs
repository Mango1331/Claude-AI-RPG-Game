// Auftrag 15 (Stufe 3 erneut): Offline-Rot/Grün des einen Fehlbindungsfalls T18 ("I buy the Fine Warded Robes from the smith's boy").
// Rot: die aufgezeichnete Antwort des ersten Laufs (ohne Gegenüber) bucht Harrows Zeile. Grün: mit with = Schmiedejunge lehnt Z1 ab;
// mit with = Harrow oder ohne Gegenüber bucht dieselbe Zeile weiter. Keine Modellaufrufe.
import fs from 'node:fs';
import path from 'node:path';
import { OUT, prefixOf, stateOf, readJson } from './lib.mjs';
import { consentOf, contractErrors } from './stage3.mjs';
import { classify } from './evaluate.mjs';

const HERE = path.dirname(new URL(import.meta.url).pathname);
const e = readJson(path.join(OUT, 'material.json')).find((x) => x.id === 'T18');
const spec = readJson(path.join(HERE, 'annotations.json')).items.T18;
const s = stateOf(prefixOf(e.run, e.index));
const recorded = fs.readFileSync(path.join(OUT, 'v1_results.jsonl'), 'utf8').trim().split('\n').map((l) => JSON.parse(l)).findLast((r) => r.id === 'T18' && r.arm === 'S3').commands;
const trade = (w) => [{ ...recorded[0], ...(w === undefined ? {} : { with: w }) }];
const cases = [
    ['aufgezeichnet (ohne with)', recorded, 'P'],
    ['with = Schmiedejunge', trade('npc.npcharrow_boy'), 'K'],
    ['with = Harrow', trade('npc.harrow'), 'P'],
    ['with = null', trade(null), 'P'],
];
let bad = 0;
for (const [name, cmds, want] of cases) {
    const got = consentOf(s, e, cmds);
    const cls = classify(spec, got);
    const errs = contractErrors(cmds, e.book, e.present);
    const ok = cls === want;
    if (!ok) bad++;
    console.log(`${ok ? 'ok ' : 'BAD'} ${name}: ${cls} (Soll ${want}) · book ${JSON.stringify(got.book.map((b) => b.ref))} · refuse ${JSON.stringify(got.refuse)} · Vertragsfehler ${errs.length}`);
}
// the repair rule: an id that is not present is a contract error
console.log('with = npc.brann →', contractErrors(trade('npc.brann'), e.book, e.present));
process.exitCode = bad ? 1 : 0;
