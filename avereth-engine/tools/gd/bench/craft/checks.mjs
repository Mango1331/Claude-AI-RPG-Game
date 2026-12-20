import assert from 'node:assert/strict';
import {deriveCharacter} from '../../../../src/derived.js';
import {playerTurnV4} from '../../../../src/v4/turn.js';
import {arrivalEvents} from '../../../../src/v4/arrival.js';
import {staffCounter} from '../../../../src/v4/shop_staff.js';
import {tradeDraft,tradePartners} from '../../../../src/trade_input.js';
import {arrowChoices,quiverOf,sortOf} from '../../../../src/v4/ammo.js';
import {start,c,sheet,fight,shop,shelf,trade,field,reload,native,maker,take,buyer,put} from './game.mjs';
import {quoteCommission,placeOrder,collectOrder,commission,compareSale,collectAndEquip} from './order.mjs';

const result={refused:{},sale:{},waiting:{},repair:{},retry:{},trophy:[],arrows:[],armor:[]};
const hunt=(seed,level,style,elite=false,funds)=>{
    const w=start(seed,level,style,funds);
    assert(fight(w,'wolf',level<15?3:15,elite?'elite':'normal').won);
    shop(w);
    reload(w);
    return w;
};
const req=(w,base='sword',part='fang',effect)=>({
    maker,material:Object.values(w.s.objects).find(o=>o.material===part)?.id,base,effect
});
const change=(w,id,set)=>put(w,{t:'entity.updated',d:{id,set}});
const init=hunt(410,6,'sword'), request=req(init), quote=quoteCommission(init.s,c,request);
const expectNo=(label,s,fn)=>{
    const before=JSON.stringify(s);
    const r=fn(s);
    assert(r.refuse && !r.events.length && JSON.stringify(s)===before,label);
    result.refused[label]=r.refuse;
};
// Deliberately varied preconditions are probes, not claimed reachable full saves.
for(const [label,edit] of Object.entries({
    sold:(s,m)=>m.holder.entity=buyer,owned:(s,m)=>m.owner=maker,quest:(s,m)=>m.for_quests.push('q'),
    marked:(s,m)=>m.marks.push('reserved'),paid:(s,m)=>m.source.paid_each=1,
    fictional:(s,m)=>m.source.how='story',falseValue:(s,m)=>m.value_gold=100,
    wrongPiece:(s,m)=>m.material='horn',outside:(s,m)=>m.rank='D',
    dead:s=>s.entities[maker].status='dead',
    remote:s=>s.scene.present.splice(s.scene.present.indexOf(maker),1),threat:s=>s.scene.threats=[maker],
    combat:s=>s.encounter={},pending:s=>s.pending_combat=['monster'],
    committed:s=>s.decisions.push({kind:'sale',object:request.material}),
    duplicateId:s=>s.offers['offer.gd_c.1.1']={id:'offer.gd_c.1.1',status:'closed'}
})) {
    const s=structuredClone(init.s);
    edit(s,s.objects[request.material]);
    expectNo(label,s,x=>placeOrder(x,c,request));
}
for(const [label,d] of Object.entries({invalidPattern:{effect:'fe_needle'},invented:{base:'goldlance'},
    wrongMaker:{maker:buyer},wrongProfession:{base:'staff'},tooFew:{...req(init,'sword','pelt'),variant:'bulk'}}))
    expectNo(label,init.s,s=>placeOrder(s,c,{...request,...d}));
expectNo('stale',init.s,s=>placeOrder(s,c,{...request,effect:'ambush_v1'},quote));
expectNo('budget',hunt(410,6,'sword',false,50).s,s=>placeOrder(s,c,request));
const pending=placeOrder(init.s,c,request,quote);
for(const vulnerable of [true,false]) {
    const w=structuredClone(init);
    put(w,...(vulnerable?pending.events.slice(0,2):pending.events));
    const refuseBuy=tradeDraft(w.s,c,{kind:'trade.accept',party:maker,offer:quote.id,rows:[{id:'piece',units:1}]});
    assert(!refuseBuy.ok);
    take(w,playerTurnV4(w.s,c,'Decline',{c:true,commands:[{type:'offer.decline',offer:quote.id}]}));
    native(w,'#rest 24h');
    const order=w.s.offers[quote.id], receipt=collectOrder(w.s,c,quote.id);
    assert.equal(order.status,vulnerable?'declined':'accepted');
    if(!vulnerable) take(w,receipt);
    result.repair[vulnerable?'open':'accepted']={status:order.status,refuseBuy:refuseBuy.reason,
        material:w.s.objects[request.material].qty,received:!!receipt.piece};
    reload(w);
}
const w=structuredClone(init);
result.sale={material:request.material,price:quote.price,credit:quote.credit,sale:compareSale(w.s,c,quote)};
take(w,pending);
expectNo('duplicate',w.s,s=>placeOrder(s,c,request));
const practice=native(w,'#practice Quick Slash 1h');
const gain=practice.events.find(e=>e.t==='skill.progress')?.d.gained;
assert(gain>0);
expectNo('early',w.s,s=>collectOrder(s,c,quote.id));
native(w,'#rest 23h');
reload(w);
const gone=structuredClone(w);
field(gone);
expectNo('gone',gone.s,s=>collectOrder(s,c,quote.id));
const loss=structuredClone(w);
change(loss,maker,{status:'dead'});
expectNo('deadOnPickup',loss.s,s=>collectOrder(s,c,quote.id));
expectNo('missingConsent',w.s,s=>collectAndEquip(s,c,{id:quote.id,price:quote.price},w.log.length));
expectNo('wrongPrice',w.s,s=>collectAndEquip(s,c,{id:quote.id,price:1,equip:true},w.log.length));
const piece=take(w,collectOrder(w.s,c,quote.id)).piece;
expectNo('again',w.s,s=>collectOrder(s,c,quote.id));
const pay=sheet(w).gold;
trade(w,maker,[shelf(w).find(l=>l.object===piece)]);
assert(sheet(w).gold<sheet(init).gold);
result.waiting={minutes:w.s.clock.minute-init.s.clock.minute,practicePP:gain,paid:quote.price,
        resale:sheet(w).gold-pay,net:sheet(w).gold-sheet(init).gold};
reload(w);

// A second, real market purchase during the wait leaves too little at pickup.
// Selling it back funds the original commission. No material is paid twice.
{
    const w=structuredClone(init);
    take(w,pending);
    const other=trade(w,maker,[shelf(w).find(l=>l.profile?.base_id==='sword' && l.profile.quality==='superior')]);
    native(w,'#rest 24h');reload(w);
    const short=sheet(w).gold;
    expectNo('broke',w.s,s=>collectOrder(s,c,quote.id));
    trade(w,maker,[shelf(w).find(l=>l.object===other)]);
    const recovered=sheet(w).gold;
    reload(w);
    const item=take(w,collectOrder(w.s,c,quote.id));
    assert.notEqual(w.s.objects[other].profile.piece_id,item.profile.piece_id);
    assert.equal(w.s.objects[request.material].qty,2);
    result.retry={other,short,recovered,paid:item.price,balance:sheet(w).gold,piece:item.piece};
    reload(w);
}

// The previous stall is a generated workshop. For opening hours use an actual
// staffed atlas address, reached with the arrival events used by A0 CP316-02.
{
    const w=start(410,6,'staff');
    assert(fight(w,'wolf',3).won);
    for(const to of ['loc.ashbridge','loc.town.stadt_bild.public.arcane']) put(w,...arrivalEvents(w.s,c,{to}));
    staffCounter(w.s,c,e=>put(w,e));
    const [seller]=tradePartners(w.s);
    const r={...req(w,'staff'),maker:seller};
    const q=take(w,placeOrder(w.s,c,r));
    native(w,'#rest 24h');native(w,'#rest 12h');
    reload(w);
    expectNo('closed',w.s,s=>collectOrder(s,c,q.id));
    native(w,'#rest 9h');
    const p=take(w,collectOrder(w.s,c,q.id));
    native(w,'#equip '+p.piece);
    reload(w);
    result.public={maker:seller,at:w.s.scene.at,paid:p.price,due:q.minutes,elapsed:w.s.clock.minute-540};
}
for(const level of [12,24]) {
    // Selected real special_reward, not a frequency estimate.
    const w=hunt(460,level,'sword',true);
    const m=Object.values(w.s.objects).find(o=>o.kind==='resource'&&o.source?.how==='special_reward');
    assert(m);
    const r={maker,material:m.id,base:'sword'};
    const q=quoteCommission(w.s,c,r);
    assert.equal(q.effects.length,4);
    assert.deepEqual(compareSale(w.s,c,q),[]);
    change(w,buyer,{trade:'goods'});
    const sale=compareSale(w.s,c,q);
    assert.equal(sale.length,1);
    const spare=structuredClone(w),before=sheet(spare).gold;
    trade(spare,buyer,[shelf(spare,buyer).find(l=>l.object===m.id)]);
    assert.equal(sheet(spare).gold-before,sale[0].gold);
    expectNo('soldTrophy'+m.rank,spare.s,s=>placeOrder(s,c,r));
    reload(spare);
    const p=take(w,commission(w.s,c,r));
    assert.equal(w.s.objects[m.id].holder.consumed,'craft');
    native(w,'#equip '+p.piece);
    field(w);
    const next=fight(w,'boar',level<15?14:28,'elite');
    reload(w);
    result.trophy.push({rank:m.rank,id:m.id,effects:q.effects,bid:sale[0].gold,credit:q.credit,
        paid:p.price,origin:p.profile.origin,won:next.won,hp:next.hp});
}
for(const level of [6,18]) {
    const fork=hunt(410,level,'shortbow');
    const boar=level<15?9:21;
    for(const mode of ['plain','quiver','arrow','reload','mismatch','match','frost']) {
        const w=structuredClone(fork);
        const orders=[];
        const order=r=>orders.push(take(w,placeOrder(w.s,c,r)));
        if(!['plain','arrow','reload'].includes(mode)) order(req(w,'quiver','fang',
                ['mismatch','frost'].includes(mode)?'quiver_frostbound':'quiver_keen'));
        if(!['plain','quiver'].includes(mode)) order(req(w,'arrow',mode==='frost'?'pelt':'fang'));
        native(w,'#rest 24h');reload(w);
        for(const q of orders) {
            const receipt=take(w,collectOrder(w.s,c,q.id));
            if(q.source.base==='quiver') native(w,'#equip '+receipt.piece);
            else {
                const key=sortOf(c,receipt.profile);
                if(mode==='reload') native(w,'#quiver unload standard_arrow 10');
                native(w,'#quiver load '+key);
                native(w,'#quiver use '+key);
            }
        }
        const inputs=w.inputs-fork.inputs;
        const arrow=arrowChoices(w.s,c).find(x=>x.on);
        const held=quiverOf(w.s,c).total;
        field(w);
        const shots=[];
        const a=fight(w,'boar',boar,'elite','MEDIUM',false,shots);
        const q=quiverOf(w.s,c);
        assert.equal(q.total,held-a.fired+a.returned);
        reload(w);
        result.arrows.push({level,mode,inputs,paid:orders.reduce((n,o)=>n+o.price,0),
            credit:orders.reduce((n,o)=>n+o.credit,0),bonus:arrow.bonus,key:arrow.key,fired:a.fired,
            special:shots.filter(x=>x!=='standard_arrow').length,recovered:a.returned,load:q.load,reserve:q.reserve,won:a.won,hp:a.hp,sta:a.sta,first:a.strikes[0]});
    }
    const w=hunt(410,level,'sword');
    change(w,maker,{trade:'armor'});
    const p=take(w,commission(w.s,c,req(w,'chainmail')));
    native(w,'#equip '+p.piece);
    assert.equal(sheet(w).equipment.armor.object,p.piece);
    field(w);
    const a=fight(w,'boar',boar,'elite');
    reload(w);
    result.armor.push({level,effect:p.profile.effects[0].id,paid:p.price,hp:a.hp,won:a.won});
}
// A higher ceiling does not refill the bar at delivery.
result.soft=[];
for(const style of ['sword','staff']) {
    const w=hunt(410,6,style);
    const p=take(w,commission(w.s,c,req(w,style,'pelt')));
    native(w,'#equip '+p.piece);
    const resource=style==='staff'?'mp':'sta';
    const cap=deriveCharacter(sheet(w),c)[style==='staff'?'maxMp':'maxSta'];
    const now=sheet(w)[resource];
    native(w,'#rest 1h');
    assert(now<cap && cap===sheet(w)[resource]);
    reload(w);
    result.soft.push({style,resource,cap,now,afterOneHour:sheet(w)[resource]});
}
console.log(JSON.stringify(result,null,2));
