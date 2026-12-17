// Handel Stufe 1.1/1.5 (Fachplan Handel 11 §7.2; L61, T88; GPT-Korrekturen 1 und 4): tradeOf (typisiertes Gewerbe,
// Gildenclerk), Ankauf zur Engine-Zeile für jeden Käufer in HUD und Freitext, kein erfasstes Erzählergebot für Ware mit
// Engine-Wert.
import test from 'node:test';
import assert from 'node:assert/strict';
import { foldChat } from '../../src/host.js';
import { applyEvent } from '../../src/state.js';
import { counterOffers } from '../../src/trade_input.js';
import { tradeOf, ankaufGold } from '../../src/v4/counter.js';
import { resolveCommands } from '../../src/v4/commands.js';
import { applyWorld } from '../../src/v4/world.js';
import { shopChat, party } from './counter_fixture.js';
import { loadProductContent } from '../helpers.js';

const content = await loadProductContent();
const fold = (chat) => foldChat(JSON.parse(JSON.stringify(chat))).state;
/** The counter fixture's merchant as the clerk at the desk of a Guild hall. */
function guildDesk() {
    const s = fold(shopChat(content, 'Guild clerk'));
    s.places[s.scene.at].tags = ['guild_hall'];
    return s;
}
function run(s, commands, text) {
    const state = structuredClone(s), events = [];
    applyEvent(state, { t: 'turn.begun', d: { turn: state.turn + 1, input: text } });
    const out = resolveCommands(state, content, commands, (e) => { events.push(e); applyEvent(state, e); }, { c: true, msg: 99, text });
    return { state, events, out };
}
const coin = (s) => s.entities.pc.sheet.gold;

test('Handel 1.1: tradeOf reads the typed trade first, then the Guild clerk, then the role patterns', () => {
    const s = guildDesk();
    assert.equal(tradeOf(s, party, content), 'guild');
    s.entities[party].trade = 'herbs';
    assert.equal(tradeOf(s, party, content), 'herbs');
    const shop = fold(shopChat(content, 'alchemist'));
    assert.equal(tradeOf(shop, party, content), 'herbs');
    assert.equal(tradeOf(fold(shopChat(content, 'guard')), party, content), null);
});

test('Handel 1.1 (Nachtrag aus dem §8-Vergleich V3): the trade a reply reports for a new person reaches her record through the extractor line', () => {
    const s = fold(shopChat(content, 'alchemist'));
    // a role no pattern reads as a trade: only the reported field can make her a herb seller
    const line = { seq: 1, type: 'person', ref: 'npc.mira_apothecary', name: 'Mira', role: 'washerwoman', trade: 'herbs', here: true, desc: ['grey braid'] };
    const r = applyWorld(structuredClone(s), content, { scene: s.scene.at, expected: {}, deltas: [line] }, { msg: 99, prose: 'Mira, the old washerwoman, sells herbs from a basket.' });
    const t = structuredClone(s);
    for (const e of r.events) applyEvent(t, e);
    const mira = Object.values(t.entities).find((e) => e.name === 'Mira');
    assert.equal(mira?.trade, 'herbs');
    assert.equal(tradeOf(t, mira.id, content), 'herbs');
});

test('Handel 1.5 / L61, T88: the Guild clerk buys monster resources at the counter at 75 %, nothing else', () => {
    const s = guildDesk();
    const bid = counterOffers(s, content, party).find((o) => o.bid);
    assert.deepEqual(bid.lines.map((l) => [l.object, l.price_gold]), [['obj.test.fang', 480], ['obj.test.pelt', 88], ['obj.test.claw', 66]]);
    assert.equal(counterOffers(s, content, party).filter((o) => !o.bid).length, 0, 'the clerk sells no shelf');
    assert.equal(ankaufGold(s, content, party, 'obj.test.pelt', 2), 22);
});

test('Handel 1.5: "I sell the pelts to the clerk" stands as the engine bid (price tag); his acceptance next sells at it', () => {
    const s = guildDesk();
    const before = coin(s);
    const text = 'I sell my wolf pelts to the clerk.';
    const r = run(s, [{ seq: 1, type: 'sell', object: 'obj.test.pelt', qty: null, to: party, min_gold: null, quote: text }], text);
    assert.match(r.out.actions.join('\n'), /NOT SOLD YET — .*88 gold.*PREISSCHILD — .* kauft .*Wolf Pelt.* · 88 Gold \(Ankauf der Engine\)/);
    assert.equal(coin(r.state), before);
    assert.ok(!r.state.decisions.some((d) => d.kind === 'sale'), 'no open sale for the narrator to price');
    const bid = Object.values(r.state.offers).find((o) => o.bid && o.status === 'open' && o.src === 'engine');
    assert.equal(bid.price_gold, 88);
    const deal = run(r.state, [{ seq: 1, type: 'offer.accept', offer: bid.id, lines: null, qty: null, quote: 'Deal.' }], 'Deal.');
    assert.equal(coin(deal.state), before + 88, deal.out.actions.join('\n'));
    assert.equal(deal.state.objects['obj.test.pelt'].holder.entity, party);
});

test('Handel 1.5 / Z6: his own lowest price up to the engine price sells at once; above it nothing is sold', () => {
    const s = guildDesk();
    const before = coin(s);
    const ok = run(s, [{ seq: 1, type: 'sell', object: 'obj.test.claw', qty: null, to: party, min_gold: 60,
        price_evidence: { basis: 'total', quote: 'at least 60 gold' }, quote: 'I sell my wolf claws to the clerk for at least 60 gold.' }], 'I sell my wolf claws to the clerk for at least 60 gold.');
    assert.equal(coin(ok.state), before + 66, ok.out.actions.join('\n'));
    const high = run(s, [{ seq: 1, type: 'sell', object: 'obj.test.claw', qty: null, to: party, min_gold: 90,
        price_evidence: { basis: 'total', quote: 'at least 90 gold' }, quote: 'I sell my wolf claws to the clerk for at least 90 gold.' }], 'I sell my wolf claws to the clerk for at least 90 gold.');
    assert.equal(coin(high.state), before);
    assert.match(high.out.actions.join('\n'), /below his lowest price of 90 gold/);
});

test('Handel 1.5 / GPT-Korrektur 4: a firm narrated bid for engine-valued goods is not captured; the engine buys at its price, the said amount is told', async () => {
    const { applyWorldLegacy: applyWorld } = await import('./finance_legacy.js');
    const s = guildDesk();
    s.last.outcome = { c: true };
    const prose = 'The clerk weighs the pelts. "120 gold for the eight pelts."';
    const r = applyWorld(s, content, { scene: s.scene.at, expected: {}, deltas: [{ seq: 1, type: 'bid', buyer: party, lines: [{ object: 'obj.test.pelt', qty: 8 }],
        price_gold: 120, said: '120 gold for the eight pelts', phase: 'firm', condition: null, pricing: { basis: 'total', quote: '120 gold for the eight pelts' } }] }, { msg: 50, prose });
    const bid = r.events.find((e) => e.t === 'offer.created' && e.d.offer.bid)?.d.offer;
    assert.equal(bid?.price_gold, 88, 'the engine price, not the narrated 120');
    assert.ok(r.system.some((x) => /^PREISSCHILD — .* kauft .*Wolf Pelt.* · 88 Gold \(erzählt: 120 Gold; es gilt der Engine-Preis\)$/.test(x)), JSON.stringify(r.system));
    assert.deepEqual(r.events.filter((e) => e.t === 'delta.rejected' && e.d.rule === 'price_told').map((e) => [e.d.item.told_gold, e.d.item.price_gold]), [[120, 88]]);
});
