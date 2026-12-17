// Mechanik-Naturtest 10.12.2026, GELD-03 (M3-R-32053 #36–#38, Rogue, K8): Alaric took the back room and the morning's
// bread and pottage from the innkeeper of the Lens and Ladle in one purchase, 4 gold (#36). The bed became a stay the
// engine kept as paid (PAID HERE); the meal was read as given by its sale, and its served line stayed open for another
// serving. In the evening reply (#37) the innkeeper said "That'll be the one gold we said, when you've had it"; the
// extractor reported "pottage and toasted yesterday's bread" at 1 gold, the price check read it as the same position and
// priced the paid breakfast anew, and in the morning "I eat the pottage and toast with the breakfast I paid for" bought it
// a second time (−1 gold, #38). A meal bought with a bed in one purchase is now part of that stay: a claim owed while the
// bed is (trade.js paidServices), named in PAID HERE, and not offered again when reported in other words unless his own
// words ask for another (world.js claimOf, askedAnew). Its served line bought once is not bought again by itself
// (trade.js pickLines, unchanged).
import test from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { engineAt } from '../../tools/replay/replay.mjs';
import { replayChain, replayTurn } from '../../tools/replay/naturtest.mjs';
import { paidServices } from '../../src/v4/trade.js';

const root = fileURLToPath(new URL('../../', import.meta.url));
const R53 = 'tests/replay/fixtures/mechnt/M3-R-32053.json.gz';
const E = await engineAt(root);
const INN = 'npc.innkeeper_lens_ladle';
const gold = (s) => s.entities.pc.sheet.gold;
const actions = (r) => r.events.filter((e) => e.t === 'outcome.recorded').flatMap((e) => e.d.outcome.actions || []);
const plan = (r) => JSON.stringify((r.prompts.find((p) => p.purpose === 'plan') || {}).messages || []);
const chain = await replayChain(E, R53, 36, 38);

test('GELD-03 M3-R-32053 #36: bed and breakfast are bought once for 4 gold; the breakfast is a claim of the stay, named in PAID HERE', () => {
    const [t36, t37] = chain;
    assert.deepEqual(t36.errors, []);
    assert.equal(gold(t36.before) - gold(t36.after), 4);
    const claims = paidServices(t36.after, INN);
    assert.deepEqual(claims.map((x) => [x.service, x.offer, x.line.id, x.line.what]), [['meal', 'offer.t66.3', 'l2', 'bread and pottage in the morning']]);
    assert.match(plan(t37), /PAID HERE: bed for the night[^·]+· bread and pottage in the morning, 1 gold to Innkeeper \(npc\.innkeeper_lens_ladle\): paid, booked by the engine; the service itself is still owed to him/);
});

test('GELD-03 M3-R-32053 #37: the paid breakfast told again in other words is not offered anew, and his acceptance of it pays nothing', () => {
    const t37 = chain[1];
    assert.deepEqual(t37.errors, []);
    assert.equal(gold(t37.after), gold(t37.before));
    const all = [...t37.events, ...t37.replyEvents];
    assert.ok(!all.some((e) => e.t === 'transaction.completed'));
    assert.ok(!all.some((e) => e.t === 'offer.created' && e.d.offer.seller === INN), 'until GELD-03: offer.t74.4 "pottage and toasted yesterday\'s bread", 1 gold');
    assert.ok(!all.some((e) => e.t === 'offer.closed' && e.d.status === 'repriced'), 'until GELD-03: the paid position was priced anew');
    // Handel Stufe 3: the breakfast paid and still owed is no BOOK line (trade_input.js bookOf, GELD-03); the old plan's
    // acceptance of it is only a request, nothing is bought again
    assert.match(actions(t37)[0], /^1\. WANTS TO BUY — bread and pottage in the morning; no open line here sells it, so no price is agreed\./, 'the served line bought once is not bought again by itself');
});

test('GELD-03 M3-R-32053 #38: "the breakfast I paid for" in the morning books nothing (until GELD-03: −1 gold, a second breakfast)', () => {
    const t38 = chain[2];
    assert.equal(gold(t38.before), 86);
    assert.equal(gold(t38.after), 86);
    assert.ok(![...t38.events, ...t38.replyEvents].some((e) => e.t === 'transaction.completed'));
});

test('GELD-03 guard: another breakfast his own words ask for is offered anew and bought in the morning (1 gold)', async () => {
    const text = 'I ask her for another breakfast of pottage and toasted bread for the morning. I put the dagger by my hand, blow out the lamp and sleep until the pottage is on the hearth at dawn.';
    const t37 = await replayTurn(E, R53, 37, { chat: chain[0].chat, text });
    assert.deepEqual(t37.errors, []);
    const made = t37.replyEvents.filter((e) => e.t === 'offer.created' && e.d.offer.seller === INN).map((e) => e.d.offer);
    assert.deepEqual(made.map((o) => [o.id, o.lines.map((l) => [l.what, l.price_gold])]), [['offer.t74.4', [["pottage and toasted yesterday's bread", 1]]]]);
    const run = (await import('../../tools/replay/naturtest.mjs')).loadNaturtest(R53);
    const t38 = await replayTurn(E, R53, 38, { chat: [...t37.chat, ...structuredClone(run.messages.slice(t37.chat.length))], reply: false });
    assert.deepEqual(t38.errors, []);
    assert.equal(gold(t38.before) - gold(t38.after), 1);
    assert.deepEqual(t38.events.filter((e) => e.t === 'transaction.completed').map((e) => [e.d.offer, e.d.lines, e.d.gold]), [['offer.t74.4', ['l1'], 1]]);
});

test('GELD-03 guard: a meal bought without a bed stays given by its sale, and the stay meal ends with the bed\'s day', () => {
    const s = chain[0].after;
    const alone = { ...s, services: s.services.filter((x) => x.service !== 'lodging') };
    assert.deepEqual(paidServices(alone, INN), [], 'a served meal alone is bought by the serving (GPT-P34-02)');
    const later = { ...s, clock: { ...s.clock, minute: s.services.find((x) => x.service === 'lodging').minute + 1441 } };
    assert.deepEqual(paidServices(later, INN), []);
});
