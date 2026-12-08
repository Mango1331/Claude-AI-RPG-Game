import assert from 'node:assert/strict';
import test from 'node:test';
import { applyEvent } from '../../src/state.js';
import { pricePositions, bookPurchase, bidSale, bookSale } from '../../src/v4/trade.js';

const lines = [
    { id:'r', what:'Rations', kind:'goods', qty:5, price_gold:15, object:'obj.r' },
    { id:'b', what:'Bandages', kind:'goods', qty:5, price_gold:25, object:'obj.b' },
];
const rows = [{id:'r', units:2}, {id:'b', units:3}];
function market(bid = false) {
    const owner = bid ? 'pc' : 'npc.seller';
    const offer = {id:'offer.market', seller:'npc.seller', at:'loc.market', status:'open', bid, lines:structuredClone(lines)};
    return {turn:3, scene:{at:offer.at, present:[offer.seller]}, entities:{pc:{sheet:{gold:50,inventory:{}}}, [offer.seller]:{status:'alive'}},
        offers:{[offer.id]:offer}, services:[], objects:Object.fromEntries(lines.map(l=>[l.object,{id:l.object,name:l.what,qty:5,holder:{entity:owner},for_quests:[]}]))};
}
function buy(s, picks, gold) {
    const events=[];
    const result=bookPurchase(s,e=>{events.push(e);applyEvent(s,e);},{offer:s.offers['offer.market'],picks,gold,objectId:what=>what});
    return {result,events};
}
test('two quantities, one 21 cp purchase, exact physical stacks',()=>{
    const s=market(), quote=pricePositions(s.offers['offer.market'],rows);
    assert.equal(quote.gold,21);
    const {events,result}=buy(s,quote.picks,21); assert.equal(result.error,undefined,result.error);
    // .281 Etappe 5 (Wirtschaftsreview B5; ENT-354): part of each lot bought, the rest of both stays on offer (until .281
    // the offer closed with the first purchase); the same cart again is more than is left of the bandages
    assert.deepEqual(events.map(e=>e.t),['transaction.completed','coin.changed','object.moved','object.moved']);
    assert.equal(s.entities.pc.sheet.gold,29);
    assert.deepEqual(events.filter(e=>e.t==='object.moved').map(e=>[e.d.id,e.d.qty]),[['obj.r',2],['obj.b',3]]);
    assert.equal(s.objects['obj.r'].qty,3);assert.equal(s.objects['obj.b'].qty,2);
    assert.equal(buy(s,quote.picks,21).events.length,0);
    assert.deepEqual([s.offers['offer.market'].status,s.offers['offer.market'].lines.map(l=>[l.id,l.sold])],['open',[['r',2],['b',3]]]);
    const rest=pricePositions(s.offers['offer.market'],[{id:'r',units:3},{id:'b',units:2}]);
    const last=buy(s,rest.picks,rest.gold);assert.equal(last.result.error,undefined,last.result.error);
    assert.deepEqual([last.events.at(-1),s.offers['offer.market'].status],[{t:'offer.closed',d:{id:'offer.market',status:'accepted'}},'accepted']);
});
test('changes to an individual price, stock, terms or funds refuse before the first event',()=>{
    for(const change of ['same total','short stock','missing','wrong holder','low funds','conditional','duplicate object']) {
        const s=market(),o=s.offers['offer.market'],q=pricePositions(o,rows);
        if(change==='same total'){o.lines[0].price_gold=30;o.lines[1].price_gold=15;}
        if(change==='short stock')s.objects['obj.b'].qty=2;
        if(change==='missing')delete s.objects['obj.b'];
        if(change==='wrong holder')s.objects['obj.b'].holder={entity:'pc'};
        if(change==='low funds')s.entities.pc.sheet.gold=20;
        if(change==='conditional')o.lines[1].terms='conditional';
        if(change==='duplicate object')o.lines[1].object='obj.r';
        const before=structuredClone(s),r=buy(s,q.picks,q.gold);
        assert.ok(r.result.error,change);assert.deepEqual(r.events,[]);assert.deepEqual(s,before);
    }
});
test('no empty, duplicate, unknown, fractional, overflowing or indivisible selections',()=>{
    const o=market().offers['offer.market'];
    for(const r of [[],[rows[0],rows[0]],[{id:'no',units:1}],...[0,-1,1.5,'2',Number.MAX_SAFE_INTEGER].map(units=>[{id:'r',units}])])
        assert.ok(pricePositions(o,r).error,JSON.stringify(r));
    o.lines[0].price_gold=7;
    assert.ok(pricePositions(o,[rows[0]]).error);
});
test('separately priced bids allow mixed quantities up to demand, a package requires its whole lot',()=>{
    const s=market(true),o=s.offers['offer.market'];
    assert.ok(bidSale(s,o,null,[{id:'r',units:6}]).error);
    const q=bidSale(s,o,null,rows);assert.equal(q.gold,21);assert.deepEqual(q.lines.map(l=>l.qty),[2,3]);
    const items=q.lines.map(l=>({ref:l.object,units:l.qty,splitId:l.object+'_sold'}));
    const events=[],r=bookSale(s,e=>{events.push(e);applyEvent(s,e);},{offer:o,items,buyer:o.seller,gold:q.gold,what:'selected materials'});
    assert.ok(r.ok);assert.equal(s.entities.pc.sheet.gold,71);
    const p=market(true),lot=p.offers[o.id];lot.price_gold=352;lot.lines.forEach(l=>{l.price_gold=null;});
    assert.ok(bidSale(p,lot,null,rows).error);
    assert.equal(bidSale(p,lot,null,lot.lines.map(l=>({id:l.id,units:l.qty}))).gold,352);
});
