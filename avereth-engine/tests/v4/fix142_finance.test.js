// Build .142 – finance consolidation (patch_plans_10b/PATCH_PAYMENT_CONSOLIDATION.md, PAYMENT_SYSTEM_AUDIT.md §§12–13):
// meaning (model contract cmd-1.8 / delta-1.13), evidence (src/v4/finance_evidence.js), bindingness (terms) and booking
// kept apart. Every case runs the product's own path – guard → resolveCommands, applyWorld, or the host – with the
// answer a fresh model gives in the finance contract. The file uses only entry points .141 has as well: run against the
// unchanged .141 tree, the extra fields are ignored there and the cases show its actual wrong events (red); the
// positive controls are green on both. Cases that need the new module directly import it inside the test.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import zlib from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { applyEvent, fold } from '../../src/state.js';
import { applyWorld } from './adapted/world.js'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)
import { resolveCommands } from './adapted/commands.js';
import { guardCommands } from '../../src/v4/agency.js';
import { guardContext, buildCatalog } from '../../src/v4/catalog.js';
import { validateState } from '../../src/validate.js';
import { openCards, payCard, payAllCards } from './pay_card.js';

const content = await loadProductContent();
const gz = (name) => JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL(`./fixtures/${name}`, import.meta.url))));
const R = gz('batch20_finance138.json.gz').records; // batch 20 (build .137): #52 #58 #64 #99 #106 #110 #116 #123 #218 #382
const B = gz('batch20_finance142.json.gz').records; // batch 20: the chain #380 → #381 → #382 and #438
const clone = structuredClone;
const coins = (events) => events.filter((e) => e.t === 'coin.changed').map((e) => e.d.delta);
const offersOf = (res) => res.events.filter((e) => e.t === 'offer.created').map((e) => e.d.offer);

// ------------------------------------------------------------------------------------------------ the player's coin
const T50 = R[99]; // the Guild hall after the nest contract: Tam the crateman present, the planner's wrong pay of 50 cp
const TAM = T50.commands[0].to;
const PORTER = 'npc.test_porter';
function hall(coin = 200) {
    const s = clone(T50.state);
    s.entities.pc.sheet.gold = coin;
    s.entities[PORTER] = { ...clone(s.entities[TAM]), id: PORTER, name: 'Wim', descriptors: ['porter'] };
    s.scene.present.push(PORTER);
    return s;
}
/** A pay command as cmd-1.8 has it. */
const PAY = (to, gold, quote, money = null, more = {}) => ({ seq: 1, type: 'pay', to, amount_gold: gold, for: null, quote,
    money: money ? { quote: money } : null, recipient_quote: null, ...more });
/** One player message through the product's order: the agency guard, then the commands. */
function turn(s, message, commands, msg = 600) {
    const g = guardCommands(message, commands, guardContext(s, content, buildCatalog(s, content, { known: true, c: true })));
    const events = [];
    const ctx = resolveCommands(s, content, g.kept, (e) => { events.push(e); applyEvent(s, e); }, { c: true, msg, text: message });
    s.last = { ...(s.last || {}), outcome: { auth: ctx.auth, conditionals: ctx.conditionals, expected_keys: ctx.expectedKeys, resolutions: ctx.resolutions, booked: ctx.booked, c: true } };
    return { events, ctx, dropped: g.dropped, state: s };
}
/** The next message: a new turn of the same scene. */
const next = (s) => { s.turn += 1; return s; };

// Handel Stufe 3 (HF4-A, contract cmd-2.0): entfallen – '.142 pay direction: the eight .141 counterexamples …' und '… a goods price of 5 gold is no payment …': die Richtung einer
// Zahlung liest der Planer (pay oder trade), nicht mehr ein Wortleser der Engine; eine bedingungslose Gabe mit genau einem Betrag
// bucht direkt


test('.142 pay direction: a claim for his wage beside a separate tip pays only the tip', () => {
    const message = 'I collect my wages and tip the porter 1 gold.';
    const s = hall();
    const r = turn(s, message, [PAY(TAM, 50, 'I collect my wages', null), { ...PAY(PORTER, 1, 'tip the porter 1 gold', '1 gold'), seq: 2 }]);
    // Handel Stufe 3 (HF4-A): the tip is a gift of exactly one amount, given at once; the claim names no amount: no card, no coin
    assert.deepEqual(coins(r.events), [-1]);
    assert.deepEqual(r.events.filter((e) => e.t === 'transaction.completed').map((e) => [e.d.to, e.d.gold]), [[PORTER, 1]]);
    assert.deepEqual(openCards(s), []);
});

// Build .144 (S1): his own clear payment is a card at once (no words of confirmation needed); his #pay books it once
// Handel Stufe 3 (HF4-A): a payment for something (a service, a debt) is one card his #pay pays once; a gift with exactly one
// amount in his words is given at once, once
test('.142 positive controls: his own clear payments are one card or one gift each; nothing twice', () => {
    for (const [message, money, gold, purpose] of [
        ['I pay Tam 5 gold for his trouble.', '5 gold', 5, 'his trouble'],
        ['I tip Tam 2 gold.', '2 gold', 2, null],
        ['Here are 5 gold, Tam.', '5 gold', 5, null],
        ['I give back the 5 gold I owe him.', 'the 5 gold', 5, 'the 5 gold I owe him'],
        ['I hand Tam 15 gold.', '15 gold', 15, null],
    ]) {
        const s = hall();
        const r = turn(s, message, [PAY(TAM, gold, message, money, { for: purpose })]);
        const paid = purpose ? payAllCards(s, content).flatMap((x) => x.events) : r.events;
        assert.deepEqual(coins(r.events), purpose ? [] : [-gold], message);
        assert.deepEqual(openCards(s).map((d) => d.amount_gold), [], message);
        assert.deepEqual(coins(paid), [-gold], message);
        assert.equal(paid.filter((e) => e.t === 'transaction.completed').length, 1, message);
        assert.equal(payAllCards(s, content).length, 0, message);
    }
});

// Handel Stufe 3 (HF4-A, contract cmd-2.0): entfallen – '.142 completeness: an incomplete handover is never booked as its first part' – Silber ist Metall, kein Geld
// (V4_OUTPUT_LINE); ein unvollständiger Betrag ist eine Lesung des Planers (gold null), kein Wortleser der Engine

test('.142 a pay beside an open offer of the same amount does not buy it when his words do not pay', () => {
    const s = hall();
    s.offers['offer.test.plates'] = { id: 'offer.test.plates', seller: TAM, at: s.scene.at, status: 'open', canon: false, turn: s.turn,
        lines: [{ id: 'l1', what: 'two crate plates', kind: 'goods', service: null, qty: 1, price_gold: 50 }] };
    const message = 'I give Tam two plates for the 50 gold.';
    const r = turn(s, message, [PAY(TAM, 50, message, 'the 50 gold')]);
    assert.deepEqual(coins(r.events), []);
    assert.equal(r.state.offers['offer.test.plates'].status, 'open');
    // his clear payment of it is the purchase (known obligation, §5.1)
    const t = hall();
    t.offers['offer.test.plates'] = clone(s.offers['offer.test.plates']);
    t.offers['offer.test.plates'].status = 'open';
    const paid = turn(t, 'I pay Tam the 50 gold for the plates.', [PAY(TAM, 50, 'I pay Tam the 50 gold for the plates.', 'the 50 gold', { for: 'two crate plates' })]);
    assert.deepEqual(coins(paid.events), [-50]);
    assert.equal(paid.state.offers['offer.test.plates'].status, 'accepted');
});

// ------------------------------------------------------------------------------------------------ confirmation
// Build .144 (S1): the card is concrete and visible; words never confirm it; "#pay <id>" pays it once, also after a fold
test('.142 confirmation (.144): a payment is a concrete card; only #pay pays it, once; words in the next message lapse it', () => {
    const s = hall();
    const message = 'I leave 5 gold on the crate for Tam.';
    // Handel Stufe 3 (HF4-A): a payment that settles something stays the card (a pure gift of one amount is given at once)
    const FOR = { for: 'watching the crate' };
    const first = turn(s, message, [PAY(TAM, 5, message, '5 gold', FOR)]);
    assert.deepEqual(coins(first.events), [], 'nothing changes hands with the card');
    const dec = first.events.find((e) => e.t === 'decision.opened' && e.d.decision.kind === 'payment')?.d.decision;
    assert.ok(dec, 'a concrete payment card');
    assert.deepEqual([dec.seller, dec.amount_gold, dec.state, dec.route], [TAM, 5, 'needs_confirmation', 'free']);
    assert.match(first.ctx.actions[0], new RegExp(`NOT PAID — payment card ${dec.id.replace(/\./g, '\\.')}: pay .* 5 gold for watching the crate\\. Wallet 200 gold → 195 gold\\. Nothing changed hands\\. Only the player's own message "#pay ${dec.id.replace(/\./g, '\\.')}"`));
    const paid = payCard(s, content, dec.id);
    assert.deepEqual(coins(paid.events), [-5]);
    assert.equal(paid.events.find((e) => e.t === 'transaction.completed').d.decision, dec.id);
    // the same #pay again: no second payment
    assert.equal(payCard(s, content, dec.id).paid, false);
    // fold of the stored events reproduces the state
    const replay = fold([...first.events, ...paid.events].map((e) => JSON.parse(JSON.stringify(e))), hall());
    assert.equal(replay.entities.pc.sheet.gold, 195);
    // words confirm nothing, and his next acting message lapses the card
    const t = hall();
    const id = turn(t, message, [PAY(TAM, 5, message, '5 gold', FOR)]).events.find((e) => e.t === 'decision.opened').d.decision.id;
    assert.deepEqual(coins(turn(next(t), 'Yes, pay him the 5 gold.', [PAY(TAM, 5, 'Yes, pay him the 5 gold.', null)], 601).events), []);
    assert.equal(payCard(t, content, id).paid, false);
});

// Build .144 (S1): #pay pays nothing for a card of an earlier message, another place, an absent payee or an unknown id
test('.142 confirmation (.144): #pay after a later message, at another place, without the payee or with no such card pays nothing', () => {
    const proposal = () => {
        const s = hall();
        const r = turn(s, 'I leave 5 gold on the crate for Tam.', [PAY(TAM, 5, 'I leave 5 gold on the crate for Tam.', '5 gold', { for: 'watching the crate' })]);
        return { s, id: r.events.find((e) => e.t === 'decision.opened').d.decision.id };
    };
    const cases = [
        ['a later acting message', (s, id) => { turn(next(s), 'I look around.', [], 601); return id; }],
        ['a later turn without the engine closing it', (s, id) => { next(s); return id; }],
        ['another place', (s, id) => { s.scene.at = 'loc.elsewhere'; return id; }],
        ['the payee gone', (s, id) => { s.scene.present = s.scene.present.filter((x) => x !== TAM); return id; }],
        ['no such card', () => 'dec.pay.t1.9'],
        ['a card that is no free payment', (s) => { s.decisions.push({ id: 'dec.gate.x', kind: 'payment', what: 'the entry fee', offer: 'offer.gate', at: s.scene.at, turn: s.turn, price_gold: 5 }); return 'dec.gate.x'; }],
        ['not enough coin', (s, id) => { s.entities.pc.sheet.gold = 4; return id; }],
    ];
    for (const [name, make] of cases) {
        const { s, id } = proposal();
        const target = make(s, id);
        const before = s.entities.pc.sheet.gold;
        const r = payCard(s, content, target);
        assert.equal(r.paid, false, name);
        assert.equal(s.entities.pc.sheet.gold, before, name);
    }
});

// ------------------------------------------------------------------------------------------------ price basis
const PLATES = R[116]; // the smith, fourteen plates (ENC40) of his
const ENC37 = 'obj.loot.crystal_beetle.chitin.f.enc_t37';
const ENC40 = 'obj.loot.crystal_beetle.chitin.f.enc_t40';
/** The smith's bid in the reply `prose`, as a fresh answer gives it; with Alaric's consent in advance to sell (min). */
function bidReply(prose, { price, pricing, phase = 'firm', condition = null, lines = [{ object: ENC40, qty: 14 }], said = null, consent = 50 } = {}) {
    const s = clone(PLATES.state), raw = clone(PLATES.raw);
    const bid = raw.deltas.find((d) => d.type === 'bid');
    Object.assign(bid, { lines, price_gold: price, said: said ?? prose, phase, condition, pricing });
    raw.deltas = [bid]; raw.expected = {};
    if (consent !== null) s.decisions.push({ id: 'dec.test.sale', kind: 'sale', turn: s.turn, at: s.scene.at, seller: bid.buyer, object: lines[0].object, qty: lines[0].qty, min_gold: consent, seq: 1 });
    return applyWorld(s, content, raw, { msg: 116, prose });
}
const TOTAL = (quote, currency_quote = null) => ({ basis: 'total', quote, currency_quote });
const UNIT = (quote, currency_quote = null) => ({ basis: 'unit', quote, currency_quote });

// Build .144 (S2): a rate per piece for several pieces is no bid (the total is asked for); the total binds
test('.142 price basis (.144): "4 gold each" for fourteen is no bid; "56 gold for all fourteen" is 56; the unit price 4 is never the lot price', () => {
    const prose = 'The smith weighs a plate. "4 gold each, and I take all fourteen."';
    const unit = bidReply(prose, { price: 56, pricing: UNIT('4 gold') });
    assert.deepEqual(offersOf(unit), []);
    assert.deepEqual(coins(unit.events), []);
    assert.ok(unit.system.some((x) => /^PRICE OPEN — .* for 14 /.test(x)), unit.system.join('\n'));
    assert.ok(unit.corrections.some((x) => /^PRICE CONTRACT: .*names one total|says one total/.test(x)), unit.corrections.join('\n'));
    const total = bidReply('The smith weighs a plate. "56 gold for all fourteen."', { price: 56, pricing: TOTAL('56 gold') });
    assert.deepEqual(offersOf(total).map((o) => o.price_gold), [56]);
    // Handel Stufe 3 (R5): the reply's bid is stored; his yes in his next message sells, never his consent in advance
    assert.deepEqual(coins(total.events), [], 'the binding 56 is stored, nothing sold in the reply');
    const lot = bidReply(prose, { price: 4, pricing: TOTAL('4 gold') });
    assert.deepEqual(offersOf(lot).filter((o) => o.terms === 'firm' || o.terms === undefined).map((o) => o.price_gold), []);
    assert.deepEqual(coins(lot.events), []);
});

test('.142 price basis (.144): stacks 7+14 bind by their named total (84), never by the rate; a different quality is no shared rate', () => {
    const lines = [{ object: ENC37, qty: 7 }, { object: ENC40, qty: 14 }];
    const prose = '"I\'ll give you 4 gold the plate. That\'s 84 gold for all of them."';
    // Nutzertest D3 (ENT-430): "That's 84 gold for all of them" in his own words is the total; the report's unit basis
    // no longer hides a total the words name (before D3: no bid)
    assert.deepEqual(offersOf(bidReply(prose, { price: 84, pricing: UNIT('4 gold'), lines, consent: null })).map((o) => o.price_gold), [84]);
    assert.deepEqual(offersOf(bidReply(prose, { price: 4, pricing: UNIT('4 gold'), lines, consent: null })).filter((o) => o.terms === 'firm').map((o) => o.price_gold), [], 'the rate is never the lot');
    assert.deepEqual(offersOf(bidReply(prose, { price: 84, pricing: TOTAL('84 gold'), lines, consent: null })).map((o) => o.price_gold), [84]);
    const s = clone(PLATES.state);
    s.objects[ENC37] = { ...s.objects[ENC37], quality: 'fine' };
    const raw = clone(PLATES.raw);
    const bid = raw.deltas.find((d) => d.type === 'bid');
    Object.assign(bid, { lines, price_gold: 84, said: null, phase: 'firm', condition: null, pricing: UNIT('4 gold') });
    raw.deltas = [bid]; raw.expected = {};
    assert.deepEqual(offersOf(applyWorld(s, content, raw, { msg: 116, prose })).map((o) => o.price_gold), [], 'different goods never share one rate');
});

// Build .144 (S2): part prices are not added up from prose: no bid, the total is asked for
test('.142 price basis (.144): T26 positions 24+6+4 store no bid; the total is asked for', () => {
    const r = R[52], raw = clone(r.raw);
    const bid = raw.deltas.find((d) => d.type === 'bid');
    Object.assign(bid, { phase: 'firm', condition: null, pricing: { basis: 'positions', positions: [
        { line: 1, basis: 'total', quote: 'twenty-four' },
        { line: 2, basis: 'total', quote: 'Gland at six' },
        { line: 3, basis: 'total', quote: 'Gel at four' }] } });
    const res = applyWorld(clone(r.state), content, raw, { msg: 52, prose: r.prose });
    assert.deepEqual(offersOf(res).filter((o) => o.bid), []);
    assert.ok(res.system.some((x) => /^PRICE OPEN — /.test(x)));
    // the same bare "six" with no coin in its words and the two silver of another article beside it: no price
    const bare = clone(raw);
    bare.deltas.find((d) => d.type === 'bid').said = null;
    const prose = r.prose.replace('Plates at 4 gold each, so twenty-four for the six.', 'Plates, twenty-four for the six.');
    assert.deepEqual(offersOf(applyWorld(clone(r.state), content, bare, { msg: 52, prose })).filter((o) => o.bid), []);
});

test('.142 price basis: equivalents confirm one sum; a range, another article or his purse is no price', () => {
    // binding: terms firm (a build without terms – .141 – stored only what it held binding)
    const lot = (prose, pricing, price = 56) => offersOf(bidReply(prose, { price, pricing, consent: null })).filter((o) => (o.terms ?? 'firm') === 'firm').map((o) => o.price_gold);
    assert.deepEqual(lot('"56 gold — 56 gold — for the lot."', TOTAL('56 gold')), [56]);
    assert.deepEqual(lot('"1 gold or two per plate."', UNIT('1 gold'), 14), []);
    assert.deepEqual(lot('"Fifty-six for the lot." He has 60 gold in his till.', TOTAL('60 gold'), 56), [], 'the till is not the price');
    // Paket 1C: one coin, no conversion a report could get wrong (until A0 "Two silver, ten copper" reported as 25 was
    // corrected to 30): a number the price words do not carry is no price, as a plain copper sum was before
    assert.deepEqual(lot('"30 gold for the lot."', TOTAL('30 gold'), 25), []);
    assert.deepEqual(lot('"30 gold for the lot."', TOTAL('30 gold'), 30), [30]);
    assert.deepEqual(lot('"He has not named a price yet," the clerk says.', TOTAL('56 gold')), [], 'no invented amount');
    assert.deepEqual(lot('He lays fifty-six nails on the bench. "That is my offer on the table."', TOTAL('fifty-six nails')), [], 'nails are no coin');
});

// ------------------------------------------------------------------------------------------------ bindingness
test('.142 binding: real open conditions before, after or in the next sentence are never binding, also against a wrong phase:firm', () => {
    for (const prose of [
        '"4 gold each once the appraiser approves," he says.',
        '"4 gold each, when the appraiser has seen them," he says.',
        '"4 gold each, after I check them," he says.',
        '"4 gold each, as soon as the master agrees," he says.',
        '"4 gold each — subject to the guild\'s approval," he says.',
        '"4 gold each, assuming they are whole," he says.',
        '"4 gold each, but only for whole ones," he says.',
        '"56 gold for the lot, pending the appraiser," he says.',
        '"56 gold the lot," he says. "The appraiser has to approve first."',
        '"If the appraiser approves, 4 gold each," he says.',
    ]) {
        const pricing = /Fifty-six/.test(prose) ? TOTAL('56 gold') : UNIT(/^"If/.test(prose) ? '4 gold' : '4 gold');
        for (const phase of ['firm', 'conditional']) {
            const res = bidReply(prose, { price: 56, pricing, phase, condition: phase === 'conditional' ? 'an open condition' : null });
            assert.deepEqual(offersOf(res).filter((o) => o.terms === 'firm' || o.terms === undefined).map((o) => o.price_gold), [], `${phase}: ${prose}`);
            assert.deepEqual(coins(res.events), [], `${phase}: ${prose}`);
        }
    }
});

test('.142 binding (.144 totals): a firm offer and a plain cash choice bind (stored, R5); a past approval is no open condition', () => {
    for (const prose of ['"56 gold for the fourteen."', '"56 gold for the fourteen, if you would rather have coin than credit."', '"56 gold for the fourteen. The appraiser approved them yesterday."']) {
        const res = bidReply(prose, { price: 56, pricing: TOTAL('56 gold') });
        assert.deepEqual(offersOf(res).map((o) => [o.price_gold, o.terms ?? 'firm']), [[56, 'firm']], prose);
        assert.deepEqual(coins(res.events), [], prose); // Handel Stufe 3 (R5): stored, sold by his next yes
    }
});

test('.142 binding: a fresh answer without the new fields books nothing at once (no phase, no pricing)', () => {
    const res = bidReply('"4 gold each, fifty-six the lot."', { price: 56, pricing: undefined, phase: undefined });
    assert.deepEqual(coins(res.events), []);
    assert.deepEqual(offersOf(res).filter((o) => o.terms === 'firm' || o.terms === undefined), []);
});

test('.142 #438 (.144): "venom glands 30 gold each, if they\'re not burst" is no bid at all, never binding', () => {
    const r = B[438], raw = clone(r.raw);
    Object.assign(raw.deltas.find((d) => d.type === 'bid'), { phase: 'conditional', condition: "the glands are not burst", pricing: { basis: 'positions', positions: [
        { line: 1, basis: 'unit', quote: '2 gold' }, { line: 2, basis: 'unit', quote: '30 gold' }] } });
    const res = applyWorld(clone(r.state), content, raw, { msg: 438, prose: r.prose });
    // Build .144 (S2): rates per piece for several lines are no price at all: nothing stored, nothing binding
    assert.deepEqual(offersOf(res), []);
    assert.deepEqual(coins(res.events), []);
    assert.ok(res.corrections.some((x) => /^PRICE CONTRACT: /.test(x)));
});

// ------------------------------------------------------------------------------------------------ the original chain
test('.142 #380 → #381 → #382: the explicit 150 cp lot bid is stored, his plan sells both positions once for 150, the narrated coin pays nothing again', () => {
    const raw = clone(B[380].raw);
    Object.assign(raw.deltas.find((d) => d.type === 'bid'), { phase: 'firm', condition: null, pricing: TOTAL('150 gold') });
    const r380 = applyWorld(clone(B[380].state), content, raw, { msg: 380, prose: B[380].prose });
    assert.deepEqual(offersOf(r380).map((o) => [o.price_gold, o.terms]), [[150, 'firm']], '.141 refused it ("no sum the reply names")');
    const s = r380.state, coin = s.entities.pc.sheet.gold;
    const commands = B[381].commands.map((c) => ({ ...c, price_evidence: TOTAL('150 gold') }));
    const events = [];
    const ctx = resolveCommands(s, content, commands, (e) => { events.push(e); applyEvent(s, e); }, { c: true, msg: 381, text: B[381].message });
    assert.equal(s.entities.pc.sheet.gold, coin + 150);
    assert.deepEqual(events.filter((e) => e.t === 'transaction.completed').map((e) => e.d.gold), [150]);
    assert.equal(s.objects['obj.loot.bog_strider.chitin.f']?.holder?.entity === 'pc', false, 'fifteen plates sold');
    assert.equal(s.objects['obj.loot.bog_strider.venom.f']?.holder?.entity === 'pc', false, 'four glands sold');
    s.last = { ...s.last, outcome: { auth: ctx.auth, conditionals: ctx.conditionals, expected_keys: ctx.expectedKeys, resolutions: ctx.resolutions, booked: ctx.booked, c: true } };
    for (const relation of ['trade_settlement', 'independent', 'unclear']) {
        const r382 = clone(B[382].raw);
        Object.assign(r382.deltas.find((d) => d.type === 'coin.gift'), { phase: 'transferred', relation, money: { quote: '150 gold' } });
        const res = applyWorld(clone(s), content, r382, { msg: 382, prose: B[382].prose });
        assert.equal(res.state.entities.pc.sheet.gold, coin + 150, relation);
    }
});

// ------------------------------------------------------------------------------------------------ gifts
const GIFT = (from, gold, said, money, relation = 'independent', more = {}) => ({ seq: 1, type: 'coin.gift', from, gold, why: 'thanks', said, repeat_of: null, phase: 'transferred', relation, money: { quote: money }, ...more });
test('.142 gifts: a real thanks alone or beside a trade with the same person pays; proceeds, recounts and promises do not', () => {
    const s = hall();
    const gift = (deltas, prose, state = s) => applyWorld(clone(state), content, { scene: 'here', expected: {}, deltas }, { msg: 700, prose });
    const base = s.entities.pc.sheet.gold;
    const thanks = gift([GIFT(TAM, 5, 'Tam presses 5 gold into his hand.', '5 gold')], 'Tam presses 5 gold into his hand. "For the nest."');
    assert.equal(thanks.state.entities.pc.sheet.gold, base + 5);
    const traded = clone(s);
    traded.last.outcome = { ...(traded.last.outcome || {}), booked: { sellers: [TAM] } };
    assert.equal(gift([GIFT(TAM, 5, 'Tam presses 5 gold into his hand.', '5 gold')], 'Tam presses 5 gold into his hand as thanks.', traded).state.entities.pc.sheet.gold, base + 5, 'a trade partner may still thank');
    for (const [relation, phase] of [['trade_settlement', 'transferred'], ['recount', 'transferred'], ['independent', 'promised'], ['unclear', 'transferred']])
        assert.equal(gift([GIFT(TAM, 5, 'Tam presses 5 gold into his hand.', '5 gold', relation, { phase })], 'Tam presses 5 gold into his hand.').state.entities.pc.sheet.gold, base, `${relation}/${phase}`);
    // the same handover reported twice in one reply pays once; a second real handover of the same amount pays again
    const twice = gift([GIFT(TAM, 5, 'Tam presses 5 gold into his hand.', '5 gold'), { ...GIFT(TAM, 5, 'presses 5 gold into his hand', '5 gold'), seq: 2 }], 'Tam presses 5 gold into his hand.');
    assert.equal(twice.state.entities.pc.sheet.gold, base + 5);
    const later = gift([GIFT(TAM, 5, 'Tam presses another 5 gold into his hand.', 'another 5 gold')], 'Tam presses another 5 gold into his hand.', thanks.state);
    assert.equal(later.state.entities.pc.sheet.gold, base + 10);
    // nobody here gives coin
    const away = clone(s);
    away.scene.present = away.scene.present.filter((id) => id !== TAM);
    assert.equal(gift([GIFT(TAM, 5, 'Tam presses 5 gold into his hand.', '5 gold')], 'Tam presses 5 gold into his hand.', away).state.entities.pc.sheet.gold, base);
});

test('.142 T109 (#218): "3 gold, then a fourth added" pays 4; the words cut before the fourth pay nothing', () => {
    const r = R[218];
    const at = (money) => {
        const raw = clone(r.raw);
        Object.assign(raw.deltas.find((d) => d.type === 'coin.gift'), { phase: 'transferred', relation: 'independent', money: { quote: money } });
        return coins(applyWorld(clone(r.state), content, raw, { msg: 218, prose: r.prose }).events);
    };
    assert.deepEqual(at('3 gold, then a fourth added'), [4]);
    assert.ok(!at('3 gold').includes(3), 'never the partial 3');
});

// ------------------------------------------------------------------------------------------------ persistence
test('.142 persistence: terms and evidence of a stored bid survive the event fold and validate', () => {
    const res = bidReply('"4 gold each, 56 gold the lot."', { price: 56, pricing: TOTAL('56 gold'), consent: null });
    const replay = fold(JSON.parse(JSON.stringify(res.events)), clone(PLATES.state));
    assert.deepEqual(replay.offers, res.state.offers);
    assert.deepEqual(validateState(replay, content), []);
    const o = Object.values(replay.offers).find((x) => x.bid && x.status === 'open');
    assert.deepEqual([o.terms, o.evidence?.basis, o.evidence?.derived_gold], ['firm', 'total', 56]);
});

// ------------------------------------------------------------------------------------------------ the evidence module
test('.142 evidence module: role checks of money words (the readers that replace tradePrice and paysOut)', async () => {
    const F = await import('../../src/v4/finance_evidence.js');
    const lit = (src, q, o = {}) => F.moneyLiteral(src, q, { content, ...o });
    // Paket 1C: one coin. A bare number takes the gold of its sentence (until A0 the silver of "three silver": 20 cp); next
    // to silver or copper it takes nothing and is never converted (GPT-W-03)
    assert.equal(lit('I have 30 gold—I\'ll give two to Bree.', 'two').gold, 2);
    assert.equal(lit('I have three silver—I\'ll give two to Bree.', 'two').state, 'missing');
    // no mixed sums of coins any more (until A0 "eight copper and a silver piece" was 18): two amounts are two amounts
    assert.equal(lit('8 gold and 10 gold piece', '8 gold and 10 gold piece').state, 'contradicted');
    assert.equal(lit('5 gold and 5 gold.', '5 gold and 5 gold').state, 'contradicted');
    assert.equal(lit('3 gold and the silver', '3 gold').state, 'incomplete');
    assert.equal(lit('1 gold or two per plate.', '1 gold').state, 'contradicted');
    assert.equal(F.priceEvidence(TOTAL('2 gold'), { source: '2 gold a pelt', within: F.findQuote('2 gold a pelt','2 gold a pelt'), content, units: 4, goods: ['wolf pelt'] }).reason, 'unit_price_as_total');
    assert.equal(F.priceEvidence(TOTAL('20 gold'), { source: '20 gold a fair deal.', within: F.findQuote('20 gold a fair deal.','20 gold a fair deal.'), content, units: 3, goods: ['wolf pelt'] }).gold, 20);
    const act = (m, money) => F.payArgument(m, { to: 'npc.tam', amount_gold: null, quote: m, money: { quote: money } }, { content, present: [{ id: 'npc.tam', names: ['Tam'] }] }).act;
    assert.equal(act('I hand Tam 5 gold.', '5 gold'), 'outgoing');
    assert.equal(act('I hand over 5 gold.', '5 gold'), 'outgoing');
    assert.equal(act('I give Tam two plates for 5 gold.', '5 gold'), 'unclear');
    assert.equal(act("I'll take that 5 gold now.", '5 gold'), 'claim');
});
