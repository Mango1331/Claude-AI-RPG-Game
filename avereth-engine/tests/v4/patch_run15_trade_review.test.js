import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { loadProductContent } from '../helpers.js';
import { applyEvent } from '../../src/state.js';
import { resolveCommands } from './adapted/commands.js';
import { applyWorld } from './wire_d.js';
const content = await loadProductContent();
const f = JSON.parse(fs.readFileSync(new URL('./fixtures/run15_trade.json', import.meta.url)));
const clone = structuredClone;
function run(state, commands) {
    const s = clone(state), events = [];
    resolveCommands(s, content, commands, e => { events.push(e); applyEvent(s, e); }, { c: true, msg: 193 });
    return { state: s, events };
}
const payments = r => r.events.filter(e => e.t === 'coin.changed');
const sale = () => { const s = clone(f.cases.wrongParty.state); s.offers['offer.t52.6'].price_gold = 4; return s; };
const accept = (quote, agreed_gold = null) => ({ seq: 1, type: 'offer.accept', offer: 'offer.t52.6', party_words: 'Doss', agreed_gold, quote });

// Handel Stufe 3 (consentOf Z6): a unit rate in his words is no whole total; the 4 gold bid gets its price tag card
// (decision dec.pay…, 4 gold), nothing is booked before his button. Formerly: the unit rate accepted the bid.
test('review A (Stufe 3): four plates at 1 gold each give the 4 gold bid its price tag, no booking', () => {
    for (const agreed of [null, 4]) {
        const r = run(sale(), [accept('Deal, Doss. All four at 1 gold a plate.', agreed)]);
        assert.equal(payments(r).length, 0);
        assert.equal(r.state.decisions.at(-1).amount_gold, 4);
    }
});
test('review A: a different unit rate still cannot accept that bid', () => {
    assert.equal(payments(run(sale(), [accept('Deal, Doss. All four at 2 gold a plate.', 8)])).length, 0);
});
// Handel Stufe 3 (Z6): likewise for purchase quantities and partial lots – the card names the stored total, nothing is paid
test('review A (Stufe 3): a unit price in his words for purchase quantities and partial lots gives a price tag, no booking', () => {
    for (const qty of [4, 3]) {
        const s = clone(f.cases.duplicate.state), o = s.offers[f.cases.duplicate.commands[0].offer];
        o.lines = [{ ...o.lines[0], what: 'water flasks', qty: 4, price_gold: 4 }];
        const r = run(s, [{ seq: 1, type: 'offer.accept', offer: o.id, lines: ['l1'], qty, agreed_gold: qty,
            quote: `I'll take ${qty} water flasks at 1 gold each.` }]);
        assert.equal(payments(r).length, 0);
    }
});
// Handel Stufe 3: "The 80 gold pair then, sixpence off" names the engine's 80 gold and he pays 80 in the same message: booked
// once at 80 (his pay is the trade's coin, never a second payment). A discount without a gold amount is no contradiction
// (documented limitation; formerly the discount word stopped the booking).
test('review A (Stufe 3): the named 80 gold pair with a discount word but no gold amount books 80 once', () => {
    const c = f.cases.duplicate, r = run(c.state, c.commands);
    assert.equal(payments(r).length, 1); assert.equal(payments(r)[0].d.delta, -80);
});
test('review A: explicit acceptance of the already repriced discount books once', () => {
    const c = f.cases.duplicate, s = clone(c.state), a = clone(c.commands[0]);
    s.offers[a.offer].lines[0].price_gold = 74;
    s.offers[a.offer].lines[0].said = 'The agreed discount price is 74 gold.';
    a.agreed_gold = 74; a.quote = 'Deal. I accept the agreed discount price of 74 gold.';
    const r = run(s, [a, { ...c.commands[2], seq: 2, amount_gold: 74, quote: 'I pay for the pair.' }]);
    assert.equal(payments(r).length, 1); assert.equal(payments(r)[0].d.delta, -74);
});
function goods(said, prose = said) {
    const c = f.cases.advice, seller = 'npc.npcguild_keeper_glassmere';
    return applyWorld(clone(c.state), content, { scene: c.state.scene.at, expected: {}, deltas: [
        { seq: 1, type: 'offer', seller, lines: [{ what: 'iron sword', kind: 'goods', qty: 1, price_gold: 80, said }] },
    ] }, { msg: c.i, prose });
}
test('review B: named third-party goods advice cannot become the speaker’s offer', () => {
    const r = goods('Hessel sells an iron sword for 80 gold.');
    assert.equal(r.events.filter(e => e.t === 'offer.created').length, 0);
});
test('review B: a named foreign seller in quoted dialogue is also advice', () => {
    const said = 'Hessel sells an iron sword for 80 gold.';
    assert.equal(goods(said, `She says, "${said}"`).events.filter(e => e.t === 'offer.created').length, 0);
});
test('review B: the present seller can offer their own goods', () => {
    assert.equal(goods('I sell an iron sword for 80 gold.').events.filter(e => e.t === 'offer.created').length, 1);
});
test('review B: explicit brokerage for those goods remains valid', () => {
    assert.equal(goods('I can arrange an iron sword from Hessel for 80 gold.').events.filter(e => e.t === 'offer.created').length, 1);
});
test('review B: third-person narration about the actual seller remains valid', () => {
    const c = f.cases.price, said = 'Doss sells an iron sword for 80 gold.';
    const r = applyWorld(clone(c.state), content, { scene: c.state.scene.at, expected: {}, deltas: [
        { seq: 1, type: 'offer', seller: 'npc.doss', lines: [{ what: 'iron sword', kind: 'goods', qty: 1, price_gold: 80, said }] },
    ] }, { msg: 52, prose: said });
    assert.equal(r.events.filter(e => e.t === 'offer.created').length, 1);
});
