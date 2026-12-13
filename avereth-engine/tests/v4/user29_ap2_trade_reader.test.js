// User29 AP2 P07/P10 (Fachplan §6, GPT-FP03, §15 W1): the open condition of a price binds its own clause (and a clause of
// its own that is only a condition), never the clause of another ware in the same sentence; "if you pay now" is a
// condition the purchase itself meets. A bare number takes "gold" from the same speaker's connected price speech ("Eight
// gold," … "Dinner's two on top of that"), never from another speaker, another coin, a range or the narration.
// The originals: testrun_10b/user-20261212-092111-287 #70 (room, dinner, stabling "unless you've a horse") and #76.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import zlib from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { foldChat } from '../../src/host.js';
import { applyWorld } from '../../src/v4/world.js';
import { openConditionNear, priceEvidence, findQuote } from '../../src/v4/finance_evidence.js';

const content = await loadProductContent();
const F = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('./fixtures/user29_287.json.gz', import.meta.url))));

/** The original reply #n, applied again to the state before it, with its own recorded extraction. */
function world(n) {
    const { state, errors } = foldChat(structuredClone(F.chat), n);
    assert.deepEqual(errors, []);
    const m = F.chat[n];
    return applyWorld(structuredClone(state), content, structuredClone(m.extra.avereth.extraction.raw), { msg: n, prose: m.mes });
}
const lines = (r) => r.events.filter((e) => e.t === 'offer.created').flatMap((e) => e.d.offer.lines.map((l) => [l.what, l.terms, l.price_gold]));
/** The condition openConditionNear reads for the money words `money` inside the quoted words `quote`. */
function condition(source, quote, money, goods = []) {
    const q = findQuote(source, quote);
    assert.equal(q.state, 'found', quote);
    const at = source.indexOf(money, q.start);
    assert.ok(at >= 0, money);
    return openConditionNear(source, at, at + money.length, { start: q.start, end: q.end, goods });
}
/** The price of `quote` as the extraction's own words, in gold, with the coin of its own speech (ownCurrency). */
function price(source, quote) {
    const q = findQuote(source, quote);
    assert.equal(q.state, 'found', quote);
    return priceEvidence({ basis: 'total', quote }, { source, within: { start: q.start, end: q.end }, ownCurrency: true });
}

// ------------------------------------------------------------------------------------------------ P07
test('P07 User29 #70: "stabling\'s nothing to you unless you\'ve a horse" binds the stabling, not the room and the dinner', () => {
    assert.deepEqual(lines(world(70)), [['a room', 'firm', 8], ['dinner', 'firm', 2], ['a bath', 'firm', 1]]);
    const s = F.chat[70].mes;
    assert.equal(condition(s, "Room's eight gold", 'eight gold'), null);
    assert.equal(condition(s, "dinner's two", 'two'), null);
    assert.match(condition(s, "stabling's nothing to you unless you've a horse", 'nothing') || '', /unless/);
});

test('P07: a condition of its own clause, a following condition clause, a closing condition of the whole sentence and a next-sentence prerequisite still bind', () => {
    assert.ok(condition('"Room\'s eight gold, if the master approves."', "Room's eight gold", 'eight gold'));
    assert.match(condition('"Room\'s eight gold unless the house fills up."', "Room's eight gold", 'eight gold') || '', /unless/);
    // a clause that is only a condition (no ware, no price of its own) belongs to the whole sentence: both lines
    const both = '"Ten gold the sword, five the shield, provided the smith signs for them."';
    assert.match(condition(both, 'Ten gold the sword', 'Ten gold') || '', /provided/);
    assert.match(condition(both, 'five the shield', 'five') || '', /provided/);
    // an "if" clause binds the price right before it, as before (the reader of "if" was never sentence-wide)
    assert.match(condition('"Ten gold the sword, five the shield, if you pay the toll first."', 'five the shield', 'five') || '', /if/);
    assert.match(condition('"All of it for twelve gold, provided the steward signs."', 'All of it for twelve gold', 'twelve gold') || '', /provided/);
    assert.ok(condition('"Fifty-six gold the lot. The appraiser has to approve first."', 'Fifty-six gold the lot', 'Fifty-six gold'), 'next sentence, no price of its own');
    // a ware alone with its condition stays conditional
    assert.match(condition('"The saddle\'s nothing to you unless you\'ve a horse."', "The saddle's nothing to you unless you've a horse", 'nothing') || '', /unless/);
});

test('P07 (GPT-FP03): "if you pay now / up front / in advance / today" is met by the purchase; "if you pay the toll first" is a condition', () => {
    for (const w of ['now', 'up front', 'upfront', 'in advance', 'today'])
        assert.equal(condition(`"Room's eight gold if you pay ${w}."`, "Room's eight gold", 'eight gold'), null, w);
    assert.match(condition('"Room\'s eight gold if you pay the toll first."', "Room's eight gold", 'eight gold') || '', /if/);
    assert.match(condition('"Room\'s eight gold if you pay now and the master agrees."', "Room's eight gold", 'eight gold') || '', /if|agree/);
});

test('P07 (GPT-FP03, §15 W1): another ware\'s return clause does not bind; "tomorrow" of another clause does not reach PRICE_TIMING', () => {
    const r = '"Eight gold for the tusks, come back with the hide, and the tusks go for less."';
    assert.equal(condition(r, 'Eight gold for the tusks', 'Eight gold', ['tusks']), null, 'the return is the hide\'s');
    assert.ok(condition('"Eight gold for the tusks, come back with them tomorrow."', 'Eight gold for the tusks', 'Eight gold', ['tusks']), 'its own return binds');
    const t = '"Eight gold for the room, the stew\'s two tomorrow."';
    assert.equal(condition(t, 'Eight gold for the room', 'Eight gold'), null, 'the stew\'s tomorrow');
    assert.ok(condition(t, "the stew's two tomorrow", 'two'), 'its own tomorrow binds');
});

// ------------------------------------------------------------------------------------------------ P10
test('P10 User29 #76: "Eight gold," … "Dinner\'s two on top of that" — the dinner is 2 gold of the same speaker\'s price speech', () => {
    assert.deepEqual(lines(world(76)), [['a room for the night', 'firm', 8], ['dinner (stew and bread)', 'firm', 2]]);
    const ev = price(F.chat[76].mes, "Dinner's two on top of that");
    assert.equal(ev.state, 'verified');
    assert.equal(ev.gold, 2);
    assert.equal(ev.reason, 'currency_from_passage');
});

test('P10 User29 #70: the enumeration "Room\'s eight gold, dinner\'s two" keeps its coin from the sentence', () => {
    const ev = price(F.chat[70].mes, "dinner's two");
    assert.deepEqual([ev.state, ev.gold, ev.reason], ['verified', 2, 'coin_from_sentence']);
});

test('P10 (GPT-FP03): no coin from another speaker, another coin, a range, two numbers, a reply without a reference word, another paragraph or the narration', () => {
    const missing = (source, quote, why) => assert.notEqual(price(source, quote).state, 'verified', why);
    missing('"Eight gold," the innkeeper said. "Dinner\'s two on top of that," the cook said.', "Dinner's two on top of that", 'another speaker');
    missing('"Eight gold," she said. "Dinner\'s two."', "Dinner's two", 'no reference word');
    missing('"Eight gold, or ten silver," she said. "Dinner\'s two on top of that."', "Dinner's two on top of that", 'another coin');
    missing('"Eight gold," she said. "Dinner\'s two or three on top of that."', "Dinner's two or three on top of that", 'a range');
    missing('"Eight gold," she said. "Dinner\'s two, bread three, on top of that."', "Dinner's two, bread three, on top of that", 'two numbers');
    missing('"Eight gold," she said.\n\nLater the cook came by. "Dinner\'s two on top of that."', "Dinner's two on top of that", 'another paragraph');
    missing('"Eight gold," she said, and laid two more logs on top of that.', 'two more logs on top of that', 'the narration');
    missing('"Eight gold," she said. "Two rooms on top of that."', 'Two rooms on top of that', 'a count of things, no price');
});
