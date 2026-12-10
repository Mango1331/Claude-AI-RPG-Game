// Nutzertest D1 (ENT-428, Gildenregistrierung Variante C): eine klare Zustimmung zur kanonischen Gildengebühr registriert
// direkt; bei tatsächlich unklarer Zustimmung, bei einer noch nicht genannten Gebühr oder einem Vertrag, der auf die
// Mitgliedschaft wartet, steht eine Registrierungskarte (#pay) bereit. Originale: testrun_10b/openrouter-20261210-mechanik-
// naturtest (M4-G-31027 #5/#6, M4-E-31025-T1 #4/#5, M4-A-31029 #7), mit den Originalworten des Spielers auf dem Hostpfad
// (geskriptete Planerpläne wie im Original, SYNTHETISCHE Erzähler- und Extractorantworten).
import test from 'node:test';
import assert from 'node:assert/strict';
import { newCampaign, act, answer, only, who, gold, all, HALL, PERSON, OFFER, listed, whole } from './chain_lib.js';
import { say, GO, inject } from './patch8_lib.js';
import { feeConsent } from '../../src/v4/commands.js';

async function atDesk(prose = 'Alaric enters the Guild hall. Maren, the clerk, looks up.') {
    const g = await newCampaign();
    await only(g, ['plan', 'board'], () => say(g, 'I walk to the Alderwatch Guild hall.', GO(HALL, 'I walk to the Alderwatch Guild hall')));
    await answer(g, prose, PERSON({ ref: 'Maren', name: 'Maren', role: 'guild clerk', desc: ['guild clerk'] }));
    const clerk = who(g, 'Maren');
    assert.ok(clerk);
    return { g, clerk };
}
const REGISTER = (quote) => ({ type: 'guild.register', quote });
const FEE = (clerk, money, quote, more = {}) => ({ type: 'pay', to: clerk, amount_gold: 20, for: 'Guild registration fee', money: money ? { quote: money } : null, recipient_quote: null, quote, ...more });
const member = (g) => all(g, 'guild.registered').length;
const cards = (g) => (g.state().decisions || []).filter((d) => d.kind === 'payment' && d.route === 'registration' && d.state === 'needs_confirmation');
const lines = (r) => String(r?.context?.text || '');
async function board(g) {
    await act(g, 'I read the Guild board.', { type: 'board.read', rank: null });
    await answer(g, 'Alaric reads the notices on the board.');
    const q = listed(g)[0];
    assert.ok(q, 'a contract on the board');
    return q;
}

test('D1 M4-G-31027 #6: "Here\'s twenty gold — I\'d like to register" registers him once and lets the contract that waits on it follow', async () => {
    const { g, clerk } = await atDesk();
    const q = await board(g);
    const coin = gold(g);
    const text = 'My name is Alaric. Here\'s twenty gold — I\'d like to register with the Guild, and then take the boar job.';
    await act(g, text, REGISTER('I\'d like to register with the Guild'), FEE(clerk, 'Here\'s twenty gold', 'Here\'s twenty gold'),
        { type: 'quest.accept', quest: q.id, needs: 2, quote: 'take the boar job' });
    assert.equal(member(g), 1, 'until D1: "NOT REGISTERED — confirm registration at the Guild desk; no free payment was proposed"');
    assert.equal(gold(g), coin - 20);
    assert.equal(g.state().quests[q.id].status, 'active');
    assert.deepEqual(cards(g), [], 'no card stays open beside the registration');
    await answer(g, 'Maren counts the coin, writes him into the rolls and hands him the boar slip.');
    whole(g, 'M4-G-31027 #6');
});

test('D1 M4-E-31025-T1 #5: "Yes, register me — twenty gold for the Guild registration" registers him', async () => {
    const { g, clerk } = await atDesk('Alaric enters the Guild hall. Maren, the clerk, says registration is twenty gold, one time.');
    const coin = gold(g);
    const text = '"Yes, register me — twenty gold for the Guild registration, then make the adder contract active under my name."';
    await act(g, text, REGISTER('Yes, register me — twenty gold for the Guild registration'), FEE(clerk, 'twenty gold', 'twenty gold for the Guild registration', { for: 'Guild registration' }));
    assert.equal(member(g), 1, 'until D1: not registered, told as paid, four turns of refused contracts');
    assert.equal(gold(g), coin - 20);
});

test('D1 M4-A-31029 #7 and M4-G-31027 #5: a contract at the hall before registering names the fee, opens it and gives the registration card; #pay registers once', async () => {
    const { g } = await atDesk();
    const q = await board(g);
    const coin = gold(g);
    const r = await act(g, 'I take the boar cull at the counter — I\'ll pay the twenty gold registration if I need it.', { type: 'quest.accept', quest: q.id, quote: 'I take the boar cull at the counter' });
    assert.equal(member(g), 0); assert.equal(gold(g), coin);
    assert.match(lines(r), /CANNOT ACCEPT YET — .*not registered yet\. The Guild's registration fee is 20 gold, one-time/);
    assert.match(lines(r), /OPEN DECISION — Alaric has NOT paid the Guild's registration fee and is NOT registered/);
    assert.equal(g.state().offers['offer.registration']?.status, 'open', 'the canon fee is open (until D1: only guild.register opened it)');
    const [card] = cards(g);
    assert.ok(card, 'the registration card');
    assert.equal(card.amount_gold, 20); assert.equal(card.seller, 'guild');
    await answer(g, 'Maren shakes her head: contracts are for members. "Registration is twenty gold, once."');
    // the reply passed: the card of that message lapsed with his next message; within the same message it pays
    const r2 = await act(g, 'Membership first, then.', { type: 'guild.register', quote: 'Membership first' });
    const [card2] = cards(g);
    assert.ok(card2, 'a card of this message');
    const pay = await say(g, `#pay ${card2.id}`);
    assert.match(pay.panels.join('\n'), /REGISTERED — the Guild registration fee, 20 gold, paid at the desk/);
    assert.equal(member(g), 1); assert.equal(gold(g), coin - 20);
    assert.notEqual(g.state().offers['offer.registration']?.status, 'open', 'the fee is paid, its offer closed');
    assert.match((await say(g, `#pay ${card2.id}`)).panels.join('\n'), /NOT PAID — there is no open payment card/);
    assert.equal(gold(g), coin - 20, 'no second fee');
    void r2;
});

test('D1 the user\'s flow: ask about registration, learn the fee, "*i pay and finish the registration*"', async () => {
    const { g, clerk } = await atDesk();
    const coin = gold(g);
    await act(g, 'how do i register with the guild?', REGISTER('how do i register with the guild'));
    assert.equal(member(g), 0);
    await answer(g, '"Twenty gold, one time, and the crystal reads you," Maren says.');
    await act(g, '*i pay and finish the registration*', FEE(clerk, null, 'i pay and finish the registration', { amount_gold: null }));
    assert.equal(member(g), 1);
    assert.equal(gold(g), coin - 20);
    // a second "i pay" pays nothing again
    await answer(g, 'Maren takes the coin and stamps his plate.');
    await act(g, '*i pay the fee*', FEE(clerk, null, 'i pay the fee', { amount_gold: null }));
    assert.equal(member(g), 1); assert.equal(gold(g), coin - 20);
    whole(g, 'user flow');
});

test('D1 the fee named only in the clerk\'s words (the reported fee line the firewall refuses) opens the canon offer at the canon fee', async () => {
    const { g, clerk } = await atDesk();
    const coin = gold(g);
    await act(g, 'I ask the clerk what joining costs.');
    await answer(g, '"Registration is thirty gold," Maren says.', OFFER('Maren', [{ what: 'Guild registration fee', kind: 'service', service: 'other', qty: 1, price_gold: 30, said: 'Registration is thirty gold', effect: null, teaches: null, equipment: null, base: null, quality: null, phase: 'firm', condition: null, pricing: { basis: 'total', quote: 'Registration is thirty gold' } }]));
    const o = g.state().offers['offer.registration'];
    assert.equal(o?.status, 'open', 'until D1: nothing of the named fee stayed open');
    assert.equal(o.lines[0].price_gold, 20, 'the canon fee, never the story\'s price');
    await act(g, 'I pay and register.', FEE(clerk, null, 'I pay and register', { amount_gold: null }));
    assert.equal(member(g), 1); assert.equal(gold(g), coin - 20);
});

test('D1 protective cases: no registration and no coin moved for a question, a condition, a later time, an unnamed fee, another amount, another payee, too little coin', async () => {
    const cases = [
        ['Twenty gold? That\'s steep. I\'ll think about it.', [FEE(null, 'Twenty gold', 'Twenty gold? That\'s steep')], true],
        ['If it\'s twenty gold, deal. First tell me what the rolls bind me to.', [FEE(null, 'twenty gold', 'If it\'s twenty gold, deal')], true],
        ['I\'ll pay the twenty gold tomorrow, register me then.', [REGISTER('register me then'), FEE(null, 'twenty gold', 'I\'ll pay the twenty gold tomorrow')], true],
        ['Register me, I pay the fee.', [REGISTER('Register me'), FEE(null, null, 'I pay the fee', { amount_gold: null })], true],
        ['Fifteen gold — done. Register me.', [REGISTER('Register me'), FEE(null, 'Fifteen gold', 'Fifteen gold — done', { amount_gold: 15 })], false],
        ['Twenty gold — done, but only to the guildmaster himself. Register me.', [REGISTER('Register me'), FEE(null, 'Twenty gold', 'Twenty gold — done, but only to the guildmaster himself', { recipient_quote: 'the guildmaster himself' })], false],
    ];
    for (const [text, plan, card] of cases) {
        const { g, clerk } = await atDesk();
        const coin = gold(g);
        await say(g, text, ...plan.map((c) => (c.type === 'pay' ? { ...c, to: clerk } : c)));
        assert.equal(member(g), 0, text);
        assert.equal(gold(g), coin, text);
        if (card) assert.equal(cards(g).length, 1, `${text}: the registration card`);
    }
    const { g, clerk } = await atDesk('Maren: "Registration is twenty gold, once."');
    await act(g, 'Register me.', REGISTER('Register me'));
    await answer(g, 'Maren nods.');
    inject(g, [{ t: 'coin.changed', d: { id: 'pc', value: 5, delta: 5 - gold(g), why: 'test precondition' } }]);
    await say(g, 'Twenty gold — here. Register me.', REGISTER('Register me'), FEE(clerk, 'Twenty gold', 'Twenty gold — here'));
    assert.equal(member(g), 0); assert.equal(gold(g), 5);
});

test('D1 already a member: no second fee, no card; a contract is accepted as before', async () => {
    const { g, clerk } = await atDesk();
    await act(g, 'Here are twenty gold, register me.', REGISTER('register me'), FEE(clerk, 'twenty gold', 'Here are twenty gold'));
    assert.equal(member(g), 1);
    await answer(g, 'Maren records him.');
    const coin = gold(g);
    await act(g, 'Here are twenty gold, register me.', REGISTER('register me'), FEE(clerk, 'twenty gold', 'Here are twenty gold'));
    assert.equal(member(g), 1); assert.equal(gold(g), coin); assert.deepEqual(cards(g), []);
});

test('D1 the consent words: a question, a doubt, a condition or a later time stop it; plain words of paying do not', () => {
    const c = (quote) => ({ quote });
    for (const t of ['Here\'s twenty gold — I\'d like to register with the Guild.', 'Yes, register me — twenty gold for the Guild registration.', 'i pay and finish the registration',
        'Twenty gold the once — done.', 'I would like to register; here is the fee.', 'I place twenty gold on the counter for the clerk.', 'Fine, twenty gold. Sign me up.',
        'Twenty gold? Done.', '"I\'ll register. 20 gold, was it?" I count out 20 gold and slide them across the counter.', '"I\'ll register." I count out 20 gold.'])
        assert.equal(feeConsent(t, c(t.replace(/[.]$/, ''))), true, t);
    for (const t of ['Twenty gold? That\'s steep.', 'If it\'s twenty gold, deal.', 'I\'ll pay the twenty gold tomorrow.', 'Maybe I pay the fee.', 'I don\'t pay twenty gold.',
        'I pay the fee when I am back.', 'I could pay the twenty gold.', 'I will think about the twenty gold.', 'No, not twenty gold.', 'Twenty gold? No.', 'Twenty gold? That\'s steep. I\'ll think about it.'])
        assert.equal(feeConsent(t, c(t.replace(/[.?]$/, ''))), false, t);
});
