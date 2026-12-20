// Coupled budgets. The guild host and the deterministic contact lab share
// one event history. Only the two narrative boundaries use scripted replies.
import assert from 'node:assert/strict';
import {writeFileSync} from 'node:fs';
import '../guild/loader.mjs';
import {done} from './stable.mjs';
const {play}=await import('../guild/paths.mjs');
done();
const {messageEvents,foldChat}=await import('../../../../src/host.js');
const {assignStat}=await import('../../../../src/progression.js');
const {classOffer,acceptClass}=await import('../../../../src/v4/class_growth.js');
const {staffCounter}=await import('../../../../src/v4/shop_staff.js');
const {tradeOpenNow}=await import('../../../../src/v4/settlement.js');
const {fixedAddress}=await import('../../../../src/v4/geography.js');
const {chartedTrip}=await import('../../../../src/v4/atlas_access.js');
const {populationsOf}=await import('../../../../src/v4/population.js');
const {c,travel,search,fight,rest,fork,clue,reload,put,sheet}=await import('./game.mjs');
const {shelf,trade,native}=await import('../craft/game.mjs');
const {commission,quoteCommission}=await import('../craft/order.mjs');
const {build}=await import('../combat/harness.mjs');

function next(w,name,species) {
    const t=chartedTrip(w.s,c,name);
    assert.ok(t,name);
    put(w,...t.events);
    travel(w,t.id,t.option.minutes);
    w.p=populationsOf(w.s,t.id).find(p=>p.species===species);
}
function resume(cls,seed,arm,host) {
    const chat=JSON.parse(JSON.stringify(host.continuation));
    const style=cls==='Warrior'?'shield':'bow';
    const w={style,log:chat.flatMap(messageEvents),s:foldChat(chat).state,inputs:0};
    reload(w);
    const start=sheet(w).gold;
    assert.equal(start,host.after.gold);
    const b=build(style,sheet(w).level,'balanced');
    const before=sheet(w).free_points;
    assert.equal(before,5*(sheet(w).level-1));
    for(const [k,v] of Object.entries(b.stats)) {
        put(w,...assignStat(sheet(w),k,v*(before/5),c).events); w.inputs++;
    }
    const pick=classOffer(w.s).options.find(o=>o.direction===b.direction)||classOffer(w.s).options[0];
    const accepted=acceptClass(w.s,c,pick.id);
    assert.ok(accepted.booked,accepted.refuse); put(w,...accepted.events); w.inputs++;
    rest(w);
    next(w,'Pale Wicks','peat boar');
    const normal=fight(w,search(w));
    assert.equal(normal.outcome,'won'); assert.ok(clue(w.s,c,w.p.key));
    const single=fight(w,search(w,{follow:true}),'counter');
    assert.equal(single.outcome,'won');
    reload(w);
    travel(w,'loc.alderwatch');
    const market=Object.values(w.s.places).find(p=>fixedAddress(w.s,p.id)?.role==='game');
    travel(w,market.id);
    if(!tradeOpenNow(w.s)) rest(w,(1440+480-w.s.clock.minute%1440)%1440);
    staffCounter(w.s,c,e=>put(w,e));
    const person=role=>w.s.scene.present.find(id=>w.s.entities[id].trade===role);
    const buyer=person('loot'),maker=person('smith');
    const part=Object.values(w.s.objects).find(o=>o.material==='tusk');
    const req={maker,material:part.id,base:style==='shield'?'sword':'shortbow'};
    const q=quoteCommission(w.s,c,req);
    assert.ok(!q.refuse,q.refuse);
    const sell=z=>{
        const lots=shelf(z,buyer).filter(l=>z.s.objects[l.object]?.source?.how==='loot');
        if(lots.length) trade(z,buyer,lots);
        reload(z);
    };
    const settle=z=>{
        const cash=sheet(z).gold;
        next(z,'Crownless Horns','frost worm');
        rest(z);
        const third=fight(z,search(z));
        reload(z);
        return {cash,third};
    };
    const z=fork(w);
    sell(z);
    const plain=settle(z);
    const order=commission(w.s,c,req);
    let work;
    if(order.refuse) {
        assert.equal(order.refuse,'insufficient gold');
        assert.equal(order.events.length,0);
        assert.ok(plain.cash<q.price);
        work={blocked:order.refuse};
    } else {
        put(w,...order.events); w.inputs+=order.inputs;
        native(w,'#equip '+order.piece);
        assert.equal(sheet(w).equipment.weapon.object,order.piece);
        sell(w);
        work=settle(w);
    }
    return {seed,cls,arm,host:host.after,start,pick:pick.id,normal,single,offer:q.what,price:q.price,plain,work};
}
const rows=[];
for(const cls of ['Warrior','Rogue']) for(const seed of [2,14]) {
    const base={cls,seed,level:17,saveAfter:true};
    const original=await play({...base,version:'current'});
    const small=await play({...base,version:'split'});
    const long=await play({...base,version:'split',prefix:small.continuation,after:true,mode:'clear'});
    for(const [arm,r] of [['old',original],['local',small],['field',long]]) {
        if(r.status==='not listed') {rows.push({cls,seed,arm,missing:true});continue;}
        const row=resume(cls,seed,arm,r);
        rows.push(row);
        console.log(cls,seed,arm,row.start,row.price,row.plain.cash,row.work.cash??row.work.blocked);
    }
}
writeFileSync(new URL('session.json',import.meta.url),JSON.stringify(rows,null,2)+'\n');
