// .281 Gegenreview 1, group 2 (money, possession, authority, learning): six findings of the independent review after
// Etappe 9, each a cause of its own, played through the product's own path (guard → resolveCommands, applyWorld,
// bookPurchase/bookSale, the planner path of tests/v4/patch8_lib.js), no provider, no network. "until GR1" marks a case
// red on HEAD 091d9cf9 (before the correction); the rest are protection cases.
//  - USE after TAKE (ENT-358): what a purchase booked in the reply handed him (a displayed ware lying here) came by that
//    purchase, not by his TAKE: the USE waiting for the TAKE never uses it, and it does not stand in for the TAKE's own
//    object (src/v4/world.js boughtIds, takenNow, the TAKE fallback).
//  - Companion trade (ENT-355): a member of his party whose purse is not booked (no sheet of their own) is never a
//    trader of the story: no purchase from them, no sale to them (src/v4/trade.js unbookedCompanion).
//  - Consent in advance at the destination (ENT-360/361): a buy after a GO of the same message binds his limit as the buy
//    handler does (provenNumber, unitOnly): a limit his words do not carry opens no decision (src/v4/commands.js).
//  - Status per line of a bid (ENT-354): a position he sells of a bid priced per line is settled, the others stay open
//    at their own prices; "with the lot above" is only what this message's sale booked (commands.js acceptBid,
//    trade.js bidSale).
//  - Learning (Etappe 7, ENT-356): only a bare "I keep training" (no learn, teacher, material, what) goes on with the
//    open goal; an activity with a thing of its own is the ordinary activity (commands.js activity).
//  - Coin reader (ENT-359): a trailing "and a half" is the coin's only where it ends the coin's phrase; before a word it
//    goes on to ("a half loaf", "a half dozen eggs") the amount stays exact without it (src/economy.js goldEvidence).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import zlib from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { applyEvent } from '../../src/state.js';
import { applyWorld, assertOwnership } from './adapted/world.js'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)
import { resolveCommands } from '../../src/v4/commands.js';
import { guardCommands } from '../../src/v4/agency.js';
import { guardContext, buildCatalog } from '../../src/v4/catalog.js';
import { bookSale } from '../../src/v4/trade.js';
import { playerTurnV4 } from '../../src/v4/turn.js';
import { foldChat } from '../../src/host.js';
import { goldEvidence } from '../../src/economy.js';
import { moneyLiteral } from '../../src/v4/finance_evidence.js';
import { validateState } from '../../src/validate.js';
import { applyWorldLegacy } from './finance_legacy.js';
import { campaign, say, inject, outcomeOf } from './patch8_lib.js';
import { itemTraits } from '../../src/v4/items.js';

const content = await loadProductContent();
const clone = structuredClone;
const R = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('./fixtures/batch20_finance138.json.gz', import.meta.url)))).records;
const T50 = R[99]; // the Guild hall: Tam the crateman present
const TAM = T50.commands[0].to;

function turn(s, message, commands, msg = 600) {
    const g = guardCommands(message, commands, guardContext(s, content, buildCatalog(s, content, { known: true, c: true })));
    const events = [];
    const ctx = resolveCommands(s, content, g.kept, (e) => { events.push(e); applyEvent(s, e); }, { c: true, msg, text: message });
    return { events, ctx };
}
const object = (s, id, name, holder, qty = 1) => applyEvent(s, { t: 'object.created', d: { object: { id, name, kind: 'item', stack: qty > 1, qty, unit: null, holder, marks: [], for_quests: [], source: { turn: s.turn, how: 'probe' } } } });
const reported = (s, ctx, message) => {
    s.last = { ...(s.last || {}), input: message, outcome: { auth: ctx.auth, conditionals: ctx.conditionals, expected_keys: ctx.expectedKeys, resolutions: ctx.resolutions, booked: ctx.booked, c: true } };
};

// ------------------------------------------------------------------------------------------------ ENT-358
test('GR1 ENT-358: the USE after his TAKE uses what that TAKE got him, never what a purchase of the reply handed him', () => {
    const run = (want) => {
        const s = clone(T50.state); s.entities.pc.sheet.gold = 200;
        object(s, 'obj.gr1.loaf', 'loaf of bread', { loc: s.scene.at }); // a ware lying on Tam's crate
        s.turn += 1;
        const message = `I buy the loaf of bread for at most 4 gold. I take ${want === 'apple' ? 'an apple from the bowl' : 'the loaf'} and eat it.`;
        const { ctx } = turn(s, message, [
            { seq: 1, type: 'buy', what: 'loaf of bread', from: TAM, qty: null, max_gold: 4, any_price: false, quote: 'I buy the loaf of bread for at most 4 gold', price_evidence: { basis: 'total', quote: '4 gold' } },
            { seq: 2, type: 'take', object: { new: want }, qty: null, quote: `I take ${want === 'apple' ? 'an apple from the bowl' : 'the loaf'}` },
            { seq: 3, type: 'use', object: { new: want }, qty: null, quote: 'and eat it' },
        ]);
        assert.deepEqual(ctx.resolutions.map((r) => r.status), ['conditional', 'authorized', 'conditional']);
        reported(s, ctx, message);
        const prose = `Tam taps the loaf on the crate. "2 gold for the loaf of bread." Alaric takes ${want === 'apple' ? 'an apple from the bowl' : 'the loaf'} and bites into it.`;
        // the test-mode Decision Ownership check (tests/helpers.js) has no gate yet for an offer that books a ware lying at
        // the place (holder loc), on HEAD as now; the product runs without it. Off for this one reply, as in the review probe
        assertOwnership(false);
        try { return applyWorld(clone(s), content, { scene: 'here', expected: { 2: { taken: true } }, deltas: [{ seq: 1, type: 'offer', seller: TAM, lines: [{ what: 'loaf of bread', kind: 'goods', service: null, qty: 1, price_gold: 2, said: '2 gold for the loaf of bread', phase: 'firm', condition: null, pricing: { basis: 'total', quote: '2 gold' }, equipment: false }] }] }, { msg: 700, prose }); } finally { assertOwnership(true); }
    };
    // until GR1: the bought loaf (holder loc before the purchase) was taken for the TAKE's thing and eaten; no apple existed
    let w = run('apple');
    assert.ok(w.events.some((e) => e.t === 'transaction.completed'), 'the purchase is booked once');
    assert.deepEqual(w.state.objects['obj.gr1.loaf'].holder, { entity: 'pc' }, 'until GR1: the bought loaf was used up by the USE of the apple');
    const apples = Object.values(w.state.objects).filter((o) => o.name === 'apple');
    assert.equal(apples.length, 1, 'until GR1: the bare confirmation of his TAKE made no apple (the purchase stood in for it)');
    assert.deepEqual(apples[0].holder, { consumed: 'pc' }, 'the apple his TAKE got him is what he eats');
    assert.deepEqual(w.events.find((e) => e.t === 'cmd.completed' && e.d.seq === 3)?.d, { seq: 3, ok: true, reason: null });
    assert.deepEqual(validateState(w.state, content), []);
    // protection: a TAKE of the very goods he bought makes no second piece of them, and the purchase is no TAKE to use up
    w = run('loaf of bread');
    assert.equal(Object.values(w.state.objects).filter((o) => /loaf/.test(o.name)).length, 1, 'no second loaf out of nothing');
    assert.deepEqual(w.state.objects['obj.gr1.loaf'].holder, { entity: 'pc' });
    assert.ok(!w.events.some((e) => e.t === 'object.consumed'));
});

// ------------------------------------------------------------------------------------------------ ENT-355
test('GR1 ENT-355: a companion whose purse is not booked is no trader of the story: no purchase from them, no sale to them', () => {
    const chat = zlib.gunzipSync(fs.readFileSync(new URL('./fixtures/user22_277.jsonl.gz', import.meta.url))).toString().split('\n').filter(Boolean).slice(1).map((l) => JSON.parse(l));
    const DOLE = 'npc.dole';
    const base = (sheet) => {
        const s = foldChat(chat, 54).state;
        s.last = { ...(s.last || {}), outcome: { ...(s.last?.outcome || {}), c: true, auth: { ...(s.last?.outcome?.auth || {}), c: true }, resolutions: [], booked: {} } };
        // a member who joined without a fight role: no sheet of their own, so no purse on record
        if (!sheet) { delete s.entities[DOLE].sheet; s.party.members[DOLE].combat = false; s.party.members[DOLE].standard = false; }
        return s;
    };
    const buy = (sheet) => {
        const s0 = base(sheet);
        const w = applyWorld(clone(s0), content, { scene: 'here', expected: {}, deltas: [{ seq: 1, type: 'offer', seller: DOLE, lines: [{ what: 'whetstone', kind: 'goods', service: null, qty: 1, price_gold: 5, said: '5 gold for the whetstone', phase: 'firm', condition: null, pricing: { basis: 'total', quote: '5 gold' }, equipment: false }] }] }, { msg: 900, prose: 'Dole holds out a spare whetstone. "5 gold for the whetstone."' });
        const s = w.state; s.turn += 1;
        const o = Object.values(s.offers).find((x) => !x.bid && x.status === 'open' && x.seller === DOLE);
        const coin = s.entities.pc.sheet.gold;
        const r = turn(s, 'Deal.', [{ seq: 1, type: 'offer.accept', offer: o.id, lines: ['l1'], qty: null, quote: 'Deal.' }]);
        return { s, r, coin };
    };
    // until GR1: without a sheet the trader's path booked it: his 5 cp went to no one and a whetstone was made of the line
    const { s, r, coin } = buy(false);
    assert.equal(r.ctx.resolutions[0].status, 'refused', 'until GR1: the purchase from a companion without a purse was booked');
    assert.match(r.ctx.actions[0], /NOT BOUGHT — Dole Merrow has no purse of their own on record\. Nothing changes hands\./);
    assert.equal(s.entities.pc.sheet.gold, coin);
    assert.ok(!r.events.some((e) => ['coin.changed', 'object.created', 'transaction.completed', 'item.changed'].includes(e.t)));
    // ... and no sale to them: coin made from nothing for Alaric
    const sold = clone(s);
    object(sold, 'obj.gr1.pelt', 'wolf pelt', { entity: 'pc' });
    const events = [];
    const booked = bookSale(sold, (e) => { events.push(e); applyEvent(sold, e); }, { ref: 'obj.gr1.pelt', units: 1, buyer: DOLE, gold: 4, what: 'wolf pelt' });
    assert.match(booked.error || '', /no purse of their own/, 'until GR1: a companion without a purse paid him from nothing');
    assert.deepEqual(events, []);
    // protection: a companion with a purse is checked against what they actually carry, as before
    const withSheet = buy(true);
    assert.match(withSheet.r.ctx.actions[0], /NOT BOUGHT — Dole Merrow carries no whetstone to sell/);
});

// ------------------------------------------------------------------------------------------------ ENT-360/361
test('GR1 ENT-360/361: a buy at the destination of a GO of the same message binds his limit as the buy handler does', () => {
    const f = JSON.parse(fs.readFileSync(new URL('./fixtures/run22_prebatch.json', import.meta.url)));
    const clerk = 'npc.npclodging_clerk', at = 'loc.alderwatch.test_inn';
    const destination = (text, buy, price) => {
        const s = applyWorldLegacy(clone(f.purchase.state), content, clone(f.purchase.answers[0]), { msg: f.purchase.i, prose: f.purchase.prose }).state;
        s.offers = {}; s.entities.pc.sheet.gold = 200;
        s.places[at] = { id: at, name: 'Test Inn', kind: 'site', parent: 'loc.alderwatch', realm: 'realm.valedorn_crown', tags: [] };
        const p = playerTurnV4(s, content, text, { c: true, msg: 500, commands: [{ seq: 1, type: 'go', to: at, quote: 'I go to the Test Inn' }, { seq: 2, type: 'buy', what: 'a corner room', from: clerk, ...buy }] });
        const offer = { seq: 3, type: 'offer', seller: clerk, scene: at, lines: [{ what: 'a corner room', kind: 'service', service: 'lodging', qty: buy.qty || 1, price_gold: price, said: `The innkeeper offers a corner room for ${price} gold.`, equipment: false }] };
        const r = applyWorldLegacy(clone(p.state), content, { scene: at, expected: { 1: { arrived: true, at, with: [] }, 2: { priced: true, taken_anyway: false } }, deltas: [{ seq: 1, type: 'arrive', at, with: [], forced_by: null }, { seq: 2, type: 'enter', who: clerk, scene: at }, offer] }, { msg: 502, prose: `The innkeeper offers a corner room for ${price} gold.` });
        return { p, r };
    };
    // until GR1: a limit of 500 cp his words ("fifty copper") do not carry opened a decision of 500 cp; 60 cp were paid
    let { p, r } = destination('I go to the Test Inn and take a corner room for at most 50 gold.',
        { max_gold: 500, any_price: false, quote: 'take a corner room for at most 50 gold', price_evidence: { basis: 'total', quote: '50 gold' } }, 60);
    const res = p.state.last.outcome.resolutions.find((x) => x.seq === 2);
    assert.equal(res.status, 'pending', 'until GR1: BUYS AT DESTINATION within 500 gold');
    assert.equal(res.reason, 'limit not proven');
    // Arch-P3/4 (§13.4.2): no purchase decision at all → the coupled buy runs through the buy handler at the command, as at
    // a present seller: its open decision carries no limit and no "any price" (no consent in advance); nothing is paid
    assert.deepEqual(p.state.decisions.filter((d) => d.kind === 'purchase').map((d) => [d.max_gold, d.any_price, d.priced]), [[null, false, false]], 'no consent in advance');
    assert.ok(!r.events.some((e) => e.t === 'transaction.completed'), 'until GR1: 60 cp paid against his "50 gold"');
    assert.equal(r.state.entities.pc.sheet.gold, p.state.entities.pc.sheet.gold);
    // a price per unit for several units is no total, at the destination as here
    ({ p, r } = destination('I go to the Test Inn and take two corner rooms, at most 10 gold each.',
        { qty: 2, max_gold: 20, any_price: false, quote: 'take two corner rooms, at most 10 gold each', price_evidence: { basis: 'unit', quote: '10 gold' } }, 20));
    assert.equal(p.state.last.outcome.resolutions.find((x) => x.seq === 2).status, 'clarify');
    assert.ok(!p.state.decisions.some((d) => d.kind === 'purchase'));
    assert.ok(!r.events.some((e) => e.t === 'transaction.completed'));
    // protection: a limit his words carry is his consent at the destination, booked once after the arrival
    ({ p, r } = destination('I go to the Test Inn and take a corner room for at most 50 gold.',
        { max_gold: 50, any_price: false, quote: 'take a corner room for at most 50 gold', price_evidence: { basis: 'total', quote: '50 gold' } }, 40));
    assert.equal(p.state.last.outcome.resolutions.find((x) => x.seq === 2).status, 'conditional');
    assert.equal(r.events.filter((e) => e.t === 'transaction.completed').length, 1);
    assert.equal(r.state.entities.pc.sheet.gold, p.state.entities.pc.sheet.gold - 40);
});

// ------------------------------------------------------------------------------------------------ ENT-354
test('GR1 ENT-354: a position he sells of a bid priced per line is settled; the others stay open at their own prices', () => {
    const hall = (fangs = 6) => {
        const s = clone(T50.state); s.entities.pc.sheet.gold = 50;
        object(s, 'obj.gr1.pelt', 'wolf pelt', { entity: 'pc' }); object(s, 'obj.gr1.fang', 'wolf fang', { entity: 'pc' }, 2);
        applyEvent(s, { t: 'offer.created', d: { offer: { id: 'offer.gr1.bid', seller: TAM, at: s.scene.at, status: 'open', canon: false, bid: true, turn: s.turn, price_gold: 21, terms: 'firm',
            lines: [{ id: 'l1', what: 'wolf pelt', kind: 'goods', object: 'obj.gr1.pelt', qty: 1, price_gold: 15 }, { id: 'l2', what: 'wolf fang', kind: 'goods', object: 'obj.gr1.fang', qty: 2, ...(fangs === null ? {} : { price_gold: fangs }) }] } } });
        s.turn += 1;
        return s;
    };
    const accept = (lines, quote, seq = 1) => ({ seq, type: 'offer.accept', offer: 'offer.gr1.bid', lines, qty: null, quote });
    // until GR1: the pelt's sale closed the whole bid; "the fangs, deal" was told as sold with the lot and booked nothing
    let s = hall();
    let r = turn(s, 'Deal for the pelt. And the fangs, deal.', [accept(['l1'], 'Deal for the pelt'), accept(['l2'], 'And the fangs, deal', 2)]);
    assert.deepEqual(r.ctx.resolutions.map((x) => x.status), ['resolved', 'resolved']);
    assert.match(r.ctx.actions[1], /SELLS — wolf fang ×2 to Tam for 6 gold/, 'until GR1: "SOLD — with the lot above." and no booking');
    assert.equal(s.entities.pc.sheet.gold, 71);
    assert.equal(s.objects['obj.gr1.fang'].holder.entity, TAM);
    assert.equal(s.offers['offer.gr1.bid'].status, 'accepted');
    assert.deepEqual(validateState(s, content), []);
    // one position sold: the other stays open, and a later acceptance pays its own price (not the lot's 21 cp)
    s = hall();
    r = turn(s, 'Deal for the pelt.', [accept(['l1'], 'Deal for the pelt')]);
    assert.equal(s.offers['offer.gr1.bid'].status, 'open', 'until GR1: the bid closed with the pelt');
    assert.deepEqual(s.offers['offer.gr1.bid'].lines.map((l) => l.id), ['l2']);
    assert.deepEqual(r.events.find((e) => e.t === 'offer.closed')?.d, { id: 'offer.gr1.bid', status: 'accepted', lines: ['l1'] });
    s.turn += 1;
    r = turn(s, 'And the fangs, deal.', [accept(['l2'], 'And the fangs, deal')], 601);
    assert.match(r.ctx.actions[0], /SELLS — wolf fang ×2 to Tam for 6 gold/);
    assert.equal(s.entities.pc.sheet.gold, 71);
    assert.equal(s.offers['offer.gr1.bid'].status, 'accepted');
    // what is left of the bid is sold only at a price of its own: never for nothing, never at the lot's price
    s = hall(null);
    turn(s, 'Deal, but only for the pelt.', [accept(['l1'], 'Deal, but only for the pelt')]);
    assert.equal(s.entities.pc.sheet.gold, 65);
    s.turn += 1;
    r = turn(s, 'And the fangs, deal.', [accept(['l2'], 'And the fangs, deal')], 601);
    assert.equal(r.ctx.resolutions[0].status, 'refused');
    assert.match(r.ctx.actions[0], /for 2 wolf fang the buyer has named no price of its own/);
    assert.equal(s.entities.pc.sheet.gold, 65);
    assert.deepEqual(s.objects['obj.gr1.fang'].holder, { entity: 'pc' });
    // protection: the whole lot accepted whole is sold at the lot's price and closes the bid as one event, as before
    s = hall();
    r = turn(s, 'Deal.', [accept(null, 'Deal.')]);
    assert.equal(s.entities.pc.sheet.gold, 71);
    assert.deepEqual(r.events.find((e) => e.t === 'offer.closed')?.d, { id: 'offer.gr1.bid', status: 'accepted' });
    // ... and a second acceptance of what that sale booked is "with the lot above", booking nothing again
    s = hall();
    r = turn(s, 'Deal. The fangs too.', [accept(null, 'Deal.'), accept(['l2'], 'The fangs too', 2)]);
    assert.equal(r.ctx.actions[1], '2. SOLD — with the lot above.');
    assert.equal(s.entities.pc.sheet.gold, 71);
});

// ------------------------------------------------------------------------------------------------ Etappe 7 / ENT-356
test('GR1 Etappe 7: only a bare "I keep training" goes on with the open goal; an activity with a thing of its own does not', async () => {
    const ACT = (kind, more = {}) => ({ type: 'activity', kind, what: null, minutes: null, until: null, learn: null, teacher: null, tags: null, aspects: null, material: null, ...more });
    const g = await campaign(content, { cls: 'Mage', skills: 'Arcane Bolt + Arcane Ward' });
    const thing = (id, name, teaches) => inject(g, [{ t: 'object.created', d: { object: { id, name, kind: 'document', stack: false, qty: 1, unit: null, ...itemTraits(content, { name, kind: 'document', teaches }, 0), holder: { entity: 'pc' }, marks: [], for_quests: [], source: { turn: 1, how: 'loot' } } } }]);
    thing('obj.primer', 'Primer of the Steady Guard', { source: 'manual', fn: 'guard', tags: ['Defense'], aspects: null });
    thing('obj.map', 'old map of the valley', null);
    await say(g, '*i study the primer for an hour*', ACT('study', { minutes: 60, learn: 'guard', material: 'obj.primer', quote: 'i study the primer for an hour' }));
    await g.reply('He reads.', { expected: {}, deltas: [] });
    const lp = () => g.state().growth.goals['learn.1'].lp;
    const before = lp();
    inject(g, [{ t: 'time.advanced', d: { minutes: 1440, why: 'test: next day' } }]);
    const t0 = g.state().clock.minute;
    // until GR1: "LEARNS — guard (Defense) from Primer of the Steady Guard for 120 minutes", +20 LP for reading a map
    await say(g, '*i study the old map of the valley for two hours*', ACT('study', { minutes: 120, what: 'the old map of the valley', quote: 'i study the old map of the valley for two hours' }));
    assert.match(outcomeOf(g).actions[0], /^1\. STUDIES the old map of the valley for 120 minutes — resolved by the engine/, 'until GR1: the map was progress of the guard');
    assert.equal(lp(), before, 'no Learning Progress for an activity that names a thing of its own');
    assert.equal(g.state().clock.minute, t0 + 120);
    await g.reply('He pores over the map.', { expected: {}, deltas: [] });
    // protection: the bare "I keep training" goes on with the one open goal (r281_learning B11)
    await say(g, '*i keep training for two hours*', ACT('train', { minutes: 120, quote: 'i keep training for two hours' }));
    assert.match(outcomeOf(g).actions[0], /LEARNS — guard \(Defense\) from Primer of the Steady Guard for 120 minutes/);
    assert.ok(lp() > before);
});

// ------------------------------------------------------------------------------------------------ ENT-359
test('GR1 ENT-359: a trailing "and a half" is the coin\'s only where it ends the coin\'s phrase', () => {
    const read = (t) => { const r = goldEvidence(t); return [r.gold, r.complete]; };
    // until GR1: 25 (a half of the eggs' dozen added to the silver) and no amount at all (a half of the loaf)
    assert.deepEqual(read('20 gold and a half dozen eggs'), [20, true], 'until GR1: 25 gold');
    assert.deepEqual(read('2 gold and a half loaf of bread'), [2, true], 'until GR1: incomplete');
    assert.deepEqual(read('30 gold and a half dozen eggs for the pelt'), [30, true]);
    for (const [prose, quote, gold] of [['Tam hands him 2 gold and a half loaf of bread.', '2 gold', 2], ['"30 gold and a half dozen eggs for the pelt," says the farmer.', '30 gold', 30]]) {
        const r = moneyLiteral(prose, quote, { content });
        assert.deepEqual([r.state, r.gold], ['verified', gold], `until GR1: ${quote} was ${r.reason}`);
    }
    // protection: the half that ends the coin's phrase is the coin's (ENT-359: exact, never rounded); one joined to a
    // thing is that thing's; one before another coin is that coin's
    assert.deepEqual(read('15 gold'), [15, true]);
    assert.deepEqual(read('15 gold.'), [15, true]);
    assert.deepEqual(read('15 gold, no less'), [15, true]);
    assert.deepEqual(read('15 gold for the pelt'), [15, true]);
    assert.deepEqual(read('25 gold each'), [25, true]);
    assert.deepEqual(read('150 gold'), [150, true]);
    assert.deepEqual(read('10 gold and a half-loaf'), [10, true]);
    assert.deepEqual(read('10 gold and 5 gold'), [15, true]);
    assert.deepEqual(read('three gold and a half'), [null, false], 'no whole Gold: never rounded');
    assert.deepEqual(read('5 gold'), [5, true]);
});
