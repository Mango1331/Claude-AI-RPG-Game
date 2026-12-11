// Nutzertest Phase 2 REG-01 (N2-W-42001 #5 and #8, Warrior, user profile, candidate N2 65d26460): the clerk had named the fee
// (20 gold) and the REGISTRATION CARD dec.pay.t4.2 was open. "*i pay the 20 gold and finish the registration*" got the plan
// {"commands": []}: the planner's reasoning weighed the pay rule of the vocabulary ("A PAYMENT CARD in the catalog is paid
// only by the player's own "#pay <id>" message: "yes", "I pay it" … is no new pay for it") against the card line ("his
// own clear words of paying it … pay it") and chose nothing. NOTHING TO BOOK, the card lapsed, the narrator told the
// registration as done (#5); the same at #8; #9 without a card paid. D1 (variant C): clear consent to the named fee
// registers him. Planner probe (probes/regcard, model and route of the runs, only the card line replaced): old 18 of 20
// paid, new 18 of 18; a question, a delay and a condition 6 of 6 unpaid.
// REG-01: the card line says that it is no such card and how his words are planned (catalog.js openDecisionTexts). The
// engine's side was right already: a planned pay or offer.accept with the card open registers him once and closes the card.
import test from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { engineAt } from '../../tools/replay/replay.mjs';
import { replayTurn } from '../../tools/replay/naturtest.mjs';

const root = fileURLToPath(new URL('../../', import.meta.url));
const RUN = 'tests/replay/fixtures/nutzertest/N2-W-42001.json.gz';
const E = await engineAt(root);
const none = async (q) => { throw new Error(`no model call expected (${q.purpose})`); };
const gold = (s) => s.entities.pc.sheet.gold;
const actions = (t) => (t.events.find((e) => e.t === 'outcome.recorded')?.d?.outcome?.actions || []).join('\n');
const plan = (...commands) => [{ purpose: 'plan', content: JSON.stringify({ commands }) }];
const QUOTE = 'i pay the 20 gold and finish the registration';
const PAY = { seq: 1, type: 'pay', to: 'npc.r1counterwoman', amount_gold: 20, for: 'the Guild registration fee', money: { quote: '20 gold' }, recipient_quote: null, quote: QUOTE };
const ACCEPT = { seq: 1, type: 'offer.accept', offer: 'offer.registration', lines: ['l1'], qty: null, party_words: null, agreed_gold: 20, price_evidence: { basis: 'total', quote: 'the 20 gold' }, quote: QUOTE };

async function send(chat, mes) {
    chat.push({ mes, is_user: true, is_system: false, extra: {} });
    const r = await E.runtime.prepareGenerationAsync(chat, E.content, { llm: none });
    if (r.action === 'panels') chat.push({ mes: r.panels.join('\n\n'), is_user: false, is_system: true, extra: { avereth_panel: true } });
    return { r, events: E.host.rec(chat[chat.length - (r.action === 'panels' ? 2 : 1)])?.events || [], text: (r.panels || []).join('\n') };
}

test('REG-01 N2-W-42001 #5: the planner sees the open registration card as paid by his own clear words, unlike the other cards', async () => {
    const t = await replayTurn(E, RUN, 5, { reply: false });
    assert.deepEqual(t.errors, []);
    const asked = t.prompts.find((p) => p.purpose === 'plan');
    const text = JSON.stringify(asked);
    assert.match(text, /REGISTRATION CARD dec\.pay\.t4\.2: the Guild's registration fee, 20 gold; NOT paid, he is NOT registered\. Unlike the other cards, his own clear words of paying this fee now pay it: plan them as pay of the fee \(or offer\.accept of the registration offer\); his own message \\"#pay dec\.pay\.t4\.2\\" pays it as well\. A question, a doubt, a condition or a delay pays nothing/);
    assert.doesNotMatch(text, /his own clear words of paying it, or his own message/);
    // the recorded answer (no command) still books nothing: the line changes the planner's reading, never the engine's
    assert.match(actions(t), /^NOTHING TO BOOK/);
    assert.equal(gold(t.after), 50);
});

test('REG-01 #5 with the plan the line asks for (pay or offer.accept): registered once for 20 gold, the card closed; "#pay" of it pays nothing more', async () => {
    for (const c of [PAY, ACCEPT]) {
        const t = await replayTurn(E, RUN, 5, { reply: false, answers: plan(c) });
        assert.deepEqual(t.errors, []);
        assert.match(actions(t), /PAYS — the Guild registration fee, 20 gold: registered at Guild Rank Novice/, c.type);
        assert.equal(gold(t.after), 30, c.type);
        assert.equal(t.events.filter((e) => e.t === 'guild.registered').length, 1);
        assert.equal((t.after.decisions || []).filter((d) => d.route === 'registration' && d.state === 'needs_confirmation').length, 0, 'the card is closed');
        const again = await send(t.chat, '#pay dec.pay.t4.2');
        assert.equal(again.events.filter((e) => e.t === 'transaction.completed' || e.t === 'guild.registered').length, 0, again.text);
        assert.equal(gold(E.host.foldChat(t.chat).state), 30, 'paid once');
    }
});

test('REG-01 guard: the other cards keep "only #pay pays it"; a question with the card open books nothing', async () => {
    const cat = await import('../../src/v4/catalog.js');
    const state = { scene: { at: 'loc.x' }, decisions: [
        { id: 'dec.pay.t1.1', kind: 'payment', state: 'needs_confirmation', route: 'offer', what: 'a torch', seller: 'npc.a', amount_gold: 2, at: 'loc.x' },
        { id: 'dec.pay.t1.2', kind: 'payment', state: 'needs_confirmation', route: 'registration', amount_gold: 20, at: 'loc.x' },
        { id: 'dec.pay.t1.3', kind: 'payment', state: 'needs_confirmation', route: 'free', what: 'a tip', seller: 'npc.a', amount_gold: 1, at: 'loc.x' },
    ] };
    const [purchase, registration, payment] = cat.openDecisionTexts(state);
    assert.match(purchase, /^PURCHASE CARD dec\.pay\.t1\.1: .*only the player's own message "#pay dec\.pay\.t1\.1" pays it; no command pays or confirms it$/);
    assert.match(payment, /^PAYMENT CARD dec\.pay\.t1\.3: .*only the player's own message "#pay dec\.pay\.t1\.3" pays it; no command pays or confirms it$/);
    assert.match(registration, /^REGISTRATION CARD dec\.pay\.t1\.2: .*Unlike the other cards/);
    const q = await replayTurn(E, RUN, 5, { reply: false, text: 'how much was the fee again', answers: plan() });
    assert.match(actions(q), /^NOTHING TO BOOK/);
    assert.equal(gold(q.after), 50);
    assert.equal(q.events.filter((e) => e.t === 'guild.registered').length, 0);
});
