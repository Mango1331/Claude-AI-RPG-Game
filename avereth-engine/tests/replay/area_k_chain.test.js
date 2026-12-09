// Korrekturrunde 1 (K1-07, CLAUDE-ARCH-R06): die 60 K-Fälle (Anhang B, Klasse K) dauerhaft als Gebietsreplay-Prüfung.
// Je Paar aus Spielerzug und Antwort: der Spielerzug neu auf seinem ins Gebietsmodell übertragenen Vorzustand
// (tests/helpers/area_model.js areaChat, ADAPTED, nur Prüfung), die Antwort auf dem neuen Spielerrecord – verglichen mit
// den festen Erwartungswerten aus ca87eeba (tests/replay/reference/arch5/area_k_chain.json, erzeugt nur von
// tools/replay/area_k_chain.mjs aus einem Export von ca87eeba; dieser Test schreibt nie daran). Geprüft werden
// Questfortschritt, READY, Abschluss, Auszahlung, XP und Stufen, der Zug der Buchung (mit der akzeptierten Verschiebung
// [K+A…] in den Spielerzug) und dass kein Auftrag zweimal ausgezahlt wird.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import * as R from '../../tools/replay/replay.mjs';
import { kPairs, chainPairs, bookingsOf, expectedNow, payoutsByQuest, totalsOf } from '../../tools/replay/area_k_chain.mjs';
import { areaChat } from '../helpers/area_model.js';

const read = (f) => JSON.parse(fs.readFileSync(new URL(f, import.meta.url), 'utf8'));
const EXPECT = read('./reference/arch5/area_k_chain.json');
const NOTES = read('./reference/arch5/notes_annexB.json');
const E = await R.engineAt();
const runs = R.loadCorpus(R.DEFAULT_CORPUS, { gold: R.goldEngine(E.content) });
const pairs = kPairs(NOTES, runs);
const chains = await chainPairs(R, E, runs, pairs, (c, i) => areaChat(c, (x) => E.host.foldChat(x), i));
const now = Object.fromEntries(Object.entries(chains).map(([id, c]) => [id, { spieler: bookingsOf(c.player), antwort: bookingsOf(c.reply), errors: c.errors }]));

test('K1-07: the expectations cover exactly the K cases of Annex B, and every [K+A] mark is a pair of the expectations', () => {
    assert.equal(EXPECT.quelle.commit, 'ca87eeba');
    const kCases = Object.entries(NOTES).filter(([, x]) => x?.klasse === 'K').map(([id]) => id).sort();
    assert.equal(kCases.length, 60);
    assert.equal(EXPECT.k_faelle, 60);
    assert.deepEqual(Object.values(EXPECT.paare).flatMap((x) => x.faelle).sort(), kCases);
    assert.deepEqual(Object.keys(pairs).sort(), Object.keys(EXPECT.paare).sort());
    for (const [id, x] of Object.entries(pairs)) assert.equal(EXPECT.paare[id].verschiebung, x.shift, id);
    assert.equal(Object.values(EXPECT.paare).filter((x) => x.verschiebung).length, 22);
});

test('K1-07: every K pair plays as a chain on the area model without a replay error', () => {
    for (const [id, x] of Object.entries(now)) assert.deepEqual(x.errors, [], id);
    assert.equal(Object.keys(now).length, Object.keys(EXPECT.paare).length);
});

test('K1-07: progress, READY, completion, payout, XP and levels of each pair, booked in the turn ca87eeba booked them (the accepted [K+A] shift one turn earlier)', () => {
    const wrong = [];
    for (const [id, pair] of Object.entries(EXPECT.paare)) {
        const want = expectedNow(pair);
        const got = now[id];
        for (const turn of ['spieler', 'antwort']) {
            if (JSON.stringify(got[turn]) !== JSON.stringify(want[turn])) wrong.push(`${id} ${turn}: expected ${JSON.stringify(want[turn])}, got ${JSON.stringify(got[turn])}`);
        }
    }
    assert.deepEqual(wrong, []);
});

test('K1-07: no quest is paid twice over a pair, and the totals over all pairs are those of ca87eeba', () => {
    const doubled = [];
    for (const [id, x] of Object.entries(now)) for (const [q, n] of Object.entries(payoutsByQuest([x.spieler, x.antwort]))) if (n > 1) doubled.push(`${id} ${q} ×${n}`);
    assert.deepEqual(doubled, []);
    // a shifted pair: the reply on the record that already booked the turn-in books nothing again
    for (const [id, pair] of Object.entries(EXPECT.paare)) if (pair.verschiebung) assert.deepEqual(now[id].antwort.lohn, [], `${id}: the reply books again`);
    const totals = totalsOf(Object.values(now).flatMap((x) => [x.spieler, x.antwort]));
    assert.deepEqual(totals, EXPECT.summen);
    assert.deepEqual(EXPECT.summen, { abschluesse: 28, auszahlungen: 28, gold: 3115, xp: 16925, ready: 6 });
});
