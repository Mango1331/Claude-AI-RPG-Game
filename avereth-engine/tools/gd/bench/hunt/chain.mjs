import assert from 'node:assert/strict';
import {writeFileSync} from 'node:fs';
import {done} from './stable.mjs';
const {c,begin,travel,search,fight,rest,fork,clue,reload,put,grow,sheet}=await import('./game.mjs');
done();
const {staffCounter}=await import('../../../../src/v4/shop_staff.js');
const {tradeOpenNow}=await import('../../../../src/v4/settlement.js');
const {commission,compareSale}=await import('../craft/order.mjs');
const {shelf,trade,native}=await import('../craft/game.mjs');
const {fixedAddress}=await import('../../../../src/v4/geography.js');

const w=begin(['F2',13,'Pale Wicks','peat boar'],2,'shield',0,445);
const first=fight(w,search(w));
assert.equal(first.end,14);
const sign=clue(w.s,c,w.p.key);
rest(w); reload(w);
function journey(marked,tactic) {
    const x=fork(w), s=x.s;
    const second=fight(x,search(x,{follow:marked}),tactic);
    assert.equal(second.outcome,'won');
    const growth=sheet(x).level>=15?grow(x,marked):null;
    const loot=Object.values(s.objects).filter(o=>o.kind==='resource').map(o=>[o.id,o.qty,o.source.encounter]);
    reload(x);
    const home=travel(x,'loc.alderwatch');
    const shop=Object.values(x.s.places).find(p=>fixedAddress(x.s,p.id)?.role==='game');
    assert.ok(shop);
    const walk=travel(x,shop.id);
    if(!tradeOpenNow(x.s)) rest(x,(1440+480-x.s.clock.minute%1440)%1440);
    staffCounter(x.s,c,e=>put(x,e));
    const find=key=>x.s.scene.present.find(id=>x.s.entities[id].trade===key);
    const maker=find('smith'), buyer=find('loot');
    assert.ok(maker && buyer);
    const atShop=x.s.clock.minute;
    function leave(order=false) {
        const z=fork(x);
        let craft=null;
        if(order) {
            const material=Object.values(z.s.objects).find(o=>o.material==='tusk');
            const q=commission(z.s,c,{maker,material:material.id,base:'sword'});
            assert.ok(!q.refuse,q.refuse);
            const bids=compareSale(z.s,c,q);
            craft={what:q.what,price:q.price,credit:q.credit,alternative:bids.map(b=>b.gold)};
            put(z,...q.events); z.inputs+=q.inputs;
            native(z,'#equip '+q.piece);
            assert.equal(sheet(z).equipment.weapon.object,q.piece);
            reload(z);
        }
        const lots=shelf(z,buyer).filter(l=>z.s.objects[l.object]?.source?.how==='loot');
        assert.ok(lots.length);
        const gold=sheet(z).gold;
        trade(z,buyer,lots);
        const income=sheet(z).gold-gold;
        assert.ok(income>0);
        reload(z);
        const minutes=travel(z,w.p.area);
        // Same route and rest on both arms. Different input counts can change
        // the next pack. Report the actual pack, never infer an equipment effect.
        rest(z);
        const again=clue(z.s,c,z.p.key);
        assert.equal(!!again,!marked);
        const third=fight(z,search(z));
        reload(z);
        return {craft,income,gold:sheet(z).gold,minutes,again:!!again,third};
    }
    const sell=leave(),work=leave(true);
    return {second,growth,loot,home,shop:shop.name,walk,atShop,sell,work};
}
const result={first,sign,plain:journey(false,'off'),safe:journey(true,'safe'),counter:journey(true,'counter')};
writeFileSync(new URL('chain.json',import.meta.url),JSON.stringify(result,null,2)+'\n');
console.log(JSON.stringify(result));
