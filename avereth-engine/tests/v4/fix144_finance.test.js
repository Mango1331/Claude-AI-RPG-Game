// .144 – finance simplification S1+S2 (patch_plans_10b/PATCH_FINANCE_SIMPLIFICATION.md §6, §7 Pflichtfälle, §10.4).
// S1: a free payment is a payment card; only the player's own "#pay <id>" pays it. S2: a new NPC price binds only as
// one total in its words; his acceptance of a stored price is not re-read from his words; his limits are totals.
// Every case runs through the product's command/world path up to the booking events.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import zlib from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { applyEvent } from '../../src/state.js';
import { applyWorld } from './adapted/world.js'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)
import { resolveCommands } from './adapted/commands.js';
import { guardCommands } from '../../src/v4/agency.js';
import { guardContext, buildCatalog, openDecisionTexts } from '../../src/v4/catalog.js';
import { pickLines, acceptanceWhy } from '../../src/v4/trade.js';
import { parsePlan, planContext, withContentSkills } from '../../src/v4/planner.js';
import { buildContext } from '../../src/context.js';
import { REGISTRATION_OFFER } from '../../src/v4/guild.js';
import { openCards, payCard } from './pay_card.js';

const content = await loadProductContent();
const gz = (name) => JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL(`./fixtures/${name}`, import.meta.url))));
const R = gz('batch20_finance138.json.gz').records;
const clone = structuredClone;
const coins = (events) => events.filter((e) => e.t === 'coin.changed').map((e) => e.d.delta);
const offersOf = (res) => res.events.filter((e) => e.t === 'offer.created').map((e) => e.d.offer);

const T50 = R[99]; // the Guild hall: Tam the crateman present
const TAM = T50.commands[0].to;
const PORTER = 'npc.test_porter';
function hall(coin = 200) {
    const s = clone(T50.state);
    s.entities.pc.sheet.gold = coin;
    s.entities[PORTER] = { ...clone(s.entities[TAM]), id: PORTER, name: 'Wim', descriptors: ['porter'] };
    s.scene.present.push(PORTER);
    return s;
}
const PAY = (to, gold, quote, money = null, more = {}) => ({ seq: 1, type: 'pay', to, amount_gold: gold, for: null, quote,
    money: money ? { quote: money } : null, recipient_quote: null, ...more });
function turn(s, message, commands, msg = 600) {
    const g = guardCommands(message, commands, guardContext(s, content, buildCatalog(s, content, { known: true, c: true })));
    const events = [];
    const ctx = resolveCommands(s, content, g.kept, (e) => { events.push(e); applyEvent(s, e); }, { c: true, msg, text: message });
    return { events, ctx, state: s };
}
const next = (s) => { s.turn += 1; return s; };
const coin = (s) => s.entities.pc.sheet.gold;

// ------------------------------------------------------------------------------------------------ S1 payment cards
test('.144 S1 Q5: confirming words plus a direct pay with another purpose, either order: nothing from words, one card, one #pay, one debit', () => {
    for (const reverse of [false, true]) {
        const s = hall();
        // Handel Stufe 3 (HF4-A): a gift with one amount pays at once; a payment with a purpose stays a card
        const m0 = 'I leave 5 gold on the crate for Tam for watching it.';
        turn(s, m0, [PAY(TAM, 5, m0, '5 gold', { for: 'watching the crate' })]);
        const first = openCards(s)[0].id;
        next(s);
        const m = 'Yes. I pay Tam 5 gold for his trouble.';
        let cs = [PAY(TAM, 5, 'Yes.', null), PAY(TAM, 5, 'I pay Tam 5 gold for his trouble.', '5 gold', { for: 'his trouble' })];
        if (reverse) cs.reverse();
        cs = cs.map((c, i) => ({ ...c, seq: i + 1 }));
        const r = turn(s, m, cs);
        assert.deepEqual(coins(r.events), [], 'words pay nothing');
        assert.equal(openCards(s).length, 1, 'exactly one card');
        assert.equal(payCard(s, content, first).paid, false, 'the earlier card is gone');
        const id = openCards(s)[0].id;
        assert.deepEqual(coins(payCard(s, content, id).events), [-5]);
        assert.equal(payCard(s, content, id).paid, false, 'a second #pay pays nothing');
        assert.equal(coin(s), 195);
    }
});

test('.144 S1 (Stufe 3, HF4-A): every normal way to give one named amount to a present person pays it once, with no card; a purpose makes the card', () => {
    // Fachplan 11 HF4-A: from Stage 3 a gift is paid at once when exactly one amount stands in his words and the payee is
    // present (until .303 every free payment was a card)
    for (const m of ['I pay Tam 5 gold now.', 'I tip Tam 5 gold too.', 'I hand Tam 5 gold with a nod.', 'I pay Tam five gold because he helped.', 'I pay Tam 5 gold.', 'Here are 5 gold, Tam.']) {
        const s = hall();
        const r = turn(s, m, [PAY(TAM, 5, m, /five gold/.test(m) ? 'five gold' : '5 gold')]);
        assert.deepEqual(coins(r.events), [-5], m);
        assert.deepEqual(openCards(s), [], m);
        assert.match(r.ctx.actions[0], /GIVES — 5 gold to Tam/, m);
    }
    const p = hall();
    const m1 = 'I pay Tam 5 gold for watching the crate.';
    const card = turn(p, m1, [PAY(TAM, 5, m1, '5 gold', { for: 'watching the crate' })]);
    assert.deepEqual(coins(card.events), []);
    assert.deepEqual(openCards(p).map((d) => [d.seller, d.amount_gold, d.route]), [[TAM, 5, 'free']]);
    assert.match(card.ctx.actions[0], /NOT PAID — payment card dec\.pay\.t\d+\.1: .*Only the player's own message "#pay dec\.pay\.t\d+\.1"/);
    // Paket 1C (GPT-W-03): five copper is no gold: the new contract names gold only (gold null), nothing is paid or carded
    const s = hall();
    const m = 'I pay Tam five copper because he helped.';
    const r = turn(s, m, [PAY(TAM, 5, m, 'five copper')]);
    assert.deepEqual(coins(r.events), []);
    assert.deepEqual(openCards(s), []);
    assert.equal(r.ctx.resolutions[0].status === 'resolved', false);
});

test('.144 S1: two people get two cards, paid one after the other; the same payment reported twice is one card; different payments to one person are a question', () => {
    const s = hall(6);
    const m = 'I leave 5 gold for Tam and 2 gold for Wim. I also collect my fifty gold wage.';
    // Stufe 3: payments with a purpose stay cards (HF4-A); collecting a wage is no pay in the planner contract (cmd-2.0)
    const W = { for: 'watching the crate' };
    turn(s, m, [PAY(TAM, 5, 'I leave 5 gold for Tam', '5 gold', W), { ...PAY(PORTER, 2, '2 gold for Wim', '2 gold', W), seq: 2 },
        { ...PAY(TAM, 5, 'I leave 5 gold for Tam', '5 gold', W), seq: 3 }]);
    const cards = openCards(s);
    assert.deepEqual(cards.map((d) => [d.seller, d.amount_gold]), [[TAM, 5], [PORTER, 2]], 'the repeated report is the same card');
    assert.equal(payCard(s, content, cards[0].id).paid, true);
    assert.equal(payCard(s, content, cards[1].id).paid, false, 'coin is checked again after each payment (6 − 5 = 1 < 2)');
    const t = hall();
    const c = 'I leave 5 gold for Tam, then 3 gold more for Tam.';
    const r = turn(t, c, [PAY(TAM, 5, 'I leave 5 gold for Tam', '5 gold', W), { ...PAY(TAM, 3, 'then 3 gold more for Tam', '3 gold', W), seq: 2 }]);
    assert.deepEqual(openCards(t), [], 'no card, no sum, no "last one wins"');
    assert.match(r.ctx.actions.join('\n'), /different payments to .* in one message; no payment card was made/);
    // two gifts of his words are both given, each once (5, then 3 more)
    const u = hall();
    assert.deepEqual(coins(turn(u, c, [PAY(TAM, 5, 'I leave 5 gold for Tam', '5 gold'), { ...PAY(TAM, 3, 'then 3 gold more for Tam', '3 gold'), seq: 2 }]).events), [-5, -3]);
});

test('.144 S1: #pay refuses a card without amount, a gate fee, a closed or unknown id, another place, an absent payee and too little coin', () => {
    const base = () => { const s = hall(); turn(s, 'I leave 5 gold on the crate for Tam.', [PAY(TAM, 5, 'I leave 5 gold on the crate for Tam.', '5 gold', { for: 'watching the crate' })]); return s; };
    const amountless = hall();
    turn(amountless, 'I pay Tam for his help.', [PAY(TAM, null, 'I pay Tam for his help.', null, { for: 'his help' })]);
    const noAmount = amountless.decisions.find((d) => d.kind === 'payment');
    assert.equal(noAmount.state, 'needs_amount');
    assert.equal(payCard(amountless, content, noAmount.id).paid, false);
    const cases = [
        ['a gate fee', (s) => { s.decisions.push({ id: 'dec.gate.x', kind: 'payment', what: 'entry', offer: 'offer.gate.x', at: s.scene.at, turn: s.turn, price_gold: 10 }); return 'dec.gate.x'; }],
        ['an unknown id', () => 'dec.pay.t1.7'],
        ['his next acting message', (s) => { const id = openCards(s)[0].id; turn(next(s), 'I look around.', []); return id; }],
        ['another place', (s) => { s.scene.at = 'loc.elsewhere'; return openCards(s)[0].id; }],
        ['the payee gone', (s) => { s.scene.present = s.scene.present.filter((x) => x !== TAM); return openCards(s)[0].id; }],
        ['too little coin', (s) => { s.entities.pc.sheet.gold = 3; return openCards(s)[0].id; }],
    ];
    for (const [name, make] of cases) {
        const s = base();
        const id = make(s);
        const before = coin(s);
        assert.equal(payCard(s, content, id).paid, false, name);
        assert.equal(coin(s), before, name);
    }
});

test('.144 S1: the planner learns the card by its id, words never confirm it; an answer with confirmation is read as the plain pay', () => {
    const s = hall();
    turn(s, 'I leave 5 gold on the crate for Tam.', [PAY(TAM, 5, 'I leave 5 gold on the crate for Tam.', '5 gold', { for: 'watching the crate' })]);
    const id = openCards(s)[0].id;
    assert.match(openDecisionTexts(s).join('\n'), new RegExp(`PAYMENT CARD ${id.replace(/\./g, '\\.')}: .*only the player's own message "#pay ${id.replace(/\./g, '\\.')}" pays it; no command pays or confirms it`));
    assert.equal(content.commandVocab.version, 'cmd-2.0-trade-book'); // Handel Stufe 3: trade/pay on the BOOK; Paket 1C: cmd-1.12-exp-arch1 (money fields in whole gold, no currency_quote); .281: cmd-1.10 adds activity watch/shelter; .285 E3: cmd-1.11 the go's optional fields; pay as in cmd-1.9
    assert.equal(content.commandVocab.commands.find((c) => c.type === 'pay').args.confirmation, undefined);
    const ctx = withContentSkills(planContext(next(s), content, buildCatalog(s, content, { known: true, c: true })), content, s);
    const p = parsePlan(JSON.stringify({ commands: [{ seq: 1, type: 'pay', to: TAM, gold: 5, for: null, quote: 'Yes.', confirmation: id }] }), content.commandVocab, ctx, 'Yes.');
    assert.equal(p.errors.length, 0, p.errors.join('; '));
    assert.equal(p.commands[0].confirmation, undefined);
});

test('.144 S1 B15: an open registration alone does not make a tip of another amount the fee; the fee itself still is', () => {
    const tip = 'I leave 5 gold on the crate for Tam.';
    const s = hall();
    s.guild.membership = null;
    s.offers[REGISTRATION_OFFER] = { id: REGISTRATION_OFFER, seller: 'guild', at: s.scene.at, status: 'open', canon: true, turn: s.turn, lines: [{ id: 'l1', what: 'Guild registration fee', kind: 'service', service: 'guild_registration', qty: 1, price_gold: 20 }] };
    const r = turn(s, tip, [PAY(TAM, 5, tip, '5 gold')]);
    assert.doesNotMatch(r.ctx.actions.join('\n'), /NOT REGISTERED/);
    assert.deepEqual(coins(r.events), [-5], 'Stufe 3 (HF4-A): the tip is given at once, never as the fee');
    assert.deepEqual(openCards(s), []);
});

// ------------------------------------------------------------------------------------------------ S2 prices
const PLATES = R[116];
const ENC40 = 'obj.loot.crystal_beetle.chitin.f.enc_t40';
function bidReply(prose, { price, pricing, said = null, phase = 'firm' }) {
    const s = clone(PLATES.state), raw = clone(PLATES.raw);
    const bid = raw.deltas.find((d) => d.type === 'bid');
    Object.assign(bid, { lines: [{ object: ENC40, qty: 14 }], price_gold: price, said: said ?? prose, phase, condition: null, pricing });
    raw.deltas = [bid]; raw.expected = {};
    return applyWorld(s, content, raw, { msg: 116, prose });
}
const TOTAL = (quote, currency_quote = null) => ({ basis: 'total', quote, currency_quote });
const UNIT = (quote) => ({ basis: 'unit', quote });

test('.144 S2: "four each" or part prices for fourteen plates are no bid and ask for the total; the named total binds', () => {
    for (const [prose, pricing] of [['"4 gold each, and I take all fourteen."', UNIT('4 gold')],
        ['"4 gold each, and I take all fourteen."', TOTAL('4 gold')],
        ['"Twenty-four for six, thirty-two for the rest."', { basis: 'positions', positions: [{ line: 1, basis: 'total', quote: 'Twenty-four' }] }]]) {
        const r = bidReply(prose, { price: 56, pricing });
        assert.deepEqual(offersOf(r).filter((o) => (o.terms ?? 'firm') === 'firm'), [], prose);
        assert.deepEqual(coins(r.events), []);
    }
    const open = bidReply('"4 gold each, and I take all fourteen."', { price: 56, pricing: UNIT('4 gold') });
    assert.ok(open.system.some((x) => /^PRICE OPEN — .* for 14 F-Rank Crystal Beetle Chitin Plate: no binding total was named\. Nothing was sold; ask for the total price/.test(x)), open.system.join('\n'));
    assert.ok(open.corrections.some((x) => /^PRICE CONTRACT: .* says one total in coin for exactly these goods/.test(x)));
    assert.deepEqual(offersOf(bidReply('"56 gold for all fourteen."', { price: 56, pricing: TOTAL('56 gold') })).map((o) => [o.price_gold, o.terms]), [[56, 'firm']]);
});

test('.144 S2: agreeing without the sum binds nothing; agreeing with the sum said again binds it', () => {
    const done = bidReply('Alaric: "60 gold for the lot?" The smith: "Done."', { price: 60, said: 'Done.', pricing: TOTAL('60 gold') });
    assert.deepEqual(offersOf(done), []);
    const said = bidReply('Alaric: "60 gold for the lot?" The smith: "60 gold it is."', { price: 60, said: '60 gold it is.', pricing: TOTAL('60 gold') });
    assert.deepEqual(offersOf(said).map((o) => o.price_gold), [60]);
});

test('.144 S2 extractor contract delta-1.14: pricing is a total or unknown; an old unit price of one unit is its total, else unknown without a repair', async () => {
    const { parseExtraction, worldVocab } = await import('../../src/v4/extract.js');
    const s = PLATES.state;
    const ids = { places: Object.keys(s.places), quests: Object.keys(s.quests || {}), objects: Object.keys(s.objects || {}) };
    const bid = { ...clone(PLATES.raw.deltas.find((d) => d.type === 'bid')), lines: [{ object: ENC40, qty: 14 }], price_gold: 56, phase: 'firm', condition: null, said: '4 gold the plate', pricing: UNIT('4 gold') };
    // Arch-P4: the bid is one JSON line of the answer (its fields unchanged)
    const { seq, type, currency_quote, ...fields } = bid;
    const p = parseExtraction(JSON.stringify({ type: 'bid', ...fields, pricing: { basis: 'unit', quote: '4 gold' } }), worldVocab(content.deltaVocab, s), ids, {}, { state: s });
    assert.equal(p.valid, true, (p.errors || []).join('; '));
    const d = p.value.deltas[0];
    assert.deepEqual(d.pricing, { basis: 'unknown' }, 'a rate for fourteen is no price');
    assert.equal(d.phase, 'unclear', 'and no firm phase, so no repair is asked');
});

test('.144 S2 B9 (Stufe 3): his plain acceptance books the stored price once; his purse, another total or a limit make the price tag (Z6), never another price', () => {
    const sword = (s) => { s.offers['offer.test.sword'] = { id: 'offer.test.sword', seller: TAM, at: s.scene.at, status: 'open', canon: false, turn: s.turn, terms: 'firm', lines: [{ id: 'l1', what: 'superior longsword', kind: 'goods', service: null, qty: 1, price_gold: 260, terms: 'firm' }] }; return s; };
    const accept = (more) => ({ seq: 1, type: 'offer.accept', offer: 'offer.test.sword', lines: ['l1'], qty: null, party_words: null, agreed_gold: null, price_evidence: null, ...more });
    const q = 'I buy the superior longsword.';
    const s = sword(hall(300));
    assert.deepEqual(coins(turn(s, q, [accept({ quote: q })]).events), [-260]);
    assert.equal(turn(s, q, [accept({ quote: q })]).events.filter((e) => e.t === 'coin.changed').length, 0, 'booked once');
    // Stufe 3 (consentOf Z6): a number of his words that is not the price (his purse, another total, a limit below it)
    // makes the price tag of the stored price; its button books 260 once. (Until .303 the word reader let the purse book
    // and read "at a discount"; a discount without a number is no number to the engine, see Bericht 16.)
    for (const more of [{ quote: 'I have 300 gold. I buy the superior longsword.' }, { quote: 'I buy it for 250 gold.', agreed_gold: 250, price_evidence: TOTAL('250 gold') },
        { quote: 'I buy it if it costs at most 250 gold.', max_gold: 250 }]) {
        const t = sword(hall(300));
        const r = turn(t, more.quote, [accept(more)]);
        assert.deepEqual(coins(r.events), [], more.quote);
        assert.deepEqual(openCards(t).map((d) => [d.amount_gold, d.route]), [[260, 'offer']], more.quote);
        assert.match(r.ctx.actions[0], /NOT TRADED YET — the amount or limit he names is not the price of superior longsword/, more.quote);
        const id = openCards(t)[0].id;
        assert.deepEqual(coins(payCard(t, content, id).events), [-260], more.quote);
        assert.equal(payCard(t, content, id).paid, false, 'paid once');
    }
});

test('.144 S2: engine arithmetic of stored prices stays (3 × 6 = 18, 260 + 160 = 420); one quantity for several positions is a question', () => {
    const offer = { lines: [{ id: 'l1', what: 'healing draught', qty: 1, price_gold: 6 }, { id: 'l2', what: 'superior longsword', qty: 1, price_gold: 260 }, { id: 'l3', what: 'fine shield', qty: 1, price_gold: 160 }] };
    assert.equal(pickLines(offer, ['l1'], 3).gold, 18);
    assert.equal(pickLines(offer, ['l2', 'l3']).gold, 420);
    assert.ok(pickLines({ lines: [{ id: 'l1', what: 'flasks', qty: 3, price_gold: 10 }] }, ['l1'], 2).error, 'an indivisible lot is not rounded');
    assert.match(acceptanceWhy({ lines: ['l2', 'l3'], qty: 2, quote: 'I take both.' }, offer, 'Tam'), /one quantity for several positions/);
});

test('.144 S2 (Stufe 3): a limit is his total for all of it; with no BOOK line it is a request, never a purchase in advance', () => {
    // Stufe 3: the planner writes limit as his total (cmd-2.0 trade.limit); the per-unit reading of his words (price_evidence)
    // is gone with the old contract. No line sells torches here: nothing is bought, his limit is shown with the request.
    const t = hall(200);
    const total = turn(t, 'I buy three torches for at most 12 gold.', [{ seq: 1, type: 'buy', what: 'torch', from: TAM, qty: 3, max_gold: 12, any_price: false, quote: 'I buy three torches for at most 12 gold.', price_evidence: TOTAL('12 gold') }]);
    assert.match(total.ctx.actions[0], /WANTS TO BUY — torch; no open line here sells it, so no price is agreed\. His own limit: 12 gold for all of it\./);
    assert.deepEqual(coins(total.events), []);
    assert.equal(total.ctx.resolutions[0].status, 'pending');
});

test('.144 S2: the narrator hears the one price contract wherever a trade is in play, without displacing scene sections', () => {
    const s = clone(PLATES.state);
    const text = buildContext(s, content, { input: 'I show him the plates.', situations: ['trade'], outcome: { c: true } }).text;
    assert.match(text, /PRICES — a price binds only as ONE total in coin for exactly the goods or service named/);
    assert.match(text, /Whoever agrees to a price says the total again/);
    const quiet = buildContext(hall(), content, { input: 'I look at the sky.', situations: [], outcome: { c: true } }).text;
    assert.doesNotMatch(quiet, /PRICES — /);
});
