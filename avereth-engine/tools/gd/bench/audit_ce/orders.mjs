// Standalone probe of order lifetime through A0 re-pricing + refusal, no model.
// For the old protocol replay material + conditional offer, omitting the new acceptance.
import assert from 'node:assert/strict';
import {start,shop,fight,c,maker,take,put,native,reload,sheet} from '../craft/game.mjs';
import {placeOrder,collectOrder} from '../craft/order.mjs';
import {playerTurnV4} from '../../../../src/v4/turn.js';
import {applyWorld} from '../../../../src/v4/world.js';
import {LINE} from '../../../../tests/v4/chain_lib.js';
const rows=[];
for(const [level,wolf] of [[6,3],[18,15]])for(const base of ['sword','quiver','arrow']){
    const pre=start(410,level,'sword');assert(fight(pre,'wolf',wolf).won);shop(pre);
    const fang=Object.values(pre.s.objects).find(o=>o.material==='fang');
    const order=placeOrder(pre.s,c,{maker,material:fang.id,base});
    assert(order.profile,order.refuse);
    for(const state of ['open','accepted'])for(const action of ['decline','reprice']){
        const w=structuredClone(pre);
        put(w,...order.events.filter(e=>state==='accepted'||e.t!=='offer.closed'));
        assert.equal(w.s.offers[order.id].status,state);
        reload(w);
        const initialGold=sheet(w).gold;
        assert.equal(w.s.objects[fang.id].qty,fang.qty-1);
        if(action==='decline'){
            const cmd={seq:1,type:'offer.decline',offer:order.id,quote:'I decline'};
            take(w,playerTurnV4(w.s,c,cmd.quote,{c:true,commands:[cmd]}));
        }else{
            const line=LINE(order.what,order.gross,order.gross+' gold for the '+order.what,order.units);
            const answer={expected:{},deltas:[{seq:1,type:'offer',seller:maker,lines:[line]}]};
            const response=applyWorld(w.s,c,answer,{prose:'Beren says, "'+line.said+'."'});
            const reoffer=response.events.find(e=>e.t==='offer.created'&&e.d.offer.lines.some(l=>l.what===order.what&&l.terms==='firm'));
            assert(reoffer,'no replacement price');
            if(state==='accepted'&&order.profile.piece_id)assert.notEqual(reoffer.d.offer.lines[0].profile?.piece_id,order.profile.piece_id);
            put(w,...response.events);
        }
        reload(w);
        assert.equal(sheet(w).gold,initialGold);
        native(w,'#rest 24h');
        const receipt=collectOrder(w.s,c,order.id);
        const status=w.s.offers[order.id].status;
        if(state==='accepted'){
            assert.equal(status,'accepted');
            take(w,receipt);
            assert.equal(receipt.price,order.price);
            assert.deepEqual(w.s.objects[receipt.piece].profile,order.profile);
            assert.equal(sheet(w).gold,initialGold-order.price);
            reload(w);
            assert.equal(collectOrder(w.s,c,order.id).events.length,0);
        }else{
            assert.equal(status,action==='decline'?'declined':'repriced');
            assert.equal(receipt.events.length,0);
            assert.equal(sheet(w).gold,initialGold);
        }
        rows.push({level,base,state,action,status,partSpent:fang.qty-(w.s.objects[fang.id]?.qty||0),
            paid:initialGold-sheet(w).gold,piece:!!receipt.piece});
    }
}
console.log(JSON.stringify(rows,null,2));
