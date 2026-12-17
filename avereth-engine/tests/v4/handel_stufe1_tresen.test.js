// Handel Stufe 1.2/1.6 (Fachplan Handel 11 §3.1, §7.2; ENT-438; GPT-Korrekturen 6 und 7): der Tresen ohne Verdrängung
// und Nachschub, mit ample; gesperrt ist nur die Zeile mit offener Entscheidung (Kaufkarte, bedingter Kauf, bedingter
// Verkauf), auch gegen ein veraltetes Angebot im HUD.
import test from 'node:test';
import assert from 'node:assert/strict';
import { foldChat } from '../../src/host.js';
import { counterOffers, tradeDraft } from '../../src/trade_input.js';
import { shopChat, exampleChat, party } from './counter_fixture.js';
import { loadProductContent } from '../helpers.js';

const content = await loadProductContent();
const fold = (chat) => foldChat(JSON.parse(JSON.stringify(chat))).state;
const offers = (s) => counterOffers(s, content, party);
const names = (s) => offers(s).filter((o) => !o.bid).flatMap((o) => o.lines.map((l) => l.what));
const order = (s, o, rows) => tradeDraft(s, content, { kind: 'trade.accept', party, offer: o.id, rows });

test('Handel 1.6: a conditional purchase of one ware locks that line only; the rest of the counter stays', () => {
    const s = fold(shopChat(content, 'alchemist'));
    const shelf = offers(s)[0];
    assert.deepEqual(names(s), ['Healing Potion', 'Mana Potion', 'Stamina Tonic']);
    s.decisions.push({ id: 'dec.t9.1', kind: 'purchase', what: 'healing potion', seller: party, at: s.scene.at, turn: s.turn, max_gold: 30, any_price: false, qty: 1 });
    assert.deepEqual(names(s), ['Mana Potion', 'Stamina Tonic']);
    // the stale HUD row of the locked line (double click, an old panel) books nothing
    const stale = order(s, shelf, [{ id: 'hp', units: 1 }]);
    assert.equal(stale.ok, false, 'the locked line is not on the counter any more');
    assert.equal(order(s, shelf, [{ id: 'mp', units: 1 }]).ok, true);
});

test('Handel 1.6: a price-tag card locks exactly its line of the offer; another seller is unaffected', () => {
    const s = fold(exampleChat(content, 'road'));
    const road = offers(s).find((o) => o.id === 'offer.test.road');
    const [arrows, rations] = road.lines;
    s.decisions.push({ id: 'dec.pay.t9.1', kind: 'payment', state: 'needs_confirmation', route: 'offer', seller: party, at: s.scene.at, amount_gold: rations.price_gold,
        what: rations.what, picks: [{ offer: road.id, line: rations.id, units: rations.qty, gold: rations.price_gold }], turn: s.turn });
    const now = offers(s).find((o) => o.id === road.id);
    assert.deepEqual(now.lines.map((l) => l.id), road.lines.filter((l) => l.id !== rations.id).map((l) => l.id));
    assert.equal(order(s, road, [{ id: rations.id, units: 1 }]).ok, false);
    assert.equal(order(s, road, [{ id: arrows.id, units: 1 }]).ok, true);
    s.decisions.at(-1).seller = 'npc.someone_else';
    s.decisions.at(-1).picks[0].offer = 'offer.elsewhere';
    assert.deepEqual(offers(s).find((o) => o.id === road.id).lines.map((l) => l.id), road.lines.map((l) => l.id));
});

test('Handel 1.6: a conditional sale of one object keeps it out of the bid; the other goods are still bid for', () => {
    const s = fold(shopChat(content, 'hide buyer'));
    const bid = () => offers(s).find((o) => o.bid);
    assert.deepEqual(bid().lines.map((l) => l.object), ['obj.test.fang', 'obj.test.pelt', 'obj.test.claw']);
    s.decisions.push({ id: 'dec.t9.2', kind: 'sale', what: 'Wolf Pelt', object: 'obj.test.pelt', seller: party, at: s.scene.at, turn: s.turn, min_gold: 50, qty: 8 });
    assert.deepEqual(bid().lines.map((l) => l.object), ['obj.test.fang', 'obj.test.claw']);
});

test('Handel 1.2: a narrated line no longer displaces the shelf; the shelf skips the key it already holds', () => {
    const s = fold(shopChat(content, 'alchemist'));
    s.offers['offer.story'] = { id: 'offer.story', seller: party, at: s.scene.at, status: 'open', canon: false, turn: s.turn,
        lines: [{ id: 'l1', what: 'healing potion', kind: 'goods', qty: 1, price_gold: 24, key: 'restore:item.healing_potion:f:common:heal', src: 'engine' }] };
    const shelf = offers(s).filter((o) => o.stock === 'counter');
    assert.deepEqual(shelf.map((o) => o.lines.map((l) => l.what)), [['Mana Potion', 'Stamina Tonic']], 'one line per key: the narrated potion stands, the shelf adds none');
});
