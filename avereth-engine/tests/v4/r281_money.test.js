// .281 Etappe 5, Teil B – Münzleser und Zahlungsevidenz (Wirtschaftsreview B2, S5, U1, U2, S6, S1; ENT-359, ENT-365,
// ENT-309). One test per cause:
//   MUENZLESER_MEHRFACH: one reader of money words for offer, bid, gift and his own payment (economy.coinEvidence,
//     read by finance_evidence.moneyLiteral / priceEvidence / payArgument). Exact whole Copper counts ("half a silver"
//     5, "Half a gold" 50, "1,200 copper" 1200, "2.5 silver" 25, "a silver and a half" 15); anything else is
//     incomplete and books nothing ("three quarters of a silver" is 7.5, never 10). No rounding. (B2, S5)
//   WORTMUSTER_STATT_FELD: a coin gift pays on the report's typed fields (phase, relation, money) together with the
//     reply's words of the handover itself. Tense words elsewhere in the sentence (U2) and a word the why shares with
//     something he carries (U1) decide nothing; a promise at the handover, a recount and the price of a sale on record
//     still pay nothing. (U1, U2, S6, S1)
//   Invariants of the region (tools/replay/mechanical_invariants.mjs, src/validate.js).
// Every case runs the product's own path (guard → resolveCommands, applyWorld) on states of the product fixture
// batch20_finance138 (the probes geld/p01, p07, p15 of the Wirtschaftsreview). "until .280" marks a case red on
// 502b4c76; the rest are protection cases.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import zlib from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { applyEvent } from '../../src/state.js';
import { applyWorld } from '../../src/v4/world.js';
import { resolveCommands } from '../../src/v4/commands.js';
import { guardCommands } from '../../src/v4/agency.js';
import { guardContext, buildCatalog } from '../../src/v4/catalog.js';
import { coinEvidence, numberRuns, numbersIn, trailingNumber } from '../../src/economy.js';
import { moneyLiteral } from '../../src/v4/finance_evidence.js';
import { validateState } from '../../src/validate.js';
import { engineAt } from '../../tools/replay/replay.mjs';
import * as Prüfer from '../../tools/replay/mechanical_invariants.mjs';

const content = await loadProductContent();
const E = await engineAt();
const clone = structuredClone;
const R = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('./fixtures/batch20_finance138.json.gz', import.meta.url)))).records;
const T50 = R[99]; // the Guild hall: Tam the crateman present; Alaric carries beetle plates, an ooze core, a hooded lantern
const TAM = T50.commands[0].to;
const PLATES = R[116]; // the smith's bid on fourteen beetle plates
const ENC40 = 'obj.loot.crystal_beetle.chitin.f.enc_t40';
const hall = (coin = 200) => { const s = clone(T50.state); s.entities.pc.sheet.coin_cp = coin; return s; };
const world = (s, deltas, prose, msg = 700) => applyWorld(clone(s), content, { scene: 'here', expected: {}, deltas }, { msg, prose });
function turn(s, message, commands, msg = 600) {
    const g = guardCommands(message, commands, guardContext(s, content, buildCatalog(s, content, { known: true, c: true })));
    const events = [];
    const ctx = resolveCommands(s, content, g.kept, (e) => { events.push(e); applyEvent(s, e); }, { c: true, msg, text: message });
    return { events, ctx };
}
const coin = (r) => r.events.filter((e) => e.t === 'coin.changed' && e.d.id === 'pc').map((e) => e.d.delta);
const rejected = (r, type) => r.events.filter((e) => e.t === 'delta.rejected' && e.d.item?.type === type).map((e) => e.d);
const corrected = (r) => r.events.filter((e) => e.t === 'note' && e.d.kind === 'amount.corrected');
const TOTAL = (quote) => ({ basis: 'total', quote, currency_quote: null });
const GIFT = (cp, said, money, more = {}) => ({ seq: 1, type: 'coin.gift', from: TAM, cp, why: 'thanks', said, repeat_of: null, phase: 'transferred', relation: 'independent', money: { quote: money, currency_quote: null }, ...more });

test('a chosen coin receipt can establish the same single denomination and count in separate parts of the handover', () => {
    function receive(story, amount, wanted, more = {}, state = hall()) {
        state.last.outcome.auth.takeNames = { 1: wanted };
        state.last.outcome.resolutions = [{ seq: 1, type: 'take', status: 'authorized', quote: `I take ${wanted} from Tam.` }];
        const said = story.replace(/^[“"]|[”"]$/g, '');
        return coin(world(state, [GIFT(amount, said, said, more)], story));
    }
    const received = 'The silver coins landed in his hand — three';
    assert.deepEqual(receive(received, 30, 'three silver'), [30]);
    assert.deepEqual(receive('The golds dropped into the pouch, two of them', 200, 'two gold'), [200]);
    assert.deepEqual(receive('The coppers came out of his pouch, seven of them', 7, 'seven copper'), [7]);
    assert.deepEqual(receive(received, 30, 'fifty silver'), []);
    assert.deepEqual(receive(received, 30, 'thirty copper'), []);
    assert.deepEqual(receive(received, 30, 'three silver', { phase: 'promised' }), []);
    assert.deepEqual(receive(received, 30, 'three silver', { relation: 'trade_settlement' }), []);
    assert.deepEqual(receive(received, 30, 'three silver', { relation: 'recount', repeat_of: 'gift.previous' }), []);
    assert.deepEqual(receive('“' + received + '”', 30, 'three silver'), []);
    assert.deepEqual(receive('The silvers never left his hand, three of them', 30, 'three silver'), []);
    assert.deepEqual(receive('The silvers fell beside the nails, three of them', 30, 'three silver'), []);
    assert.deepEqual(receive('The silvers and the golds landed in the pouch, three of them', 30, 'three silver'), []);
    assert.deepEqual(receive('The silvers came out of his pouch, two or three of them', 30, 'three silver'), []);
    const absent = hall();
    absent.scene.present = absent.scene.present.filter(id => id !== TAM);
    assert.deepEqual(receive(received, 30, 'three silver', {}, absent), []);
});

test('MUENZLESER_MEHRFACH: one exact reader – whole Copper or incomplete, for offer, bid, gift and his payment (until .280: 10, 100, 201, 50)', () => {
    // the reader itself: what the text says, and what it reads in the sentence it stands in
    const read = (t) => { const r = moneyLiteral(`He says: ${t}.`, t, { content }); return r.state === 'verified' ? r.cp : r.state; };
    for (const [words, cp] of [['half a silver', 5], ['Half a gold', 50], ['1,200 copper', 1200], ['2.5 silver', 25], ['a silver and a half', 15],
        ['two and a half silver', 25], ['half a dozen copper', 6], ['half of forty copper', 20], ['a tenth of a gold', 10], ['five silver', 50], ['one silver eight', 18]]) {
        assert.equal(read(words), cp, words);
        assert.equal(coinEvidence(words, content).cp, cp, words);
    }
    // no whole Copper, or no exact reading: incomplete, never rounded, never the amount without its fraction
    for (const words of ['three quarters of a silver', 'five copper and a half', 'half the forty copper', '2.25 silver'])
        assert.equal(read(words), 'incomplete', words);
    // a half joined to the next word is that thing's: a silver and a half-loaf is a silver
    assert.equal(coinEvidence('Tam gives him a silver and a half-loaf of bread.', content).cp, 10);
    // a part of such money quoted alone is no amount either ("a silver" of "half a silver" was 10)
    for (const [prose, quote] of [['Tam holds out half a silver.', 'a silver'], ['Tam holds out three quarters of a silver.', 'a silver'],
        ['Tam holds out a silver and a half.', 'a silver'], ['Tam holds out half the forty copper.', 'forty copper']])
        assert.notEqual(moneyLiteral(prose, quote, { content }).state, 'verified', `${quote} of ${prose}`);
    // two digit groups are never one sum; the plain number readers are views of the same tokens (S5)
    assert.notEqual(read('5, 10 copper'), 15);
    assert.deepEqual(numberRuns('1,200 plates'), [1200]);
    assert.ok(numbersIn('1,200 plates').has(1200) && !numbersIn('1,200 plates').has(201));
    assert.equal(trailingNumber('for the lot, 1,200'), 1200);
    // the range words of the price check are the reader's number words (S5: "fourteen" and "sixty" were missing)
    assert.equal(moneyLiteral('Fourteen or fifteen copper, no less.', 'fifteen copper', { content }).reason, 'price_range');
    // a bare number takes its coin from its words' place, its fraction from the reader: 25, never the bare 2 (20)
    const bare = 'I have three silver. I give two and a half.';
    const scope = { start: 0, end: bare.length };
    assert.equal(moneyLiteral(bare, 'two and a half', { content, currencyQuote: 'silver', within: scope }).cp, 25);
    assert.equal(moneyLiteral(bare.replace('two and a half', 'three quarters'), 'three quarters', { content, currencyQuote: 'silver', within: scope }).state, 'incomplete');

    // A – an NPC offer "Half a silver for the loaf" (the extractor's 5 cp stand, no amount.corrected)
    {
        const prose = 'Tam holds up a loaf. "Half a silver for the loaf, fresh this morning."';
        const r = world(hall(), [{ seq: 1, type: 'offer', seller: TAM, lines: [{ what: 'loaf of bread', kind: 'goods', service: null, qty: 1, price_cp: 5, said: 'Half a silver for the loaf', phase: 'firm', condition: null, pricing: TOTAL('Half a silver'), equipment: false }] }], prose);
        const offer = r.events.find((e) => e.t === 'offer.created')?.d.offer;
        assert.equal(offer?.lines[0].price_cp, 5, 'A offer line');
        assert.deepEqual(corrected(r), [], 'A no correction');
    }
    // B – the smith's bid "Half a gold for all fourteen" against his consent to sell for at least 50: 50, not 100
    {
        const prose = 'The smith weighs a plate. "Half a gold for all fourteen."';
        const s = clone(PLATES.state), raw = clone(PLATES.raw);
        const bid = raw.deltas.find((d) => d.type === 'bid');
        Object.assign(bid, { lines: [{ object: ENC40, qty: 14 }], price_cp: 50, said: prose, phase: 'firm', condition: null, pricing: TOTAL('Half a gold') });
        raw.deltas = [bid]; raw.expected = {};
        s.decisions.push({ id: 'dec.test.sale', kind: 'sale', turn: s.turn, at: s.scene.at, seller: bid.buyer, object: ENC40, qty: 14, min_cp: 50, seq: 1 });
        const r = applyWorld(s, content, raw, { msg: 116, prose });
        assert.deepEqual(coin(r), [50], 'B sale');
        assert.deepEqual(corrected(r), [], 'B no correction');
    }
    // C, D – gifts: "half a silver" 5, "1,200 copper" 1200; "three quarters of a silver" books nothing; "a silver and a half" 15
    for (const [prose, money, cp, want] of [['Tam presses half a silver into his hand.', 'half a silver', 5, [5]], ['Tam counts out 1,200 copper into his hands.', '1,200 copper', 1200, [1200]],
        ['Tam presses three quarters of a silver into his hand.', 'three quarters of a silver', 10, []], ['Tam presses three quarters of a silver into his hand.', 'a silver', 10, []],
        ['Tam presses a silver and a half into his hand.', 'a silver and a half', 15, [15]]]) {
        const r = world(hall(), [GIFT(cp, prose, money)], prose);
        assert.deepEqual(coin(r), want, `${money} of "${prose}"`);
        assert.deepEqual(corrected(r), [], money);
    }
    // E – his own payment card "I pay Tam half a silver": the card for the planner's 5 cp; 10 cp is no card
    {
        const m = 'I pay Tam half a silver.';
        const pay = (amount) => [{ seq: 1, type: 'pay', to: TAM, amount_cp: amount, for: null, quote: m, money: { quote: 'half a silver', currency_quote: null }, recipient_quote: null }];
        const five = turn(hall(), m, pay(5));
        assert.deepEqual(five.events.filter((e) => e.t === 'decision.opened').map((e) => e.d.decision.amount_cp), [5], 'E card of 5');
        const ten = turn(hall(), m, pay(10));
        assert.deepEqual(ten.events.filter((e) => e.t === 'decision.opened'), [], 'E no card of 10');
    }
});

test('WORTMUSTER_STATT_FELD: the typed report and the words of the handover itself decide; sentence words and item names alone do not (until .280: refused)', () => {
    const show = (prose, d) => world(hall(), [d], prose);
    // U2 – tense words elsewhere in the sentence: the handover pays
    for (const prose of ['"This will pay for your trouble," Tam says, and presses five copper into his hand.',
        'Tam, who already gave him directions this morning, presses five copper into his hand.',
        '"I\'ll give you this for the road," Tam says, pressing five copper into his palm.']) {
        const r = show(prose, GIFT(5, prose, 'five copper'));
        assert.deepEqual(coin(r), [5], prose);
        assert.equal(r.events.filter((e) => e.t === 'transaction.completed').length, 1, prose);
    }
    // … a promise or a recount at the handover itself still pays nothing, whatever phase the report gives it
    for (const prose of ['Tam promises to give him five copper tomorrow.', '"I\'ll give you five copper," Tam says.', 'Tam already paid him five copper.', 'Tomorrow, Tam will hand him five copper.']) {
        const r = show(prose, GIFT(5, prose, 'five copper'));
        assert.deepEqual(coin(r), [], prose);
        assert.equal(rejected(r, 'coin.gift')[0]?.rule, 'coin_evidence', prose);
    }
    // … and the typed fields stay required: a promise, the proceeds of a trade, a recount
    const plain = 'Tam presses five copper into his hand.';
    for (const [more, rule] of [[{ phase: 'promised' }, 'coin_phase'], [{ relation: 'trade_settlement' }, 'engine_booked'], [{ relation: 'recount' }, 'coin_already_received'], [{ relation: 'unclear' }, 'coin_relation']]) {
        const r = show(plain, GIFT(5, plain, 'five copper', more));
        assert.deepEqual(coin(r), [], JSON.stringify(more));
        assert.equal(rejected(r, 'coin.gift')[0]?.rule, rule, JSON.stringify(more));
    }

    // U1 – a wage whose why shares words with something he carries (beetle plates, the hooded lantern) is a wage
    const prose = 'Tam counts five copper into his palm. "As promised, for the beetles."';
    const said = 'Tam counts five copper into his palm.';
    for (const why of ['payment for clearing the crystal beetle nest', 'the promised payment for killing the quartz ooze', 'payment for holding the hooded lantern steady'])
        assert.deepEqual(coin(show(prose, GIFT(5, said, 'five copper', { why }))), [5], why);
    // … but where the sale of exactly that thing to this giver is on record, the coin is its price: the sale pays only
    // through its accepted bid (his own sale decision for it, or the giver's bid in this reply)
    const s = hall();
    const plates = Object.values(s.objects).find((o) => o.holder?.entity === 'pc' && /Crystal Beetle Chitin Plate/.test(o.name));
    assert.ok(plates, 'fixture: he carries beetle plates');
    const why = 'payment for the crystal beetle chitin plates';
    const decided = clone(s);
    decided.decisions.push({ id: 'dec.test.sale', kind: 'sale', what: plates.name, object: plates.id, seller: TAM, at: decided.scene.at, turn: decided.turn, min_cp: null, qty: plates.qty ?? 1, seq: 1 });
    const r1 = world(decided, [GIFT(5, said, 'five copper', { why })], prose);
    assert.deepEqual(coin(r1), [], 'his sale decision');
    assert.match(rejected(r1, 'coin.gift')[0]?.reason || '', /still holds.*accepted bid/);
    const r2 = world(s, [GIFT(5, said, 'five copper', { why }), { seq: 2, type: 'bid', buyer: TAM, lines: [{ object: plates.id, qty: plates.qty ?? 1 }], price_cp: 5, said: 'As promised, for the beetles.', phase: 'unclear', condition: null, pricing: { basis: 'unknown', quote: null, currency_quote: null } }], prose);
    assert.deepEqual(coin(r2), [], 'his bid in this reply');
    assert.match(rejected(r2, 'coin.gift')[0]?.reason || '', /still holds/);
    // … and a sale to someone else, or of something else, is no evidence against Tam's wage
    const other = clone(s);
    other.decisions.push({ id: 'dec.test.sale', kind: 'sale', what: plates.name, object: plates.id, seller: 'npc.someone_else', at: other.scene.at, turn: other.turn, min_cp: null, qty: 1, seq: 1 });
    assert.deepEqual(coin(world(other, [GIFT(5, said, 'five copper', { why })], prose)), [5], 'a sale to another buyer');

    // S1 – the legacy private-quest path of a historical campaign still books its gift (the dead free-path branches
    // after giftFree's early return are gone; nothing else of it changed)
    const legacy = hall();
    delete legacy.meta.private_quests;
    assert.deepEqual(coin(world(legacy, [GIFT(5, plain, 'five copper')], plain)), [5], 'legacy path');
});

test('Invariants: money moves in whole Copper and a told handover is credited once (until .280: not checked)', () => {
    const s = hall();
    const ok = { t: 'coin.changed', d: { id: 'pc', value: 205, delta: 5, why: 'x' } };
    Prüfer.checkRecord(E, clone(s), [ok], 'whole');
    assert.throws(() => Prüfer.checkRecord(E, clone(s), [{ t: 'coin.changed', d: { id: 'pc', value: 207.5, delta: 7.5, why: 'x' } }], 'fraction'), /whole Copper/);
    assert.throws(() => Prüfer.checkRecord(E, clone(s), [{ t: 'transaction.completed', d: { to: TAM, from: 'pc', cp: 7.5, at: s.scene.at } }], 'fraction'), /whole Copper/);
    // the same handover twice: the Prüfer refuses the second credit, validateState names a doubled one
    const prose = 'Tam presses five copper into his hand.';
    const first = world(s, [GIFT(5, prose, 'five copper')], prose);
    const booked = first.events.filter((e) => ['coin.changed', 'transaction.completed'].includes(e.t));
    assert.equal(booked.length, 2);
    const again = clone(first.state);
    const coinTwice = { t: 'coin.changed', d: { ...booked[0].d, value: again.entities.pc.sheet.coin_cp + 5 } };
    assert.throws(() => Prüfer.checkRecord(E, again, [coinTwice, booked[1]], 'twice'), /handover credited twice/);
    const doubled = clone(first.state);
    doubled.credits = [...doubled.credits, clone(doubled.credits.at(-1))];
    assert.ok(validateState(doubled, content).some((p) => /credited twice/.test(p)));
    assert.deepEqual(validateState(first.state, content), []);
});
