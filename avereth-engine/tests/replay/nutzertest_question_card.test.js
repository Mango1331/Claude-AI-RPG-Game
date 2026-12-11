// Nutzertest Phase 1 (11.12.2026), N1-TX-41004-T1 #6 (Händler, comparison player, Stand N1 a4f346c6): "I'll take a flint and
// tinder kit and a day's road rations — that's 6 gold, right?" I count out the coins. The storekeeper's open offer has the
// kit at 2 and the rations at 4 gold. The planner read the acceptance of exactly those lines at 6 gold; its check refused it
// as "a price or availability question does not accept an offer" (trade.js acceptanceWhy), the repair anchored on "I count
// out the coins." without lines, and the engine asked "his words choose none of them" about all nine lines. Nothing
// booked, no card; #7 said the same without the question and bought at once.
// D3 (variant B): clear deals directly, unclear ones as a card. N2-10: his order asked as a question, with the lines and
// the price his plan agrees to exactly their stored total, is a confirmation card for exactly those lines at that price
// (commands.js questionCard); the guard keeps it marked asked (agency.js), the planner asks no repair for it, and its
// handler never books it by words. "#pay <id>" buys it once (native_pay.js route "offer").
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { gunzipSync, gzipSync } from 'node:zlib';
import { fileURLToPath } from 'node:url';
import { engineAt } from '../../tools/replay/replay.mjs';
import { replayTurn } from '../../tools/replay/naturtest.mjs';

const root = fileURLToPath(new URL('../../', import.meta.url));
const RUN = 'tests/replay/fixtures/nutzertest/N1-TX-41004-T1.json.gz';
const AT = '11'; // the chat index of #6
const E = await engineAt(root);
const none = async (q) => { throw new Error(`no model call expected (${q.purpose})`); };
const gold = (s) => s.entities.pc.sheet.gold;
const actions = (t) => (t.events.find((e) => e.t === 'outcome.recorded')?.d?.outcome?.actions || []).join('\n');
const opened = (events) => events.filter((e) => e.t === 'decision.opened').map((e) => e.d.decision);
const bought = (events) => events.filter((e) => e.t === 'transaction.completed');

async function send(chat, mes) {
    chat.push({ mes, is_user: true, is_system: false, extra: {} });
    const r = await E.runtime.prepareGenerationAsync(chat, E.content, { llm: none });
    if (r.action === 'panels') chat.push({ mes: r.panels.join('\n\n'), is_user: false, is_system: true, extra: { avereth_panel: true } });
    return { r, events: E.host.rec(chat[chat.length - (r.action === 'panels' ? 2 : 1)])?.events || [], text: (r.panels || []).join('\n') };
}
const t6message = () => JSON.parse(gunzipSync(fs.readFileSync(path.join(root, RUN)))).messages[Number(AT)].mes;
function variant(name, { plan, message = null }) {
    const run = JSON.parse(gunzipSync(fs.readFileSync(path.join(root, RUN))));
    run.answers[AT] = run.answers[AT].map((a) => a.purpose === 'plan' ? { ...a, content: plan(a.content) } : a);
    if (message) run.messages[Number(AT)].mes = message;
    const file = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'nu-qcard-')), `${name}.json.gz`);
    fs.writeFileSync(file, gzipSync(JSON.stringify(run)));
    return file;
}

test('Nutzertest N1-TX-41004-T1 #6 (D3): his order asked "that\'s 6 gold, right?" is a card for exactly the kit and the rations at 6 gold; nothing bought by words', async () => {
    const t = await replayTurn(E, RUN, 6, { reply: true });
    assert.deepEqual(t.errors, []);
    const rec = E.host.rec(t.chat[t.index]);
    assert.equal(rec.plan.repaired, false, 'no repair (until N2 the repair lost his lines)');
    const cards = opened(t.events);
    assert.equal(cards.length, 1);
    assert.deepEqual({ route: cards[0].route, amount: cards[0].amount_gold, picks: cards[0].picks.map((p) => [p.line, p.units, p.gold]) },
        { route: 'offer', amount: 6, picks: [['l3', 1, 2], ['l5', 1, 4]] });
    assert.match(actions(t), /NOT PAID YET — .*Flint and tinder kit.*Road rations.*6 gold: yes, that is the open offer's price\. Confirmation card dec\.pay\.t6\.1/);
    assert.doesNotMatch(actions(t), /choose none of them|CLARIFY/);
    assert.equal(bought([...t.events, ...t.replyEvents]).length, 0);
    assert.equal(gold(t.after), gold(t.before), 'no coin moved');
});

test('Nutzertest #6 then his #pay: the kit and the rations bought once for 6 gold; a second #pay buys nothing', async () => {
    const t = await replayTurn(E, RUN, 6, { reply: true });
    const before = gold(t.after);
    const pay = await send(t.chat, '#pay dec.pay.t6.1');
    assert.equal(bought(pay.events).length, 1, pay.text);
    assert.deepEqual(bought(pay.events)[0].d.lines, ['l3', 'l5']);
    assert.equal(gold(E.host.foldChat(t.chat).state), before - 6);
    const again = await send(t.chat, '#pay dec.pay.t6.1');
    assert.equal(bought(again.events).length, 0, again.text);
    assert.equal(gold(E.host.foldChat(t.chat).state), before - 6, 'paid once');
});

test('Nutzertest #6 then #7 (his order again without the question): bought once; the card buys nothing after it', async () => {
    const t6 = await replayTurn(E, RUN, 6, { reply: true });
    const start = gold(t6.after);
    const t7 = await replayTurn(E, RUN, 7, { reply: true, chat: t6.chat, carry: true });
    assert.deepEqual(t7.errors, []);
    assert.equal(bought(t7.events).length, 1);
    assert.equal(gold(t7.after), start - 6);
    const pay = await send(t7.chat, '#pay dec.pay.t6.1');
    assert.equal(bought(pay.events).length, 0, pay.text);
    assert.equal(gold(E.host.foldChat(t7.chat).state), start - 6, 'no second purchase');
});

test('Nutzertest N2-10 protections: another price, no lines, or a question in several sentences: no purchase; only lines at their exact price make a card', async () => {
    // his price is not the offer's (he says 5, the lines cost 6): no card, the question's refusal as before
    const said = t6message().replace('6 gold', '5 gold');
    const five = await replayTurn(E, variant('five', { message: said, plan: (c) => c.replaceAll('6 gold', '5 gold').replace('"agreed_gold": 6', '"agreed_gold": 5') }), 6, { reply: false });
    assert.deepEqual(five.errors, []);
    assert.equal(opened(five.events).length, 0);
    assert.match(actions(five), /NOT AGREED — a price or availability question does not accept an offer/);
    assert.equal(bought(five.events).length, 0);
    // no lines: the planner's check stands as before N2 (its repair, then the question about the lines); nothing booked, no card
    const open = await replayTurn(E, variant('nolines', { plan: (c) => c.replace('"lines": ["l3", "l5"]', '"lines": null') }), 6, { reply: false });
    assert.equal(E.host.rec(open.chat[open.index]).plan.repaired, true);
    assert.equal(opened(open.events).length, 0);
    assert.equal(bought(open.events).length, 0);
    assert.equal(gold(E.host.foldChat(open.chat).state), gold(open.before));
    // a question in two sentences, which trade.js's one-sentence question test does not see: still a card, never bought
    const words = 'The flint and tinder kit and the road rations? That\'s 6 gold, right?';
    const two = await replayTurn(E, variant('two', { message: words, plan: (c) => c.replace(/"quote": "I'll take a flint[^"]*right\?"/, `"quote": ${JSON.stringify(words)}`) }), 6, { reply: false });
    assert.deepEqual(two.errors, []);
    assert.equal(bought(two.events).length, 0, 'his words never buy an asked order');
    assert.equal(opened(two.events).length, 1);
    assert.equal(gold(two.after), gold(two.before));
});
