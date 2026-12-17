// Handel Stufe 3 (Fachplan Handel 11 §7.4, GPT-Gegenreview 15, Auftrag Handelskorrektur): der Vertrag cmd-2.0 – trade
// auf eine Zeile des einen Angebotsbuchs (bookOf), pay außerhalb davon – mit der einen Zustimmung consentOf (Z1–Z6) und
// R5 (nichts bucht aus der Antwort). Deterministische Prüfungen ohne Modell: Buchung, Preisschild, Partnerprüfung, Fragen,
// Korb, Verkauf mit Erlös, Geschenk (HF4-A), geschuldete Leistung, Tresenzeilen (GPT-HU-06), abhängige Korbposition (GPT-HU-07)
// und Empfänger der Gildengebühr (GPT-HU-08; Gegenproben aus GPT-Gegenreview 18 §5, Testarchitektur 2.0 TA2-02).
import test from 'node:test';
import assert from 'node:assert/strict';
import { foldChat } from '../../src/host.js';
import { applyEvent } from '../../src/state.js';
import { resolveCommands } from '../../src/v4/commands.js';
import { applyWorld } from '../../src/v4/world.js';
import { bookOf, bookText } from '../../src/trade_input.js';
import { counterRows, unlimited, stock } from '../../src/ui/stage/counter.js';
import { QUESTION } from '../../src/v4/consent.js';
import { openRegistration } from '../../src/v4/guild.js';
import { shopChat, exampleChat, party } from './counter_fixture.js';
import { loadProductContent } from '../helpers.js';

const content = await loadProductContent();
const shop = (key) => foldChat(structuredClone(key === 'hide buyer' ? shopChat(content, key) : exampleChat(content, key))).state;
const T = (line, quote, more = {}) => ({ seq: 1, type: 'trade', line, with: party, what: null, side: 'buy', qty: null, alt: [], limit: null, quote, ...more });
function play(s, text, commands, recent = '') {
    const events = [];
    const ctx = resolveCommands(s, content, commands.map((c, i) => ({ ...c, seq: i + 1 })), (e) => { events.push(e); applyEvent(s, e); }, { c: true, msg: 900, text, recent });
    return {
        events, ctx, lines: (ctx.lines || ctx.actions || []).join('\n'),
        coin: events.filter((e) => e.t === 'coin.changed' && e.d.id === 'pc').map((e) => e.d.delta),
        status: (ctx.resolutions || []).map((r) => [r.type, r.status]),
        cards: events.filter((e) => e.t === 'decision.opened' && e.d.decision.kind === 'payment').map((e) => e.d.decision),
    };
}

test('Stufe 3: his trade on a BOOK line at the price his words name books once, at the engine\'s price', () => {
    const s = shop('road');
    const r = play(s, "I'll take the two torches for 8 gold.", [T('offer.test.road/l2', "I'll take the two torches for 8 gold.")]);
    assert.deepEqual(r.coin, [-8]);
    assert.deepEqual(r.status, [['trade', 'resolved']]);
});

test('Stufe 3 Z2: the engine\'s shelf price neither shown in the last reply nor named by him is a price tag card, nothing paid; shown, it books; a line the reply told is shown', () => {
    const shelf = (s) => bookOf(s, content).find((x) => x.src === 'engine' && x.side === 'buy');
    const s = shop('road');
    const row = shelf(s);
    const tag = play(s, "I'll take a stamina tonic.", [T(row.ref, "I'll take a stamina tonic.", { qty: 1 })]);
    assert.deepEqual(tag.coin, []);
    assert.deepEqual(tag.cards.map((c) => c.amount_gold), [row.each]);
    const t = shop('road');
    const shown = play(t, "I'll take a stamina tonic.", [T(shelf(t).ref, "I'll take a stamina tonic.", { qty: 1 })], `"Stamina tonic? ${row.each} gold," says Maren.`);
    assert.deepEqual(shown.coin, [-row.each]);
    // a line the reply told (captured) was shown to him: his plain yes books it
    const u = shop('road');
    assert.deepEqual(play(u, "I'll take the torches.", [T('offer.test.road/l2', "I'll take the torches.")]).coin, [-8]);
});

test('Stufe 3 Z1: a line of another party, the wrong side, more than is left or more than his purse is refused – nothing booked, no card', () => {
    for (const c of [
        T('offer.test.road/l2', 'I buy the torches from Tam for 8 gold.', { with: 'npc.someone_else' }),
        T('offer.test.road/l2', 'I sell her the torches for 8 gold.', { side: 'sell' }),
        T('offer.test.road/l2', 'Five torches for 20 gold.', { qty: 5 }),
    ]) {
        const s = shop('road');
        const r = play(s, c.quote, [c]);
        assert.deepEqual([r.coin, r.cards.length], [[], 0], c.quote);
        assert.deepEqual(r.status, [['trade', 'refused']], c.quote);
    }
    const poor = shop('road');
    poor.entities.pc.sheet.gold = 5;
    const r = play(poor, "I'll take the two torches for 8 gold.", [T('offer.test.road/l2', "I'll take the two torches for 8 gold.")]);
    assert.deepEqual([r.coin, r.status], [[], [['trade', 'refused']]]);
});

test('Stufe 3 Z4: a step whose words are only questions – one sentence or several – is a price tag card, never a purchase', () => {
    assert.ok(QUESTION.test('The torches and the rations? That\'s 20 gold, right?'));
    assert.ok(!QUESTION.test("I'll take them. Is that 20 gold?"), 'an order with a question after it is no question alone');
    for (const q of ['The two torches for 8 gold?', 'The two torches? 8 gold, right?']) {
        const s = shop('road');
        const r = play(s, q, [T('offer.test.road/l2', q)], 'Torches, 8 gold the pair.');
        assert.deepEqual([r.coin, r.cards.map((c) => c.amount_gold)], [[], [8]], q);
    }
});

test('Stufe 3 basket: two lines of one party in one message are one trade – booked together once, the second step names the first', () => {
    const s = shop('road');
    const text = "I'll take the two torches and the rations, 20 gold.";
    const r = play(s, text, [T('offer.test.road/l2', text), T('offer.test.road/l1', text)]);
    assert.equal(r.coin.reduce((a, b) => a + b, 0), -20);
    assert.equal(r.events.filter((e) => e.t === 'transaction.completed').length, 1, 'one transaction');
    assert.match(r.lines, /2\. TRADE — part of the trade with .* in step 1 above; nothing is booked twice/);
});

test('Stufe 3 sale (GPT-HU-01 counter-check): his sale to the buyer\'s line pays the proceeds once; the goods leave his pack; a second sale of the same is refused', () => {
    const s = shop('hide buyer');
    const row = bookOf(s, content).find((x) => x.object === 'obj.test.pelt');
    assert.equal(row.side, 'sell');
    const text = 'I sell her two pelts for 22 gold.';
    const r = play(s, text, [T(row.ref, text, { side: 'sell', qty: 2 })]);
    assert.deepEqual(r.coin, [22], 'proceeds 2 × 11');
    assert.equal(s.objects['obj.test.pelt'].qty, 6);
    const again = play(s, 'I sell her eight more pelts for 88 gold.', [T(row.ref, 'I sell her eight more pelts for 88 gold.', { side: 'sell', qty: 8 })]);
    assert.deepEqual(again.coin, [], 'not more than he holds');
});

test('Stufe 3 R5: the reply\'s offer, sale or acceptance books nothing; the line it names is an offer of the book', () => {
    const s = shop('road');
    s.last = { ...s.last, outcome: null }; // the fixture's own last turn (a walk) is no part of this reply
    const before = s.entities.pc.sheet.gold;
    const r = applyWorld(s, content, { scene: 'here', expected: {}, deltas: [{ seq: 1, type: 'offer', seller: party, lines: [{ what: 'lantern', kind: 'goods', qty: 1, price_gold: 9, said: '9 gold for the lantern', phase: 'firm', condition: null, pricing: { basis: 'total', quote: '9 gold' }, equipment: false }] }] },
        { msg: 901, prose: 'Maren hands him a lantern. "9 gold for the lantern," she says, and he pays.' });
    assert.equal(r.state.entities.pc.sheet.gold, before);
    assert.ok(!r.events.some((e) => e.t === 'transaction.completed'));
    assert.match(bookText(bookOf(r.state, content)), /lantern; 1 unit; 9 gold/);
});

test('Stufe 3 pay (HF4-A): a gift with an amount his words name is given now; a payment for something is a card; a question pays nothing', () => {
    const gift = shop('road');
    assert.deepEqual(play(gift, 'I give Maren 5 gold.', [{ type: 'pay', to: party, gold: 5, for: null, quote: 'I give Maren 5 gold.' }]).coin, [-5]);
    const forNews = shop('road');
    const r = play(forNews, 'I pay Maren 5 gold for the news.', [{ type: 'pay', to: party, gold: 5, for: 'the news', quote: 'I pay Maren 5 gold for the news.' }]);
    assert.deepEqual([r.coin, r.cards.map((c) => c.amount_gold)], [[], [5]]);
    const asked = shop('road');
    assert.deepEqual(play(asked, 'Shall I give Maren 5 gold?', [{ type: 'pay', to: party, gold: 5, for: null, quote: 'Shall I give Maren 5 gold?' }]).coin, []);
    const unsaid = shop('road');
    assert.deepEqual(play(unsaid, 'I give Maren some coin.', [{ type: 'pay', to: party, gold: 5, for: null, quote: 'I give Maren some coin.' }]).coin, [], 'a number only the planner names is no amount');
});

test('Stufe 3 GELD-03: a service paid with a bed and still owed is no purchase line of the book while it is owed', () => {
    const s = shop('stay');
    const text = "I'll take the bed and the hot meal, 19 gold.";
    const r = play(s, text, [T('offer.test.stay/l0', text), T('offer.test.stay/l1', text)]);
    assert.equal(r.coin.reduce((a, b) => a + b, 0), -19);
    const refs = bookOf(s, content).map((x) => x.ref);
    assert.ok(!refs.includes('offer.test.stay/l1'), `the paid meal is owed, not for sale again: ${refs.join(', ')}`);
});

test('GPT-HU-06: a lot whose price does not divide into whole gold per piece is chosen in whole lots at its lot price; an endless shelf is "vorrätig"', () => {
    const s = shop('road');
    const lot = { id: 'offer.hu06', seller: party, at: s.scene.at, status: 'open', terms: 'firm', lines: [
        { id: 'l1', what: 'smoked fish', kind: 'goods', qty: 3, price_gold: 2 },
        { id: 'l2', what: 'candles', kind: 'goods', qty: 4, price_gold: 8 }] };
    const [fish, candles] = counterRows(s, [lot]);
    assert.deepEqual([fish.step, fish.tag, fish.cost(3), fish.cost(6)], [3, '2 G je 3', 2, 4]);
    assert.deepEqual([candles.step, candles.tag, candles.cost(3)], [1, '2 G', 6]);
    const manuals = { id: 'offer.hu06m', seller: party, at: s.scene.at, status: 'open', terms: 'firm', stock: 'manuals', lines: [{ id: 'l1', what: 'Primer of Mend', kind: 'goods', qty: 1, price_gold: 40 }] };
    const [primer] = counterRows(s, [manuals]);
    assert.ok(unlimited(primer));
    assert.equal(stock(primer, ' verfügbar'), 'vorrätig');
    assert.equal(stock(fish, ' verfügbar'), '3 verfügbar');
});

test('GPT-HU-07: a later purchase of the same party that waits on an open step of his message is not booked with the first; once that step is done it books', () => {
    const s = shop('road');
    const news = { type: 'pay', to: party, gold: 5, for: 'news', quote: 'I pay 5 gold for news' };
    const r = play(s, 'I buy the torches. I pay 5 gold for news, then I take the rations too if she accepts.',
        [T('offer.test.road/l2', 'I buy the torches.'), news, T('offer.test.road/l1', 'I take the rations too if she accepts.', { needs: 2 })]);
    assert.deepEqual(r.coin, [-8], 'the torches only, not 20 gold');
    assert.deepEqual(r.status, [['trade', 'resolved'], ['pay', 'pending'], ['trade', 'refused']]);
    assert.equal(r.events.filter((e) => e.t === 'transaction.completed').length, 1);
    // the step it waits on is done (a gift given now): the rations book after it
    const t = shop('road');
    const gift = { type: 'pay', to: party, gold: 5, for: null, quote: 'I give Maren 5 gold' };
    const done = play(t, 'I buy the torches. I give Maren 5 gold, then I take the rations too.',
        [T('offer.test.road/l2', 'I buy the torches.'), gift, T('offer.test.road/l1', 'I take the rations too.', { needs: 2 })]);
    assert.deepEqual(done.coin, [-8, -5, -12]);
});

test('GPT-HU-08: the Guild fee named to a present person who does not work its desk books nothing and registers nothing; the desk clerk or the Guild itself take it', () => {
    const hall = () => {
        const s = shop('road');
        s.places[s.scene.at].tags = [...(s.places[s.scene.at].tags || []), 'guild_hall'];
        openRegistration(s, content, (e) => applyEvent(s, e));
        return s;
    };
    const fee = 'I pay Maren the 20 gold registration fee.';
    const registered = (r) => r.events.filter((e) => e.t === 'guild.registered').length;
    // Maren is the provisioner here, not the Guild's desk staff
    const wrong = play(hall(), fee, [T('offer.registration/l1', fee)]);
    assert.deepEqual([wrong.coin, registered(wrong)], [[], 0]);
    assert.match(wrong.lines, /does not take this fee/);
    const desk = hall();
    desk.entities[party].descriptors = ['guild clerk'];
    const clerk = play(desk, fee, [T('offer.registration/l1', fee)]);
    assert.deepEqual([clerk.coin, registered(clerk)], [[-20], 1]);
    const plain = 'I pay the 20 gold registration fee.';
    const guild = play(hall(), plain, [T('offer.registration/l1', plain, { with: null })]);
    assert.deepEqual([guild.coin, registered(guild)], [[-20], 1]);
});
