import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { loadProductContent } from '../helpers.js';
import { applyEvent } from '../../src/state.js';
import { resolveCommandsLegacy as resolveCommands } from './finance_legacy.js'; // Build .142: pre-cmd-1.8 scripted commands
import { applyWorldLegacy as applyWorld } from './finance_legacy.js'; // Build .142: pre-delta-1.13 scripted answers
import { planContext, parsePlan, withContentSkills } from '../../src/v4/planner.js';

import { buildCatalog } from '../../src/v4/catalog.js';
import { campaign, inject, say, lastUser } from './patch8_lib.js';
import { prepareGenerationAsync, processReplyAny, runExtraction } from '../../src/v4/runtime.js';
import { foldChat } from '../../src/host.js';
import { payAllCards } from './pay_card.js'; // Build .144 (S1): a tip is a card his #pay pays
import { tradeCommandsOf } from '../../tools/replay/contract_s3.mjs'; // Handel Stufe 3: scripted cmd-1.x plans in cmd-2.0
const content = await loadProductContent();
const vocab = JSON.parse(fs.readFileSync(new URL('../../content/commands.json', import.meta.url)));
const f = JSON.parse(fs.readFileSync(new URL('./fixtures/run15_trade.json', import.meta.url)));
const clone = structuredClone;
const commands = (s, cs, msg = 193) => {
    const state = clone(s), events = [];
    const ctx = resolveCommands(state, content, cs, e => { events.push(e); applyEvent(state, e); }, { c: true, msg });
    return { state, events, ctx };
};
const gold = r => r.state.entities.pc.sheet.gold;
const coins = r => r.events.filter(e => e.t === 'coin.changed');
const purchase = f.cases.duplicate.commands[0];
const pay = f.cases.duplicate.commands[2];
const simple = () => [
    { ...purchase, quote: "I'll take the 80 gold pair." },
    { ...pay, seq: 2, quote: 'I hand over the coins for the pair.' },
];
function world(name, answer = f.cases[name].answer, prose = f.cases[name].text) {
    const c = f.cases[name]; return applyWorld(clone(c.state), content, clone(answer), { msg: c.i, prose });
}
function bidAnswer(said, price_gold, qty = 4) {
    const a = clone(f.cases.price.answer); a.deltas = [{ ...a.deltas[0], said, price_gold, lines: [{ ...a.deltas[0].lines[0], qty }] }]; return a;
}
function plan(s, text, cs) {
    return parsePlan(JSON.stringify({ commands: tradeCommandsOf(cs, s, content) }), vocab, withContentSkills(planContext(s, content, buildCatalog(s, content, { c: true })), content, s), text);
}

// Handel Stufe 3: Test "Run15 T97 original: a requested discount is not unconditional consent to the old price" entfernt – Rabattwunsch ohne Goldzahl ('sixpence off') war Wortleser; Stufe 3 bucht den gezeigten Preis (dokumentierte Einschränkung)
test('one purchase and its explicit payment debit exactly once', () => {
    const r = commands(f.cases.duplicate.state, simple());
    assert.equal(gold(r), 534); assert.equal(coins(r).length, 1);
    assert.equal(r.events.filter(e => e.t === 'object.created').length, 1);
});
test('payment before acceptance of the same selected line is also one purchase', () => {
    const [a, p] = simple(), r = commands(f.cases.duplicate.state, [{ ...p, seq: 1 }, { ...a, seq: 2 }]);
    assert.equal(gold(r), 534); assert.equal(coins(r).length, 1);
    assert.equal(r.events.filter(e => e.t === 'object.created').length, 1);
});
test('two genuinely independent purchases of equal price from one seller both book', () => {
    const s = clone(f.cases.duplicate.state), o = clone(s.offers[purchase.offer]);
    o.id = 'offer.other'; o.lines = [{ ...o.lines[0], what: 'iron sword' }]; s.offers[o.id] = o;
    const r = commands(s, [simple()[0], { seq: 2, type: 'offer.accept', offer: o.id, quote: "I'll also buy the iron sword." }]);
    assert.equal(gold(r), 454); assert.equal(coins(r).length, 2);
});
test('an explicit tip of the same amount beside the purchase never pays the purchase twice', () => {
    // Handel Stufe 3: a pay of the booked trade's sum to the same person in the same message is that trade's coin (the
    // engine's double-booking guard); the old reading of "tip" in its purpose is gone. He gives a tip in a later message
    const r = commands(f.cases.duplicate.state, [simple()[0], { ...pay, seq: 2, for: 'a tip for your help', quote: 'I also give you 80 gold as a tip.' }]);
    assert.equal(gold(r), 534); assert.equal(coins(r).length, 1);
    assert.match(r.ctx.actions.at(-1), /the coin of the trade above already pays this/);
});
test('insufficient funds never create goods or a second payment', () => {
    const s = clone(f.cases.duplicate.state); s.entities.pc.sheet.gold = 70;
    const r = commands(s, simple()); assert.equal(gold(r), 70); assert.equal(coins(r).length, 0);
});
test('Run15 T29 original: explicit Hessel consent cannot sell the plates to Doss', () => {
    // Handel Stufe 3: the planner names the other side (with, a present id) and his own counter-sum as limit; the engine
    // refuses another person (Z1) and tags a sum that is not Doss's bid (Z6). The old reading of names in his words is gone
    const c = f.cases.wrongParty;
    const T = { seq: 1, type: 'trade', line: 'offer.t52.6', what: null, side: 'sell', qty: null, alt: [], quote: c.commands[0].quote };
    for (const cmd of [{ ...T, with: null, limit: 12 }, { ...T, with: 'npc.hessel', limit: null }]) {
        const r = commands(c.state, [cmd], c.i);
        assert.equal(coins(r).length, 0, JSON.stringify(cmd));
        assert.equal(r.state.objects['obj.loot.crystal_beetle.chitin.f'].holder.entity, 'pc');
    }
});
test('acceptance constraints reject a different counterparty or total before booking', () => {
    // Handel Stufe 3: the other side is the planner's with (here someone not present), the total his limit
    for (const more of [{ type: 'trade', line: 'offer.t52.6', with: 'npc.hessel', what: null, side: 'sell', qty: null, alt: [], limit: null }, { agreed_gold: 120 }]) {
        const c = f.cases.wrongParty, r = commands(c.state, [{ ...c.commands[0], ...more }]);
        assert.equal(coins(r).length, 0);
    }
});
test('an unqualified Deal still accepts the one valid local offer', () => {
    const c = f.cases.wrongParty, r = commands(c.state, [{ ...c.commands[0], quote: 'Deal.' }]);
    assert.equal(coins(r).length, 1); assert.equal(gold(r), 186);
});
// Handel Stufe 3: Test "planner repair receives an explicit mismatch, not another merchant substituted silently" entfernt – Planner-Prüfung des Gegenübers entfällt; Z1 der Engine (Run15 T29, acceptance constraints)
// Handel Stufe 3: Test "party evidence must be copied from the player message" entfernt – Planner-Prüfung von party_words entfällt (cmd-2.0: with als ID, Engine Z1)
// Build .144 (S2): "a copper a plate at most" for four plates names no total: no bid is stored (neither 4 nor 1), and
// the engine asks for the total instead of multiplying the rate
test('Run15 T26 original (.144): a price per plate for four plates is no bid; the total is asked for', () => {
    const r = world('price');
    assert.equal(Object.values(r.state.offers).some(o => o.id === 'offer.t52.6'), false);
    assert.ok(r.system.some((x) => /^PRICE OPEN — .* for 4 /.test(x)), r.system.join('\n'));
});
test('a lot price is not multiplied by its quantity', () => {
    const said = 'Four plates for 1 gold, the whole lot.';
    const r = world('price', bidAnswer(said, 1), said);
    assert.equal(r.state.offers['offer.t52.6'].price_gold, 1);
});
test('one explicit total wins over the separate per-piece prices it totals', () => {
    const said = 'Two at 40 gold each, two at 20 gold each. 120 gold the lot.';
    const r = world('price', bidAnswer(said, 120), said);
    assert.equal(r.state.offers['offer.t52.6'].price_gold, 120);
});
test('a price range does not become a fixed offer at its first number', () => {
    const said = '1 gold or two per plate.';
    const r = world('price', bidAnswer(said, 4), said);
    assert.ok(!r.state.offers['offer.t52.6']);
});
test('different unit prices without a total are not added as a lot price', () => {
    const said = '20 gold each for the first plates, 30 gold each for the others.';
    const r = world('price', bidAnswer(said, 50), said);
    assert.ok(!r.state.offers['offer.t52.6']);
});
test('Run15 T17 original: third-party advice creates neither a Guild lodging offer nor a Guild chitin bid', () => {
    const r = world('advice'); assert.equal(r.events.filter(e => e.t === 'offer.created').length, 0);
    assert.ok(r.events.some(e => e.t === 'fact.asserted' || e.t === 'place.created'));
});
test('Run15 T18 original: advice about Old Fen does not create a Marta healing offer', () => {
    const r = world('fen'); assert.equal(r.events.filter(e => e.t === 'offer.created').length, 0);
});
test('a present seller can offer their own service, or explicitly book it for the player', () => {
    const s = clone(f.cases.advice.state), seller = 'npc.npcguild_keeper_glassmere';
    for (const [what, said] of [['a meal here', 'I can serve you a meal for 3 gold.'], ['a bed at the Drowned Ox', 'I can book you a bed at the Drowned Ox for 3 gold.']]) {
        const a = { scene: s.scene.at, expected: {}, deltas: [{ seq: 1, type: 'offer', seller, lines: [{ what, kind: 'service', service: what.includes('bed') ? 'lodging' : 'meal', qty: 1, price_gold: 3, said }] }] };
        const r = applyWorld(s, content, a, { msg: 34, prose: said }); assert.equal(r.events.filter(e => e.t === 'offer.created').length, 1);
    }
});
test('Run15 T94 original: appraisal and requested payment cannot give the plate away for free', () => {
    const c = f.cases.sale, r = commands(c.state, c.commands, c.i);
    // Handel Stufe 3: the recorded answer accepts the smith's shown bid (80 gold); the handover is part of that trade, so
    // the plate leaves only with its coin, never for free
    const moved = r.state.objects['obj.loot.bog_strider.chitin.f'].holder.entity !== 'pc';
    assert.deepEqual(coins(r).map((e) => e.d.delta), moved ? [80] : []);
});
test('an explicit accepted sale and its handover use one bookSale', () => {
    const c = f.cases.sale, cs = clone(c.commands);
    cs[0].quote = 'Deal, I hand over the plate for 80 gold.';
    cs[1].quote = 'Deal, I hand over the plate for 80 gold.';
    const r = commands(c.state, cs, c.i);
    assert.equal(r.state.objects['obj.loot.bog_strider.chitin.f'].holder.entity, 'npc.npcsmith_ironmonger');
    assert.equal(coins(r).length, 1); assert.equal(coins(r)[0].d.delta, 80);
});
test('an explicit free gift remains a gift even with a matching buyer bid open', () => {
    const c = f.cases.sale, r = commands(c.state, [{ ...c.commands[0], quote: 'Keep the plate as a gift. No payment.' }], c.i);
    assert.equal(r.state.objects['obj.loot.bog_strider.chitin.f'].holder.entity, 'npc.npcsmith_ironmonger');
    assert.equal(coins(r).length, 0);
});
test('a successful purchase survives event replay and JSON reload without another debit', () => {
    const s = clone(f.cases.duplicate.state), r = commands(s, simple()), replay = clone(s);
    for (const e of JSON.parse(JSON.stringify(r.events))) applyEvent(replay, e);
    assert.deepEqual(JSON.parse(JSON.stringify(replay)), JSON.parse(JSON.stringify(r.state)));
    assert.deepEqual(commands(s, simple()).events, r.events, 'alternate reply recomputes from the same pre-turn state');
});
test('Ruleset 1 keeps its historical independent payment interpretation', () => {
    // Handel Stufe 3: the purchase is a trade (cmd-2.0); a pay beside it without coin in his words is that trade's coin
    // Build .142 (§5.1/§5.2): ruleset 1 still never routes a pay into a purchase – but a pay whose words carry no coin
    // ("I hand over the coins for the pair") is no longer paid a second time beside the purchase (.141: 454, the pair's
    // 80 cp twice); it is a concrete proposal he can confirm. With the coin in his words it is the independent payment.
    const s = clone(f.cases.duplicate.state); s.meta.ruleset = 1;
    const r = commands(s, simple());
    assert.equal(gold(r), 534);
    assert.deepEqual(r.ctx.resolutions.map(x => [x.type, x.status]), [['trade', 'resolved'], ['pay', 'resolved']]);
    assert.equal(r.events.some(e => e.t === 'decision.opened' && e.d.decision.kind === 'payment'), false);
    const said = commands(s, [simple()[0], { ...pay, seq: 2, quote: 'I hand over 80 gold for the pair.' }]);
    assert.equal(gold(said), 534); assert.equal(payAllCards(said.state, content).length, 0);
});

test('ordinary polite acceptance is not mistaken for a named counterparty', () => {
    const c = f.cases.wrongParty, r = commands(c.state, [{ ...c.commands[0], quote: 'Deal, please.' }]);
    assert.equal(coins(r).length, 1);
});
test('buy plus pay uses the same offer and retains its spending limit', () => {
    const c = { seq: 1, type: 'buy', what: 'lacquered strider-plate shin-guards', from: pay.to, max_gold: 80, quote: "I'll buy the lacquered strider-plate shin-guards." };
    let r = commands(f.cases.duplicate.state, [c, simple()[1]]); assert.equal(gold(r), 534); assert.equal(coins(r).length, 1);
    r = commands(f.cases.duplicate.state, [{ ...c, max_gold: 70 }, simple()[1]]); assert.equal(gold(r), 614); assert.equal(coins(r).length, 0);
});
test('an ambiguous additional payment is not charged after two legitimate purchases', () => {
    const s = clone(f.cases.duplicate.state), o = clone(s.offers[purchase.offer]); o.id = 'offer.other'; s.offers[o.id] = o;
    const r = commands(s, [simple()[0], { ...simple()[0], seq: 2, offer: o.id }, { ...pay, seq: 3, for: null }]);
    assert.equal(coins(r).length, 2); assert.equal(gold(r), 454);
});
test('a sale minimum is enforced even when an open bid matches its object', () => {
    const c = f.cases.sale, r = commands(c.state, [{ seq: 1, type: 'sell', object: c.commands[0].object, to: c.commands[0].to, min_gold: 120, quote: 'I sell it only for 120 gold.' }]);
    assert.equal(coins(r).length, 0); assert.equal(r.state.objects[c.commands[0].object].holder.entity, 'pc');
});
test('a commercial GIVE without a second acceptance command also preserves custody', () => {
    const c = f.cases.sale, r = commands(c.state, [{ ...c.commands[0], quote: 'I hand it over; check it and pay me what it is worth.' }]);
    assert.equal(r.state.objects[c.commands[0].object].holder.entity, 'pc'); assert.equal(coins(r).length, 0);
});
test('a plate unit rate cannot price an additional, different item in the same bid', () => {
    const a = bidAnswer('1 gold a plate.', 4); a.deltas[0].lines.push({ object: 'obj.guild_plate', qty: 1 });
    const r = world('price', a, '1 gold a plate.'); assert.ok(!r.state.offers['offer.t52.6']);
});
test('ordinary narrative third-person offers still work', () => {
    const said = 'He will pay 4 gold for the lot.';
    const r = world('price', bidAnswer(said, 4), `Doss considers the plates. ${said}`);
    assert.equal(r.state.offers['offer.t52.6'].price_gold, 4);
});
test('a tip identified in its quote never pays the purchase a second time', () => {
    // Handel Stufe 3: the same sum to the same person beside the booked trade is its coin (no word reading of "tip")
    for (const quote of ['And I give you 80 gold as a tip.', 'And 80 gold as a tip for you.']) {
        const r = commands(f.cases.duplicate.state, [simple()[0], { ...pay, seq: 2, for: null, quote }]);
        assert.equal(gold(r), 534, quote); assert.equal(coins(r).length, 1, quote);
    }
});
test('a partial lot purchase and its payment buy exactly the selected units', () => {
    const s = clone(f.cases.duplicate.state), o = s.offers[purchase.offer];
    o.lines = [{ ...o.lines[0], what: 'water flasks', qty: 3, price_gold: 9 }];
    const r = commands(s, [{ ...simple()[0], qty: 2, quote: 'Two of the water flasks, please.' },
        { ...pay, seq: 2, amount_gold: 6, for: 'two water flasks', quote: 'I hand over the 6 gold for the flasks.' }]);
    assert.equal(gold(r), 608); assert.equal(coins(r).length, 1);
    assert.equal(r.events.find(e => e.t === 'object.created').d.object.qty, 2);
});
test('known correct party and exact total evidence validate and book', () => {
    const c = f.cases.wrongParty, text = 'Deal, Doss. 1 gold for the lot.';
    const cs = [{ ...c.commands[0], quote: text, party_words: 'Doss', agreed_gold: 1 }];
    assert.ok(plan(c.state, text, cs).commands); assert.equal(coins(commands(c.state, cs)).length, 1);
});
// Handel Stufe 3: Test "a different explicit price is returned to planner repair" entfernt – Planner-Preisprüfung entfällt (cmd-2.0 ohne Preis); Z6 der Engine
// Handel Stufe 3: Test "a role description mentioning another trader is no identity alias" entfernt – Namenslesung aus Worten/Beschreibungen entfällt; Gegenüber ist die ID des Planners (with)
test('a three-for-nine offer keeps its lot price and its quantity', () => {
    const c = f.cases.advice, seller = 'npc.npcguild_keeper_glassmere', said = 'Three water flasks for 9 gold.';
    const a = { scene: c.state.scene.at, expected: {}, deltas: [{ seq: 1, type: 'offer', seller, lines: [{ what: 'water flasks', kind: 'goods', qty: 3, price_gold: 9, said }] }] };
    const r = applyWorld(c.state, content, a, { msg: c.i, prose: said });
    const o = r.events.find(e => e.t === 'offer.created').d.offer;
    assert.equal(o.lines[0].qty, 3); assert.equal(o.lines[0].price_gold, 9);
});
test('product host caches the purchase; reload and an alternative reply do not repeat its debit', async () => {
    const g = await campaign(content), s = g.state(), seller = clone(f.cases.duplicate.state.entities[pay.to]);
    seller.at = s.scene.at;
    const offer = clone(f.cases.duplicate.state.offers[purchase.offer]); offer.at = s.scene.at;
    // .281 T6 (ENT-367): the fold checks a booked purse against the purse before plus its change; the fixture's purse of
    // 614 cp is stated with the change that leads there from the new campaign's actual purse (not a fixed +584)
    inject(g, [{ t: 'entity.created', d: { entity: seller } }, { t: 'scene.entered', d: { id: seller.id } },
        { t: 'coin.changed', d: { id: 'pc', value: 614, delta: 614 - s.entities.pc.sheet.gold } }, { t: 'offer.created', d: { offer } }]);
    const text = "I'll take the 80 gold pair. I hand over the coins for the pair.";
    await say(g, text, ...simple());
    const before = JSON.stringify(lastUser(g));
    assert.equal(g.state().entities.pc.sheet.gold, 534);
    assert.equal(lastUser(g).events.filter(e => e.t === 'coin.changed').length, 1);
    await prepareGenerationAsync(g.chat, content, { type: 'normal', settings: { planner: true }, llm: async () => { throw Error('cached turn must not call provider'); } });
    assert.equal(JSON.stringify(lastUser(g)), before);
    const reload = JSON.parse(JSON.stringify(g.chat)); assert.deepEqual(foldChat(reload).state, g.state());
    await g.reply('Mara takes the coins and gives him the pair.', { expected: {}, deltas: [] });
    const id = g.chat.length - 1;
    const msg = g.chat[id], old = clone(msg.extra), oldText = msg.mes;
    msg.mes = 'Mara hands him his purchase.'; msg.swipes = [oldText, msg.mes]; msg.swipe_id = 1;
    msg.swipe_info = [{ extra: old }, { extra: clone(old) }];
    const p = processReplyAny(g.chat, id, content, {});
    if (p.extract) await runExtraction(g.chat, id, content, g.llm);
    assert.equal(g.state().entities.pc.sheet.gold, 534);
    msg.mes = oldText; msg.swipe_id = 0; msg.extra = clone(old);
    assert.equal(g.state().entities.pc.sheet.gold, 534);
});
test('a linked payment cannot bypass a failed prerequisite of the purchase', () => {
    const [a, p] = simple();
    const r = commands(f.cases.duplicate.state, [{ seq: 1, type: 'take', object: 'obj.missing', quote: 'I take the missing item first.' },
        { ...p, seq: 2 }, { ...a, seq: 3, needs: 1 }]);
    assert.equal(gold(r), 614); assert.equal(coins(r).length, 0);
});
test('payment before lodging acceptance still books the bed for dependent sleep', () => {
    const s = clone(f.cases.duplicate.state), o = s.offers[purchase.offer];
    o.lines = [{ id: 'l1', what: 'a bed', kind: 'service', service: 'lodging', qty: 1, price_gold: 3 }];
    const r = commands(s, [{ ...pay, seq: 1, amount_gold: 3, for: null, quote: 'I pay 3 gold.' },
        { ...purchase, seq: 2, quote: 'I accept the bed.' }, { seq: 3, type: 'activity', kind: 'sleep', what: 'the bed', minutes: 60, until: null, needs: 2, quote: 'Then I sleep in the bed.' }]);
    assert.equal(coins(r).length, 1); assert.equal(r.ctx.resolutions.at(-1).status, 'resolved');
});
test('selling one item cannot accept an unpriced multi-item lot containing another item', () => {
    const c = f.cases.sale, s = clone(c.state), id = 'obj.another';
    s.objects[id] = { id, name: 'venom gland', kind: 'item', qty: 1, holder: { entity: 'pc' } };
    s.offers[c.commands[1].offer].lines.push({ id: 'l2', object: id, what: 'venom gland', qty: 1, price_gold: null });
    const r = commands(s, [{ seq: 1, type: 'sell', object: c.commands[0].object, to: c.commands[0].to, min_gold: null, quote: 'I sell only the chitin plate.' }]);
    assert.equal(coins(r).length, 0); assert.equal(r.state.objects[id].holder.entity, 'pc');
    assert.equal(r.state.objects[c.commands[0].object].holder.entity, 'pc');
});
test('an item named spear tip is not mistaken for an independent gratuity', () => {
    const s = clone(f.cases.duplicate.state); s.offers[purchase.offer].lines[0].what = 'iron spear tip';
    const r = commands(s, [{ ...simple()[0], quote: 'I accept the iron spear tip.' },
        { ...pay, seq: 2, for: 'iron spear tip', quote: 'I hand over the coins for the iron spear tip.' }]);
    assert.equal(coins(r).length, 1); assert.equal(gold(r), 534);
});
test('same payee and amount without a purpose do not authorize an extra payment', () => {
    const r = commands(f.cases.duplicate.state, [simple()[0], { ...pay, seq: 2, for: null, quote: 'And another payment of 80 gold.' }]);
    // Handel Stufe 3: the trade's coin, said again (until .303 a question)
    assert.equal(coins(r).length, 1); assert.match(r.ctx.actions.at(-1), /the coin of the trade above already pays this/);
});
test('an explicit tip before buying is not redirected into the open purchase', () => {
    const s = clone(f.cases.duplicate.state); s.offers[purchase.offer].lines = [s.offers[purchase.offer].lines[0]];
    const r = commands(s, [{ ...pay, seq: 1, for: 'a tip for your help', quote: 'I give you 80 gold as a tip.' }, { ...simple()[0], seq: 2 }]);
    // Handel Stufe 3: the pair is bought once; the same sum to her in the same message is the trade's coin, never a second
    assert.equal(coins(r).length, 1); assert.equal(r.events.filter(e => e.t === 'object.created').length, 1);
    const e = commands(s, [{ ...pay, seq: 1, for: 'a tip for your help', quote: '80 gold as a tip for you.' }, { ...simple()[0], seq: 2 }]);
    assert.equal(coins(e).length, 1); assert.equal(e.events.filter(x => x.t === 'object.created').length, 1);
});
