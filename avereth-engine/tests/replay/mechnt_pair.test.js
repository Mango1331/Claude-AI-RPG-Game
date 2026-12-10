// Mechanik-Naturtest 10.12.2026, PAIR-01 (M4-A-31002 #13, Mage, counter-probe on K8): "I'll take the mutton stew with
// barley and a mug of the cider — that's five gold the pair". The cider stood on Bess's price list (1 gold the mug), the
// stew had no stored price. The plan bought the cider at once and ordered the stew within five gold, the pair's total read
// as the stew's own limit. Bess's "Five gold the pair, stew and cider" became the line "mutton stew with barley, the pair
// with the cider" at 5 gold, which answered the order: 6 gold for an agreed 5, the cider paid twice (gold 20 → 14). A
// reported line that takes in a ware he bought from this seller in this message is not offered as it stands, neither
// charged twice nor cut down by the engine's arithmetic: the seller names one total for what is still unpaid (as for a
// paid bed, trade.js paidAgainWhy). The order itself lapses at the end of the turn as every order does.
import test from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { engineAt, loadRun, replayRun } from '../../tools/replay/replay.mjs';
import { replayTurn } from '../../tools/replay/naturtest.mjs';

const root = fileURLToPath(new URL('../../', import.meta.url));
const A02 = 'tests/replay/fixtures/mechnt/M4-A-31002.json.gz';
const E = await engineAt(root);
const BESS = 'npc.bess_carrow';
const gold = (s) => s.entities.pc.sheet.gold;
const offers = (r) => r.replyEvents.filter((e) => e.t === 'offer.created' && e.d.offer.seller === BESS).map((e) => e.d.offer);

test('PAIR-01 M4-A-31002 #13: the pair total that takes in the cider he bought in this message is not offered or booked; only the cider is paid (until PAIR-01: 6 gold, the cider twice)', async () => {
    const r = await replayTurn(E, A02, 13, { reply: true });
    assert.deepEqual(r.errors, []);
    assert.equal(gold(r.before), 20);
    assert.equal(gold(r.after), 19, 'the cider, 1 gold');
    const paid = [...r.events, ...r.replyEvents].filter((e) => e.t === 'transaction.completed').map((e) => [e.d.offer, e.d.lines, e.d.gold]);
    assert.deepEqual(paid, [['offer.t24.3', ['l3'], 1]]);
    assert.deepEqual(offers(r), [], 'until PAIR-01: offer.t26.4 "mutton stew with barley, the pair with the cider", 5 gold');
    const said = JSON.stringify(r.chat.at(-1).extra || {});
    assert.match(said, /NOT OFFERED — mutton stew with barley, the pair with the cider for 5 gold takes in cider from the valley, the mug, which he bought from Bess Carrow in this message and paid already/);
    assert.ok(r.after.decisions.every((d) => d.id !== 'dec.t13.1'), 'the order lapses with the turn, unbooked');
});

test('PAIR-01 guard: a price list in a message that bought nothing (#12: porridge, small beer, cider) is offered as before', async () => {
    const r = await replayTurn(E, A02, 12, { reply: true });
    assert.deepEqual(r.errors, []);
    assert.deepEqual(offers(r).map((o) => o.lines.map((l) => [l.what, l.price_gold])), [[['porridge with the trimmings', 2], ['small beer, the mug', 1], ['cider from the valley, the mug', 1]]]);
});

test('PAIR-01 guard: a service on the ware he just bought is no second purchase of it (b19-warrior #114: "sharpening the longsword" after the folded longsword, 80 gold)', async () => {
    const run = loadRun('b19-warrior');
    const { cases } = await replayRun(E, run, { only: new Set(['b19-warrior#113', 'b19-warrior#114']) });
    assert.ok(cases['b19-warrior#113'].events.some((e) => e.t === 'transaction.completed' && e.d.gold === 80), 'the longsword is bought in #113');
    const made = cases['b19-warrior#114'].events.filter((e) => e.t === 'offer.created').map((e) => e.d.offer.lines.map((l) => [l.what, l.price_gold]));
    assert.deepEqual(made, [[['sharpening the longsword', 1]]]);
    assert.ok(!JSON.stringify(cases['b19-warrior#114'].system || []).includes('NOT OFFERED'));
});
