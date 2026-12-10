// Mechanik-Naturtest 10.12.2026, PRICE-01 (M3-M-32059 #26–#31, Mage, K12): at the Wool Shears the chalked board said
// "ROOMS 4 GOLD" (a firm position "room for the night") and the landlord "Bed, stew, and breakfast — eight gold the lot,
// if you're staying" (#26), then "twelve the lot now" (#27) and plainly "Twelve gold the lot, then — bed upstairs, stew
// and bread at the fire, and breakfast" (#28). The engine's rule that a seller does not raise a price in the same
// encounter (.282 K6) read the twelve-gold lot as the room raised from 4 ("room for the night" and "… the lot for the
// night" share a word) and held it at 4 gold; the narrator followed ("Four gold the lot"), and after two more inputs he
// paid 4 for bed, stew and breakfast (#31). The same misfire: M3-R-32049-T1 #35 (stew, bread and the room against the
// room), M1-A-31001 #10 (three ales and the house throw against the throw). A line that lists things beyond a single
// standing position is a larger position, not that one raised; the guard still holds a raised position itself.
import test from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { engineAt } from '../../tools/replay/replay.mjs';
import { replayChain, replayTurn } from '../../tools/replay/naturtest.mjs';

const root = fileURLToPath(new URL('../../', import.meta.url));
const M59 = 'tests/replay/fixtures/mechnt/M3-M-32059.json.gz';
const E = await engineAt(root);
const INN = 'npc.plandlordwool_shears';
const gold = (s) => s.entities.pc.sheet.gold;
const said = (r) => JSON.stringify(r.chat[r.index + 1]?.extra?.avereth || {});
const [t26, , t28] = await replayChain(E, M59, 26, 28);

test('PRICE-01 M3-M-32059 #28: the landlord\'s twelve gold for bed, stew, bread and breakfast is offered; the board\'s room is no cap on it', () => {
    assert.deepEqual(t28.errors, []);
    assert.doesNotMatch(said(t28), /PRICE STANDS|in this encounter: that offer stands/, 'until PRICE-01: held at the room\'s 4 gold');
    const made = t28.replyEvents.filter((e) => e.t === 'offer.created' && e.d.offer.seller === INN).map((e) => e.d.offer);
    assert.deepEqual(made.map((o) => [o.id, o.lines.map((l) => [l.what, l.price_gold, l.terms])]),
        [['offer.t56.4', [['bed upstairs, stew and bread at the fire, and breakfast — the lot for the night', 12, 'firm']]]]);
    assert.equal(gold(t28.after), 59);
});

test('PRICE-01 M3-M-32059 #29 (his acceptance of the twelve, in place of the original\'s): 12 gold paid, the night slept', async () => {
    const text = 'I accept the landlord\'s twelve gold for the bed, stew, bread and breakfast, pay it, eat the stew and sleep until morning.';
    const plan = { commands: [
        { seq: 1, type: 'offer.accept', offer: 'offer.t56.4', lines: ['l1'], qty: null, party_words: null, agreed_gold: 12,
            price_evidence: { basis: 'total', quote: 'twelve gold for the bed, stew, bread and breakfast' }, quote: 'I accept the landlord\'s twelve gold for the bed, stew, bread and breakfast, pay it' },
        { seq: 2, type: 'activity', kind: 'sleep', what: null, minutes: null, until: 'morning', needs: 1, quote: 'sleep until morning' },
    ] };
    const r = await replayTurn(E, M59, 29, { chat: t28.chat, text, answers: [{ purpose: 'plan', content: JSON.stringify(plan) }], reply: false });
    assert.deepEqual(r.errors, []);
    assert.equal(gold(r.before) - gold(r.after), 12);
    assert.deepEqual(r.events.filter((e) => e.t === 'transaction.completed').map((e) => [e.d.offer, e.d.lines, e.d.gold, e.d.seller]), [['offer.t56.4', ['l1'], 12, INN]]);
});

test('PRICE-01 guard: the board\'s room itself is still a firm 4 gold before the lot, and the lot of #26 stays conditional', () => {
    const o = t26.after.offers['offer.t52.3'];
    assert.deepEqual(o.lines.map((l) => [l.what, l.price_gold, l.terms]), [['room for the night', 4, 'firm'], ['bed, stew, and breakfast for the night', 8, 'unverified']]);
});
