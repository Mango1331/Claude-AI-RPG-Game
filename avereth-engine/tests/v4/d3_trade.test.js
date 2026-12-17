// Nutzertest D3 (ENT-430, Entscheidung „Allgemeiner Handel“, Variante B): Planer und Extraktor stärker vertrauen,
// sprachliche Beweispflichten reduzieren. Klare Geschäfte gehen direkt, unklare über die bestehenden Karten. Die Engine
// behält Geld, Mengen, Besitz, Guthaben, verfügbare Waren, autorisierte Zustimmung und den Schutz vor Doppelbuchungen.
// Originale (OpenRouter-Naturtest 10.12.2026, Stand K15/K17):
//   M3-W-32063 #28–#31  „Five gold, the night“ zweimal gesagt: kein Angebot (no_action_anchor), vier Eingaben ohne Bett
//   M3-M-32059-T1 #73–#77  Partiegebot 34/31 Gold verworfen (unterbrochene Rede, several_numbers); die Karte verkaufte die
//                          Haut allein für den Partiepreis 31
//   M4-G-31027 #16  „the big drover“ für die Treiber: „CLARIFY — which one?“ ohne Auswahl
// Synthetische Antworten im geltenden Vertrag (cmd/delta); kein Provider, kein Netz, keine persönlichen Daten.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadProductContent } from '../helpers.js';
import { campaign, say, walk, inject, outcomeOf } from './patch8_lib.js';
import { foldChat } from '../../src/host.js';
import { validateState } from '../../src/validate.js';
import { reportedPrice } from '../../src/v4/finance_evidence.js';

const content = await loadProductContent();
const coin = (g) => g.state().entities.pc.sheet.gold;
const idOf = (g, name) => Object.keys(g.state().entities).find((id) => g.state().entities[id].name === name);
const open = (g, pred = () => true) => Object.values(g.state().offers).filter((o) => o.status === 'open' && pred(o));
const steps = (g) => outcomeOf(g).actions.join('\n');
function reloaded(g) {
    const again = foldChat(structuredClone(g.chat)).state;
    assert.deepEqual(again, g.state());
    assert.deepEqual(validateState(again, content), []);
}
const PERSON = (ref, name, role) => ({ seq: 1, type: 'person.new', ref, name, role, desc: [role], present: true, relevant: true, threat: false, at: null, band: 'SHORT' });
const LINE = (what, price_gold, said, more = {}) => ({ what, kind: 'service', service: 'lodging', qty: 1, price_gold, said, effect: null, teaches: null, equipment: null, base: null, quality: null,
    phase: 'firm', condition: null, pricing: { basis: 'total', quote: said }, ...more });

/** Alaric at an inn with its keeper. */
async function inn() {
    const g = await campaign(content, { cls: 'Warrior', skills: 'Heavy Slash + Guard' });
    await walk(g, 'loc.alderwatch', { text: '*i walk into town to the Lens and Ladle*', at: { new: { name: 'The Lens and Ladle', kind: 'site', parent: 'loc.alderwatch' } },
        deltas: [PERSON('keeper', 'Brenna', 'innkeeper')], prose: 'The Lens and Ladle is warm. Brenna, the innkeeper, looks up from the bar.' });
    return g;
}
const INN_REPLY = `"Bed for the night?" she said. "Five gold, the night — five gold gets you a cot upstairs and breakfast with it." She nodded him toward the stair. "You can see it's decent," she said. "Five gold, the night. Pay when you like."`;

test('D3 M3-W-32063 #28: "Five gold, the night" said twice binds; his limit of 5 buys the bed after the reply', async () => {
    const g = await inn();
    const keeper = idOf(g, 'Brenna');
    const before = coin(g);
    await say(g, 'I take a bed at the Lens and Ladle for 5 gold.', { type: 'buy', what: 'a bed for the night', from: keeper, qty: null, max_gold: 5, any_price: false,
        price_evidence: { basis: 'total', quote: '5 gold' }, quote: 'I take a bed at the Lens and Ladle for 5 gold' });
    assert.match(steps(g), /BUYS — a bed for the night if the price is at most 5 gold/);
    await g.reply(INN_REPLY, { expected: { 1: { priced: true } }, deltas: [{ seq: 2, type: 'offer', seller: keeper,
        lines: [LINE('a bed for the night (a cot upstairs and breakfast with it)', 5, 'Five gold, the night')] }] });
    assert.equal(coin(g), before - 5, 'the bed is bought within his limit');
    reloaded(g);
});

test('D3 M3-W-32063 #31: his plain "pay the innkeeper" for the named price buys it; no hand-over verb is required', async () => {
    const g = await inn();
    const keeper = idOf(g, 'Brenna');
    await say(g, 'I ask about a bed.');
    await g.reply(INN_REPLY, { expected: {}, deltas: [{ seq: 1, type: 'offer', seller: keeper, lines: [LINE('a cot upstairs and breakfast', 5, 'Five gold, the night')] }] });
    const offer = open(g, (o) => o.seller === keeper)[0];
    assert.equal(offer?.lines[0].terms, 'firm', 'the price is stored and binds');
    const before = coin(g);
    await say(g, 'I book the cot for the night at five gold, pay the innkeeper, then sleep until morning.', { type: 'pay', to: keeper, amount_gold: 5, for: 'the cot upstairs and breakfast',
        money: { quote: 'five gold' }, recipient_quote: 'the innkeeper', quote: 'I book the cot for the night at five gold, pay the innkeeper' });
    assert.equal(coin(g), before - 5, steps(g));
    assert.doesNotMatch(steps(g), /NOT PAID/);
    reloaded(g);
});

test('D3 protection: a payment his words ask or put off stays unpaid; a price the reply does not say binds nothing', async () => {
    const g = await inn();
    const keeper = idOf(g, 'Brenna');
    await say(g, 'I ask about a bed.');
    // the extractor reports 4 gold; the reply says five: no price of 4 is stored
    await g.reply(INN_REPLY, { expected: {}, deltas: [{ seq: 1, type: 'offer', seller: keeper, lines: [LINE('a cot upstairs', 4, 'a cot upstairs')] }] });
    assert.deepEqual(open(g, (o) => o.seller === keeper && o.lines.some((l) => l.price_gold === 4)), []);
    await g.reply(INN_REPLY, { expected: {}, deltas: [{ seq: 1, type: 'offer', seller: keeper, lines: [LINE('a cot upstairs', 5, 'Five gold, the night')] }] });
    const before = coin(g);
    await say(g, 'Five gold? Maybe I pay the innkeeper tomorrow.', { type: 'pay', to: keeper, amount_gold: 5, for: 'the cot upstairs', money: { quote: 'Five gold' }, recipient_quote: 'the innkeeper',
        quote: 'Five gold? Maybe I pay the innkeeper tomorrow.' });
    assert.equal(coin(g), before, 'no coin moves on a question or a later payment');
    reloaded(g);
});

// ---- M3-M-32059-T1: the lot of adder parts
const PARTS = [
    { id: 'obj.test.shed_skin', name: 'fresh six-foot adder shed skin', qty: 1 },
    { id: 'obj.test.fang', name: 'Marsh Adder Fang', qty: 5 },
    { id: 'obj.test.venom', name: 'Marsh Adder Venom Sac', qty: 3 },
];
async function shop() {
    const g = await campaign(content, { cls: 'Mage', skills: 'Arcane Bolt + Arcane Ward' });
    await walk(g, 'loc.alderwatch', { text: '*i walk to the monster-parts shop*', at: { new: { name: "Odgena's monster-parts shop", kind: 'site', parent: 'loc.alderwatch' } },
        deltas: [PERSON('woman', 'Wenna', 'shopkeeper')], prose: 'Behind the counter the shopkeeper, Wenna, looks up.' });
    inject(g, PARTS.map((p) => ({ t: 'object.created', d: { object: { id: p.id, name: p.name, kind: 'resource', stack: p.qty > 1, qty: p.qty, unit: null, holder: { entity: 'pc' }, marks: [], for_quests: [], source: { how: 'test' } } } })));
    return g;
}
const LOT = (price, said, quote, more = {}) => ({ seq: 1, type: 'bid', buyer: null, lines: PARTS.map((p) => ({ object: p.id, qty: p.qty })), price_gold: price, said,
    phase: 'firm', condition: null, pricing: { basis: 'total', quote }, ...more });
const R147 = `"The skin, fresh like this, whole shed — colleges take them." She turned. "For the lot, everything on the bench — the fresh skin, all five fangs, all three sacs —" she counted on her fingers, touching each item as she named it, "— I give you thirty-four gold. Thirty-four, whole, in coin, now."`;
const R149 = `"So. All of it, one lot, as it lies on my bench here." She held up one hand. "Thirty-one gold. Thirty-one, whole coin, for the lot — the shed skin, the five fangs, the three sacs. That is my total."`;
const held = (g) => PARTS.map((p) => g.state().objects[p.id]?.holder?.entity ?? null);

test('D3 M3-M-32059-T1 #73/#74: the lot bid in interrupted speech binds; "Thirty-four it is" sells all three once for 34', async () => {
    const g = await shop();
    const buyer = idOf(g, 'Wenna');
    await say(g, 'I show her the fresh adder skin, fangs and venom sacs, and ask what she\'ll offer for the lot.');
    await g.reply(R147, { expected: {}, deltas: [LOT(34, 'For the lot, everything on the bench — the fresh skin, all five fangs, all three sacs — I give you thirty-four gold. Thirty-four, whole, in coin, now.', 'thirty-four gold', { buyer })] });
    const bid = open(g, (o) => o.bid)[0];
    assert.equal(bid?.price_gold, 34, 'the bid is stored');
    assert.equal(bid.terms, 'firm');
    const before = coin(g);
    await say(g, '"Thirty-four it is — the lot is yours." I accept her offer and take the coin.',
        ...PARTS.map((p, i) => ({ seq: i + 1, type: 'sell', object: p.id, qty: p.qty, to: buyer, min_gold: null, price_evidence: null, quote: '"Thirty-four it is — the lot is yours." I accept her offer and take the coin.' })));
    assert.equal(coin(g), before + 34, steps(g));
    assert.deepEqual(held(g), [buyer, buyer, buyer]);
    reloaded(g);
});

test('D3 M3-M-32059-T1 #75: "Thirty-one gold … the five fangs, the three sacs" binds 31 for the lot (several numbers)', async () => {
    const g = await shop();
    const buyer = idOf(g, 'Wenna');
    await say(g, 'I ask what she offers for the lot.');
    await g.reply(R149, { expected: {}, deltas: [LOT(31, 'Thirty-one gold. Thirty-one, whole coin, for the lot — the shed skin, the five fangs, the three sacs. That is my total.',
        'Thirty-one gold. Thirty-one, whole coin, for the lot — the shed skin, the five fangs, the three sacs. That is my total.', { buyer })] });
    assert.equal(open(g, (o) => o.bid)[0]?.price_gold, 31);
});

test('D3 M3-M-32059-T1 #76/#77: the sale the reply tells for the lot is one card for all three; #pay sells the lot once', async () => {
    const g = await shop();
    const buyer = idOf(g, 'Wenna');
    const before = coin(g);
    const words = 'Thirty-one gold, whole coin, for the shed skin, the five fangs and the three unmilked sacs, as they lie on your bench — say it back and take it, I accept.';
    await say(g, words, { type: 'sell', object: PARTS[0].id, qty: null, to: buyer, min_gold: 31, price_evidence: { basis: 'total', quote: 'Thirty-one gold, whole coin, for the shed skin, the five fangs and the three unmilked sacs' }, quote: words });
    await g.reply('Her hand came off the lid and she pushed the stack across. She took the shed skin, the fangs and the sacs.', { expected: { 1: { sold: true, price_gold: 31 } }, deltas: [
        ...PARTS.map((p, i) => ({ seq: i + 2, type: 'object.move', object: p.id, to: buyer, qty: p.qty > 1 ? p.qty : null })),
        { seq: 9, type: 'coin.gift', from: buyer, gold: 31, why: 'payment for the shed skin, five fangs and three sacs', said: 'pushed the stack across', phase: 'transferred', relation: 'trade_settlement', money: { quote: 'the stack' }, repeat_of: null },
    ] });
    assert.equal(coin(g), before, 'the told sale itself pays nothing');
    const card = g.state().decisions.find((d) => d.kind === 'payment' && d.route === 'sale');
    assert.ok(card, 'a sale card');
    assert.equal(card.amount_gold, 31);
    assert.deepEqual(card.items.map((x) => [x.object, x.units]), PARTS.map((p) => [p.id, p.qty]), 'the card is for the whole lot');
    assert.equal(g.state().decisions.filter((d) => d.kind === 'payment' && d.route === 'sale').length, 1, 'one card');
    await say(g, `#pay ${card.id}`);
    assert.equal(coin(g), before + 31, 'the lot sold once for its one total');
    assert.deepEqual(held(g), [buyer, buyer, buyer]);
    reloaded(g);
});

// replay b18-rogue #196 (found in the replay review of D3: plates 138 gold, claws 15 gold, the claws' card lost to the
// plates' lot): a sale step the reply prices on its own keeps its own card; one told with the same total joins the lot
test('D3 protection: sale steps the reply prices apart stay apart (two cards, own prices); the same told total is one lot', async () => {
    for (const [prices, cards] of [[[20, 5], [[20, [PARTS[0].id]], [5, [PARTS[1].id]]]], [[25, 25], [[25, [PARTS[0].id, PARTS[1].id]]]]]) {
        const g = await shop();
        const buyer = idOf(g, 'Wenna');
        const words = 'I sell her the shed skin and the five fangs.';
        await say(g, words, { type: 'sell', object: PARTS[0].id, qty: null, to: buyer, min_gold: null, price_evidence: null, quote: words },
            { type: 'sell', object: PARTS[1].id, qty: null, to: buyer, min_gold: null, price_evidence: null, quote: words });
        await g.reply('She took the skin and the fangs and counted out coin.', { expected: { 1: { sold: true, price_gold: prices[0] }, 2: { sold: true, price_gold: prices[1] } } });
        const open = g.state().decisions.filter((d) => d.kind === 'payment' && d.route === 'sale' && d.state === 'needs_confirmation');
        assert.deepEqual(open.map((d) => [d.amount_gold, (d.items || [{ object: d.object }]).map((x) => x.object)]), cards, String(prices));
        reloaded(g);
    }
});

test('D3 protection: a lot card sells nothing once part of the lot is gone; a lot bid in silver or per piece is no gold total', async () => {
    const g = await shop();
    const buyer = idOf(g, 'Wenna');
    const before = coin(g);
    const words = 'Thirty-one gold for the lot.';
    await say(g, words, { type: 'sell', object: PARTS[0].id, qty: null, to: buyer, min_gold: 31, price_evidence: { basis: 'total', quote: 'Thirty-one gold' }, quote: words });
    await g.reply('She takes the skin, the fangs and the sacs for thirty-one gold.', { expected: { 1: { sold: true, price_gold: 31 } }, deltas: PARTS.map((p, i) => ({ seq: i + 2, type: 'object.move', object: p.id, to: buyer, qty: p.qty > 1 ? p.qty : null })) });
    const card = g.state().decisions.find((d) => d.kind === 'payment' && d.route === 'sale');
    inject(g, [{ t: 'object.moved', d: { id: PARTS[1].id, to: { loc: g.state().scene.at } } }]);
    await say(g, `#pay ${card.id}`);
    assert.equal(coin(g), before, 'nothing sold: the complete lot is no longer his');
    assert.equal(g.state().objects[PARTS[0].id].holder.entity, 'pc');
    // the reader: silver is no gold, a price per piece is no lot total, a number the reply does not say is none
    const rp = (prose, gold, said, more = {}) => reportedPrice(prose, gold, { said, ...more });
    assert.equal(rp('"Two silver for the lot," she says.', 2, 'Two silver for the lot').state, 'missing');
    assert.equal(rp('"Four gold each for the fangs," she says.', 4, 'Four gold each for the fangs', { units: 5, goods: ['fang'] }).state, 'contradicted');
    assert.equal(rp('"Thirty-four gold for the lot."', 40, 'Thirty-four gold for the lot').state, 'missing');
    assert.equal(rp('"Five or six gold, I would say."', 5, 'Five or six gold').state, 'missing');
    assert.equal(rp('He lays fifty-six nails on the bench. "That is my offer."', 56, 'He lays fifty-six nails on the bench').state, 'missing', 'a count of things is no price');
    assert.equal(rp('"I have 56 gold in my purse." He adds, "I have named no price."', 56, 'I have named no price').state, 'missing', 'money elsewhere in the reply is none');
    assert.equal(rp('"For the lot —" she counts, "— thirty-four gold."', 34, 'For the lot — thirty-four gold.').gold, 34, 'interrupted speech');
    assert.equal(rp('"Fifteen for a basket to order," he says.', 15, 'Fifteen for a basket to order').gold, 15, 'one coin: a bare price in its own words');
});

test('D3 M4-G-31027 #16: "the big drover" names the drovers; a payment step that asks shows its own line, never a bare "which one?"', async () => {
    const g = await campaign(content, { cls: 'Mage', skills: 'Arcane Bolt + Arcane Ward' });
    await walk(g, 'loc.alderwatch', { text: '*i wade over to the drovers*', at: { new: { name: 'Ryewell Ford', kind: 'site', parent: 'loc.alderwatch' } },
        deltas: [PERSON('drovers', 'drovers', 'drovers')], prose: 'The drovers wait on the bank.' });
    const drovers = idOf(g, 'drovers');
    const before = coin(g);
    await say(g, 'I hold out the five gold. "There\'s the coin. Show me the exact spot now."', { type: 'pay', to: drovers, amount_gold: 5, for: 'showing him the spot', money: { quote: 'the five gold' },
        recipient_quote: 'the big drover', quote: 'I hold out the five gold. "There\'s the coin.' });
    assert.doesNotMatch(steps(g), /someone else/);
    assert.ok(g.state().decisions.some((d) => d.kind === 'payment' && d.route === 'free' && d.amount_gold === 5), 'a free payment stays a card');
    assert.equal(coin(g), before);
    // a step that asks with its own line: that line is the System's question
    await g.reply('The big drover waits.', { expected: {}, deltas: [] });
    const r = await say(g, 'I pay the drovers five gold to buy it.', { type: 'pay', to: drovers, amount_gold: 5, for: null, money: { quote: 'five gold' }, recipient_quote: 'the drovers', quote: 'I pay the drovers five gold to buy it.' });
    assert.equal(r.action, 'panels');
    const panel = r.panels.join('\n');
    assert.doesNotMatch(panel, /which one\?/, panel);
    assert.match(panel, /NOT PAID — which offered goods or service is this payment for\?/, panel);
    assert.equal(coin(g), before);
});

test('D3 protection: an offered ware he only "takes" stays the seller\'s; a purchase card at its price; #pay buys it once', async () => {
    const g = await campaign(content, { cls: 'Mage', skills: 'Arcane Bolt + Arcane Ward' });
    const GOODS = (what, price_gold, said) => ({ ...LINE(what, price_gold, said), kind: 'goods', service: null, equipment: false });
    await walk(g, 'loc.alderwatch', { text: '*i walk to the shop*', at: { new: { name: "Odo's Sundries", kind: 'site', parent: 'loc.alderwatch' } },
        deltas: [PERSON('keeper', 'Odo', 'shopkeeper'), { seq: 2, type: 'offer', seller: 'keeper', lines: [GOODS('a torch', 2, '2 gold')] }], prose: 'Odo looks up. "A torch, 2 gold."' });
    const before = coin(g);
    await say(g, 'I take the torch and walk out.', { type: 'take', object: { new: 'torch' }, qty: null, quote: 'I take the torch' });
    assert.match(steps(g), /NOT TAKEN — a torch is Odo's ware for sale/);
    await g.reply('He reaches for the torch; Odo raises an eyebrow.', { expected: { 1: { taken: true } }, deltas: [] });
    const mine = () => Object.values(g.state().objects).filter((o) => o.holder?.entity === 'pc' && /torch/i.test(o.name));
    assert.deepEqual(mine(), [], 'no free torch');
    assert.equal(coin(g), before);
    const card = g.state().decisions.find((d) => d.kind === 'payment' && d.route === 'offer');
    assert.equal(card?.amount_gold, 2);
    await say(g, `#pay ${card.id}`);
    assert.equal(coin(g), before - 2);
    assert.equal(mine().length, 1, 'bought once');
    reloaded(g);
});

// Nutzertest Phase 1, N1-T-41003 #8 (Stand N1 a4f346c6): „the small draft twice and the full draught *i say and pay 10
// gold*“; der Planer nannte die Zeilen ["l1","l1","l2"]. pickLines las l1 einmal: „standing offer is 8 gold for small
// draft …, full draught …, concentrate …“ (alle Zeilen), eine falsche Ablehnung seiner richtigen 10 Gold.
// Handel Stufe 1.2 (Fachplan Handel 11 §3.1, HF1-A): Manatränke haben jetzt ihren Katalogpreis (Engine-Zeile, eine je
// Schlüssel); die Absicht dieses Tests (Mengenzählung, Bestand, sein Betrag) prüft dieselbe Lage mit Ware ohne Preisregel.
async function apothecary() {
    const g = await campaign(content, { cls: 'Mage', skills: 'Arcane Bolt + Arcane Ward' });
    const GOODS = (what, price_gold, said) => ({ ...LINE(what, price_gold, said), kind: 'goods', service: null, equipment: false });
    await walk(g, 'loc.alderwatch', { text: '*i walk to the apothecary*', at: { new: { name: 'Apothecary', kind: 'site', parent: 'loc.alderwatch' } },
        deltas: [PERSON('keeper', 'Wenna', 'apothecary'), { seq: 2, type: 'offer', seller: 'keeper', lines: [GOODS('small draft of lamp oil', 2, 'Two gold'), GOODS('full draught of lamp oil', 6, 'Six gold'), GOODS('mana concentrate', 4, 'Four gold')] }],
        prose: 'Wenna sets out three vials. "Small draft, two gold. Full draught, six gold. The concentrate, four gold."' });
    return { g, offer: open(g, (o) => o.seller === idOf(g, 'Wenna'))[0] };
}

test('Nutzertest N1-T-41003 #8: a line the plan names twice is counted twice; his 10 gold is no price conflict, the supply answers', async () => {
    const { g, offer } = await apothecary();
    const before = coin(g);
    await say(g, 'the small draft twice and the full draught *i say and pay 10 gold*', { type: 'offer.accept', offer: offer.id, lines: ['l1', 'l1', 'l2'], qty: null, party_words: null,
        agreed_gold: 10, price_evidence: { basis: 'total', quote: 'i say and pay 10 gold' }, quote: 'the small draft twice and the full draught *i say and pay 10 gold*' });
    const out = steps(g);
    assert.doesNotMatch(out, /standing offer is 8 gold|differs from this offer's 8 gold/, 'his 10 gold is the price of what he chose');
    assert.match(out, /only 1 of small draft of lamp oil is on offer/, 'one small draft is stored; the supply rule says so');
    assert.equal(coin(g), before, 'nothing bought, nothing paid');
    reloaded(g);
});

test('Nutzertest N1-T-41003 #8 protection: the counted lines price exactly; another amount stays a conflict naming only his choice', async () => {
    const { pickLines } = await import('../../src/v4/trade.js');
    const { priceConflictNote } = await import('../../src/v4/planner.js');
    const offer = { seller: 'Wenna', lines: [{ id: 'l1', what: 'stew', kind: 'service', service: 'meal', qty: 1, price_gold: 3 }, { id: 'l2', what: 'bread', kind: 'goods', qty: 1, price_gold: 1 }, { id: 'l3', what: 'ale', kind: 'goods', qty: 1, price_gold: 2 }] };
    const two = pickLines(offer, ['l1', 'l1', 'l2']);
    assert.equal(two.gold, 7);
    assert.deepEqual(two.picks.map((p) => [p.line.id, p.units]), [['l1', 2], ['l2', 1]]);
    assert.equal(pickLines(offer, ['l1', 'l2']).gold, 4, 'named once: one lot each, as before');
    assert.equal(pickLines(offer, ['l1'], 3).gold, 9, 'a quantity of one line, as before');
    assert.ok(pickLines(offer, ['l1', 'l1', 'l2'], 2).clarify, 'one quantity for several positions stays a question');
    assert.match(priceConflictNote(offer, 7, 10, ['l1', 'l1', 'l2']), /^Wenna's standing offer is 7 gold for 2 × stew, bread; you named 10 gold/);
    assert.match(priceConflictNote(offer, 6, 5, null), /for stew, bread, ale;/, 'without a choice every line, as before');
});

test('Nutzertest N1-T-41003 #8 protection: a served meal named twice is two servings, bought once for their total', async () => {
    const g = await inn();
    const keeper = idOf(g, 'Brenna');
    await say(g, 'I ask about supper.');
    await g.reply('"Stew, three gold a bowl," Brenna said.', { expected: {}, deltas: [{ seq: 1, type: 'offer', seller: keeper, lines: [{ ...LINE('bowl of stew', 3, 'three gold a bowl'), service: 'meal' }] }] });
    const offer = open(g, (o) => o.seller === keeper)[0];
    const before = coin(g);
    await say(g, 'two bowls of stew *i say and pay 6 gold*', { type: 'offer.accept', offer: offer.id, lines: ['l1', 'l1'], qty: null, party_words: null, agreed_gold: 6,
        price_evidence: { basis: 'total', quote: 'i say and pay 6 gold' }, quote: 'two bowls of stew *i say and pay 6 gold*' });
    assert.equal(coin(g), before - 6, 'two servings for 6, once');
    reloaded(g);
});
