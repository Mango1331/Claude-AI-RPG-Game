// 4.3.0-c.6.6.51 (live 23.10.2026 11:07, docs/PROTOTYPE_C.md): the planner ran out of tokens twice on "two hours of
// training, then the room, then sleep until morning" (plan and its repair at 900, the reasoning spent on whether the sleep
// needs the payment: ORDER_RULES said "the go needs the pay", the shared bed example had none), and on the other days
// "take the room and sleep" while no price was known booked the night anyway, told in the room, paid the next morning.
// Played through the product's host path (tests/v4/patch8_lib.js): a sleep or rest in a room he takes in the same
// message happens only once that room is booked; training stays on its own; the other "needs" stay as they were.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadProductContent } from '../helpers.js';
import { campaign, say, walk, outcomeOf, lastUser } from './patch8_lib.js';
import { LLM } from '../../src/v4/runtime.js';
import { plannerRequest, planContext, withContentSkills } from '../../src/v4/planner.js';
import { interpreterSystem } from '../../src/v4/interpret.js';
import { buildCatalog } from '../../src/v4/catalog.js';
import { prepareGenerationAsync } from '../../src/v4/runtime.js';

const content = await loadProductContent();

const ACT = (kind, more = {}) => ({ type: 'activity', kind, what: null, minutes: null, until: null, learn: null, teacher: null, tags: null, aspects: null, material: null, ...more });
const TRAIN = ACT('train', { what: 'concentration drills', minutes: 120, learn: 'INT', quote: 'I spend two hours in focused meditation drilling my concentration' });
const SLEEP = (more = {}) => ACT('sleep', { until: 'morning', quote: 'sleep until morning', ...more });
const KEEPER = { seq: 1, type: 'person.new', ref: 'keeper', name: null, role: 'innkeeper', desc: ['stout innkeeper'], present: true, relevant: true, threat: false, at: null, band: 'SHORT' };
// Build .142 (finance consolidation §3, §6.1): a price stands only as the reply's words carry it. These fixtures once
// let the innkeeper's reply name no money at all ("He goes.") while the answer reported 4 cp – .141 took any number when a
// reply named no coin (world.js evidenced) – so the replies now say the price, and the offer line quotes it (`said`).
const WORDS = { 2: '2 gold', 4: '4 gold', 9: '9 gold', 80: '80 gold', 900: '900 gold' };
const ROOM = (price_gold, seller = 'keeper', seq = 2, said = `${WORDS[price_gold]} a night`) => ({ seq, type: 'offer', seller, lines: [{ what: 'a room for the night', kind: 'service', service: 'lodging', qty: 1, price_gold, said }] });
const MSG = 'I spend two hours in focused meditation drilling my concentration, then pay for the room and sleep until morning.';

/** Alaric (Mage, ruleset 2) at the Dented Kettle; the innkeeper there, with a room on offer at `price` (none: no offer). */
async function atInn(price = 4) {
    const g = await campaign(content, { cls: 'Mage', skills: 'Arcane Bolt + Arcane Ward' });
    await walk(g, 'loc.alderwatch', { text: '*i walk into town to the inn*', at: { new: { name: 'The Dented Kettle', kind: 'site', parent: 'loc.alderwatch' } }, deltas: [KEEPER, ...(price === null ? [] : [ROOM(price)])],
        prose: price === null ? 'He goes.' : `He goes. "A room is ${WORDS[price]} a night," the innkeeper says.` });
    return g;
}
const sheet = (g) => g.state().entities.pc.sheet;
const lodging = (g) => (g.state().services || []).filter((x) => x.service === 'lodging');
const statuses = (g) => outcomeOf(g).resolutions.map((r) => [r.type, r.status, r.reason ?? null]);
const types = (g) => lastUser(g).events.map((e) => e.t);
const openOffer = (g) => Object.values(g.state().offers).find((o) => o.status === 'open' && o.lines.some((l) => l.service === 'lodging'));

// ------------------------------------------------------------------------------------------------ 1 the multi-part message
test('.51 (1): two hours of training, then the room paid, then sleep until morning: all three booked; the sleep in the room it paid for, marked or not', async () => {
    for (const needs of [2, null]) {
        const g = await atInn(4);
        const coin = sheet(g).gold;
        const minute = g.state().clock.minute;
        const offer = openOffer(g);
        await say(g, MSG, TRAIN, { type: 'offer.accept', offer: offer.id, lines: ['l1'], qty: null, quote: 'pay for the room' }, SLEEP(needs ? { needs } : {}));
        assert.deepEqual(statuses(g), [['activity', 'resolved', null], ['trade', 'resolved', null], ['activity', 'resolved', null]], String(needs));
        assert.equal(sheet(g).gold, coin - 4);
        assert.equal(lodging(g).length, 1, 'the night he paid for');
        assert.ok(types(g).includes('growth.progress'), 'the training on its own');
        assert.ok(g.state().clock.minute > minute + 120, 'the sleep passes');
        assert.ok(types(g).filter((t) => t === 'time.advanced').length >= 2);
    }
});

// ------------------------------------------------------------------------------------------------ 2 the price not known yet
test('.51 (2): the room\'s price not known yet ("pay for another night\'s room", no offer): the training is booked, the sleep is not; nothing is paid, no night is granted; the next message sleeps in it', async () => {
    for (const needs of [2, null]) {
        const g = await atInn(null);
        const coin = sheet(g).gold;
        const minute = g.state().clock.minute;
        await say(g, MSG, TRAIN, { type: 'buy', what: "another night's room", from: 'npc.keeper', qty: null, max_gold: null, any_price: false, quote: 'pay for the room' }, SLEEP(needs ? { needs } : {}));
        assert.deepEqual(statuses(g), [['activity', 'resolved', null], ['trade', 'pending', 'no_price'], ['activity', 'refused', 'room not booked']], String(needs));
        assert.match(outcomeOf(g).actions[2], /^3\. NOT DONE — "sleep until morning": he would sleep in the room or bed of step 2, and it is not his yet: no price is agreed and nothing is paid for it\. He does not sleep in this reply; tell no night in it\./);
        assert.ok(outcomeOf(g).extra.some((x) => /^OPEN DECISION — Alaric asks for another night's room; no price is agreed\./.test(x)));
        assert.ok(types(g).includes('growth.progress'), 'the training stands on its own');
        assert.equal(g.state().clock.minute, minute + 120, 'only the training passes');
        assert.equal(sheet(g).gold, coin);
        assert.equal(lodging(g).length, 0);
        // the reply names the price; nothing is paid by it
        await g.reply('"4 gold a night," the innkeeper says.', { expected: { 1: { minutes: 120, done: true }, 2: { priced: true, taken_anyway: false } }, deltas: [ROOM(4, 'npc.keeper', 1, '4 gold a night')] });
        assert.equal(sheet(g).gold, coin);
        assert.equal(lodging(g).length, 0);
        // he pays and sleeps: now he sleeps in it
        await say(g, 'I pay the 4 gold and sleep until morning.', { type: 'offer.accept', offer: openOffer(g).id, lines: ['l1'], qty: null, quote: 'I pay the 4 gold' }, SLEEP());
        assert.deepEqual(statuses(g), [['trade', 'resolved', null], ['activity', 'resolved', null]]);
        assert.equal(sheet(g).gold, coin - 4);
        assert.equal(lodging(g).length, 1);
    }
});

test('.51 (2b): a room taken only "if it is no more than 6 gold" is not booked yet: no sleep in it in this reply; the price the reply names books nothing (Stufe 3, R5)', async () => {
    const g = await atInn(null);
    const coin = sheet(g).gold;
    const minute = g.state().clock.minute;
    await say(g, "I'll take a room if it's no more than 6 gold, then sleep till morning.",
        { type: 'buy', what: 'a room for the night', from: 'npc.keeper', qty: null, max_gold: 6, any_price: false, quote: "I'll take a room if it's no more than 6 gold" },
        SLEEP({ needs: 1, quote: 'then sleep till morning' }));
    // Handel Stufe 3: no line sells a room yet – his request with his limit, no purchase in advance
    assert.deepEqual(statuses(g), [['trade', 'pending', 'no_price'], ['activity', 'refused', 'room not booked']]);
    assert.match(outcomeOf(g).actions[1], /it is not his yet: no price is agreed and nothing is paid for it\. He does not sleep in this reply/);
    assert.equal(g.state().clock.minute, minute, 'no night passes');
    await g.reply('"4 gold," the innkeeper says, and he counts it out.', { expected: { 1: { priced: true, taken_anyway: false } }, deltas: [ROOM(4, 'npc.keeper', 1, '4 gold')] });
    assert.equal(sheet(g).gold, coin, 'the reply sells nothing (R5); the room is on offer at its price');
    assert.equal(lodging(g).length, 0);
    assert.equal(openOffer(g).lines[0].price_gold, 4);
});

// ------------------------------------------------------------------------------------------------ 3 a booking that fails
test('.51 (3): a booking that fails makes no paid night: too little coin, or a price above his limit', async () => {
    const g = await atInn(80);
    const coin = sheet(g).gold;
    const minute = g.state().clock.minute;
    await say(g, 'I pay for the room and sleep until morning.', { type: 'offer.accept', offer: openOffer(g).id, lines: ['l1'], qty: null, quote: 'I pay for the room' }, SLEEP());
    assert.deepEqual(statuses(g).map((x) => x.slice(0, 2)), [['trade', 'refused'], ['activity', 'refused']]);
    assert.match(outcomeOf(g).actions[1], /it is not his yet: that step did not happen\. He does not sleep in this reply/);
    assert.equal(sheet(g).gold, coin);
    assert.equal(lodging(g).length, 0);
    assert.equal(g.state().clock.minute, minute);
    // above the limit he named: declined in the reply, nothing paid, no night
    const h = await atInn(null);
    await say(h, "I'll take a room if it's no more than 3 gold, then sleep till morning.",
        { type: 'buy', what: 'a room for the night', from: 'npc.keeper', qty: null, max_gold: 3, any_price: false, quote: "I'll take a room if it's no more than 3 gold" }, SLEEP({ quote: 'then sleep till morning' }));
    assert.deepEqual(statuses(h), [['trade', 'pending', 'no_price'], ['activity', 'refused', 'room not booked']]);
    await h.reply('"9 gold," the innkeeper says. He shakes his head.', { expected: { 1: { priced: true, taken_anyway: false } }, deltas: [ROOM(9, 'npc.keeper', 1, '9 gold')] });
    assert.equal(sheet(h).gold, coin);
    assert.equal(lodging(h).length, 0);
});

// ------------------------------------------------------------------------------------------------ 4 the other "needs"
test('.51 (4): the other "needs" stay as they were: the ferry (go after the pay, also when it is agreed in advance), a sleep after a go, a training that needs nothing', async () => {
    const ferry = async (price, buy, text = '*i pay the ferryman and cross to the far bank*') => {
        const g = await campaign(content, { cls: 'Mage', skills: 'Arcane Bolt + Arcane Ward' });
        await walk(g, 'loc.alderwatch', { text: '*i go down to the ferry*', at: { new: { name: 'Alder Ferry', kind: 'site', parent: 'loc.alderwatch' } }, deltas: [
            { ...KEEPER, role: 'ferryman', desc: ['old ferryman'] }, ...(price === null ? [] : [{ seq: 2, type: 'offer', seller: 'keeper', lines: [{ what: 'crossing to the far bank', kind: 'service', service: 'other', qty: 1, price_gold: price, said: `${WORDS[price]} for the crossing` }] }])],
            prose: price === null ? 'He goes.' : `He goes. "${WORDS[price]} for the crossing," the ferryman says.` });
        const offer = Object.values(g.state().offers).find((o) => o.status === 'open');
        await say(g, text, buy ? buy : { type: 'offer.accept', offer: offer.id, lines: ['l1'], qty: null, quote: 'i pay the ferryman' },
            { type: 'go', to: { new: 'the far bank' }, needs: 1, quote: 'cross to the far bank' });
        return statuses(g).map((x) => x.slice(0, 2));
    };
    // Arch-P3/4 (§13.4.3): the go to a new place of the town after the pay: authorized (waiting for an arrival) → resolved at
    // command time (a nearby new place: where the story shows him get there, he is there); the payment before it as ever
    assert.deepEqual(await ferry(2), [['trade', 'resolved'], ['go', 'resolved']]);
    assert.deepEqual(await ferry(900), [['trade', 'refused'], ['go', 'refused']]);
    // Build .142: a limit he names in advance is consent, and the story decides the crossing, as before; the same
    // command with a limit his words never named (the old fixture's 5 cp beside "i pay the ferryman") is no consent
    // (I1, gate 4): the purchase waits for a price, and the go that needs it does not happen
    assert.deepEqual(await ferry(null, { type: 'buy', what: 'the crossing', from: 'npc.keeper', qty: null, max_gold: 5, any_price: false, quote: 'i pay the ferryman up to 5 gold' },
        '*i pay the ferryman up to 5 gold and cross to the far bank*'), [['trade', 'pending'], ['go', 'refused']], 'Stufe 3 (R5): no purchase in advance; the crossing waits for its price'); // until .303: conditional, go resolved
    assert.deepEqual(await ferry(null, { type: 'buy', what: 'the crossing', from: 'npc.keeper', qty: null, max_gold: 5, any_price: false, quote: 'i pay the ferryman' }), [['trade', 'pending'], ['go', 'refused']], 'no limit in his words');
    // a sleep after a go: as ever; a training before a pending room: on its own
    const g = await atInn(null);
    const coin = sheet(g).gold;
    await say(g, '*i go up to the hayloft and sleep until morning*', { type: 'go', to: { new: 'the hayloft' }, quote: 'i go up to the hayloft' }, SLEEP({ needs: 1, quote: 'sleep until morning' }));
    // .286 (OPT D1): a sleep after his way to a place of the town is booked as told; the hayloft is words only, nothing known and
    // no bed booked in this message – it may lie anywhere, so the sleep still waits for the arrival (review K4, finding 1)
    // Arch-P3/4 (§13.4.1, §13.4.3): [go authorized, sleep refused (waits for the arrival)] → the go to a new place of the town is
    // resolved at command time (no arrival chronology), so the sleep after it is booked as told; no room, no coin by it.
    // Korrekturrunde 1 (K1-02, CLAUDE-ARCH-R05): [go resolved, sleep resolved] → the sleep at a place whose arrival only the story
    // books waits again (NOT DONE, his next step): booked first, the reply's way time came after his waking (b19-mage#181/182)
    assert.deepEqual(statuses(g).map((x) => x.slice(0, 2)), [['go', 'resolved'], ['activity', 'refused']]);
    assert.equal(statuses(g)[1][2], 'arrival pending');
    assert.equal(lodging(g).length, 0);
    assert.equal(sheet(g).gold, coin);
});

// ------------------------------------------------------------------------------------------------ 5 budgets and prompts
test('.51 (5): planner and extractor, with their repair and emergency retry, ask with the new budgets (2000, 4000), the Forge with 1500; Board and interpreter as before', async () => {
    assert.deepEqual([LLM.plan.maxTokens, LLM.extract.maxTokens, LLM.forge.maxTokens, LLM.board.maxTokens, LLM.interpret.maxTokens], [2000, 4000, 1500, 3000, 2500]);
    const g = await atInn(4);
    const asked = [];
    const base = g.llm;
    g.llm = async (q) => { asked.push([q.purpose, q.maxTokens]); return base(q); };
    g.chat.push({ mes: '*i sleep until morning*', is_user: true, is_system: false, extra: {} });
    g.plans = ['not json', JSON.stringify({ commands: [{ seq: 1, ...SLEEP({ quote: 'i sleep until morning' }) }] })];
    await prepareGenerationAsync(g.chat, content, { type: 'normal', settings: { planner: true }, llm: g.llm });
    await g.reply('He sleeps.', 'not json either');
    // Arch-Paket 4 (§13.7.4): adapted expectation – the extractor's one retry is the emergency retry, with the same budget
    assert.deepEqual(asked.filter(([p]) => /^(plan|extract)/.test(p)), [['plan', 2000], ['plan_repair', 2000], ['extract', 4000], ['extract_emergency', 4000]]);
});

test('.51 (6): one rule for "needs" in the planner\'s prompt: the bed example sleeps once the bed is his, training and sleep stand alone; the interpreter of Runtime V4-A keeps its examples', async () => {
    const g = await atInn(4);
    const ctx = withContentSkills(planContext(g.state(), content, buildCatalog(g.state(), content, { known: true })), content);
    const system = plannerRequest(content.commandVocab, ctx, 'x').messages[0].content;
    assert.match(system, /"kind":"sleep","what":null,"minutes":null,"until":"morning","needs":1,"quote":"then sleep till morning"/);
    assert.doesNotMatch(system, /"until":"morning","quote":"then sleep till morning"/, 'no bed example without its needs');
    assert.match(system, /He takes a room or a bed and then sleeps or rests in it: the sleep needs the step that takes it/);
    assert.match(system, /Training, study and sleep stand on their own/);
    assert.match(system, /"learn":"AGI","teacher":null,"tags":null,"aspects":null,"material":null,"quote":"i spend two hours drilling my footwork in the yard"\}/, 'the training carries no needs');
    assert.match(system, /"until":"morning","needs":2,"quote":"sleep till morning"/);
    const a = interpreterSystem(content.commandVocab);
    assert.match(a, /"until":"morning","quote":"then sleep till morning"/);
    assert.doesNotMatch(a, /needs/);
});

// ------------------------------------------------------------------------------------------------ 7, 8 review of .51
test('.51 review (7): a room he asks for does not hold up a sleep he places elsewhere himself: in the hayloft, or after going out to the stable; going up to the room is no elsewhere', async () => {
    const BUY = { type: 'buy', what: 'a room', from: 'npc.keeper', qty: null, max_gold: null, any_price: false };
    // his sleep names its own place
    const g = await atInn(null);
    const minute = g.state().clock.minute;
    await say(g, '*i ask the innkeeper for a room, but i sleep in the hayloft until morning*', { ...BUY, quote: 'i ask the innkeeper for a room' },
        SLEEP({ what: 'in the hayloft', quote: 'i sleep in the hayloft until morning' }));
    assert.deepEqual(statuses(g), [['trade', 'pending', 'no_price'], ['activity', 'resolved', null]]);
    assert.ok(g.state().clock.minute > minute, 'the night passes, in the hayloft');
    assert.equal(lodging(g).length, 0, 'and no room is his by it');
    // he goes out to the stable and sleeps there, marked as building on the go or not
    for (const needs of [2, null]) {
        const h = await atInn(null);
        const coin = sheet(h).gold;
        await say(h, '*i ask about a room, then go out to the stable and sleep there until morning*', { ...BUY, quote: 'i ask about a room' },
            { type: 'go', to: { new: 'the stable' }, quote: 'go out to the stable' }, SLEEP({ ...(needs ? { needs } : {}), quote: 'sleep there until morning' }));
        // .286 (OPT D1): the stable is words only, nothing known and no bed booked – the sleep waits for the arrival as before
        // (review K4, finding 1); the room he only asked about holds up nothing of it
        // Arch-P3/4 (§13.4.1, §13.4.3): [go authorized, sleep refused (waits for the arrival)] → the go to a new place of the town
        // is resolved at command time, the sleep there is booked; the room he only asked about stays unpaid and not his.
        // Korrekturrunde 1 (K1-02, R05): the sleep in the stable waits for the arrival there again – never for the room he only
        // asked about (its reason is the arrival, not the room)
        assert.deepEqual(statuses(h).map((x) => x.slice(0, 2)), [['trade', 'pending'], ['go', 'resolved'], ['activity', 'refused']], String(needs));
        assert.equal(statuses(h)[2][2], 'arrival pending', String(needs));
        assert.equal(lodging(h).length, 0, 'no room is his by it');
        assert.equal(sheet(h).gold, coin);
    }
    // up to the room he asked for: still that room, still waiting for it
    const k = await atInn(null);
    await say(k, '*i ask about a room, go up to it and sleep until morning*', { ...BUY, quote: 'i ask about a room' },
        { type: 'go', to: { new: 'the room upstairs' }, quote: 'go up to it' }, SLEEP());
    // Arch-P3/4 (§13.4.3): go authorized → resolved (a new place of the town); the sleep in the room still waits for that room
    assert.deepEqual(statuses(k).map((x) => x.slice(0, 2)), [['trade', 'pending'], ['go', 'resolved'], ['activity', 'refused']]);
    assert.equal(statuses(k)[2][2], 'room not booked');
    assert.equal(lodging(k).length, 0);
});

test('.51 review (8): only a room or bed booked for him lets him sleep in it: a payment "for the room" that books none, or a part of its price, is no booking', async () => {
    const PAY = (gold, words) => ({ type: 'pay', to: 'npc.keeper', amount_gold: gold, for: 'the room', quote: `I pay the innkeeper ${words}` });
    // No room on offer: purchase consent waits; it is not an independent gift.
    const g = await atInn(null);
    const coin = sheet(g).gold;
    const minute = g.state().clock.minute;
    await say(g, 'I pay the innkeeper 4 gold for the room and sleep until morning.', PAY(4, '4 gold for the room'), SLEEP());
    // Handel Stufe 3: a pay outside the BOOK is its card (nothing moves without #pay); it books no room
    assert.deepEqual(statuses(g), [['pay', 'pending', 'payment_unconfirmed'], ['activity', 'refused', 'room not booked']]);
    assert.match(outcomeOf(g).actions[1], /it is not his yet: no price is agreed and nothing is paid for it\. He does not sleep in this reply/);
    assert.equal(sheet(g).gold, coin, 'no money leaves without the room booking');
    assert.equal(lodging(g).length, 0);
    assert.equal(g.state().clock.minute, minute);
    // a part of the price of the room on offer (2 of 4 cp)
    const h = await atInn(4);
    await say(h, 'I pay the innkeeper 2 gold toward the room and sleep until morning.', PAY(2, '2 gold toward the room'), SLEEP());
    assert.deepEqual(statuses(h)[0], ['trade', 'pending', 'price tag'], 'Stufe 3: his 2 gold is not the room\'s price (Z6)');
    assert.equal(sheet(h).gold, coin, 'a too-low purchase limit is no free payment');
    assert.deepEqual(statuses(h)[1], ['activity', 'refused', 'room not booked']);
    assert.equal(lodging(h).length, 0);
    assert.ok(openOffer(h), 'the room is still on offer');
    // its whole price: the room is booked, he sleeps in it
    const k = await atInn(4);
    await say(k, 'I pay the innkeeper 4 gold for the room and sleep until morning.', PAY(4, '4 gold for the room'), SLEEP());
    assert.deepEqual(statuses(k), [['trade', 'resolved', null], ['activity', 'resolved', null]]); // Stufe 3: the room's line, traded
    assert.equal(lodging(k).length, 1);
});
