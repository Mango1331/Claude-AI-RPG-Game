// Nutzertest Phase 2 TAKE-01 (N2-M-42003 #27/#28, Mage, user profile, candidate N2 65d26460): the clerk's salve pot stood on
// the counter (a story object of the hall); the copper price the narrator gave had been refused. With the ground's "Take" the
// player wrote "*i put a coin down beside the pot*": buy of the pot (no price known: WANTS) and take of obj.t52, which went
// into his pack for nothing. At #28 "one gold for the pot" accepted the clerk's offer and made a second pot (obj.t55): two
// pots for one gold, unnoticed. D3: the engine protects possession and double bookings.
// TAKE-01: a thing that a buy or an accepted offer of the same message names becomes his by that purchase only, never by a
// take beside it (commands.js take). The purchase then binds the pot on the counter: one pot for one gold.
import test from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { engineAt } from '../../tools/replay/replay.mjs';
import { replayTurn, loadNaturtest } from '../../tools/replay/naturtest.mjs';

const root = fileURLToPath(new URL('../../', import.meta.url));
const RUN = 'tests/replay/fixtures/nutzertest/N2-M-42003.json.gz';
const E = await engineAt(root);
const run = loadNaturtest(RUN);
const POT = 'obj.t52.tallow_and_copper_salve_small_clay_pot';
const pots = (st) => Object.values(st.objects || {}).filter((o) => /salve/.test(o.name) && o.holder?.entity === 'pc');
const actions = (t) => (t.events.find((e) => e.t === 'outcome.recorded')?.d?.outcome?.actions || []).join('\n');

test('TAKE-01 N2-M-42003 #27: the pot he is buying in the same message is not taken for nothing beside the purchase', async () => {
    const t = await replayTurn(E, RUN, 27, { reply: true, carry: true });
    assert.deepEqual(t.errors, []);
    // Handel Stufe 3: der Kauf ohne Zeile im Buch ist eine Anfrage (commands.js tradeRequest), nie ein Kauf
    assert.match(actions(t), /^1\. WANTS TO BUY — tallow-and-copper salve \(small clay pot\); no open line here sells it, so no price is agreed\./);
    assert.match(actions(t), /2\. NOT TAKEN — tallow-and-copper salve \(small clay pot\): he is buying it in this message/);
    assert.equal(t.events.filter((e) => e.t === 'object.moved').length, 0);
    assert.deepEqual(t.after.objects[POT].holder, { loc: 'loc.alderwatch.guild_hall' });
    assert.equal(t.after.entities.pc.sheet.gold, 80);
});

// Handel Stufe 1.2/1.9 (Preisautorität, HF2-A): the salve is healing ware with the engine's price (24 gold); the clerk's
// narrated 1 gold is no longer the line's price. "one gold for the pot" names another amount: nothing is booked (the
// clarification of the standing offer), no pot is made or taken. Accepting the line at its price binds the one pot on the
// counter, never a second one (the intent of TAKE-01, adapted: Fachplan Handel 11, list of replaced tests).
test('TAKE-01 #28: one gold for the pot books nothing beside the engine price; accepting the line gives him the one pot from the counter, no second one', async () => {
    const t27 = await replayTurn(E, RUN, 27, { reply: true, carry: true });
    const chat = t27.chat.concat(run.messages.slice(t27.chat.length));
    const offer = Object.values(t27.after.offers).find((o) => o.status === 'open' && o.lines?.some((l) => /salve/.test(l.what)));
    assert.equal(offer.lines[0].price_gold, 24);
    const t = await replayTurn(E, RUN, 28, { reply: false, chat, carry: true });
    assert.deepEqual(t.errors, []);
    // Handel Stufe 3 (Z3): die letzte Antwort nannte 1 Gold; statt der Klärung steht das Preisschild der Engine (24 Gold) mit Knopf
    assert.equal(t.action, 'context');
    assert.match(t.events.find((e) => e.t === 'outcome.recorded').d.outcome.extra.join('\n') + actions(t), /Price tag card dec\.pay\.t\d+\.1: buy tallow-and-copper salve \(small clay pot\) \(24 gold\)/);
    assert.deepEqual(pots(t.after), []);
    assert.equal(t.after.entities.pc.sheet.gold, 80);
    const accept = [{ purpose: 'plan', content: JSON.stringify({ commands: [
        { seq: 1, type: 'offer.accept', offer: offer.id, lines: ['l1'], qty: null, party_words: null, agreed_gold: 24, price_evidence: { basis: 'total', quote: '24 gold for the pot' }, quote: '24 gold for the pot, then' }] }) }];
    const paid = await replayTurn(E, RUN, 28, { reply: false, chat, answers: accept, text: '24 gold for the pot, then *i push the coins over to her*' });
    assert.deepEqual(paid.errors, []);
    assert.match(actions(paid), /ACCEPTS the offer — tallow-and-copper salve \(small clay pot\) for 24 gold/);
    assert.deepEqual(pots(paid.after).map((o) => o.id), [POT]);
    assert.equal(paid.after.entities.pc.sheet.gold, 56);
});

test('TAKE-01 guard: a buy of something else beside the take leaves the take as before', async () => {
    const plan = [{ purpose: 'plan', content: JSON.stringify({ commands: [
        { seq: 1, type: 'buy', what: 'a tallow candle', from: 'npc.clerk_1', qty: 1, max_gold: null, any_price: false, price_evidence: null, quote: 'i put a coin down beside the pot' },
        { seq: 2, type: 'take', object: POT, qty: 1, quote: 'I take "tallow-and-copper salve (small clay pot)" from the ground.' }] }) }];
    const t = await replayTurn(E, RUN, 27, { reply: false, answers: plan });
    assert.deepEqual(t.errors, []);
    assert.doesNotMatch(actions(t), /NOT TAKEN/);
    assert.equal(t.events.filter((e) => e.t === 'object.moved' && e.d.id === POT).length, 1);
});
