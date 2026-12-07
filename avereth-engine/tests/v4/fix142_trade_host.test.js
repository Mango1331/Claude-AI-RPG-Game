// Build .142 – finance consolidation, the short trade integration of the acceptance (PATCH_PAYMENT_CONSOLIDATION.md §10
// step 4): played through the product's host path (tests/v4/patch8_lib.js: planner → narrator reply → extractor, each
// record stored on its chat message) up to the stored record, then reloaded by folding the chat. Fresh answers in the
// finance contract (cmd-1.8 / delta-1.13): a clear transaction, a false pay report, a conditional offer, a gift beside a
// sale and the same acceptance twice.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadProductContent } from '../helpers.js';
import { campaign, say, walk, outcomeOf, lastUser, inject } from './patch8_lib.js';
import { foldChat, rec } from '../../src/host.js';
import { validateState } from '../../src/validate.js';

const content = await loadProductContent();
const KEEPER = { seq: 1, type: 'person.new', ref: 'keeper', name: 'Odo', role: 'shopkeeper', desc: ['lean shopkeeper'], present: true, relevant: true, threat: false, at: null, band: 'SHORT' };
const LINE = (what, price_cp, said, more = {}) => ({ what, kind: 'goods', service: null, qty: 1, price_cp, said, effect: null, teaches: null, equipment: false,
    phase: 'firm', condition: null, pricing: { basis: 'total', quote: said, currency_quote: null }, ...more });
const coin = (g) => g.state().entities.pc.sheet.coin_cp;
const ODO = (g) => Object.keys(g.state().entities).find((id) => g.state().entities[id].name === 'Odo');
const statuses = (g) => outcomeOf(g).resolutions.map((r) => [r.type, r.status]);
const open = (g, pred = () => true) => Object.values(g.state().offers).filter((o) => o.status === 'open' && pred(o));
/** Alaric at Odo's shop; the reply offers `lines` (none: no offer). */
async function shop(lines = []) {
    const g = await campaign(content, { cls: 'Mage', skills: 'Arcane Bolt + Arcane Ward' });
    const prose = `He goes in. Odo looks up from the counter. ${lines.map((l) => `"${l.what}, ${l.said}."`).join(' ')}`;
    await walk(g, 'loc.alderwatch', { text: '*i walk into town to the shop*', at: { new: { name: "Odo's Sundries", kind: 'site', parent: 'loc.alderwatch' } },
        deltas: [KEEPER, ...(lines.length ? [{ seq: 2, type: 'offer', seller: 'keeper', lines }] : [])], prose });
    return g;
}
/** The chat reloaded from its stored records: the same state, valid. */
function reloaded(g) {
    const again = foldChat(structuredClone(g.chat)).state;
    assert.deepEqual(again, g.state());
    assert.deepEqual(validateState(again, content), []);
    return again;
}

test('.142 host: a clear purchase is booked at once and stays booked after reload', async () => {
    const g = await shop([LINE('a torch', 2, 'two copper')]);
    const before = coin(g);
    const offer = open(g)[0];
    assert.equal(offer.lines[0].terms, 'firm');
    await say(g, 'I buy the torch for two copper.', { type: 'offer.accept', offer: offer.id, lines: ['l1'], qty: null, party_words: null, agreed_cp: 2, quote: 'I buy the torch for two copper.', price_evidence: { basis: 'total', quote: 'two copper', currency_quote: null } });
    assert.deepEqual(statuses(g), [['offer.accept', 'resolved']]);
    assert.equal(coin(g), before - 2);
    assert.ok(rec(g.chat.findLast((m) => m.is_user)).events.some((e) => e.t === 'transaction.completed' && e.d.cp === 2));
    assert.equal(reloaded(g).entities.pc.sheet.coin_cp, before - 2);
});

test('.142 host: a false pay report beside a goods price moves no coin; the open decision is stored', async () => {
    const g = await shop();
    const before = coin(g);
    await say(g, 'I give Odo my spare rope for five copper.', { type: 'pay', to: ODO(g), amount_cp: 5, for: null, quote: 'I give Odo my spare rope for five copper.', money: { quote: 'five copper', currency_quote: null }, recipient_quote: 'Odo' });
    assert.equal(coin(g), before);
    assert.deepEqual(statuses(g), [['pay', 'pending']]); // Build .144 (S1): a payment card, never a debit
    const r = lastUser(g);
    assert.ok(!r.events.some((e) => e.t === 'coin.changed' || e.t === 'transaction.completed'));
    assert.ok(r.events.some((e) => e.t === 'decision.opened' && e.d.decision.kind === 'payment'));
    assert.equal(reloaded(g).entities.pc.sheet.coin_cp, before);
});

test('.142 host: a conditional offer is stored but cannot be bought; a later firm offer can', async () => {
    const g = await shop([LINE('a lantern', 8, 'eight copper, once my apprentice finds one', { phase: 'conditional', condition: 'the apprentice finds one', pricing: { basis: 'total', quote: 'eight copper', currency_quote: null } })]);
    const before = coin(g);
    const offer = open(g)[0];
    assert.equal(offer.lines[0].terms, 'conditional');
    // not a buyable position in the planner's catalog (§6.1): his "I buy the lantern" is a purchase wish, nothing is paid
    await say(g, 'I buy the lantern.', { type: 'buy', what: 'a lantern', from: ODO(g), qty: null, max_cp: null, any_price: false, quote: 'I buy the lantern.', price_evidence: null });
    assert.deepEqual(statuses(g), [['buy', 'refused']]);
    assert.match(outcomeOf(g).actions[0], /NOT AGREED — a lantern: the price is conditional \(the apprentice finds one\)/);
    assert.equal(coin(g), before);
    await g.reply('Odo shrugs.', { expected: {}, deltas: [] });
    await g.reply('The apprentice comes back with a lantern. "Eight copper," Odo says.', { expected: {}, deltas: [{ seq: 1, type: 'offer', seller: ODO(g), lines: [LINE('a lantern', 8, 'Eight copper')] }] });
    const firm = open(g, (o) => o.lines.some((l) => l.terms === 'firm'))[0];
    await say(g, 'I buy the lantern.', { type: 'offer.accept', offer: firm.id, lines: ['l1'], qty: null, party_words: null, agreed_cp: null, quote: 'I buy the lantern.', price_evidence: null });
    assert.equal(coin(g), before - 8);
    reloaded(g);
});

test('.142 host: a sale through its bid pays once; a thanks beside it pays, the narrated proceeds do not; the same acceptance twice sells once', async () => {
    const g = await shop();
    // a wolf pelt of his (the precondition, as an engine event at the end of the last record)
    inject(g, [{ t: 'object.created', d: { object: { id: 'obj.test.pelt', name: 'wolf pelt', kind: 'resource', stack: false, qty: 1, unit: null, holder: { entity: 'pc' }, marks: [], for_quests: [], source: { how: 'test' } } } }]);
    const item = 'obj.test.pelt';
    const before = coin(g);
    await g.reply('Odo turns it over. "Six copper for it," he says.', { expected: {}, deltas: [{ seq: 1, type: 'bid', buyer: ODO(g), lines: [{ object: item, qty: 1 }], price_cp: 6, said: 'Six copper for it',
        phase: 'firm', condition: null, pricing: { basis: 'total', quote: 'Six copper', currency_quote: null } }] });
    const bid = open(g, (o) => o.bid)[0];
    assert.ok(bid, 'the bid is stored');
    assert.equal(bid.terms, 'firm');
    await say(g, 'Done, I sell it to you for six copper.', { type: 'offer.accept', offer: bid.id, lines: null, qty: null, party_words: null, agreed_cp: 6, quote: 'Done, I sell it to you for six copper.', price_evidence: { basis: 'total', quote: 'six copper', currency_quote: null } });
    assert.equal(coin(g), before + 6);
    // the reply tells the coin counted out (the proceeds) and a separate copper as thanks
    await g.reply('Odo counts six copper onto the counter, then slides one more across. "And a copper for the good condition."', { expected: {}, deltas: [
        { seq: 1, type: 'coin.gift', from: ODO(g), cp: 6, why: 'payment for the item', said: 'Odo counts six copper onto the counter', repeat_of: null, phase: 'transferred', relation: 'trade_settlement', money: { quote: 'six copper', currency_quote: null } },
        { seq: 2, type: 'coin.gift', from: ODO(g), cp: 1, why: 'thanks for the good condition', said: 'And a copper for the good condition', repeat_of: null, phase: 'transferred', relation: 'independent', money: { quote: 'a copper', currency_quote: null } },
    ] });
    assert.equal(coin(g), before + 7, 'the sale once, the thanks once');
    await say(g, 'Done, I sell it to you for six copper.', { type: 'offer.accept', offer: bid.id, lines: null, qty: null, party_words: null, agreed_cp: 6, quote: 'Done, I sell it to you for six copper.', price_evidence: { basis: 'total', quote: 'six copper', currency_quote: null } });
    assert.equal(coin(g), before + 7, 'the same acceptance again sells nothing');
    assert.equal(reloaded(g).entities.pc.sheet.coin_cp, before + 7);
});

test('The requested article at the same counter is a different offer, even when both lines are l1', async () => {
    const g = await shop([LINE('bread to go with the ale', 1, 'one copper')]);
    const bread = open(g)[0], before = coin(g);
    const cup = {id:'offer.test.cup', seller:ODO(g), at:g.state().scene.at, turn:g.state().turn, status:'open',
        lines:[{id:'l1', what:'cup of dark ale', kind:'goods', qty:1, price_cp:1, terms:'conditional', condition:'if you stay'}]};
    inject(g, [{t:'offer.created', d:{offer:cup}}]);
    const accept = (quote, offer) => say(g, quote, {type:'offer.accept', offer:offer.id, lines:['l1'], qty:null,
        party_words:null, agreed_cp:null, price_evidence:null, quote});
    await accept('I buy a cup of that ale.', bread);
    assert.equal(coin(g), before);
    assert.equal(g.state().offers[bread.id].status, 'open');
    assert.equal(g.state().offers[cup.id].status, 'open');
    assert.equal(Object.values(g.state().objects).filter(o => o.name === 'bread to go with the ale' && o.holder?.entity === 'pc').length, 0);
    await accept('I buy the bread.', bread);
    assert.equal(coin(g), before - 1);
    reloaded(g);
});

test('A confirmed payment closes only its own contemporaneous plain service quote', async () => {
    const {nativePay} = await import('../../src/v4/native_pay.js');
    const {applyEvent} = await import('../../src/state.js');
    const g = await shop(), base = g.state(), seller = ODO(g), at = base.scene.at, turn = base.turn;
    base.places[at].name += ' on the Aldwater';
    const card = {id:'dec.pay.test', kind:'payment', route:'free', state:'needs_confirmation', seller, at, turn, amount_cp:2, what:'the return crossing', source:{message:49,seq:1,input_hash:'consent'}};
    const service = {id:'l1', what:'return crossing of the Aldwater', kind:'service', service:'other', qty:1, price_cp:2, terms:'firm', evidence:{source_reference:{message:50}}};
    const quote = {id:'offer.ferry.test', seller, at, turn, status:'open', lines:[service]};
    const run = (offers) => {
        const s = structuredClone(base);
        applyEvent(s,{t:'decision.opened',d:{decision:card}});
        for (const offer of offers) applyEvent(s,{t:'offer.created',d:{offer}});
        const pay = nativePay(s, content, '#pay dec.pay.test');
        assert.equal(pay.paid,true);
        for (const e of pay.events) applyEvent(s,e);
        assert.equal(s.entities.pc.sheet.coin_cp,base.entities.pc.sheet.coin_cp-2);
        assert.equal(nativePay(s,content,'#pay dec.pay.test').paid,false);
        return s.offers[quote.id].status;
    };
    assert.equal(run([quote]), 'accepted');
    for (const variation of [{at:'loc.other'},{seller:'npc.someone'},{turn:turn-1},{gate:at},
            ...[{kind:'goods'},{service:'lodging'},{qty:2},{price_cp:3},{what:'outbound crossing'},{terms:'conditional'},{effect:'heal'},{evidence:null},{evidence:{source_reference:{message:48}}}]
                .map(line=>({lines:[{...service,...line}]}))]) {
        assert.equal(run([{...quote,...variation}]), 'open', JSON.stringify(variation));
    }
    assert.equal(run([quote,{...quote,id:'offer.ambiguous'}]), 'open');
    assert.equal(coin(g),base.entities.pc.sheet.coin_cp);
});

test('An unreadable quoted amount identifies the supported currency in the failed input panel', async () => {
    const {notExecutedCause} = await import('../../src/v4/runtime.js');
    assert.match(notExecutedCause({plan:{error:'pay seq 1: the money "twopence" is no single amount in his message (no_amount); quote his exact coin words, or null when he names none'}}) || '', /copper, silver or gold/i);
    assert.equal(notExecutedCause({plan:{error:'no target'}}), null);
});

test('K finance binds offer, goods, seller, quantity and exclusions to the actual order at a shared counter', async () => {
    const {bookPurchase, pricePositions} = await import('../../src/v4/trade.js');
    const {applyEvent} = await import('../../src/state.js');
    const g = await shop(), base = g.state(), odo = ODO(g), mira = 'npc.mira';
    base.entities[mira] = { ...base.entities[odo], id: mira, name: 'Mira', known_name: 'Mira' };
    base.scene.present.push(mira);
    const line = (id, what) => ({ id, what, kind: 'goods', qty: 1, price_cp: 2, terms: 'firm' });
    const offer = (id, seller, lines) => ({ id, seller, at: base.scene.at, turn: base.turn, status: 'open', lines });
    const cloth = offer('offer.odo', odo, [line('l1','waxed thread'), { ...line('l2','bone needle'), qty: 6, price_cp: 12 }]);
    const rope = offer('offer.mira', mira, [line('l1', 'hemp rope'), line('l2','waxed thread')]);
    cloth.lines.push(line('l3','copper ring'), line('l4','silver ring'));
    for (const o of [cloth, rope]) applyEvent(base, {t:'offer.created',d:{offer:o}});
    const run = (selected, quote, rows, ok, source = quote) => {
        const s = structuredClone(base), o = s.offers[selected.id], events = [];
        const pick = pricePositions(o, rows.map(([id, units]) => ({id,units})));
        assert.ok(!pick.error, pick.error);
        const r = bookPurchase(s, e => { events.push(e); applyEvent(s,e); }, {offer:o, ...pick, content,
            objectId: what => 'obj.' + what.replaceAll(' ', '_'), consent:{ type:'offer.accept', quote }, source });
        assert.equal(!r.error, ok, quote + ' (' + r.error + ')');
        assert.equal(s.entities.pc.sheet.coin_cp, base.entities.pc.sheet.coin_cp - (ok ? pick.cp : 0));
        if (!ok) assert.deepEqual(events, []);
    };
    run(cloth, 'I buy the hemp rope.', [['l1',1]], false);
    run(cloth, 'I buy the waxed thread from Mira.', [['l1',1]], false);
    run(rope, 'I buy the waxed thread from Mira.', [['l2',1]], true);
    run(cloth, 'I buy waxed thread and rope from Mira.', [['l1',1],['l2',1]], false);
    run(cloth, 'I buy the bone needle and waxed thread from Odo.', [['l1',1],['l2',1]], true);
    run(cloth, 'I buy the waxed thread.', [['l1',1]], false);
    run(cloth, 'I buy three bone needles from Odo.', [['l2',1]], false);
    run(cloth, 'I buy three bone needles from Odo.', [['l2',3]], true);
    run(cloth, 'I buy the copper ring.', [['l4',1]], false);
    run(cloth, 'I buy the copper ring.', [['l3',1]], true);
    run(cloth, 'I buy three bone needles for at most five copper.', [['l2',3]], false);
    run(cloth, 'I buy three bone needles for at most six copper.', [['l2',3]], true);
    run(cloth, 'I buy the thread', [['l1',1]], false, 'I buy the thread from Mira, not Odo.');
    run(rope, "I don't buy the hemp rope.", [['l1',1]], false);
    run(rope, 'I already have a bone needle, but I buy the hemp rope.', [['l1',1]], true);
    run(rope, 'I buy the hemp rope, without the waxed thread.', [['l1',1]], true);
    run(rope, 'I buy the hemp rope, without the waxed thread.', [['l1',1],['l2',1]], false);
    run(rope, 'I buy from Mira the hemp rope for two copper and the waxed thread for two.', [['l1',1],['l2',1]], true);
    run(rope, 'I buy from Mira the hemp rope for two copper and the waxed thread for one.', [['l1',1],['l2',1]], false);
    run(rope, 'I buy from Mira the hemp rope and waxed thread, but only for at most three copper.', [['l1',1],['l2',1]], false);
    run(rope, 'I buy the hemp rope and waxed thread for four copper from Mira.', [['l1',1],['l2',1]], true);
    run(rope, 'I buy the hemp rope, and the waxed thread from Mira.', [['l1',1]], false);
    run(rope, 'I buy the hemp rope, and pass on the waxed thread.', [['l1',1]], true);
    run(rope, 'I buy the hemp rope, and pass on the waxed thread.', [['l1',1],['l2',1]], false);
    run(cloth, 'I buy the copper ring. The silver ring from Odo would fit my sister.', [['l3',1]], true);
    run(cloth, 'I buy the copper ring. The silver ring from Odo would fit my sister.', [['l3',1],['l4',1]], false);
    run(rope, 'I buy from Mira the hemp rope for one copper and the waxed thread for three copper.', [['l1',1],['l2',1]], true);
    run(rope, 'I buy from Mira the hemp rope for at most one copper and the waxed thread for three copper.', [['l1',1],['l2',1]], false);
});

test('A named price distinguishes compatible variants without choosing extra articles, rough limits or quantities', async () => {
    const {acceptanceWhy} = await import('../../src/v4/trade.js');
    const offer = {id:'offer.bench', seller:'npc.artisan', lines:[
        {id:'a',what:'riveted brass lantern',qty:1,price_cp:4},
        {id:'b',what:'a folding lantern',qty:1,price_cp:6},
        {id:'c',what:'a folding lantern and mirror',qty:1,price_cp:8},
    ]};
    const why = (quote, lines, qty = null) => acceptanceWhy({quote,lines,qty},offer,'Odo',content.rules.currency);
    assert.equal(why('I take the lantern at four copper, and have it fitted to my folding bracket.', ['a']), null);
    assert.ok(why('I take the lantern at four copper.', ['b']));
    assert.ok(why('I take the lantern at most six copper.', ['b']));
    assert.ok(why('I take the folding lantern for eight copper.', ['c']), 'unrequested mirror');
    assert.equal(why('I take the folding lantern and mirror for eight copper.', ['c']), null);
    assert.ok(why('I take the lantern.', ['a','b','c']));
    assert.equal(why('I take all the lanterns.', ['a','b','c']), null);
    assert.ok(why('I take three lanterns for eight copper.', ['a'], 2));
    assert.equal(why('I take two lanterns for eight copper.', ['a'], 2), null);
    offer.lines[1].price_cp = 4;
    assert.ok(why('I take the lantern at four copper.', ['a']), 'two variants still match the exact price');
    offer.lines = [
        {id:'h',what:'hook',qty:1,price_cp:10},
        {id:'s',what:'spool',qty:1,price_cp:1},
        {id:'p',what:'press',qty:1,price_cp:20},
    ];
    const all = ['h','s','p'];
    assert.match(why('I take the hook for one silver and the spool for one copper and the press for two.', all), /currency/);
    assert.equal(why('I take the hook for one silver and the spool for one copper and the press for two silver.', all), null);
    assert.equal(why('I take the hook for ten copper and the spool for one and the press for twenty five.', all), null);
    assert.match(why('I take the hook for ten copper and the spool for one and the press for nineteen.', all), /price limit/);
});

test('K finance settles just the separately priced service he paid; later sessions, packages, different scope and ambiguous duplicates remain payable', async () => {
    const {nativePay} = await import('../../src/v4/native_pay.js');
    const {applyEvent} = await import('../../src/state.js');
    const g = await shop(), base = g.state(), seller = ODO(g), at = base.scene.at, turn = base.turn;
    const card = {id:'dec.pay.engrave',kind:'payment',route:'free',state:'needs_confirmation',seller,at,turn,
        amount_cp:3,what:'engraving my seal',source:{message:39,seq:1,input_hash:'consent'}};
    const service = {id:'l1',what:'engraving my seal',kind:'service',service:'other',qty:1,price_cp:3,terms:'firm',
        evidence:{source_reference:{message:40}}};
    const paper = {...service,id:'l2',what:'waxed paper',kind:'goods',service:null};
    const offer = (lines, fields = {}) => ({id:'offer.press',seller,at,turn,status:'open',lines,...fields});
    const pay = (...offers) => {
        const s = structuredClone(base);
        for (const o of offers) applyEvent(s,{t:'offer.created',d:{offer:o}});
        applyEvent(s,{t:'decision.opened',d:{decision:card}});
        const paid = nativePay(s,content,'#pay '+card.id);
        assert.equal(paid.paid,true);
        paid.events.forEach(e=>applyEvent(s,e));
        assert.equal(s.entities.pc.sheet.coin_cp,base.entities.pc.sheet.coin_cp-3);
        assert.equal(nativePay(s,content,'#pay '+card.id).paid,false);
        return s.offers['offer.press'];
    };
    const separate = pay(offer([service,paper]));
    assert.equal(separate.status,'open');
    assert.deepEqual(separate.lines.map(l=>l.id),['l2']);
    assert.deepEqual(separate.settled.map(l=>[l.id,l.status]),[['l1','accepted']]);
    for (const other of [offer([service,paper],{price_cp:3}), offer([{...service,what:'another engraving of my seal'}]),
        offer([{...service,what:'my seal engraving'}]), offer([{...service,what:'engraving my seal tomorrow'}]), offer([{...service,condition:'after he brings the seal'}]),
        offer([{...service,what:'engraving my brass seal'}]), offer([{...service,qty:2}]), offer([{...service,price_cp:4}])]) {
        assert.equal(pay(other).status,'open');
    }
    assert.equal(pay(offer([service]),offer([service],{id:'offer.other'})).status,'open');
    assert.equal(pay(offer([service])).status,'accepted');
});

test('K finance a compound cash amount authorizes exactly a payment card at that amount, once', async () => {
    const { nativePay } = await import('../../src/v4/native_pay.js');
    const { applyEvent } = await import('../../src/state.js');
    const g = await shop(), before = coin(g), text = 'I hand Odo one silver and three copper for the engraving.';
    await say(g,text,{seq:1,type:'pay',to:ODO(g),for:'the engraving',quote:text,amount_cp:103,
        money:{quote:'one silver and three copper',currency_quote:null},recipient_quote:'Odo'});
    const s = reloaded(g), card = s.decisions.find(d=>d.kind==='payment');
    assert.equal(card?.amount_cp,13);
    assert.equal(coin(g),before);
    const paid = nativePay(s,content,'#pay '+card.id);
    paid.events.forEach(e=>applyEvent(s,e));
    assert.equal(s.entities.pc.sheet.coin_cp,before-13);
    assert.equal(nativePay(s,content,'#pay '+card.id).paid,false);
});
