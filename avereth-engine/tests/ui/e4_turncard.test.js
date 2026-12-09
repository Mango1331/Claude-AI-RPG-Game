// E4 (UI masterplan §6.5, D5, F6): the turn card's change model from archived records, its cache in the projection, and
// its HTML. User20 M50 stays the acceptance case of the display (.270 records: the stop at the trap).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { foldChat } from '../../src/host.js';
import { turnChanges } from '../../src/ui/model/turn_changes.js';
import { turnPairs, turnCardHtml } from '../../src/ui/view/turncard.js';
import { createProjection } from '../../src/ui/projection.js';

const content = await loadProductContent();
const U20 = JSON.parse(gunzipSync(fs.readFileSync(new URL('../v4/fixtures/user20_270.json.gz', import.meta.url)))).chat;
const SC = JSON.parse(gunzipSync(fs.readFileSync(new URL('./fixtures/scenarios.json.gz', import.meta.url)))).scenarios;
const model = (chat, u, r, edit = null) => {
    const answer = structuredClone(chat[r].extra?.avereth || null);
    if (edit) edit(answer);
    return turnChanges(foldChat(chat, u).state, foldChat(chat, r + 1).state, chat[u].extra?.avereth || null, answer, content);
};
const texts = (m) => m.items.map((i) => i.text);

test('E4 case User20 M50 (.270 records): place, the interrupted journey, the turn-in not made, the trap avoided, time and MP', () => {
    const m = model(U20, 49, 50);
    assert.deepEqual(texts(m), [
        'Ort: part 2 of level 1',
        "Reise unterbrochen: Adventurers' Guild hall, Alderwatch nicht erreicht (Halt in part 2 of level 1)",
        '+1 h 35 min · Day 1, 15:15',
        'MP +13 (72/164)',
        'Falle ausgewichen: swept ring with chipped stone bowl',
        'Auftrag nicht abgegeben (Bedingung nicht eingetreten)',
    ]);
    // F6: the die of the done check and the technical refusal are details, never in the visible line
    assert.ok(m.details.some((d) => /d100 10/.test(d)));
    assert.ok(m.details.some((d) => /arrival_evidence/.test(d)));
    assert.ok(!texts(m).some((t) => /%|d100|chance/i.test(t)), 'no chance or die in the plain line');
});

test('E4: archived turns show damage, recovery, coin, items, level, readiness, completion and new people in plain text', () => {
    assert.deepEqual(texts(model(U20, 19, 20)), ['HP −32 (48/80)', 'MP −14 (58/72)']);
    assert.deepEqual(texts(model(U20, 9, 10)), ['Münzen −20 gold', '+ Guild plate']);
    assert.ok(texts(model(U20, 23, 24)).includes('Stufe 3 erreicht · 10 freie Attributpunkte'));
    assert.ok(texts(model(U20, 23, 24)).includes('XP +540'));
    assert.ok(texts(model(U20, 43, 44)).includes('Abgabebereit: Clear Old Crown Catacombs Level 1'));
    const done = texts(model(SC.s01_stadt.chat, 67, 68));
    assert.ok(done.includes('Auftrag abgeschlossen: Clear Mossback Warrens Level 1'));
    assert.ok(done.some((t) => /^Münzen \+/.test(t)));
    assert.ok(texts(model(SC.s01_stadt.chat, 33, 34)).includes('Neu hier: Goblin Warrior A'));
    assert.ok(texts(model(SC.s01_stadt.chat, 61, 62)).some((t) => /^Probe misslungen/.test(t)));
});

test('E4 (D5): no card when nothing changed; never the chip "Keine mechanische Änderung"', () => {
    // .276 (review B3): the former example 51→52 refuses a turn-in, which the card tells now (tests/ui/r276_turncard.test.js);
    // this turn (an attack without effect) changed nothing and refused nothing
    const m = model(U20, 33, 34);
    assert.deepEqual(m.items, []);
    assert.equal(turnCardHtml(m), '');
    for (const [u, r] of turnPairs(U20, 60)) assert.doesNotMatch(turnCardHtml(model(U20, u, r)), /Keine mechanische Änderung/);
});

// Arch-Paket 4 (§13.7.4/§13.7.5): adapted expectation – a reading without any usable line now books the standard results
// (failed + incomplete): the card says "Weltübernahme unvollständig · erneut übernehmen · Swipe"; a failed record of before
// (nothing booked) still says the world is not booked
test('E4: a world reading still running, incomplete or failed is told; a refused input before any booking too', () => {
    assert.ok(texts(model(U20, 49, 50, (a) => { a.extraction.status = 'pending'; })).includes('Weltabgleich läuft'));
    assert.ok(texts(model(U20, 49, 50, (a) => { a.extraction.status = 'failed'; })).some((t) => /Weltabgleich fehlgeschlagen/.test(t)));
    const incomplete = model(U20, 49, 50, (a) => { a.extraction = { ...a.extraction, status: 'failed', incomplete: true }; });
    assert.equal(incomplete.world, 'incomplete');
    assert.ok(texts(incomplete).includes('Weltübernahme unvollständig · erneut übernehmen · Swipe'));
    assert.ok(!texts(incomplete).some((t) => /Weltabgleich fehlgeschlagen/.test(t)));
    const chat = structuredClone(U20.slice(0, 51));
    chat[49].extra.avereth = { v: 4, input_hash: 'x', route: 'v4', events: [], command: null, action_error: 'Die Welt hat sich seit der Auswahl geändert' };
    const m = turnChanges(foldChat(chat, 49).state, foldChat(chat, 49).state, chat[49].extra.avereth, null, content);
    assert.deepEqual(texts(m), ['Nicht ausgeführt: Die Welt hat sich seit der Auswahl geändert']);
});

test('E4 cache: the models of the last turns come from one pass; a second read folds nothing; a change mid-chat is seen', () => {
    const chat = structuredClone(U20);
    const p = createProjection();
    const pairs = turnPairs(chat);
    assert.equal(pairs.length, 12);
    const build = (b, a, u, r) => turnChanges(b, a, chat[u].extra?.avereth || null, chat[r].extra?.avereth || null, content);
    const first = p.turns(chat, pairs, build);
    for (const [u, r] of pairs) assert.deepEqual(first.get(r), model(chat, u, r), `turn ${r}`);
    const folds = p.stats().folds;
    p.turns(chat, pairs, build);
    assert.equal(p.stats().folds, folds, 'cached');
    // the reply of an early turn of the window changes (a swipe with fewer minutes): its card and the later ones are new
    const [u0, r0] = pairs[0];
    const t = chat[r0].extra.avereth.events.findIndex((e) => e.t === 'time.advanced');
    if (t >= 0) {
        chat[r0].extra.avereth = { ...chat[r0].extra.avereth, events: chat[r0].extra.avereth.events.map((e, i) => (i === t ? { ...e, d: { ...e.d, minutes: e.d.minutes + 5 } } : e)) };
        const again = p.turns(chat, pairs, build);
        assert.deepEqual(again.get(r0), model(chat, u0, r0));
        assert.ok(p.stats().folds > folds);
    }
});

test('E4: the card HTML shows chips and keeps the details folded', () => {
    const html = turnCardHtml(model(U20, 49, 50));
    assert.match(html, /Was hat sich geändert\?/);
    assert.match(html, /av-chip-warn/);
    assert.match(html, /<details class="av-more av-turncard-details"><summary>Details \(\d+\)<\/summary>/);
    assert.doesNotMatch(html, /<details[^>]* open/);
});

test('E4 (review of .275): the details of a stealth check show its score, never "undefined"', () => {
    // U20: the arrival in part 3 of level 1 sneaking (message 32 records Stealth AGI 5 against PER 5, 50 %, d100 9)
    const u = U20.findLastIndex((m, i) => i < 32 && m.is_user), m = model(U20, u, 32);
    const line = m.details.find((d) => /^arrival stealth: /.test(d));
    assert.equal(line, 'arrival stealth: 5 gegen 5 · 50 % · d100 9');
    assert.ok(!m.details.some((d) => /undefined|null/.test(d)), m.details.join('\n'));
});

test('E4 (review of .275): a rejection in the details shows its rule, never its own words (they can name a hidden feature, way or trap room)', () => {
    const u = U20.findLastIndex((m, i) => i < 32 && m.is_user);
    const m = model(U20, u, 32, (answer) => answer.events.push({ t: 'delta.rejected', d: { item: { type: 'feature', name: 'zzswept ring' }, rule: 'unknown_feature', reason: 'zzthe swept ring of part 2 (feat.1) is a hidden trap' } }));
    assert.ok(m.details.includes('feature abgelehnt (unknown_feature)'), m.details.join('\n'));
    assert.ok(!m.details.some((d) => /zz|feat\.1|swept ring|hidden trap/.test(d)), m.details.join('\n'));
});
