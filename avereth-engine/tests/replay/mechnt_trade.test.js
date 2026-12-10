// Mechanik-Naturtest 10.12.2026, P1-HAN-01 (M1-C-31006 turns 5–8, Phase 1 on a989a370): the innkeeper's "three if you want
// the good room after" was stored as a conditional price. Every acceptance of stew and room then failed the planner's
// check, the repair dropped the room, and the changed reading became a clarification ("the two readings of his words
// differ") three times in a row before a story turn said why. An offer the other side has not made binding is no form
// error of his plan: the step stays and its handler answers NOT AGREED with the reason (no repair call, no clarification),
// and the story lets the other side name a binding price. A true conditional stays unbuyable (fix142_trade_host).
import test from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { engineAt } from '../../tools/replay/replay.mjs';
import { replayTurn } from '../../tools/replay/naturtest.mjs';
import { isLooseCoin } from '../../src/v4/domain.js';

const root = fileURLToPath(new URL('../../', import.meta.url));
const C06 = 'tests/replay/fixtures/mechnt/M1-C-31006.json.gz';
const E = await engineAt(root);
const actions = (r) => r.events.filter((e) => e.t === 'outcome.recorded').flatMap((e) => e.d.outcome.actions || []);

test('P1-HAN-01 M1-C-31006 turn 7: stew and room for 5 gold total against a conditional room price is NOT AGREED with its reason, no repair, no clarification', async () => {
    const r = await replayTurn(E, C06, 7, { reply: false });
    assert.deepEqual(r.errors, []);
    assert.deepEqual(r.asked, ['plan'], 'the first plan stands: no repair call');
    const said = actions(r);
    assert.equal(said.length, 1);
    assert.match(said[0], /^1\. NOT AGREED — the good room for the night: the price is conditional \(only if he wants the good room after the meal\); the other side has made no binding offer yet/);
    assert.equal(r.after.entities.pc.sheet.gold, r.before.entities.pc.sheet.gold, 'nothing changes hands');
    assert.ok(!r.events.some((e) => e.t === 'transaction.completed'));
});

test('P1-HAN-01 guard: the same turn on a firm offer (turn 10, the stew alone at 2 gold) is bought once', async () => {
    const r = await replayTurn(E, C06, 10, { reply: false });
    assert.deepEqual(r.errors, []);
    assert.equal(r.before.entities.pc.sheet.gold - r.after.entities.pc.sheet.gold, 2);
    assert.equal(r.events.filter((e) => e.t === 'transaction.completed').length, 1);
});

// P1-HAN-02 (M1-C-31006 turn 17): "Twenty gold it is — I pay the fee and ask the clerk to register me at this branch, then
// take the boundary stone inquiry." The fee's amount stands in one clause, his "I pay" in the next: the payment was read
// as no will ("NOT REGISTERED — no free payment was proposed") while the story told the fee paid and the plate handed
// over. His plain "I pay" in the words of the step is his will to pay exactly that fee; a question or a refusal is none.
const plan17 = (text, quote, money, amount = 20) => [{ purpose: 'plan', content: JSON.stringify({ commands: [
    { seq: 1, type: 'guild.register', quote: text.includes('register me') ? 'ask the clerk to register me at this branch' : text },
    { seq: 2, type: 'pay', to: 'npc.thornmill_clerk', amount_gold: amount, for: 'Guild registration', money: { quote: money }, recipient_quote: 'the clerk', quote },
] }) }];
const member = (r) => !!r.after.guild?.membership;

test('P1-HAN-02 M1-C-31006 turn 17: the fee agreed in one clause and "I pay the fee" in the next registers him once and the contract is his', async () => {
    const r = await replayTurn(E, C06, 17, { reply: false });
    assert.deepEqual(r.errors, []);
    assert.equal(r.before.entities.pc.sheet.gold - r.after.entities.pc.sheet.gold, 20);
    assert.ok(member(r));
    const said = actions(r);
    assert.match(said[1], /^2\. PAYS — the Guild registration fee, 20 gold: registered at Guild Rank Novice/);
    assert.match(said[2], /^3\. ACCEPTS — "Is the Boundary Stone Still Standing\?"/);
});

for (const [name, text, quote, money, amount] of [
    ['a question', 'Twenty gold? I pay the fee? Then register me.', 'Twenty gold? I pay the fee?', 'Twenty gold', 20],
    ['a refusal', "Twenty gold it is not — I won't pay the fee; register me anyway.", "Twenty gold it is not — I won't pay the fee", 'Twenty gold', 20],
    ['another amount', 'Fifteen gold it is — I pay the fee and ask the clerk to register me.', 'Fifteen gold it is — I pay the fee', 'Fifteen gold', 15],
]) {
    test(`P1-HAN-02 guard: ${name} pays nothing and registers nobody`, async () => {
        const r = await replayTurn(E, C06, 17, { reply: false, text, answers: plan17(text, quote, money, amount) });
        assert.deepEqual(r.errors, []);
        assert.equal(r.after.entities.pc.sheet.gold, r.before.entities.pc.sheet.gold);
        assert.ok(!member(r));
    });
}

test('P1-HAN-02 M1-G-31012 turn 5: "I pay the twenty-gold registration fee, fill in the form … and ask the clerk to register me" registers him once', async () => {
    const r = await replayTurn(E, 'tests/replay/fixtures/mechnt/M1-G-31012.json.gz', 5, { reply: false });
    assert.deepEqual(r.errors, []);
    assert.equal(r.before.entities.pc.sheet.gold - r.after.entities.pc.sheet.gold, 20);
    assert.ok(member(r));
    assert.equal(r.events.filter((e) => e.t === 'guild.registered').length, 1);
});

const A01 = 'tests/replay/fixtures/mechnt/M1-A-31001.json.gz';

test('P1-GELD-01 M1-A-31001 turn 15: "I take the gold from the satchel\'s edge" (the courier\'s pay, planned as the new thing "the gold piece on the satchel\'s edge") is coin for his purse, no inventory object', async () => {
    const r = await replayTurn(E, A01, 15, { reply: true });
    assert.deepEqual(r.errors, []);
    assert.match(actions(r).join('\n'), /^1\. TAKES — the gold piece on the satchel's edge, if it is there; coin counts in his purse/m);
    assert.ok(!r.events.some((e) => e.t === 'object.created'));
    assert.deepEqual(Object.values(r.after.objects || {}).filter((o) => /gold/i.test(o.name || '')), []);
});

test('P1-GELD-01 guard: whose coin it was is read before where it lies; a purse, a letter or a ring in gold stays a thing', () => {
    for (const n of ["the gold piece on the satchel's edge", "the coin from the bandit's purse", "the bandit's coins", "the fold's thanks in coin", 'the silver on the counter', 'twenty-two gold'])
        assert.equal(isLooseCoin(n), true, n);
    for (const n of ['a coin purse', "the merchant's purse", 'a ring in gold', "the courier's letter", "the purse on the satchel's edge"])
        assert.equal(isLooseCoin(n), false, n);
});

test('P1-GELD-01 natural counter-case M3-W-32041 turn 19 (Phase 3 on b2336ed7, before GELD-01: an inventory item "the ten gold from the counter\'s edge"): coin for his purse, no object', async () => {
    const r = await replayTurn(E, 'tests/replay/fixtures/mechnt/M3-W-32041.json.gz', 19, {});
    assert.deepEqual(r.errors, []);
    assert.match(actions(r).join('\n'), /^2\. TAKES — the ten gold from the counter's edge, if it is there; coin counts in his purse/m);
    assert.ok(![...r.events, ...r.replyEvents].some((e) => e.t === 'object.created'));
    assert.deepEqual(Object.values(r.after.objects || {}).filter((o) => /gold/i.test(o.name || '')), []);
});

// Mechanik-Naturtest GELD-02 (M3-M-32045 #4–#6, Phase 3 on K2, Mage): "I pay the clerk and sign the slip", "the 20 gold
// registration fee to the clerk", "from the Guild Registration Clerk at the counter": the registration is the Guild's offer,
// and "counterparty the clerk is not Guild" made three generic trade clarifications; the fee was paid at #10. The Guild sells
// its own offers through the people at its desk: words naming the Guild, a desk role or one of them name its side.
const M45 = 'tests/replay/fixtures/mechnt/M3-M-32045.json.gz';
const gold = (s) => s.entities.pc.sheet.gold;
test('GELD-02 M3-M-32045 turns 4–6: the registration fee paid to the clerk is the Guild\'s; booked, no clarification', async () => {
    for (const t of [4, 5, 6]) {
        const r = await replayTurn(E, M45, t, { reply: false });
        assert.deepEqual(r.errors, [], `turn ${t}`);
        assert.equal(r.action, 'context', `turn ${t}: no clarification panel`);
        assert.equal(gold(r.after), gold(r.before) - 20, `turn ${t}`);
    }
});

test('GELD-02 guard: another person is not the Guild\'s side; the clerk is no counterparty of someone else\'s offer', async () => {
    const { acceptanceWhy } = await import('../../src/v4/trade.js');
    const guild = await import('../../src/v4/guild.js');
    const r = await replayTurn(E, M45, 4, { reply: false });
    const side = guild.guildSide?.(r.before) ?? null;
    const fee = r.before.offers['offer.registration'];
    const c = (party_words) => ({ type: 'offer.accept', offer: fee.id, lines: ['l1'], party_words, agreed_gold: 20, quote: 'I pay the fee' });
    assert.match(acceptanceWhy(c('the farmer'), fee, 'guild', null, { side }) || '', /counterparty the farmer is not guild/);
    const inn = { id: 'o', seller: 'npc.tam', lines: [{ id: 'l1', what: 'room', price_gold: 3, qty: 1, terms: 'firm' }] };
    assert.match(acceptanceWhy({ type: 'offer.accept', offer: 'o', lines: ['l1'], party_words: 'the clerk', quote: 'I take the room' }, inn, 'Tam, innkeeper') || '', /counterparty the clerk is not Tam/);
});

test('GELD-02 the Guild\'s side: the Guild, a desk role or the clerk by her look; no one else', async () => {
    const { guildSide } = await import('../../src/v4/guild.js');
    const r = await replayTurn(E, M45, 4, { reply: false });
    const side = guildSide(r.before);
    assert.deepEqual(['the clerk', 'Guild Registration Clerk', 'the Guild', 'the registrar', 'woman of fifty or so'].map(side), [true, true, true, true, true]);
    assert.deepEqual(['the farmer', 'Tam', 'the innkeeper'].map(side), [false, false, false]);
});
