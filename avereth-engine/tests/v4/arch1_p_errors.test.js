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
// Handel Stufe 3 (cmd-2.0): der erste Plan von E26 ist im neuen Vertrag gültig (trade ohne Grenze aus dem Bruchteil, kein
// "any price"); die aufgezeichnete Reparatur wird nicht mehr erfragt
const E26 = { plan: K3.answers(26, 'plan').slice(0, 1) };

test('K3-24042 E26 original: a half-copper bid repaired to "any price" books nothing; the seller names his price', async () => {
    const base = K3.before(26);
    const t = await K3.play(base, 26, E26);
    assert.equal(coin(t.chat), coin(base), 'no coin for the bread');
    assert.equal(held(t.chat, 'loaves'), held(base, 'loaves'), 'no bread');
    const buy = resolutions(t).find((r) => r.type === 'trade');
    assert.ok(['refused', 'pending'].includes(buy.status), JSON.stringify(buy));
    assert.ok(!(state(t.chat).decisions || []).some((d) => d.kind === 'purchase' && d.any_price), 'no consent at any price');
    // the price the reply named stands as the seller's offer
    assert.ok(Object.values(state(t.chat).offers).some((o) => o.status === 'open' && o.lines.some((l) => /loaves/.test(l.what) && l.price_gold === 1)));
    reloads(t.chat);
});

test('K3-24042 E27 original after E26: the named copper buys the two loaves exactly once', async () => {
    const base = K3.before(26);
    const a = await K3.play(base, 26, E26);
    const b = await K3.play(a.chat, 27);
    assert.equal(coin(base) - coin(b.chat), 1);
    assert.equal(held(b.chat, 'loaves') - held(base, 'loaves'), 2, 'one pair of loaves');
    reloads(b.chat);
});

test('a half-copper bid for a stored offer accepts nothing, also when the repair drops the number', async () => {
    // Handel Stufe 3 (cmd-2.0): trade auf die BOOK-Zeile; ein Bruchteil, eine fremde Münze oder ein Betrag, der nicht der
    // Preis ist, bucht nichts – Z6 öffnet ein Preisschild mit dem Buchpreis (früher: Gründe "no whole amount"/"other coin"
    // der entfernten Betragsleser, GPT-W-03, b19-mage#146)
    const a = await K3.play(K3.before(26), 26, E26);
    const offer = Object.values(state(a.chat).offers).find((o) => o.status === 'open' && o.lines.some((l) => /loaves/.test(l.what)));
    const line = offer.lines.find((l) => /loaves/.test(l.what));
    for (const [bid, limit] of [['a half-copper', null], ['half a gold', null], ['a copper', 1], ['two shillings', 2]]) {
        const said = `I buy the two small loaves for ${bid}.`;
        const step = { seq: 1, type: 'trade', line: `${offer.id}/${line.id}`, with: offer.seller, what: 'two small loaves of bread', side: 'buy', qty: null, alt: [], limit, quote: said.slice(0, -1) };
        const u = await playTurn(a.chat, said, 'The innkeeper waits.', { plan: [PLAN([step])], extract: [quiet] });
        assert.equal(coin(u.chat), coin(a.chat), said);
        assert.equal(held(u.chat, 'loaves'), held(a.chat, 'loaves'), said);
        assert.equal(state(u.chat).offers[offer.id].status, 'open', said);
        assert.deepEqual(resolutions(u).map((r) => [r.status, r.reason]), [['pending', 'price tag']], said);
        assert.ok((state(u.chat).decisions || []).some((d) => d.state === 'needs_confirmation' && d.amount_gold === line.price_gold), `${said}: the card names the book price`);
    }
});


// Handel Stufe 3: Test "narrowConsent: a repair may narrow his consent or correct it to his own words, never widen it" entfernt – narrowConsent (Reparatur-Einengung von max_gold/min_gold/agreed_gold/amount_gold) entfiel mit cmd-2.0: der Preis kommt aus dem BOOK, seine Worte prüft consentOf Z6

// ------------------------------------------------------------------------------------------------ (b) fees
const K0 = original('K0-24042');
const CLERK = 'npc.glassmere_guild_clerk';
const REGISTER = { seq: 1, type: 'guild.register', quote: 'register with the Guild' };
// Handel Stufe 3 (cmd-2.0): pay {to, gold, for}
const PAY = (gold, to, quote) => ({ seq: 2, type: 'pay', to, gold, for: 'Guild registration', quote });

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
    // Handel Stufe 3 (cmd-2.0): pay {to, gold, for}; die Empfängerworte (recipient_quote) sind kein Vertragsfeld mehr – der
    // Planner nennt eine PRESENT-Id. Die Fälle "the clerk's assistant" / "the porter" (niemand davon ist hier) sind damit
    // ein Plan ohne Empfänger: nichts wird gezahlt.
    const nobody = 'I pay 20 gold to the clerk\'s assistant to register with the Guild.';
    const n = await playTurn(base, nobody, 'Nobody takes the coin.', { plan: [PLAN([REGISTER, PAY(20, null, nobody.slice(0, -1))])], extract: [quiet] });
    assert.equal(membership(state(n.chat)), null);
    assert.equal(coin(n.chat), coin(base));
    const ask = 'Should I pay the clerk 20 gold to register with the Guild?';
    const q = await playTurn(base, ask, 'The clerk shrugs.', { plan: [PLAN([REGISTER, PAY(20, CLERK, ask.slice(0, -1))])], extract: [quiet] });
    assert.equal(membership(state(q.chat)), null);
    assert.equal(coin(q.chat), coin(base));
    const one = 'I pay the clerk 10 gold to register with the Guild.';
    const o = await playTurn(base, one, 'He slides the coin back.', { plan: [PLAN([REGISTER, PAY(10, CLERK, one.slice(0, -1))])], extract: [quiet] });
    assert.equal(membership(state(o.chat)), null);
    assert.equal(coin(o.chat), coin(base));
    // the desk by a pronoun takes it
    const her = 'I pay him 20 gold to register with the Guild.';
    const h = await playTurn(base, her, 'He takes the coin and writes.', { plan: [PLAN([REGISTER, PAY(20, CLERK, her.slice(0, -1))])], extract: [quiet] });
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
