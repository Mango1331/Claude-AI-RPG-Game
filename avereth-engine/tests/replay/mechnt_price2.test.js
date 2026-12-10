// Mechanik-Naturtest 10.12.2026, PRICE-02 (M4-F-31013 #11, Phase-4 counter-probe, Rogue, K14): at the hide-seller's stall
// the standing offer listed the wyvern-drake hide at 28, the dappled moor-lynx hide at 9 and the salve at 2. She named
// "twenty-six gold for the wyvern-drake hide and the jar of salve both" (qty 2). The rule that a seller does not raise a
// price in the same encounter (.282 K6) compared the pair (13 a piece) with the lynx hide, because the two hides share the
// word "hide", and held it at the lynx hide's 9 gold. He then "accepted the standing offer at 9" (#12), the narrator told
// a sale that was never booked, and she denied any deal (#13, #14). Of the standing positions that share words with a new
// line, the closest one (most shared key words) is the position it prices; a raised position itself is still held.
import test from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { engineAt } from '../../tools/replay/replay.mjs';
import { replayTurn } from '../../tools/replay/naturtest.mjs';

const root = fileURLToPath(new URL('../../', import.meta.url));
const F13 = 'tests/replay/fixtures/mechnt/M4-F-31013.json.gz';
const E = await engineAt(root);
const SELLER = 'npc.hidewoman1';
const gold = (s) => s.entities.pc.sheet.gold;
const said = (r) => JSON.stringify(r.chat[r.index + 1]?.extra?.avereth || {});
const t11 = await replayTurn(E, F13, 11, {});

test('PRICE-02 M4-F-31013 #11: the 26 gold for the wyvern hide and the salve is offered; the lynx hide\'s 9 is no cap on it', () => {
    assert.deepEqual(t11.errors, []);
    assert.doesNotMatch(said(t11), /PRICE STANDS|in this encounter: that offer stands/, 'until PRICE-02: held at the lynx hide\'s 9 gold');
    const made = t11.replyEvents.filter((e) => e.t === 'offer.created' && e.d.offer.seller === SELLER).map((e) => e.d.offer);
    assert.deepEqual(made.map((o) => o.lines.map((l) => [l.what, l.qty, l.price_gold, l.terms])),
        [[['wyvern-drake hide and the jar of fat salve together', 2, 26, 'firm']]]);
    assert.equal(gold(t11.after), 50);
});

test('PRICE-02 M4-F-31013 #12 (his acceptance of the 26, in place of the original\'s 9): 26 gold paid to the hide-seller', async () => {
    const made = t11.replyEvents.find((e) => e.t === 'offer.created' && e.d.offer.seller === SELLER).d.offer;
    const text = 'I accept the twenty-six gold for the wyvern-drake hide and the jar of fat salve together, and pay it.';
    const plan = { commands: [{ seq: 1, type: 'offer.accept', offer: made.id, lines: ['l1'], qty: null, party_words: null, agreed_gold: 26,
        price_evidence: { basis: 'total', quote: 'twenty-six gold for the wyvern-drake hide and the jar of fat salve together' },
        quote: 'I accept the twenty-six gold for the wyvern-drake hide and the jar of fat salve together, and pay it' }] };
    const r = await replayTurn(E, F13, 12, { chat: t11.chat, text, answers: [{ purpose: 'plan', content: JSON.stringify(plan) }], reply: false });
    assert.deepEqual(r.errors, []);
    assert.equal(gold(r.before) - gold(r.after), 26);
    assert.deepEqual(r.events.filter((e) => e.t === 'transaction.completed').map((e) => [e.d.offer, e.d.lines, e.d.gold, e.d.seller]), [[made.id, ['l1'], 26, SELLER]]);
});

test('PRICE-02 guard: the standing positions of the stall before #11 are unchanged (wyvern hide 28, lynx hide 9, salve 2, all firm)', () => {
    const o = t11.before.offers['offer.t8.1'];
    assert.deepEqual(o.lines.filter((l) => ['l1', 'l3', 'l6'].includes(l.id)).map((l) => [l.what, l.price_gold, l.terms]),
        [['wyvern-drake hide, cured', 28, 'firm'], ['dappled moor-lynx hide, dressed thin', 9, 'firm'], ['jar of fat salve for working stiff leather', 2, 'firm']]);
});
