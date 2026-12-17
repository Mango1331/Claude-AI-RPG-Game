// .281 Etappe 5, Teil B – Münzleser und Zahlungsevidenz (Wirtschaftsreview B2, S5, U1, U2, S6, S1; ENT-359, ENT-365,
// ENT-309). One test per cause:
//   MUENZLESER_MEHRFACH: one reader of money words for offer, bid, gift and his own payment (economy.goldEvidence,
//     read by finance_evidence.moneyLiteral / priceEvidence / payArgument). Paket 1C (ENT-417): exact whole gold
//     ("1,200 gold" 1200, "half a dozen gold" 6); a fraction of gold ("half a gold", "2.5 gold") and a sum in silver or
//     copper (GPT-W-03) are incomplete and book nothing. No rounding, no conversion. (B2, S5)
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
import { applyWorld } from './adapted/world.js'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)
import { resolveCommands } from './adapted/commands.js';
import { guardCommands } from '../../src/v4/agency.js';
import { guardContext, buildCatalog } from '../../src/v4/catalog.js';
import { goldEvidence, numberRuns, numbersIn, trailingNumber } from '../../src/economy.js';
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
const hall = (coin = 200) => { const s = clone(T50.state); s.entities.pc.sheet.gold = coin; return s; };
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
const TOTAL = (quote) => ({ basis: 'total', quote });
const GIFT = (gold, said, money, more = {}) => ({ seq: 1, type: 'coin.gift', from: TAM, gold, why: 'thanks', said, repeat_of: null, phase: 'transferred', relation: 'independent', money: { quote: money }, ...more });

test('MUENZLESER_MEHRFACH: one exact reader – whole gold or incomplete, for offer, bid, gift and his payment (until .280: 10, 100, 201, 50)', () => {
    // Paket 1C (ENT-417, GPT-W-03): the reader reads whole gold; a fraction of gold, and a sum in silver or copper, is no
    // amount (never rounded, never converted); copper and silver before a thing are its metal
    const read = (t) => { const r = moneyLiteral(`He says: ${t}.`, t); return r.state === 'verified' ? r.gold : r.state; };
    for (const [words, gold] of [['5 gold', 5], ['fifty gold', 50], ['1,200 gold', 1200], ['twenty-five gold', 25], ['a gold', 1],
        ['half a dozen gold', 6], ['two gold coins', 2], ['eighteen gold pieces', 18]]) {
        assert.equal(read(words), gold, words);
        assert.equal(goldEvidence(words).gold, gold, words);
    }
    // no whole gold, or no exact reading: incomplete, never rounded, never the amount without its fraction
    for (const words of ['half a gold', 'three quarters of a gold', 'five gold and a half', 'half the forty gold', '2.25 gold', '2.5 gold'])
        assert.equal(read(words), 'incomplete', words);
    // silver and copper are no coin of Avereth: a sum in them is incomplete (other_coin), alone or beside gold
    for (const words of ['ten silver', 'five copper', '12 cp', '3s', 'one silver and eight copper', '5 gold and two silver', '1g 2s 3cp']) {
        const r = moneyLiteral(`He says: ${words}.`, words);
        assert.equal(r.state, 'incomplete', words);
        assert.equal(goldEvidence(words).complete, false, words);
        assert.equal(goldEvidence(words).gold, null, words);
    }
    assert.equal(moneyLiteral('He says: ten silver.', 'ten silver').reason, 'other_coin');
    // … but a metal is no money: "a silver ring for five gold" is five gold, "two copper pots" names no sum
    assert.equal(goldEvidence('a silver ring for 5 gold').gold, 5);
    assert.deepEqual(goldEvidence('two copper pots').sums, []);
    // a half joined to the next word is that thing's: a gold and a half-loaf is a gold
    assert.equal(goldEvidence('Tam gives him a gold and a half-loaf of bread.').gold, 1);
    // a part of such money quoted alone is no amount either ("a gold" of "a gold and a half")
    for (const [prose, quote] of [['Tam holds out half a gold.', 'a gold'], ['Tam holds out three quarters of a gold.', 'a gold'],
        ['Tam holds out a gold and a half.', 'a gold'], ['Tam holds out half the forty gold.', 'forty gold']])
        assert.notEqual(moneyLiteral(prose, quote).state, 'verified', `${quote} of ${prose}`);
    // two digit groups are never one sum; the plain number readers are views of the same tokens (S5)
    assert.notEqual(read('5, 10 gold'), 15);
    assert.deepEqual(numberRuns('1,200 plates'), [1200]);
    assert.ok(numbersIn('1,200 plates').has(1200) && !numbersIn('1,200 plates').has(201));
    assert.equal(trailingNumber('for the lot, 1,200'), 1200);
    // the range words of the price check are the reader's number words (S5: "fourteen" and "sixty" were missing)
    assert.equal(moneyLiteral('Fourteen or fifteen gold, no less.', 'fifteen gold').reason, 'price_range');
    // a bare number takes its coin from its words' place: whole gold; a fraction stays incomplete (never the bare 2)
    const bare = 'I have thirty gold. I give twenty-five.';
    const scope = { start: 0, end: bare.length };
    assert.equal(moneyLiteral(bare, 'twenty-five', { within: scope }).gold, 25);
    const half = 'I have thirty gold. I give two and a half.';
    assert.equal(moneyLiteral(half, 'two and a half', { within: { start: 0, end: half.length } }).state, 'incomplete');
    // … and only where gold is named there: a bare number beside silver is no gold
    const silver = 'I have thirty silver. I give twenty-five.';
    assert.notEqual(moneyLiteral(silver, 'twenty-five', { within: { start: 0, end: silver.length } }).state, 'verified');

    // A – an NPC offer "Five gold for the loaf" (the extractor's 5 stand, no correction)
    {
        const prose = 'Tam holds up a loaf. "Five gold for the loaf, fresh this morning."';
        const r = world(hall(), [{ seq: 1, type: 'offer', seller: TAM, lines: [{ what: 'loaf of bread', kind: 'goods', service: null, qty: 1, price_gold: 5, said: 'Five gold for the loaf', phase: 'firm', condition: null, pricing: TOTAL('Five gold'), equipment: false }] }], prose);
        const offer = r.events.find((e) => e.t === 'offer.created')?.d.offer;
        assert.equal(offer?.lines[0].price_gold, 5, 'A offer line');
        assert.deepEqual(corrected(r), [], 'A no correction');
    }
    // A' – the same offer in silver is no price: nothing binds, nothing is converted (GPT-W-03)
    {
        const prose = 'Tam holds up a loaf. "Five silver for the loaf, fresh this morning."';
        const r = world(hall(), [{ seq: 1, type: 'offer', seller: TAM, lines: [{ what: 'loaf of bread', kind: 'goods', service: null, qty: 1, price_gold: 50, said: 'Five silver for the loaf', phase: 'firm', condition: null, pricing: TOTAL('Five silver'), equipment: false }] }], prose);
        const line = r.events.find((e) => e.t === 'offer.created')?.d.offer?.lines?.[0];
        assert.ok(!line || !Number.isInteger(line.price_gold) || line.price_gold !== 50, "A' no price of 50 from silver");
    }
    // B – the smith's bid "Fifty gold for all fourteen" against his consent to sell for at least 50
    {
        const prose = 'The smith weighs a plate. "Fifty gold for all fourteen."';
        const s = clone(PLATES.state), raw = clone(PLATES.raw);
        const bid = raw.deltas.find((d) => d.type === 'bid');
        Object.assign(bid, { lines: [{ object: ENC40, qty: 14 }], price_gold: 50, said: prose, phase: 'firm', condition: null, pricing: TOTAL('Fifty gold') });
        raw.deltas = [bid]; raw.expected = {};
        s.decisions.push({ id: 'dec.test.sale', kind: 'sale', turn: s.turn, at: s.scene.at, seller: bid.buyer, object: ENC40, qty: 14, min_gold: 50, seq: 1 });
        const r = applyWorld(s, content, raw, { msg: 116, prose });
        // Handel Stufe 3 (R5): a bid in the reply books nothing, an earlier consent to sell included; the bid stands at 50
        assert.deepEqual(coin(r), [], 'B sale');
        assert.equal(r.events.find((e) => e.t === 'offer.created')?.d.offer?.price_gold, 50, 'B bid of 50');
        assert.deepEqual(corrected(r), [], 'B no correction');
    }
    // C, D – gifts: "five gold" 5, "1,200 gold" 1200; a fraction of gold and a sum in silver book nothing
    for (const [prose, money, gold, want] of [['Tam presses five gold into his hand.', 'five gold', 5, [5]], ['Tam counts out 1,200 gold into his hands.', '1,200 gold', 1200, [1200]],
        ['Tam presses three quarters of a gold into his hand.', 'three quarters of a gold', 1, []], ['Tam presses three quarters of a gold into his hand.', 'a gold', 1, []],
        ['Tam presses a gold and a half into his hand.', 'a gold and a half', 1, []], ['Tam presses ten silver into his hand.', 'ten silver', 10, []],
        ['Tam presses ten silver into his hand.', 'ten silver', 100, []]]) {
        const r = world(hall(), [GIFT(gold, prose, money)], prose);
        assert.deepEqual(coin(r), want, `${money} of "${prose}"`);
        assert.deepEqual(corrected(r), [], money);
    }
    // E – his own payment "I pay Tam five gold" (Handel HF4-A: a pay with no purpose is a gift given now, no card): five
    // gold leave his purse, never the 50 an old answer had made of his words
    {
        const m = 'I pay Tam five gold.';
        const pay = (amount, words = 'five gold', message = m) => [{ seq: 1, type: 'pay', to: TAM, amount_gold: amount, for: null, quote: message, money: { quote: words }, recipient_quote: null }];
        for (const amount of [5, 50]) {
            const r = turn(hall(), m, pay(amount));
            assert.deepEqual(coin(r), [-5], `E five gold given (${amount})`);
            assert.deepEqual(r.events.filter((e) => e.t === 'decision.opened'), [], `E no card (${amount})`);
        }
        // … and "I pay Tam five silver" is no gold: no card, no coin, whatever the planner made of it
        const s5 = 'I pay Tam five silver.';
        for (const amount of [5, 50]) {
            const r = turn(hall(), s5, pay(amount, 'five silver', s5));
            assert.deepEqual(r.events.filter((e) => e.t === 'decision.opened' || e.t === 'coin.changed'), [], `E silver ${amount}`);
        }
    }
});

test('WORTMUSTER_STATT_FELD: the typed report and the words of the handover itself decide; sentence words and item names alone do not (until .280: refused)', () => {
    const show = (prose, d) => world(hall(), [d], prose);
    // U2 – tense words elsewhere in the sentence: the handover pays
    for (const prose of ['"This will pay for your trouble," Tam says, and presses 5 gold into his hand.',
        'Tam, who already gave him directions this morning, presses 5 gold into his hand.',
        '"I\'ll give you this for the road," Tam says, pressing 5 gold into his palm.']) {
        const r = show(prose, GIFT(5, prose, '5 gold'));
        assert.deepEqual(coin(r), [5], prose);
        assert.equal(r.events.filter((e) => e.t === 'transaction.completed').length, 1, prose);
    }
    // … a promise or a recount at the handover itself still pays nothing, whatever phase the report gives it
    for (const prose of ['Tam promises to give him 5 gold tomorrow.', '"I\'ll give you 5 gold," Tam says.', 'Tam already paid him 5 gold.', 'Tomorrow, Tam will hand him 5 gold.']) {
        const r = show(prose, GIFT(5, prose, '5 gold'));
        assert.deepEqual(coin(r), [], prose);
        assert.equal(rejected(r, 'coin.gift')[0]?.rule, 'coin_evidence', prose);
    }
    // … and the typed fields stay required: a promise, the proceeds of a trade, a recount
    const plain = 'Tam presses 5 gold into his hand.';
    for (const [more, rule] of [[{ phase: 'promised' }, 'coin_phase'], [{ relation: 'trade_settlement' }, 'engine_booked'], [{ relation: 'recount' }, 'coin_already_received'], [{ relation: 'unclear' }, 'coin_relation']]) {
        const r = show(plain, GIFT(5, plain, '5 gold', more));
        assert.deepEqual(coin(r), [], JSON.stringify(more));
        assert.equal(rejected(r, 'coin.gift')[0]?.rule, rule, JSON.stringify(more));
    }

    // U1 – a wage whose why shares words with something he carries (beetle plates, the hooded lantern) is a wage
    const prose = 'Tam counts 5 gold into his palm. "As promised, for the beetles."';
    const said = 'Tam counts 5 gold into his palm.';
    for (const why of ['payment for clearing the crystal beetle nest', 'the promised payment for killing the quartz ooze', 'payment for holding the hooded lantern steady'])
        assert.deepEqual(coin(show(prose, GIFT(5, said, '5 gold', { why }))), [5], why);
    // … but where the sale of exactly that thing to this giver is on record, the coin is its price: the sale pays only
    // through its accepted bid (his own sale decision for it, or the giver's bid in this reply)
    const s = hall();
    const plates = Object.values(s.objects).find((o) => o.holder?.entity === 'pc' && /Crystal Beetle Chitin Plate/.test(o.name));
    assert.ok(plates, 'fixture: he carries beetle plates');
    const why = 'payment for the crystal beetle chitin plates';
    const decided = clone(s);
    decided.decisions.push({ id: 'dec.test.sale', kind: 'sale', what: plates.name, object: plates.id, seller: TAM, at: decided.scene.at, turn: decided.turn, min_gold: null, qty: plates.qty ?? 1, seq: 1 });
    const r1 = world(decided, [GIFT(5, said, '5 gold', { why })], prose);
    assert.deepEqual(coin(r1), [], 'his sale decision');
    assert.match(rejected(r1, 'coin.gift')[0]?.reason || '', /still holds.*accepted bid/);
    const r2 = world(s, [GIFT(5, said, '5 gold', { why }), { seq: 2, type: 'bid', buyer: TAM, lines: [{ object: plates.id, qty: plates.qty ?? 1 }], price_gold: 5, said: 'As promised, for the beetles.', phase: 'unclear', condition: null, pricing: { basis: 'unknown', quote: null } }], prose);
    assert.deepEqual(coin(r2), [], 'his bid in this reply');
    assert.match(rejected(r2, 'coin.gift')[0]?.reason || '', /still holds/);
    // … and a sale to someone else, or of something else, is no evidence against Tam's wage
    const other = clone(s);
    other.decisions.push({ id: 'dec.test.sale', kind: 'sale', what: plates.name, object: plates.id, seller: 'npc.someone_else', at: other.scene.at, turn: other.turn, min_gold: null, qty: 1, seq: 1 });
    assert.deepEqual(coin(world(other, [GIFT(5, said, '5 gold', { why })], prose)), [5], 'a sale to another buyer');

    // S1 – the legacy private-quest path of a historical campaign still books its gift (the dead free-path branches
    // after giftFree's early return are gone; nothing else of it changed)
    const legacy = hall();
    delete legacy.meta.private_quests;
    assert.deepEqual(coin(world(legacy, [GIFT(5, plain, '5 gold')], plain)), [5], 'legacy path');
});

test('Invariants: money moves in whole gold and a told handover is credited once (until .280: not checked)', () => {
    const s = hall();
    const ok = { t: 'coin.changed', d: { id: 'pc', value: 205, delta: 5, why: 'x' } };
    Prüfer.checkRecord(E, clone(s), [ok], 'whole');
    assert.throws(() => Prüfer.checkRecord(E, clone(s), [{ t: 'coin.changed', d: { id: 'pc', value: 207.5, delta: 7.5, why: 'x' } }], 'fraction'), /whole gold/);
    assert.throws(() => Prüfer.checkRecord(E, clone(s), [{ t: 'transaction.completed', d: { to: TAM, from: 'pc', gold: 7.5, at: s.scene.at } }], 'fraction'), /whole gold/);
    // the same handover twice: the Prüfer refuses the second credit, validateState names a doubled one
    const prose = 'Tam presses 5 gold into his hand.';
    const first = world(s, [GIFT(5, prose, '5 gold')], prose);
    const booked = first.events.filter((e) => ['coin.changed', 'transaction.completed'].includes(e.t));
    assert.equal(booked.length, 2);
    const again = clone(first.state);
    const coinTwice = { t: 'coin.changed', d: { ...booked[0].d, value: again.entities.pc.sheet.gold + 5 } };
    assert.throws(() => Prüfer.checkRecord(E, again, [coinTwice, booked[1]], 'twice'), /handover credited twice/);
    const doubled = clone(first.state);
    doubled.credits = [...doubled.credits, clone(doubled.credits.at(-1))];
    assert.ok(validateState(doubled, content).some((p) => /credited twice/.test(p)));
    assert.deepEqual(validateState(first.state, content), []);
});
