import assert from 'node:assert/strict';
import {writeFileSync} from 'node:fs';
import {start,styles,c,sheet,fight,shop,shelf,trade,sell,field,reload,native,maker,take} from './game.mjs';
import {quoteCommission,placeOrder,collectOrder,collectAndEquip} from './order.mjs';
import {deriveCharacter} from '../../../../src/derived.js';

const pairs=[[6,3,9],[12,3,14],[18,15,21],[24,15,28]];
const families={sword:'melee',dagger:'precision',shortbow:'bow',staff:'focus'};
const paths=['sell','market','bulk','choice','alt','soft'];
const seeds=Array.from({length:12},(_,i)=>410+i);
const rows=[];
const part=(w,type)=>Object.values(w.s.objects).find(o=>o.material===type);
const prep=(w,path,rank)=>{
    const startInputs=w.inputs,startGold=sheet(w).gold,minute=w.s.clock.minute;
    const material=part(w,path==='soft'?'pelt':'fang').id;
    const req={maker,material,base:w.style,variant:path==='bulk'?'bulk':'choice'};
    const effect=quoteCommission(w.s,c,req).effects?.[path==='alt'?1:0];
    const q=quoteCommission(w.s,c,{...req,effect});
    if(path==='bulk' && q.refuse) assert.equal(q.refuse,'quantity');
    else assert(effect && q.profile && q.profile.rank===rank,q.refuse);
    const order=['market','sell'].includes(path) || q.refuse ? null : take(w,placeOrder(w.s,c,{...req,effect},q));
    if(order) {
        reload(w);
        assert.equal(collectOrder(w.s,c,q.id).refuse,'not ready');
    }
    const sold=sell(w);
    let piece,paid=0;
    if(path!=='sell' && !order) {
        const ls=shelf(w).filter(l=>l.profile?.slot==='weapon' && l.profile.rank===rank &&
                l.profile.family===families[w.style] && l.price_gold<=sheet(w).gold);
        const line=ls.find(l=>l.profile.quality==='superior') || ls.find(l=>l.profile.quality==='fine');
        assert(line);
        piece=trade(w,maker,[line]);
        paid=line.price_gold;
    }
    native(w,'#rest 24h');
    assert.equal(w.s.clock.minute-minute,1440);
    const at=w.log.length;
    const batch=order && collectAndEquip(w.s,c,{id:q.id,price:q.price,equip:true},at);
    if(order) {
        const receipt=take(w,collectOrder(w.s,c,order.id));
        piece=receipt.piece;
        paid=receipt.price;
        assert.equal(paid,q.price);
        assert(collectOrder(w.s,c,q.id).refuse);
    }
    if(piece) {
        native(w,'#equip '+piece);
        assert.equal(sheet(w).equipment.weapon.object,piece);
    }
    assert.equal(sheet(w).gold,startGold+sold-paid);
    const profile=sheet(w).equipment.weapon.profile;
    if(order) {
        assert.deepEqual(profile,q.profile);
        assert.deepEqual(batch.events,w.log.slice(at));
    }
    const dv=deriveCharacter(sheet(w),c);
    reload(w);
    return {path,effect:profile?.effects?.[0]?.id||'-',quality:profile?.quality||'starter',
            parts:order?.qty||0,credit:order?.credit||0,lag:order?.minutes||0,inputs:w.inputs-startInputs,joined:w.inputs-startInputs-(order?1:0),
            paid,sold,gold:sheet(w).gold,hp0:sheet(w).hp,hpCap:dv.maxHp,mpCap:dv.maxMp,staCap:dv.maxSta,mp0:sheet(w).mp,sta0:sheet(w).sta};
};
for(const [level,wolf,boar] of pairs) for(const style of Object.keys(styles)) {
    const rank=level<15?'F':'E',band=['staff','shortbow'].includes(style)?'MEDIUM':'ENGAGED';
    for(const seed of seeds) {
        const fork=start(seed,level,style);
        const hunt=fight(fork,'wolf',wolf);
        assert(hunt.won);
        shop(fork);
        reload(fork);
        const fangs=part(fork,'fang').qty;
        let rng;
        for(const path of paths) {
            const w=structuredClone(fork);
            const setup=prep(w,path,rank);
            rng??=w.s.rng;
            assert.deepEqual(w.s.rng,rng);
            field(w);
            for(const hidden of [false,true]) {
                const b=structuredClone(w),inputs=b.inputs;
                const {strikes,won,...result}=fight(b,'boar',boar,'elite',band,hidden);
                reload(b);
                rows.push({style,rank,level,wolf,boar,seed,fangs,huntXP:hunt.xp,huntPP:hunt.pp,huntActions:hunt.actions,huntInputs:fork.inputs,
                    ...setup,hidden:+hidden,rng:rng.n,won:+won,...result,levelEnd:sheet(b).level,
                    entry:strikes[0]??0,damage:strikes.reduce((x,y)=>x+y,0),fieldInputs:b.inputs-inputs});
            }
        }
    }
    console.log(style,level,rows.length);
}
assert.equal(rows.length,pairs.length*Object.keys(styles).length*seeds.length*paths.length*2);
const data=[Object.keys(rows[0]),...rows.map(r=>Object.values(r))];
assert(data.every(row=>row.every(x=>typeof x==='number'?Number.isFinite(x):typeof x==='string'&&!x.includes(','))));
writeFileSync(new URL('paired.csv',import.meta.url),data.map(row=>row.join(',')).join('\n')+'\n');
