// GPT-K-04 (K1). Who a payment goes to: the payee is also named by a word of their own role or look, the words the reply's
// checks name a person by (knowledge.personWords), as long as that word names no one else present. Original: K0-24042 E4
// ("I pay the clerk two silver to register with the Guild") – the engine labels the clerk "the guard" (the extractor's
// role), the player calls him the clerk; the payment read as one to somebody else and registration and fee refused each
// other. The fix grants nothing by itself: the fee, the amount, his own act of paying and the payee stay checked.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import zlib from 'node:zlib';
import { content, playTurn, PLAN, EXTRACT } from '../helpers/movement_chain.js';
import { foldChat, rec } from '../../src/host.js';
import { persistView } from '../../src/v4/persist_view.js';
import { membership } from '../../src/v4/domain.js';
import { payArgument } from '../../src/v4/finance_evidence.js';

const F = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('./fixtures/k0_24042_e4_originals.json.gz', import.meta.url))));
const base = F.chat.slice(0, 7);
const CLERK = 'npc.glassmere_guild_clerk';
const state = (chat) => foldChat(chat).state;
const outcome = (t) => rec(t.chat[t.u]).events.findLast((e) => e.t === 'outcome.recorded')?.d.outcome;
const coin = (chat) => state(chat).entities.pc.sheet.coin_cp;
const quiet = EXTRACT({ expected: {}, deltas: [] });
const PAY = (amount, money, quote) => ({ seq: 2, type: 'pay', to: CLERK, amount_cp: amount, for: 'Guild registration',
    money: { quote: money, currency_quote: 'silver' }, recipient_quote: 'the clerk', quote });
const REGISTER = { seq: 1, type: 'guild.register', quote: 'register with the Guild' };

test('K0-24042 E4 original: "I pay the clerk two silver to register" pays the fee once to the clerk the engine labels "the guard"', async () => {
    const before = state(base);
    assert.equal(membership(before), null);
    assert.equal(before.entities[CLERK].descriptors[0], 'guard');
    const t = await playTurn(base, F.chat[7], F.chat[8]);
    const s = state(t.chat);
    assert.ok(membership(s), outcome(t).actions.join('\n'));
    assert.equal(coin(base) - coin(t.chat), content.rules.guild.registration_fee_cp ?? 20);
    assert.deepEqual(outcome(t).resolutions.map((r) => r.status), ['resolved', 'resolved']);
    assert.ok(!(s.decisions || []).some((d) => d.state === 'needs_confirmation' || d.state === 'open'), 'no open decision left behind');
    const reloaded = foldChat(JSON.parse(JSON.stringify(persistView(t.chat))));
    assert.deepEqual(reloaded.errors, []);
    assert.deepEqual(reloaded.state, s);
});

test('K1 money identity protection: asking to register pays nothing; another amount than the fee registers nobody', async () => {
    const ask = 'I would like to register with the Guild. How much is it?';
    const a = await playTurn(base, ask, 'The clerk names the fee.', { plan: [PLAN([{ ...REGISTER, quote: 'register with the Guild' }])], extract: [quiet] });
    assert.equal(membership(state(a.chat)), null);
    assert.equal(coin(a.chat), coin(base));
    const one = 'I pay the clerk one silver to register with the Guild.';
    const b = await playTurn(base, one, 'He slides the coin back.', { plan: [PLAN([REGISTER, PAY(10, 'one silver', 'I pay the clerk one silver to register with the Guild')])], extract: [quiet] });
    assert.equal(membership(state(b.chat)), null, outcome(b).actions.join('\n'));
    assert.equal(coin(b.chat), coin(base));
    // a question about paying is no payment, the payee named by his look or not
    const q = 'Should I pay the clerk two silver to register with the Guild?';
    const c = await playTurn(base, q, 'The clerk shrugs.', { plan: [PLAN([REGISTER, PAY(20, 'two silver', q.slice(0, -1))])], extract: [quiet] });
    assert.equal(membership(state(c.chat)), null, outcome(c).actions.join('\n'));
    assert.equal(coin(c.chat), coin(base));
});

// ------------------------------------------------------------------------------------------------ the pure evidence
const currency = { rules: { currency: content.rules.currency } };
const clerk = { id: CLERK, names: ['the guard'], words: ['guard', 'middle', 'aged', 'clerk', 'finger'] };
const pay = (message, recipient, more = {}) => ({ seq: 1, type: 'pay', to: CLERK, amount_cp: 20, for: null,
    money: { quote: 'two silver', currency_quote: null }, recipient_quote: recipient, quote: message, ...more });
const act = (message, recipient, present) => payArgument(message, pay(message, recipient), { content: currency, present }).act;

test('K1 payee words: a word of the payee\'s own role or look names them; a word another present person shares names nobody', () => {
    const m = 'I pay the clerk two silver.';
    assert.equal(act(m, 'the clerk', [clerk]), 'outgoing');
    // a second clerk present: "the clerk" no longer singles out the payee
    assert.equal(act(m, 'the clerk', [clerk, { id: 'npc.other_clerk', names: ['the young clerk'], words: ['clerk'] }]), 'other');
    // without the words (as before K1) the label alone decides
    assert.equal(act(m, 'the clerk', [{ ...clerk, words: [] }]), 'other');
});

test('K1 payee words protection: another present person named, a part of a word, or a payee by another word stays no payment to him', () => {
    const porter = { id: 'npc.porter', names: ['Wim'], words: ['porter'] };
    const p = 'I pay the porter two silver.';
    assert.equal(act(p, 'the porter', [clerk, porter]), 'other');
    // whole words only: "man" is no word of a "woman"
    const woman = { id: CLERK, names: ['the guard'], words: ['woman', 'apron'] };
    assert.equal(act('I pay the man two silver.', 'the man', [woman]), 'other');
    // naming the payee by a word of his look makes no payment of words that pay nothing
    assert.notEqual(act('I ask the clerk for my two silver back.', 'the clerk', [clerk]), 'outgoing');
});
