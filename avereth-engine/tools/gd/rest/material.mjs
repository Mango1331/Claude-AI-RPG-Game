import {start,shop,sheet,c,fight,field,reload,native,maker,take} from '../bench/craft/game.mjs';
import {placeOrder,quoteCommission,collectOrder} from '../bench/craft/order.mjs';
import {deriveCharacter} from '../../../src/derived.js';
import {combatSkillInfo} from '../../../src/ui/model/combat_view.js';
import assert from 'node:assert/strict';
import {writeFileSync} from 'node:fs';

const rows=[];
for(const [level,wolf,boar] of [[6,3,9],[18,15,21]]){
    const base=start(410,level,'sword');
    assert.ok(fight(base,'wolf',wolf).won);
    shop(base);
    for(const [part,effect] of [['fang','rampart_v1'],['pelt','breath_v1']]){
        const w=structuredClone(base);
        const material=Object.values(w.s.objects).find(o=>o.material===part).id;
        const req={maker,material,base:'sword',variant:'choice',effect};
        const q=quoteCommission(w.s,c,req);
        assert.ok(!q.refuse,q.refuse);
        take(w,placeOrder(w.s,c,req,q));
        native(w,'#rest 24h');
        const receipt=take(w,collectOrder(w.s,c,q.id));
        const before=sheet(w).sta;
        native(w,'#equip '+receipt.piece);
        const after=sheet(w).sta,maximum=deriveCharacter(sheet(w),c).maxSta;
        assert.equal(before,after);
        field(w);
        const arm=rest=>{
            const x=structuredClone(w);
            if(rest)native(x,'#rest 10');
            const sta=sheet(x).sta,info=combatSkillInfo(x.s,c,'warrior.quick_slash');
            const battle=fight(x,'boar',boar);
            reload(x);
            return {sta,cost:info.amount,uses:Math.floor(sta/info.amount),first:battle.strikes[0],actions:battle.actions,won:battle.won,remaining:battle.sta};
        };
        rows.push({level,part,effect,price:q.price,before,after,maximum,immediate:arm(false),rest10:arm(true)});
    }
}
for(const i of [0,2])assert.ok(rows[i+1].maximum>rows[i].maximum);
writeFileSync(new URL('material.json',import.meta.url),JSON.stringify(rows,null,2)+'\n');
console.log(JSON.stringify(rows));
