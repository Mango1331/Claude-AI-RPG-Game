// Handel Stufe 1.8 (Fachplan Handel 11 §3.4; HF4-A; GPT-Korrektur 3): a free payment stays a card with a button until he
// pays it himself ("#pay <id>"); a reply in which the payee or seller refuses the coin or the deal closes that card in the
// same reply (answer type "card", optional): no executable payment button stays against the other side's choice, and
// nothing changed hands. The same for the price tag card of Z3. The extractor answers are scripted (no provider).
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadProductContent } from '../helpers.js';
import { foldChat, rec, turnBlock } from '../../src/host.js';
import { validateState } from '../../src/validate.js';
import { expectedText } from '../../src/v4/extract.js';
import { campaign, say, walk, inject, outcomeOf } from './patch8_lib.js';

const content = await loadProductContent();
const coin = (g) => g.state().entities.pc.sheet.gold;
const idOf = (g, name) => Object.keys(g.state().entities).find((id) => g.state().entities[id].name === name);
const cards = (g) => g.state().decisions.filter((d) => d.kind === 'payment' && d.state === 'needs_confirmation');
const PERSON = (seq, ref, name, role) => ({ seq, type: 'person.new', ref, name, role, desc: [role], present: true, relevant: true, threat: false, at: null, band: 'SHORT' });
// Handel Stufe 3 (cmd-2.0, HF4-A): eine Gabe ohne Zweck bucht sofort; die Karte dieser Fälle ist eine Zahlung mit Zweck
const PAY = (to, gold, quote) => ({ type: 'pay', to, gold, for: 'the errand', quote });
function reloaded(g) {
    const again = foldChat(structuredClone(g.chat)).state;
    assert.deepEqual(again, g.state());
    assert.deepEqual(validateState(again, content), []);
}
async function shop() {
    const g = await campaign(content, { cls: 'Mage', skills: 'Arcane Bolt + Arcane Ward' });
    g.contract = false;
    await walk(g, 'loc.alderwatch', { text: '*i walk into town to the shop*', at: { new: { name: "Odo's Sundries", kind: 'site', parent: 'loc.alderwatch' } },
        deltas: [PERSON(1, 'keeper', 'Odo', 'shopkeeper')], prose: 'He goes in. Odo looks up from the counter.' });
    return g;
}
async function cardFor(g) {
    const m = 'I leave 5 gold on the counter for Odo for the errand.';
    await say(g, m, PAY(idOf(g, 'Odo'), 5, m));
    assert.equal(cards(g).length, 1);
    assert.equal(outcomeOf(g).expected_keys['1'], 'card', 'the step asks whether the other side refused');
    return cards(g)[0];
}

test('Handel 1.8: a free payment the payee refuses in the reply closes its card at once; no button pays it, nothing changed hands', async () => {
    const g = await shop();
    const before = coin(g);
    const card = await cardFor(g);
    await g.reply('Odo pushes the coins back across the counter. "Keep your coin, friend."', { expected: { 1: { refused: true } }, deltas: [] });
    assert.deepEqual(cards(g), [], 'no open card: no executable payment button');
    const r = rec(g.chat.at(-1));
    assert.ok((r.events || []).some((e) => e.t === 'decision.closed' && e.d.id === card.id && e.d.status === 'refused'));
    assert.ok((r.system || []).some((l) => /^ZAHLUNG ABGELEHNT — Odo nimmt 5 Gold \(the errand\) nicht an\. Die Karte ist geschlossen/.test(l)), JSON.stringify(r.system));
    assert.equal(coin(g), before);
    const paid = await say(g, `#pay ${card.id}`);
    assert.match(paid.panels.join('\n'), /NOT PAID — there is no open payment card/);
    assert.equal(coin(g), before, 'the refused card pays nothing');
    // the next narrator hears the refusal once (the payee's choice stands; he may ask again)
    g.chat.push({ is_user: true, mes: 'I nod to Odo.', extra: {} });
    const block = turnBlock(g.chat, g.chat.length - 1, content, {}).context.text;
    assert.match(block, /PAYMENT REFUSED — Odo refused 5 gold \(the errand\) in the last reply; that card is closed and nothing changed hands\./);
    g.chat.pop();
    reloaded(g);
});

test('Handel 1.8: without a refusal (or without the optional answer) the card stays open and the takeover stays complete', async () => {
    const g = await shop();
    const card = await cardFor(g);
    const ask = expectedText(content.deltaVocab, outcomeOf(g).expected_keys);
    assert.match(ask, /\{"type":"answer","step":"1", "refused": true\|false\} \(card: a payment card waits for this step/);
    await g.reply('Odo glances at the coins but leaves them lie.', { expected: {}, deltas: [] });
    assert.deepEqual(cards(g).map((d) => d.id), [card.id]);
    const x = rec(g.chat.at(-1)).extraction;
    assert.ok(!x?.partial, JSON.stringify(x));
    assert.ok(!(rec(g.chat.at(-1)).corrections || []).some((c) => /left open/.test(c)), 'an optional answer is never "left open"');
});

test('Handel 1.8: the price tag card of Z3 closes as well when the seller refuses the sale in the reply', async () => {
    const g = await campaign(content, { cls: 'Mage', skills: 'Arcane Bolt + Arcane Ward' });
    inject(g, [{ t: 'coin.changed', d: { id: 'pc', value: 500, delta: 500 - coin(g), why: 'test precondition' } }]);
    await walk(g, 'loc.alderwatch', { text: '*i walk to the smithy*', at: { new: { name: "Brann's Forge", kind: 'site', parent: 'loc.alderwatch' } },
        deltas: [PERSON(1, 'smith', 'Brann', 'blacksmith'), { seq: 2, type: 'offer', seller: 'smith', lines: [{ what: 'fine dagger', kind: 'goods', service: null, qty: 1, price_gold: 15,
            said: 'Fine dagger, 15 gold', effect: null, teaches: null, equipment: true, base: 'dagger', quality: 'fine', phase: 'firm', condition: null, pricing: { basis: 'total', quote: 'Fine dagger, 15 gold' } }] }],
        prose: 'Brann lays a dagger on the anvil. "Fine dagger, 15 gold."' });
    const line = Object.values(g.state().offers).filter((o) => o.status === 'open' && !o.bid && o.seller === idOf(g, 'Brann'))
        .flatMap((o) => o.lines.map((l) => ({ ...l, offer: o.id }))).find((l) => /dagger/.test(l.what));
    const before = coin(g);
    await say(g, 'I buy the fine dagger.', { type: 'offer.accept', offer: line.offer, lines: [line.id], qty: null, quote: 'I buy the fine dagger.' });
    assert.equal(cards(g).length, 1);
    await g.reply('Brann pulls the dagger back. "Not to you. Not today."', { expected: { 1: { refused: true } }, deltas: [] });
    assert.deepEqual(cards(g), []);
    assert.equal(coin(g), before);
    reloaded(g);
});
