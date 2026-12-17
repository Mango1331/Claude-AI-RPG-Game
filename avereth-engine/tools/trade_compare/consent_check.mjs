// Handel Stufe 3 (Auftrag 15, Abschluss): die Zustimmung des Produkts (src/v4/consent.js) gegen die gemessene Auswertung des
// Arms S3P (tools/trade_compare/stage3.mjs consentOf), ohne Modellaufruf. Für jeden der 151 Sätze liest das Produkt die
// aufgezeichnete S3P-Antwort auf dem Zustand vor dem Satz und entscheidet je trade-Befehl buchen, Preisschild, ablehnen,
// Anfrage oder ungültig, je Gabe (pay ohne for) sofort buchen oder Karte. Gleich heißt: das Produkt hätte im Vergleich
// dieselben Urteile gefällt. Abweichungen stehen einzeln da.
//   node tools/trade_compare/consent_check.mjs
import fs from 'node:fs';
import path from 'node:path';
import { ENG, OUT, prefixOf, readJson, writeJson, stateOf } from './lib.mjs';
import { consentOf as measured, content } from './stage3.mjs';

const { consentOf, namedGold, shownIn } = await import(ENG + '/src/v4/consent.js');
const { bookOf } = await import(ENG + '/src/trade_input.js');

const material = new Map(readJson(path.join(OUT, 'material.json')).map((e) => [e.id, e]));
const answers = fs.readFileSync(path.join(OUT, 'v1b_results.jsonl'), 'utf8').trim().split('\n').map((l) => JSON.parse(l)).filter((r) => r.arm === 'S3P');

const rows = [];
for (const a of answers) {
    const e = material.get(a.id);
    if (!e || !Array.isArray(a.commands)) { rows.push({ id: a.id, skipped: true }); continue; }
    const s = stateOf(prefixOf(e.run, e.index));
    const trades = a.commands.filter((c) => c?.type === 'trade').sort((x, y) => (x.seq ?? 0) - (y.seq ?? 0));
    // gemessen: je Zeile das Urteil des Korbs, Anfrage und ungültig je Befehl
    const m = measured(s, e, a.commands);
    const want = new Map();
    for (const c of trades) {
        if (c.line === null || c.line === undefined) { want.set(c.seq, 'request'); continue; }
        want.set(c.seq, m.book.some((b) => b.ref === c.line) ? 'book' : m.tag.some((t) => t.refs.includes(c.line)) ? 'tag'
            : m.refuse.some((r) => r.refs.includes(c.line)) ? 'refuse' : 'invalid');
    }
    const p = trades.length ? consentOf(s, trades, { book: bookOf(s, content), recent: e.recent || '' }) : { verdicts: new Map() };
    const diffs = [];
    for (const c of trades) {
        const got = p.verdicts.get(c.seq)?.action;
        if (got !== want.get(c.seq)) diffs.push({ seq: c.seq, line: c.line, product: got, measured: want.get(c.seq), why: p.verdicts.get(c.seq)?.basket?.why ?? null });
    }
    // Gaben: das Produkt bucht sofort nur, was seine Worte oder die letzte Antwort nennen (commands.js pay)
    const coin = s.entities.pc.sheet.gold;
    const pays = a.commands.filter((c) => c?.type === 'pay');
    pays.forEach((c, i) => {
        const gold = Number.isSafeInteger(c.gold) && c.gold > 0 ? c.gold : null;
        const product = !c.for && gold !== null && (s.scene.present || []).includes(c.to) && gold <= coin && !!(namedGold(c.quote).gold?.includes(gold) || shownIn(e.recent, gold));
        if (product !== !!m.pay[i]?.booked) diffs.push({ pay: i, to: c.to, gold: c.gold, quote: c.quote, product, measured: !!m.pay[i]?.booked });
    });
    rows.push({ id: a.id, equal: !diffs.length, diffs });
}
const equal = rows.filter((r) => r.equal).length;
console.log(`gleich ${equal}/${rows.length}; abweichend ${rows.filter((r) => r.diffs?.length).length}; übersprungen ${rows.filter((r) => r.skipped).length}`);
for (const r of rows.filter((x) => x.diffs?.length)) console.log(r.id, JSON.stringify(r.diffs));
writeJson(path.join(OUT, 'consent_check.json'), { equal, total: rows.length, rows });
