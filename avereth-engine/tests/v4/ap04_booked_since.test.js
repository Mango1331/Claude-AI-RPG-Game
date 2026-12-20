// AP-04 (.300, Korrekturpatch): the steps of his own the engine booked since the last story reply (HUD and System steps,
// native commands) reach the next reply in one bounded line; refused steps and steps a reply already told do not.
// Original: Linn L61 (II-B) sold crow parts by HUD, L68's narrator request had no word of it and the clerk bid again.
import test from 'node:test';
import assert from 'node:assert/strict';
import { registered, newCampaign, listed, content, act, answer, who, all, PERSON, HALL } from './chain_lib.js';
import { GO } from './patch8_lib.js';
import { turnBlock, bookedSince, lastReplyIndex } from '../../src/host.js';

const block = (g) => turnBlock(g.chat, g.chat.length - 1, content, {}).context.text;
const BOOKED = /BOOKED SINCE THE LAST REPLY \(completed before this input and already shown.*Do not retell them or add intervening actions[^)]*\): (.*)/;

test('AP-04 steps booked without a reply reach the next narrator request; refused ones and told ones do not', async () => {
    const { g } = await registered();
    const q = listed(g)[0];
    // a System step without a story reply (as a HUD turn-in or acceptance is), and a refused one
    await act(g, `I take on the contract: ${q.title}.`, { type: 'quest.accept', quest: q.id, quote: `I take on the contract: ${q.title}` });
    await act(g, `I hand in the contract: ${q.title}.`, { type: 'quest.turn_in', quest: q.id, partial: null, quote: `I hand in the contract: ${q.title}` });
    assert.equal(g.state().quests[q.id].status, 'active', 'the turn-in was refused');
    await act(g, 'I look around the hall.');
    const line = BOOKED.exec(block(g))?.[1];
    assert.ok(line, 'the block names the booked steps');
    assert.match(line, new RegExp(`ACCEPTS — "${q.title.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}" at the Guild desk`));
    assert.doesNotMatch(line, /TURNS IN/, 'a refused step booked nothing');
    // told once, never again: after the reply the next input has no such line
    await answer(g, 'Alaric looks around the hall, the slip in his belt.');
    await act(g, 'I nod to the clerk.');
    assert.doesNotMatch(block(g), /BOOKED SINCE THE LAST REPLY/);
});

test('AP-04 the line is bounded: the last four steps shown, the earlier ones counted; directions and catalogues cut', async () => {
    const { g } = await registered();
    const p = g.chat.length - 1;
    const step = (i, line, status = 'resolved') => ({ mes: `step ${i}`, is_user: true, is_system: true, extra: { avereth: { v: 4, events: [
        { t: 'cmd.resolved', d: { seq: 1, type: 'x', status } },
        { t: 'outcome.recorded', d: { outcome: { kind: 'v4', actions: [`1. ${line}`] } } }] } } });
    const chat = [...g.chat, step(1, 'ACCEPTS — "One" at the Guild desk; the clerk logs it.'), step(2, 'CANNOT TURN IN — nothing.', 'refused'),
        step(3, 'READS the Novice board — BOARD:\nREFERENCE ONLY — the catalogue'), step(4, 'RESTS for 60 minutes — resolved by the engine: 60 minutes pass (tell what came back as he wakes). Recovery booked.'),
        step(5, 'SELLS — a pelt to the tanner for 4 gold: the coin is his now.'), step(6, 'PAYS — the tanner 1 gold for a strap.'),
        { mes: 'I look around.', is_user: true, is_system: false, extra: {} }];
    const u = chat.length - 1;
    assert.equal(lastReplyIndex(chat, u), p);
    const [line] = bookedSince(chat, p, u, g.state());
    assert.match(line, /\(1 earlier not shown\): READS the Novice board\. · RESTS for 60 minutes — resolved by the engine: 60 minutes pass\. · SELLS — a pelt to the tanner for 4 gold: the coin is his now\. · PAYS — the tanner 1 gold for a strap\.$/);
    assert.doesNotMatch(line, /CANNOT|REFERENCE ONLY|tell what/);
});

// Online-Lauf 19.12.2026 (BERICHT.md 5.7, calls 0007, 0027, 0055): the registration's receipt was cut at 200 characters
// inside its last clause ("he receives his …"), so the Guild plate he got was never named to the narrator
test('AP-04 a long receipt keeps the object of its step: the registration names the Guild plate he received', async () => {
    const g = await newCampaign();
    await act(g, 'I walk to the Alderwatch Guild hall.', GO(HALL, 'I walk to the Alderwatch Guild hall'));
    await answer(g, 'Alaric enters the Guild hall. Maren, the clerk, looks up.', PERSON({ ref: 'Maren', name: 'Maren', role: 'guild clerk', desc: ['guild clerk'] }));
    const clerk = who(g, 'Maren');
    // a System step without a story reply (as the HUD's registration is), then his next message
    await act(g, 'I pay 20 gold to register at the Guild.', { type: 'pay', to: clerk, amount_gold: 20, for: 'Guild registration' });
    assert.equal(all(g, 'guild.registered').length, 1);
    await act(g, 'I look around the hall.');
    const line = BOOKED.exec(block(g))?.[1] || '';
    assert.match(line, /(?:^| · )PAYS — the Guild registration fee, 20 gold: registered at Guild Rank Novice; .*; he receives his Guild plate\.$/);
    assert.doesNotMatch(line, /…/);
});

test('AP-04 a receipt still too long ends at its last whole clause, not inside one', async () => {
    const { g } = await registered();
    const p = g.chat.length - 1;
    const sale = 'SELLS — a grey wolf pelt to the tanner for 4 gold; a wolf fang to the tanner for 2 gold; a boar tusk to the tanner for 3 gold; a boar hide to the tanner for 6 gold; a stag antler to the tanner for 5 gold; a stag hide to the tanner for 7 gold.';
    const chat = [...g.chat, { mes: 'sale', is_user: true, is_system: true, extra: { avereth: { v: 4, events: [
        { t: 'cmd.resolved', d: { seq: 1, type: 'x', status: 'resolved' } },
        { t: 'outcome.recorded', d: { outcome: { kind: 'v4', actions: [`1. ${sale}`] } } }] } } },
    { mes: 'I look around.', is_user: true, is_system: false, extra: {} }];
    const [line] = bookedSince(chat, p, chat.length - 1, g.state());
    // before: "…; a stag antler to the tanner for 5 …", cut between the price and its coin
    assert.match(line, /: SELLS — a grey wolf pelt to the tanner for 4 gold; .*; a boar hide to the tanner for 6 gold …$/);
});
