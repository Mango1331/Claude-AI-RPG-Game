// Handel Stufe 1.1/1.5 (Fachplan Handel 11 §7.2; L61, T88; GPT-Korrekturen 1 und 4): tradeOf (typisiertes Gewerbe,
// Gildenclerk), Ankauf zur Engine-Zeile für jeden Käufer in HUD und Freitext, kein erfasstes Erzählergebot für Ware mit
// Engine-Wert.
import test from 'node:test';
import assert from 'node:assert/strict';
import { foldChat } from '../../src/host.js';
import { applyEvent } from '../../src/state.js';
import { counterOffers, bookOf, tradeDraft } from '../../src/trade_input.js';
import { tradeOf, ankaufGold } from '../../src/v4/counter.js';
import { resolveCommands } from '../../src/v4/commands.js';
import { applyWorld } from '../../src/v4/world.js';
import { shopChat, party } from './counter_fixture.js';
import { loadProductContent } from '../helpers.js';

const content = await loadProductContent();
const fold = (chat) => foldChat(JSON.parse(JSON.stringify(chat))).state;
/** The counter fixture's merchant as the clerk at the desk of a Guild hall. */
function guildDesk() {
    const s = fold(shopChat(content, 'Guild clerk'));
    s.places[s.scene.at].tags = ['guild_hall'];
    return s;
}
function run(s, commands, text) {
    const state = structuredClone(s), events = [];
    applyEvent(state, { t: 'turn.begun', d: { turn: state.turn + 1, input: text } });
    const out = resolveCommands(state, content, commands, (e) => { events.push(e); applyEvent(state, e); }, { c: true, msg: 99, text });
    return { state, events, out };
}
const coin = (s) => s.entities.pc.sheet.gold;

test('Handel 1.1: tradeOf reads the typed trade first, then the Guild clerk, then the role patterns', () => {
    const s = guildDesk();
    assert.equal(tradeOf(s, party, content), 'guild');
    s.entities[party].trade = 'herbs';
    assert.equal(tradeOf(s, party, content), 'herbs');
    const shop = fold(shopChat(content, 'alchemist'));
    assert.equal(tradeOf(shop, party, content), 'herbs');
    assert.equal(tradeOf(fold(shopChat(content, 'guard')), party, content), null);
});

test('Handel 1.1 (Nachtrag aus dem §8-Vergleich V3): the trade a reply reports for a new person reaches her record through the extractor line', () => {
    const s = fold(shopChat(content, 'alchemist'));
    // a role no pattern reads as a trade: only the reported field can make her a herb seller
    const line = { seq: 1, type: 'person', ref: 'npc.mira_apothecary', name: 'Mira', role: 'washerwoman', trade: 'herbs', here: true, desc: ['grey braid'] };
    const r = applyWorld(structuredClone(s), content, { scene: s.scene.at, expected: {}, deltas: [line] }, { msg: 99, prose: 'Mira, the old washerwoman, sells herbs from a basket.' });
    const t = structuredClone(s);
    for (const e of r.events) applyEvent(t, e);
    const mira = Object.values(t.entities).find((e) => e.name === 'Mira');
    assert.equal(mira?.trade, 'herbs');
    assert.equal(tradeOf(t, mira.id, content), 'herbs');
});

test('Handel 1.5 / L61, T88: the Guild clerk buys monster resources at the counter at 75 %, nothing else', () => {
    const s = guildDesk();
    const bid = counterOffers(s, content, party).find((o) => o.bid);
    assert.deepEqual(bid.lines.map((l) => [l.object, l.price_gold]), [['obj.test.fang', 480], ['obj.test.pelt', 88], ['obj.test.claw', 66]]);
    assert.equal(counterOffers(s, content, party).filter((o) => !o.bid).length, 0, 'the clerk sells no shelf');
    assert.equal(ankaufGold(s, content, party, 'obj.test.pelt', 2), 22);
});

// Handel Stufe 3 (cmd-2.0): der Verkauf ist ein trade auf der Ankaufzeile des Buchs (bookOf); die Engine zeichnet aus (Z2: der
// Preis war ihm nicht genannt), sein Ja im nächsten Zug verkauft genau dazu. Seine Untergrenze ist nie ein Preis (Z6)
const SELL = (s, object, quote, more = {}) => {
    const row = bookOf(s, content).find((r) => r.side === 'sell' && r.party === party && r.object === object);
    return { seq: 1, type: 'trade', line: row?.ref ?? null, with: party, what: object, side: 'sell', qty: null, alt: [], limit: null, quote, ...more };
};
test('Handel 1.5 / Stufe 3: "I sell the pelts to the clerk" on the engine buying line shows the price tag; his yes next sells at it', () => {
    const s = guildDesk();
    const before = coin(s);
    const text = 'I sell my wolf pelts to the clerk.';
    const r = run(s, [SELL(s, 'obj.test.pelt', text)], text);
    assert.match(r.out.actions.join('\n'), /NOT TRADED YET — .*88 gold/);
    assert.equal(coin(r.state), before);
    const card = r.state.decisions.find((d) => d.route === 'sale' && d.state === 'needs_confirmation');
    assert.equal(card?.amount_gold, 88);
    const deal = run(r.state, [SELL(r.state, 'obj.test.pelt', 'Deal.')], 'Deal.');
    assert.equal(coin(deal.state), before + 88, deal.out.actions.join('\n'));
    assert.equal(deal.state.objects['obj.test.pelt'].holder.entity, party);
});

test('Handel 1.5 / Stufe 3 Z6: a lowest price of his is no price: within or above it the line shows its price tag; naming the price sells at once', () => {
    const s = guildDesk();
    const before = coin(s);
    for (const min of [60, 90]) {
        const text = `I sell my wolf claws to the clerk for at least ${min} gold.`;
        const r = run(s, [SELL(s, 'obj.test.claw', text, { limit: min })], text);
        assert.equal(coin(r.state), before, r.out.actions.join('\n'));
        assert.match(r.out.actions.join('\n'), /NOT TRADED YET — .*66 gold/);
    }
    const text = 'I sell my wolf claws to the clerk for 66 gold.';
    const ok = run(s, [SELL(s, 'obj.test.claw', text)], text);
    assert.equal(coin(ok.state), before + 66, ok.out.actions.join('\n'));
});

test('Handel 1.5 / GPT-Korrektur 4: a firm narrated bid for engine-valued goods is not captured; the engine buys at its price, the said amount is told', async () => {
    const { applyWorldLegacy: applyWorld } = await import('./finance_legacy.js');
    const s = guildDesk();
    s.last.outcome = { c: true };
    const prose = 'The clerk weighs the pelts. "120 gold for the eight pelts."';
    const r = applyWorld(s, content, { scene: s.scene.at, expected: {}, deltas: [{ seq: 1, type: 'bid', buyer: party, lines: [{ object: 'obj.test.pelt', qty: 8 }],
        price_gold: 120, said: '120 gold for the eight pelts', phase: 'firm', condition: null, pricing: { basis: 'total', quote: '120 gold for the eight pelts' } }] }, { msg: 50, prose });
    const bid = r.events.find((e) => e.t === 'offer.created' && e.d.offer.bid)?.d.offer;
    assert.equal(bid?.price_gold, 88, 'the engine price, not the narrated 120');
    assert.ok(r.system.some((x) => /^CONFIRMED PRICE — .* buys .*Wolf Pelt.* · 88 Gold \(quoted 120 gold, confirmed price applies\)$/.test(x)), JSON.stringify(r.system));
    assert.deepEqual(r.events.filter((e) => e.t === 'delta.rejected' && e.d.rule === 'price_told').map((e) => [e.d.item.told_gold, e.d.item.price_gold]), [[120, 88]]);
});

test('Trade · the profession given on first mention survives arrival without changing an established trade',()=>{
    const s=fold(shopChat(content,'smith'));
    s.last.outcome={c:true};
    const report=(state,line)=>applyWorld(state,content,{expected:{},deltas:[{seq:1,type:'person',...line}]},
        {msg:99,prose:line.here?'Hal, the same factor from before, is here again.':'A merchant named Hal trades in hides.'});
    const away=report(s,{ref:'hal',name:'Hal',role:'factor',here:false,trade:'loot'});
    const t=structuredClone(s);
    for(const ev of JSON.parse(JSON.stringify(away.events)))applyEvent(t,ev);
    const id=Object.values(t.entities).find(e=>e.name==='Hal').id;
    assert.ok(!t.scene.present.includes(id));
    assert.equal(t.entities[id].trade,'loot');
    const met=report(t,{id,here:true,role:'factor',trade:'smith'}).state;
    assert.ok(met.scene.present.includes(id));
    assert.equal(tradeOf(met,id,content),'loot');
});

test('Trade · a firm bid from outside the usual trade uses the trophy tariff only for engine loot',()=>{
    for(const trophy of [true,false]){
        const s=fold(shopChat(content,'smith'));
        s.last.outcome={c:true};
        const id='obj.test.pelt';
        s.objects[id].source=trophy?{how:'loot',encounter:'enc.t3'}:{how:'found'};
        assert.equal(ankaufGold(s,content,party,id,8),null,'no counter demand');
        const said='120 gold for the eight pelts';
        const r=applyWorld(s,content,{expected:{},deltas:[{seq:1,type:'bid',buyer:party,lines:[{object:id,qty:8}],
            price_gold:120,said,phase:'firm',condition:null,pricing:{basis:'total',quote:said}}]},
            {msg:50,prose:'Maren weighs the pelts. "'+said+'."'});
        const t=structuredClone(s);
        for(const e of JSON.parse(JSON.stringify(r.events)))applyEvent(t,e);
        const row=bookOf(t,content).find(x=>x.object===id && x.side==='sell');
        const price=trophy?88:120;
        assert.equal(row?.price,price);
        assert.equal(r.system.some(x=>x.includes('88 Gold (quoted 120 gold')),trophy);
        assert.equal(coin(t),coin(s));
        assert.equal(t.objects[id].holder.entity,'pc');
        const draft={kind:'trade.accept',party,offer:row.offer,rows:[{id:row.line,units:8}]};
        assert.equal(tradeDraft(t,content,draft).selection.total_gold,price);
        const text='I sell my wolf pelts to Maren for '+price+' gold.';
        const deal=run(t,[SELL(t,id,text)],text);
        assert.equal(coin(deal.state),coin(s)+price,deal.out.actions.join());
        assert.equal(deal.state.objects[id].holder.entity,party);
        assert.equal(tradeDraft(deal.state,content,draft).ok,false);
    }
});

test('Trade · asking a non-specialist for a lot quotes the actual tariff without making an offer or booking', async () => {
    const { buildContext } = await import('../../src/context.js');
    const s = fold(shopChat(content, 'guard'));
    const object = 'obj.test.pelt';
    s.objects[object].source.encounter = 'enc.test';
    const ask = tradeDraft(s, content, { kind:'trade.ask', party, rows:[{id:object, units:4}] });
    assert.match(ask.estimate, /44 gold/);
    assert.ok(!ask.selection.total_gold);
    const r = run(s, [{seq:1,type:'trade',with:party,object,side:'sell',qty:4,line:null}], ask.label);
    assert.deepEqual(r.out.auth.trade, [party]);
    const ctx = buildContext(r.state, content, {input:ask.label, outcome:r.out}).text;
    assert.match(ctx, /Maren .*quote exactly 44 gold total. No sale yet/);
    assert.equal(coin(r.state),coin(s));
    assert.equal(bookOf(r.state,content).some(x => x.side === 'sell'), false);
});

test('Trade · a conditional bid is information in the UI and direction, invalidating a pending sale card', async () => {
    const { nativePay } = await import('../../src/v4/native_pay.js');
    const { buildContext } = await import('../../src/context.js');
    const { choosableOffer, offerRows } = await import('../../src/trade_input.js');
    const s = guildDesk(), object = 'obj.test.pelt';
    const ask = 'I sell my wolf pelts to the clerk.';
    const priced = run(s, [SELL(s, object, ask)], ask).state;
    const cmd = '#pay ' + priced.decisions.find(d => d.route === 'sale').id;
    const ok = nativePay(priced,content,cmd);
    assert.equal(ok.paid,true);
    assert.equal(ok.events.filter(e => e.t === 'transaction.completed').length,1);
    const paid = structuredClone(priced);
    for(const ev of JSON.parse(JSON.stringify(ok.events))) applyEvent(paid,ev);
    assert.equal(coin(paid),coin(s)+88);
    assert.equal(nativePay(paid,content,cmd).paid,false);
    priced.last.outcome = { c:true };
    const said = 'Fifty gold for all eight pelts once my partner arrives';
    const condition = 'my partner must arrive';
    const r = applyWorld(priced,content,{expected:{},deltas:[{seq:1,type:'bid',buyer:party,lines:[{object,qty:8}],
        price_gold:50,said,phase:'conditional',condition,pricing:{basis:'total',quote:said}}]}, {msg:100, prose:'Maren nods. "' + said + '."'});
    const t = JSON.parse(JSON.stringify(r.state));
    const bid = Object.values(t.offers).find(o => o.bid && o.terms === 'conditional');
    assert.ok(bid, JSON.stringify(r.rejected));
    assert.equal(choosableOffer(t,bid),false);
    assert.deepEqual(offerRows(t,bid).rows,[]);
    const text = buildContext(t,content,{input:'Is that final?'}).text;
    assert.match(text,/50 gold.*my partner must arrive.*Maren/);
    assert.equal(coin(t),coin(s));
    assert.ok(t.decisions.some(d=>'#pay '+d.id===cmd));
    assert.equal(nativePay(t,content,cmd).paid,false);
    assert.equal(t.objects[object].holder.entity,'pc');
});

test('Trade · conditional appraisal of carried loot cannot be bypassed with the automatic counter price', () => {
    const s = fold(shopChat(content,'hide buyer'));
    s.objects['obj.test.pelt'].source.encounter = 'enc.test';
    s.last.outcome = { c:true };
    const quote = (what) => {
        const said = 'Fifteen gold for eight ' + what + ' when the partner returns';
        return applyWorld(s,content,{expected:{},deltas:[{seq:1,type:'offer',seller:party,lines:[{what,qty:8,
            price_gold:15,kind:'goods',said,pricing:{basis:'total',quote:said},phase:'conditional',
            condition:'When the partner returns'}]}]},{msg:100,prose:'Maren nods. "' + said + '."'});
    };
    const result = quote('Wolf Pelt');
    assert.match(result.system.join(' '),/APPRAISAL .*15 gold.*partner returns/,JSON.stringify(result.rejected));
    assert.equal(counterOffers(result.state,content,party).some(o=>o.bid),false);
    assert.equal(coin(result.state),coin(s));
    assert.equal(counterOffers(quote('Cloth').state,content,party).some(o=>o.bid),true);
});

test('Trade · a reported cash settlement cannot create a sale or pay it twice', () => {
    const s = fold(shopChat(content,'hide buyer')), object = 'obj.test.pelt';
    const report = state => {
        state.last.outcome = { c:true };
        const said = 'Maren hands him fifty gold for the pelts';
        return applyWorld(state,content,{expected:{},deltas:[{seq:1,type:'coin.gift',from:party,gold:50,why:'sale of pelts',
            said,phase:'transferred',relation:'trade_settlement',money:{quote:'fifty gold'}}]}, {msg:100,prose:said+'.'});
    };
    const unconfirmed = report(s);
    assert.match(unconfirmed.system.join(' '),/NO TRADE CREDIT .*Maren.*50 gold not booked/,JSON.stringify(unconfirmed.rejected));
    assert.equal(coin(unconfirmed.state),coin(s));
    const text = 'I sell all eight pelts for 88 gold.';
    const paid = run(s,[SELL(s,object,text)],text).state;
    assert.equal(coin(paid),coin(s)+88);
    const repeated = report(paid);
    assert.match(repeated.system.join(' '),/SALE AS BOOKED .*Maren.*88 gold already credited/);
    assert.equal(coin(repeated.state),coin(paid));
});
