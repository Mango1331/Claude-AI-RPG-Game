// Nutzertest D2 (ENT-429, Händlerpreise Variante B): Händler dürfen Angebote und Preise ändern, auch im selben Gespräch.
// Geschützt ist der Preis einer vom Spieler bereits angenommenen konkreten Kaufentscheidung: kein unangeforderter höherer
// Abzug; ein anderes Angebot ist eine neue Entscheidung des Spielers. Synthetische Kette (Kerzenhändler Tam).
import test from 'node:test';
import assert from 'node:assert/strict';
import { QUIET, withForce, J, PERSON, OFFER, LINE, newCampaign, act, answer, who, gold, openOffer, whole } from './chain_lib.js';
import { GO, say } from './patch8_lib.js';

async function shop() {
    const g = await newCampaign();
    await act(g, 'I walk over to the Alderwatch Chandlery.', GO({ new: 'Alderwatch Chandlery' }, 'I walk over to the Alderwatch Chandlery'));
    await answer(g, 'Alaric enters the Alderwatch Chandlery. Tam, the chandler, nods.', J(
        JSON.stringify({ type: 'place', ref: 'chandlery', name: 'Alderwatch Chandlery', kind: 'site', known: 'here', alaric_here: true, parent: 'loc.alderwatch', function: 'other', by: null, how: null, where: null, false: null }),
        PERSON({ ref: 'Tam', name: 'Tam', role: 'chandler' })));
    const tam = who(g, 'Tam');
    await act(g, 'What do you have for the road?');
    await answer(g, 'Tam sets three bottles on the counter. "9 gold for the three bottles of lamp oil."', OFFER(tam, [LINE('bottles of lamp oil', 9, '9 gold for the three bottles', 3)]));
    return { g, tam, first: openOffer(g, tam, /lamp oil/) };
}
const raise = (g, tam) => answer(g, 'Tam grins. "15 gold for the three bottles of lamp oil, now."', OFFER(tam, [LINE('bottles of lamp oil', 15, '15 gold for the three bottles', 3)]));

test('D2 a raised price in the same encounter is the offer; his acceptance of it pays the new price once', async () => {
    await withForce(QUIET, async () => {
        const { g, tam, first } = await shop();
        await act(g, 'Is that your best price?');
        const r = await raise(g, tam);
        assert.doesNotMatch((r.record.system || []).join('\n'), /PRICE STANDS/, 'until D2: the 9 held as PRICE STANDS');
        const now = openOffer(g, tam, /lamp oil/);
        assert.notEqual(now.id, first.id);
        assert.equal(now.lines[0].price_gold, 15);
        const coin = gold(g);
        await act(g, 'Fine, I buy the lamp oil.', { type: 'offer.accept', offer: now.id, lines: [now.lines[0].id], qty: null, quote: 'I buy the lamp oil' });
        assert.equal(gold(g), coin - 15);
        await answer(g, 'Tam wraps the bottles; Alaric pays 15 gold.');
        assert.equal(gold(g), coin - 15, 'once');
        whole(g, 'D2 raised');
    });
});

test('D2 protection: no higher charge than he accepted – his own price, his limit, the old offer he names, and what he bought before', async () => {
    await withForce(QUIET, async () => {
        // his own agreed price against the raised offer: nothing booked
        let { g, tam, first } = await shop();
        await raise(g, tam);
        let now = openOffer(g, tam, /lamp oil/), coin = gold(g);
        await say(g, 'I take the lamp oil for nine gold.', { type: 'offer.accept', offer: now.id, lines: [now.lines[0].id], qty: null, agreed_gold: 9, price_evidence: { basis: 'total', quote: 'nine gold' }, quote: 'I take the lamp oil for nine gold' });
        assert.equal(gold(g), coin, 'his nine is not the fifteen (a planner repair may be asked)');
        // the old offer, replaced: nothing booked (a new decision on the new price is his)
        await answer(g, 'Tam shakes his head.');
        await say(g, 'I buy the lamp oil.', { type: 'offer.accept', offer: first.id, lines: [first.lines[0].id], qty: null, quote: 'I buy the lamp oil' });
        assert.equal(gold(g), coin, 'the replaced offer sells nothing (the planner check asks for a repair)');
        // his limit before the seller names the price: the dearer price is not booked
        ({ g, tam } = await shop());
        coin = gold(g);
        await act(g, 'I want a lantern, at most ten gold.', { type: 'buy', what: 'lantern', from: tam, qty: 1, max_gold: 10, any_price: false, price_evidence: { basis: 'total', quote: 'ten gold' }, quote: 'I want a lantern, at most ten gold' });
        await answer(g, 'Tam lifts a lantern. "Twelve gold for the lantern."', OFFER(tam, [LINE('lantern', 12, 'Twelve gold for the lantern')]));
        assert.equal(gold(g), coin, 'above his limit: not bought');
        // what he bought before keeps its price when the seller raises later
        ({ g, tam, first } = await shop());
        coin = gold(g);
        await act(g, 'I buy the lamp oil.', { type: 'offer.accept', offer: first.id, lines: [first.lines[0].id], qty: null, quote: 'I buy the lamp oil' });
        assert.equal(gold(g), coin - 9);
        await answer(g, 'Tam wraps the bottles.');
        await raise(g, tam);
        assert.equal(gold(g), coin - 9, 'the raise after the sale changes nothing of it');
        whole(g, 'D2 protection');
    });
});
