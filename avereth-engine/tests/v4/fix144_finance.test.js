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
import { resolveCommands } from '../../src/v4/commands.js';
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
        const m0 = 'I leave 5 gold on the crate for Tam.';
        turn(s, m0, [PAY(TAM, 5, m0, '5 gold')]);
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

test('.144 S1: every normal way to say a payment makes the same card; no wording pays at once', () => {
    for (const m of ['I pay Tam 5 gold now.', 'I tip Tam 5 gold too.', 'I hand Tam 5 gold with a nod.', 'I pay Tam five gold because he helped.', 'I pay Tam 5 gold.', 'Here are 5 gold, Tam.']) {
        const s = hall();
        const r = turn(s, m, [PAY(TAM, 5, m, /five gold/.test(m) ? 'five gold' : '5 gold')]);
        assert.deepEqual(coins(r.events), [], m);
        assert.deepEqual(openCards(s).map((d) => [d.seller, d.amount_gold, d.route]), [[TAM, 5, 'free']], m);
        assert.match(r.ctx.actions[0], /NOT PAID — payment card dec\.pay\.t\d+\.1: .*Only the player's own message "#pay dec\.pay\.t\d+\.1"/, m);
    }
    // Paket 1C (GPT-W-03): five copper is no gold (until A0 the same card of 5 cp): no card, nothing paid, he is asked
    const s = hall();
    const m = 'I pay Tam five copper because he helped.';
    const r = turn(s, m, [PAY(TAM, 5, m, 'five copper')]);
    assert.deepEqual(coins(r.events), []);
    assert.deepEqual(openCards(s), []);
    assert.deepEqual(r.ctx.resolutions.map((x) => [x.status, x.reason]), [['clarify', 'other coin']]);
});

test('.144 S1: two people get two cards, paid one after the other; the same payment reported twice is one card; different payments to one person are a question', () => {
    const s = hall(6);
    const m = 'I leave 5 gold for Tam and 2 gold for Wim. I also collect my fifty gold wage.';
    turn(s, m, [PAY(TAM, 5, 'I leave 5 gold for Tam', '5 gold'), { ...PAY(PORTER, 2, '2 gold for Wim', '2 gold'), seq: 2 },
        { ...PAY(TAM, 5, 'I leave 5 gold for Tam', '5 gold'), seq: 3 }, { ...PAY(TAM, 50, 'I also collect my fifty gold wage', null), seq: 4 }]);
    const cards = openCards(s);
    assert.deepEqual(cards.map((d) => [d.seller, d.amount_gold]), [[TAM, 5], [PORTER, 2]], 'the repeated report is the same card; the wage claim makes none');
    assert.equal(payCard(s, content, cards[0].id).paid, true);
    assert.equal(payCard(s, content, cards[1].id).paid, false, 'coin is checked again after each payment (6 − 5 = 1 < 2)');
    const t = hall();
    const c = 'I leave 5 gold for Tam, then 3 gold more for Tam.';
    const r = turn(t, c, [PAY(TAM, 5, 'I leave 5 gold for Tam', '5 gold'), { ...PAY(TAM, 3, 'then 3 gold more for Tam', '3 gold'), seq: 2 }]);
    assert.deepEqual(openCards(t), [], 'no card, no sum, no "last one wins"');
    assert.match(r.ctx.actions.join('\n'), /different payments to .* in one message; no payment card was made/);
});

test('.144 S1: #pay refuses a card without amount, a gate fee, a closed or unknown id, another place, an absent payee and too little coin', () => {
    const base = () => { const s = hall(); turn(s, 'I leave 5 gold on the crate for Tam.', [PAY(TAM, 5, 'I leave 5 gold on the crate for Tam.', '5 gold')]); return s; };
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

test('.144 S1: the planner learns the card by its id, words never confirm it; an old answer with confirmation is read as the plain pay', () => {
    const s = hall();
    turn(s, 'I leave 5 gold on the crate for Tam.', [PAY(TAM, 5, 'I leave 5 gold on the crate for Tam.', '5 gold')]);
    const id = openCards(s)[0].id;
    assert.match(openDecisionTexts(s).join('\n'), new RegExp(`PAYMENT CARD ${id.replace(/\./g, '\\.')}: .*only the player's own message "#pay ${id.replace(/\./g, '\\.')}" pays it; no command pays or confirms it`));
    assert.equal(content.commandVocab.version, 'cmd-1.12-exp-arch1'); // Paket 1C: cmd-1.12-exp-arch1 (money fields in whole gold, no currency_quote); .281: cmd-1.10 adds activity watch/shelter; .285 E3: cmd-1.11 the go's optional fields; pay as in cmd-1.9
    assert.equal(content.commandVocab.commands.find((c) => c.type === 'pay').args.confirmation, undefined);
    const ctx = withContentSkills(planContext(next(s), content, buildCatalog(s, content, { known: true, c: true })), content, s);
    const p = parsePlan(JSON.stringify({ commands: [{ seq: 1, type: 'pay', to: TAM, amount_gold: 5, for: null, quote: 'Yes.', money: null, recipient_quote: null, confirmation: id }] }), content.commandVocab, ctx, 'Yes.');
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
    assert.deepEqual(openCards(s).map((d) => d.amount_gold), [5]);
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
    assert.ok(['delta-1.14', 'delta-1.15', 'delta-1.16', 'delta-1.17', 'delta-1.18', 'delta-1.19', 'delta-1.20', 'delta-1.21', 'delta-1.22', 'delta-1.23-exp-arch1', 'delta-1.24-exp-arch3', 'delta-2.0-exp-arch4', 'delta-2.1-exp-u29', 'delta-2.2-exp-u30'].includes(content.deltaVocab.version), 'delta-1.14, delta-1.15 (.186: creature.new armed), delta-1.16 (.277 R2-06: creature.new bands) or delta-1.17 (.278 B1: arrive.open, unseen); delta-1.20 (.281 Etappe 5: object.new qty >= 1); pricing unchanged; delta-1.21 (.282 K5: person.new distinct_from a list)');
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

test('.144 S2 B9: his acceptance is not priced again from his words; an explicit other total, a limit or a discount still stops it', () => {
    const sword = (s) => { s.offers['offer.test.sword'] = { id: 'offer.test.sword', seller: TAM, at: s.scene.at, status: 'open', canon: false, turn: s.turn, terms: 'firm', lines: [{ id: 'l1', what: 'superior longsword', kind: 'goods', service: null, qty: 1, price_gold: 260, terms: 'firm' }] }; return s; };
    const accept = (more) => ({ seq: 1, type: 'offer.accept', offer: 'offer.test.sword', lines: ['l1'], qty: null, party_words: null, agreed_gold: null, price_evidence: null, ...more });
    const q = 'I have 300 gold. I buy the superior longsword.';
    const s = sword(hall(300));
    const r = turn(s, q, [accept({ quote: q })]);
    assert.deepEqual(coins(r.events), [-260], 'his purse is no counteroffer');
    assert.equal(turn(s, q, [accept({ quote: q })]).events.filter((e) => e.t === 'coin.changed').length, 0, 'booked once');
    for (const [more, why] of [[{ quote: 'I buy it for 250 gold.', agreed_gold: 250, price_evidence: TOTAL('250 gold') }, /agreed price 250 gold differs/],
        [{ quote: 'I buy it if it costs at most 250 gold.', max_gold: 250 }, /above his price limit/],
        [{ quote: 'I buy it at a discount.' }, /discount/]]) {
        const t = sword(hall(300));
        assert.match(acceptanceWhy(accept(more), t.offers['offer.test.sword'], 'Tam') || '', why);
        assert.deepEqual(coins(turn(t, more.quote, [accept(more)]).events), [], more.quote);
    }
});

test('.144 S2: engine arithmetic of stored prices stays (3 × 6 = 18, 260 + 160 = 420); one quantity for several positions is a question', () => {
    const offer = { lines: [{ id: 'l1', what: 'healing draught', qty: 1, price_gold: 6 }, { id: 'l2', what: 'superior longsword', qty: 1, price_gold: 260 }, { id: 'l3', what: 'fine shield', qty: 1, price_gold: 160 }] };
    assert.equal(pickLines(offer, ['l1'], 3).gold, 18);
    assert.equal(pickLines(offer, ['l2', 'l3']).gold, 420);
    assert.ok(pickLines({ lines: [{ id: 'l1', what: 'flasks', qty: 3, price_gold: 10 }] }, ['l1'], 2).error, 'an indivisible lot is not rounded');
    assert.match(acceptanceWhy({ lines: ['l2', 'l3'], qty: 2, quote: 'I take both.' }, offer, 'Tam'), /one quantity for several positions/);
});

test('.144 S2: a limit is his total; a price per unit for several units stops the booking and asks for the total (no limit, no consent in advance)', () => {
    const s = hall(200);
    const unit = turn(s, 'I buy three torches, at most 4 gold each.', [{ seq: 1, type: 'buy', what: 'torch', from: TAM, qty: 3, max_gold: 12, any_price: false, quote: 'I buy three torches, at most 4 gold each.', price_evidence: UNIT('4 gold') }]);
    // plan §7.3: the booking stops with a concrete question; no limit of 12, no purchase without one
    assert.match(unit.ctx.actions[0], /NOT BOUGHT — "4 gold" is a price per unit, not his total for 3 torch: name the total limit/);
    assert.equal(unit.ctx.resolutions[0].status, 'clarify');
    assert.equal(s.decisions.some((d) => d.kind === 'purchase'), false);
    const t = hall(200);
    const total = turn(t, 'I buy three torches for at most 12 gold.', [{ seq: 1, type: 'buy', what: 'torch', from: TAM, qty: 3, max_gold: 12, any_price: false, quote: 'I buy three torches for at most 12 gold.', price_evidence: TOTAL('12 gold') }]);
    assert.match(total.ctx.actions[0], /BUYS — torch if the price is at most 12 gold/);
});

test('.144 S2: the narrator hears the one price contract wherever a trade is in play, without displacing scene sections', () => {
    const s = clone(PLATES.state);
    const text = buildContext(s, content, { input: 'I show him the plates.', situations: ['trade'], outcome: { c: true } }).text;
    assert.match(text, /PRICES — a price binds only as ONE total in coin for exactly the goods or service named/);
    assert.match(text, /Whoever agrees to a price says the total again/);
    const quiet = buildContext(hall(), content, { input: 'I look at the sky.', situations: [], outcome: { c: true } }).text;
    assert.doesNotMatch(quiet, /PRICES — /);
});
