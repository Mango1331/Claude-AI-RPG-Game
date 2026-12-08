// Architekturtransformation Paket 1B: the two P errors of the bisheriges Geldsystem, on their originals
// (tests/corpus/target/originals, unchanged recordings of main) and their counter-cases.
//  (a) a repair or normalisation never widens his consent: K3-24042 E26 "I buy the two small loaves for a half-copper"
//      – first plan max_gold 0.5, the repair "at any price" – booked bread the reply left on the shelf; E27 bought it again.
//  (b) the Guild's fee is paid to the Guild: K0-24042 E4 "I pay the clerk two silver to register" failed because the
//      engine knew the clerk as "the guard"; K3-24042 E4 "I register with the Guild and pay the two silver" had the
//      registration wait for the fee and the fee (needs 1) for the registration.
// Paket 1C (Einheitswährung Gold): the originals are read as a gesondert gekennzeichnete Vergleichsprobe – adapted
// value-equal on loading (tools/gold/convert.mjs recording: "two silver" is "20 gold", 1 cp = 1 Gold), never rewritten;
// "a half-copper" has no whole Gold and stays as he said it.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import zlib from 'node:zlib';
import { content, playTurn, PLAN, EXTRACT } from '../helpers/movement_chain.js';
import { foldChat, rec } from '../../src/host.js';
import { persistView } from '../../src/v4/persist_view.js';
import { membership } from '../../src/v4/domain.js';
import * as interpret from '../../src/v4/interpret.js';
import { payArgument } from '../../src/v4/finance_evidence.js';
import { recording } from '../../tools/gold/convert.mjs';

const original = (run) => {
    const d = recording(JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL(`../corpus/target/originals/${run}.json.gz`, import.meta.url)))));
    const chat = d.chat.filter((m) => !m.chat_metadata);
    const users = chat.map((m, i) => (m.is_user ? i : -1)).filter((i) => i >= 0);
    const answers = (n, role) => d.calls.filter((c) => c.turn === n && c.role === role).map((c) => ({ purpose: role, content: c.response.choices[0].message.content }));
    // input n (1-based) on a chat: its recorded planner and extractor answers, its recorded reply
    const play = (base, n, { plan = answers(n, 'plan'), extract = answers(n, 'extract') } = {}) => playTurn(base, chat[users[n - 1]], chat[users[n - 1] + 1], { plan, extract });
    return { chat, users, answers, play, before: (n) => chat.slice(0, users[n - 1]) };
};
const state = (chat) => foldChat(chat).state;
const coin = (chat) => state(chat).entities.pc.sheet.gold;
const resolutions = (t) => rec(t.chat[t.u]).events.filter((e) => e.t === 'cmd.resolved').map((e) => e.d);
const held = (chat, word) => Object.values(state(chat).objects || {}).filter((o) => o.holder?.entity === 'pc' && new RegExp(word, 'i').test(o.name)).reduce((n, o) => n + (o.qty ?? 1), 0);
const quiet = EXTRACT({ expected: {}, deltas: [] });
const reloads = (chat) => {
    const again = foldChat(JSON.parse(JSON.stringify(persistView(chat))));
    assert.deepEqual(again.errors, []);
    assert.deepEqual(again.state, state(chat));
};

// ------------------------------------------------------------------------------------------------ (a) consent
const K3 = original('K3-24042');

test('K3-24042 E26 original: a half-copper bid repaired to "any price" books nothing; the seller names his price', async () => {
    const base = K3.before(26);
    const t = await K3.play(base, 26);
    assert.equal(coin(t.chat), coin(base), 'no coin for the bread');
    assert.equal(held(t.chat, 'loaves'), held(base, 'loaves'), 'no bread');
    const buy = resolutions(t).find((r) => r.type === 'buy');
    assert.ok(['refused', 'pending'].includes(buy.status), JSON.stringify(buy));
    assert.ok(!(state(t.chat).decisions || []).some((d) => d.kind === 'purchase' && d.any_price), 'no consent at any price');
    // the price the reply named stands as the seller's offer
    assert.ok(Object.values(state(t.chat).offers).some((o) => o.status === 'open' && o.lines.some((l) => /loaves/.test(l.what) && l.price_gold === 1)));
    reloads(t.chat);
});

test('K3-24042 E27 original after E26: the named copper buys the two loaves exactly once', async () => {
    const base = K3.before(26);
    const a = await K3.play(base, 26);
    const b = await K3.play(a.chat, 27);
    assert.equal(coin(base) - coin(b.chat), 1);
    assert.equal(held(b.chat, 'loaves') - held(base, 'loaves'), 2, 'one pair of loaves');
    reloads(b.chat);
});

test('a half-copper bid for a stored offer accepts nothing, also when the repair drops the number', async () => {
    const a = await K3.play(K3.before(26), 26);
    const offer = Object.values(state(a.chat).offers).find((o) => o.status === 'open' && o.lines.some((l) => /loaves/.test(l.what)));
    const text = 'I buy the two small loaves for a half-copper.';
    const step = { seq: 1, type: 'buy', what: 'two small loaves of bread', from: offer.seller, qty: null, quote: text.slice(0, -1) };
    const first = PLAN([{ ...step, max_gold: 0.5, any_price: false, price_evidence: { basis: 'total', quote: 'a half-copper' } }]);
    const repair = { purpose: 'plan', content: JSON.stringify({ commands: [{ ...step, max_gold: null, any_price: false, price_evidence: null }] }) };
    const t = await playTurn(a.chat, text, 'The innkeeper shakes his head: 1 gold the pair.', { plan: [first, repair], extract: [quiet] });
    assert.equal(coin(t.chat), coin(a.chat));
    assert.equal(held(t.chat, 'loaves'), held(a.chat, 'loaves'));
    assert.equal(state(t.chat).offers[offer.id].status, 'open');
    assert.equal(resolutions(t)[0].reason, 'no whole amount');
    // Paket 1C: half a Gold is no whole Gold either (the repair that drops it gets it back); a copper is no coin of this
    // world and is asked, never converted (GPT-W-03)
    // nor is a coin of other lands (b19-mage#146: "two shillings and four copper for the lot")
    for (const [bid, max, evidence, reason] of [['half a gold', 0.5, 'for half a gold', 'no whole amount'], ['a copper', 1, 'for a copper', 'other coin'], ['two shillings', 2, 'for two shillings', 'other coin']]) {
        const said = `I buy the two small loaves for ${bid}.`;
        const own = { ...step, quote: said.slice(0, -1) };
        const plan = [PLAN([{ ...own, max_gold: max, any_price: false, price_evidence: { basis: 'total', quote: evidence } }])];
        if (!Number.isInteger(max)) plan.push({ purpose: 'plan', content: JSON.stringify({ commands: [{ ...own, max_gold: null, any_price: false, price_evidence: null }] }) });
        const u = await playTurn(a.chat, said, 'The innkeeper waits.', { plan, extract: [quiet] });
        assert.equal(coin(u.chat), coin(a.chat), said);
        assert.equal(held(u.chat, 'loaves'), held(a.chat, 'loaves'), said);
        assert.equal(state(u.chat).offers[offer.id].status, 'open', said);
        if (reason === 'other coin') assert.match(rec(u.chat[u.u]).command.panels[0], /names money in another coin \(silver, copper or a coin of other lands\); gold is the only coin of Avereth and nothing is converted: how much gold/, said);
        else assert.equal(resolutions(u)[0].reason, reason, `${said} ${JSON.stringify(resolutions(u))}`);
    }
});

test('narrowConsent: a repair may narrow his consent or correct it to his own words, never widen it', () => {
    const first = (commands) => JSON.stringify({ commands });
    const words = (quote) => ({ basis: 'total', quote });
    const message = 'I buy the bread for five gold, two loaves at most eight gold, and sell the skin for at least ten gold.';
    const n = (repaired, before, m = message) => interpret.narrowConsent([repaired], first([before]), m)[0];
    const buy = { seq: 1, type: 'buy', what: 'bread', from: null, qty: 2, max_gold: 5, any_price: false, price_evidence: words('five gold'), quote: 'q' };
    // a limit his words carry in the first answer bounds a repair that carries none
    assert.equal(n({ ...buy, max_gold: 8, price_evidence: null }, buy).max_gold, 5, 'no higher limit');
    assert.deepEqual(n({ ...buy, max_gold: null, price_evidence: null }, buy).price_evidence, words('five gold'), 'a dropped limit comes back with its words');
    assert.equal(n({ ...buy, max_gold: 3, price_evidence: null }, buy).max_gold, 3, 'a lower limit stands');
    // a misread number of the first answer is corrected to what its own words give (b17-warrior#269: "one silver and ten
    // copper", first 12, repaired 20); Paket 2, GPT-P1-01: other money of his message ("eight gold" of the two loaves)
    // never replaces the first answer's words of this step (until Paket 2 it widened the limit to 8)
    assert.equal(n({ ...buy, max_gold: 5, price_evidence: words('five gold') }, { ...buy, max_gold: 12 }).max_gold, 5);
    assert.equal(n({ ...buy, max_gold: 8, price_evidence: words('eight gold') }, buy).max_gold, 5);
    // a number of the first answer his words do not carry bounds nothing (b17-warrior#129, b18-warrior#165)
    assert.equal(n({ ...buy, max_gold: null, price_evidence: null }, { ...buy, max_gold: 400, price_evidence: null }).max_gold, null);
    // the fraction he named stays a fraction (K3-24042 E26), never "any price" and never dropped
    const half = 'I buy the two small loaves for a half-copper.';
    const r = n({ ...buy, max_gold: null, any_price: true, price_evidence: words('for a half-copper') }, { ...buy, max_gold: 0.5, price_evidence: words('a half-copper') }, half);
    assert.equal(r.max_gold, 0.5); assert.equal(r.any_price, false);
    assert.equal(n({ ...buy, max_gold: null, any_price: true }, { ...buy, max_gold: null, price_evidence: null }).any_price, false, 'no consent at any price');
    assert.equal(n({ ...buy, any_price: true, max_gold: null, price_evidence: null }, { ...buy, any_price: true, max_gold: null, price_evidence: null }).any_price, true, 'his own any price stays');
    // no more units; Paket 2, GPT-P1-01: and none cut down from his choice either – another number of units is asked
    assert.ok(n({ ...buy, qty: 3 }, buy).unclear, 'no more units');
    const sell = { seq: 1, type: 'sell', object: 'obj.skin', to: null, qty: null, min_gold: 10, price_evidence: words('ten gold'), quote: 'q' };
    assert.equal(n({ ...sell, min_gold: 6, price_evidence: null }, sell).min_gold, 10, 'no lower floor');
    assert.equal(n({ ...sell, min_gold: null, price_evidence: null }, sell).min_gold, 10, 'no dropped floor');
    assert.equal(n({ ...sell, min_gold: 12, price_evidence: null }, sell).min_gold, 12);
    const accept = { seq: 1, type: 'offer.accept', offer: 'offer.a', lines: ['l1'], qty: null, agreed_gold: 5, price_evidence: words('five gold'), quote: 'q' };
    assert.equal(n({ ...accept, agreed_gold: null, price_evidence: null }, accept).agreed_gold, 5, 'no acceptance at the stored price instead of his');
    // the first answer's words correct its misread number; other money of his message does not (GPT-P1-01)
    assert.equal(n({ ...accept, agreed_gold: 5, price_evidence: words('five gold') }, { ...accept, agreed_gold: 80 }).agreed_gold, 5, 'his words correct a misread number');
    assert.equal(n({ ...accept, agreed_gold: 8, price_evidence: words('eight gold') }, { ...accept, agreed_gold: 80 }).agreed_gold, 5, 'other words do not');
    assert.ok(n({ ...accept, lines: ['l1', 'l2'] }, accept).unclear, 'no further lines (asked, GPT-P1-01)');
    const pay = { seq: 1, type: 'pay', to: 'npc.a', amount_gold: 5, for: 'x', money: { quote: 'five gold' }, recipient_quote: null, quote: 'q' };
    assert.equal(n({ ...pay, amount_gold: 20, money: null }, pay).amount_gold, 5, 'no higher payment');
    assert.equal(n({ ...pay, amount_gold: null, money: null }, pay).amount_gold, 5);
    // a step the first answer lacks gets no consent at any price; an unreadable first answer holds nothing
    assert.equal(interpret.narrowConsent([{ ...buy, seq: 2, what: 'cheese', any_price: true, max_gold: null }], first([buy, { ...buy, seq: 3 }]), message)[0].any_price, false);
    assert.equal(interpret.narrowConsent([{ ...buy, max_gold: 8, price_evidence: null }], 'no json', message)[0].max_gold, 8);
    // nothing else is touched
    const go = { seq: 2, type: 'go', to: { scene: 'a table' }, quote: 'q' };
    assert.equal(interpret.narrowConsent([go], first([go]), message)[0], go);
});

// ------------------------------------------------------------------------------------------------ (b) fees
const K0 = original('K0-24042');
const CLERK = 'npc.glassmere_guild_clerk';
const REGISTER = { seq: 1, type: 'guild.register', quote: 'register with the Guild' };
const PAY = (amount, money, recipient, quote) => ({ seq: 2, type: 'pay', to: CLERK, amount_gold: amount, for: 'Guild registration',
    money: { quote: money }, recipient_quote: recipient, quote });

test('K0-24042 E4 original: "I pay the clerk 20 gold to register" registers him with one fee, whoever the engine thinks the clerk is', async () => {
    const base = K0.before(4);
    assert.equal(state(base).entities[CLERK].template, 'guard');
    assert.equal(membership(state(base)), null);
    const t = await K0.play(base, 4);
    assert.ok(membership(state(t.chat)), JSON.stringify(resolutions(t)));
    assert.equal(coin(base) - coin(t.chat), content.rules.guild.registration_fee_gold ?? 20);
    assert.deepEqual(resolutions(t).map((r) => r.status), ['resolved', 'resolved']);
    assert.ok(!(state(t.chat).decisions || []).some((d) => d.kind === 'registration'), 'no open registration left');
    reloads(t.chat);
    // E5 on that state: the contract he takes as a member
    const f = await K0.play(t.chat, 5);
    assert.equal(resolutions(f)[0].status !== 'refused' || resolutions(f)[0].reason !== 'not a Guild member', true, JSON.stringify(resolutions(f)));
});

test('K3-24042 E4 original: "I register with the Guild and pay the 20 gold" – the fee does not wait for the registration it completes', async () => {
    const base = K3.before(4);
    const t = await K3.play(base, 4);
    assert.ok(membership(state(t.chat)), JSON.stringify(resolutions(t)));
    assert.equal(coin(base) - coin(t.chat), content.rules.guild.registration_fee_gold ?? 20);
    reloads(t.chat);
    // E5 ("I hand the clerk two silver and sign my name") pays no second fee
    const f = await K3.play(t.chat, 5);
    assert.equal(coin(f.chat), coin(t.chat));
});

test('a recipient he chose binds the fee: the clerk\'s assistant or the porter takes no Guild fee; asking or another amount pays nothing', async () => {
    const base = K0.before(4);
    const cases = [
        ['I pay 20 gold to the clerk\'s assistant to register with the Guild.', 'the clerk\'s assistant'],
        ['I pay 20 gold to the assistant of the clerk to register with the Guild.', 'the assistant of the clerk'],
        ['I pay the porter 20 gold to register with the Guild.', 'the porter'],
    ];
    for (const [text, recipient] of cases) {
        const t = await playTurn(base, text, 'Nobody takes the coin.', { plan: [PLAN([REGISTER, PAY(20, '20 gold', recipient, text.slice(0, -1))])], extract: [quiet] });
        assert.equal(membership(state(t.chat)), null, text);
        assert.equal(coin(t.chat), coin(base), text);
    }
    const ask = 'Should I pay the clerk 20 gold to register with the Guild?';
    const q = await playTurn(base, ask, 'The clerk shrugs.', { plan: [PLAN([REGISTER, PAY(20, '20 gold', 'the clerk', ask.slice(0, -1))])], extract: [quiet] });
    assert.equal(membership(state(q.chat)), null);
    assert.equal(coin(q.chat), coin(base));
    const one = 'I pay the clerk 10 gold to register with the Guild.';
    const o = await playTurn(base, one, 'He slides the coin back.', { plan: [PLAN([REGISTER, PAY(10, '10 gold', 'the clerk', one.slice(0, -1))])], extract: [quiet] });
    assert.equal(membership(state(o.chat)), null);
    assert.equal(coin(o.chat), coin(base));
    // the desk by a pronoun or as the one behind the counter takes it
    const her = 'I pay him 20 gold to register with the Guild.';
    const h = await playTurn(base, her, 'He takes the coin and writes.', { plan: [PLAN([REGISTER, PAY(20, '20 gold', 'him', her.slice(0, -1))])], extract: [quiet] });
    assert.ok(membership(state(h.chat)));
    assert.equal(coin(base) - coin(h.chat), 20);
});

test('a personal payment needs its payee as the head of his words, never as the owner of someone else', () => {
    const petch = [{ id: 'npc.petch', names: ['Petch'] }];
    const act = (message, recipient) => payArgument(message, { seq: 1, type: 'pay', to: 'npc.petch', amount_gold: 1, for: null,
        money: { quote: '1 gold' }, recipient_quote: recipient, quote: message }, { content, present: petch }).act;
    assert.equal(act('I pay Petch 1 gold.', 'Petch'), 'outgoing');
    assert.equal(act('I pay the old Petch 1 gold.', 'the old Petch'), 'outgoing');
    assert.equal(act('I pay Petch\'s sister 1 gold.', 'Petch\'s sister'), 'other');
    assert.equal(act('I pay the sister of Petch 1 gold.', 'the sister of Petch'), 'other');
});
