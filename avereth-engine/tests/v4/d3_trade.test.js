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

// Handel Stufe 3: Test "D3 M3-W-32063 #28: "Five gold, the night" said twice binds; his limit of 5 buys the bed after the reply" entfernt – R5: keine Vorauskäufe – seine Grenze ohne BOOK-Zeile wird Kaufwunsch, die Antwort bucht nicht

test('D3 M3-W-32063 #31: his plain "pay the innkeeper" for the named price buys it; no hand-over verb is required', async () => {
    const g = await inn();
    const keeper = idOf(g, 'Brenna');
    await say(g, 'I ask about a bed.');
    // Testarchitektur 2.0: die Wirtin nennt den Richtpreis 7 (content/prices.json); geprüft wird die Zahlung ohne Übergabeverb
    await g.reply(INN_REPLY.replace(/Five gold/g, 'Seven gold').replace(/five gold/g, 'seven gold'), { expected: {}, deltas: [{ seq: 1, type: 'offer', seller: keeper, lines: [LINE('a cot upstairs and breakfast', 7, 'Seven gold, the night')] }] });
    const offer = open(g, (o) => o.seller === keeper)[0];
    assert.equal(offer?.lines[0].terms, 'firm', 'the price is stored and binds');
    const before = coin(g);
    await say(g, 'I book the cot for the night at seven gold, pay the innkeeper, then sleep until morning.', { type: 'pay', to: keeper, amount_gold: 7, for: 'the cot upstairs and breakfast',
        money: { quote: 'seven gold' }, recipient_quote: 'the innkeeper', quote: 'I book the cot for the night at seven gold, pay the innkeeper' });
    assert.equal(coin(g), before - 7, steps(g));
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
    // Handel Stufe 3: die Zahlungsworte "Five gold? Maybe … tomorrow" prüft keine Wortregel mehr; ob er jetzt handelt,
    // liest der Planner (kein trade/pay für eine Frage oder eine spätere Zahlung)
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

// Handel Stufe 3: Test "D3 M3-M-32059-T1 #76/#77: the sale the reply tells for the lot is one card for all three; #pay sells the lot once" entfernt – R5: eine erzählte Verkaufshandlung bucht nicht und erzeugt keine Verkaufskarte

// replay b18-rogue #196 (found in the replay review of D3: plates 138 gold, claws 15 gold, the claws' card lost to the
// plates' lot): a sale step the reply prices on its own keeps its own card; one told with the same total joins the lot
// Handel Stufe 3: Test "D3 protection: sale steps the reply prices apart stay apart (two cards, own prices); the same told total is one lot" entfernt – R5: aus Antwortpreisen entstehen keine Verkaufskarten mehr

test('D3 protection: a lot bid in silver or per piece is no gold total (the reader of reply prices)', async () => {
    // Handel Stufe 3 (R5): die erzählte Verkaufskarte entfällt; der Preisleser der erfassten Antwortpreise bleibt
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
    // Handel Stufe 3 (cmd-2.0): pay {to, gold, for}; ein Zweck macht die Zahlung zur Karte
    await say(g, 'I hold out the five gold. "There\'s the coin. Show me the exact spot now."', { type: 'pay', to: drovers, gold: 5, for: 'showing him the spot', quote: 'I hold out the five gold. "There\'s the coin.' });
    assert.doesNotMatch(steps(g), /someone else/);
    assert.ok(g.state().decisions.some((d) => d.kind === 'payment' && d.route === 'free' && d.amount_gold === 5), 'a free payment stays a card');
    assert.equal(coin(g), before);
    // a step that asks with its own line: that line is the System's question
    await g.reply('The big drover waits.', { expected: {}, deltas: [] });
    // a purchase without a BOOK line is a wish (trade without line): no coin, no bare "which one?"
    await say(g, 'I pay the drovers five gold to buy it.', { type: 'trade', line: null, with: drovers, what: 'it', side: 'buy', qty: null, alt: [], limit: 5, quote: 'I pay the drovers five gold to buy it' });
    assert.doesNotMatch(steps(g), /which one\?/);
    assert.match(steps(g), /WANTS TO BUY/);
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
    assert.match(out, /not 2 of small draft of lamp oil: 1 on offer/, 'one small draft is stored; the supply rule says so');
    assert.equal(coin(g), before, 'nothing bought, nothing paid');
    reloaded(g);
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
