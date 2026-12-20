// Unseen combatant and seeds. Force equal weapon base, quality and rank by comparing
// commissioned siblings from the very same fang, not differently priced market tiers.
import assert from 'node:assert/strict';
import {start,shop,fight,c,maker,take,native,reload,sheet,styles,field} from '../craft/game.mjs';
import {quoteCommission,placeOrder,collectOrder} from '../craft/order.mjs';
const rows=[];
for(const [rank,level,wolf,enemy] of [['F',6,3,9],['E',18,15,21]])for(const style of Object.keys(styles)){
    for(let seed=520;seed<532;seed++){
        const w=start(seed,level,style);assert(fight(w,'wolf',wolf).won);shop(w);
        const req={maker,material:Object.values(w.s.objects).find(o=>o.material==='fang').id,base:style};
        const q=quoteCommission(w.s,c,req);
        assert.equal(q.effects.length,2);
        const band=['staff','shortbow'].includes(style)?'MEDIUM':'ENGAGED';
        const pairs=[];
        for(const effect of q.effects){
            const r=structuredClone(w);
            const o=take(r,placeOrder(r.s,c,{...req,effect}));
            native(r,'#rest 24h');
            const receipt=take(r,collectOrder(r.s,c,o.id));
            native(r,'#equip '+receipt.piece);
            assert.equal(sheet(r).equipment.weapon.profile.effects[0].id,effect);
            assert.equal(sheet(r).equipment.weapon.profile.rank,rank);
            field(r);reload(r);
            pairs.push(r);
        }
        const check=r=>{
            const {effects,...weapon}=sheet(r).equipment.weapon.profile;
            return {weapon,rng:r.s.rng,hp:sheet(r).hp,mp:sheet(r).mp,sta:sheet(r).sta};
        };
        assert.deepEqual(check(pairs[0]),check(pairs[1]));
        for(const kind of ['normal','elite'])for(const opening of [false,true]){
            const row={rank,style,seed,kind,opening:+opening};
            for(const [i,r] of pairs.entries()){
                const p=structuredClone(r);
                const x=fight(p,'bear',enemy,kind,band,opening);
                reload(p);
                Object.assign(row,{['effect'+i]:q.effects[i],['paid'+i]:sheet(w).gold-sheet(r).gold,['win'+i]:+x.won,['hp'+i]:x.hp,
                    ['rounds'+i]:x.actions,['entry'+i]:x.strikes[0]??0,['cost'+i]:x.cost});
            }
            rows.push(row);
        }
    }
}
console.log([Object.keys(rows[0]),...rows.map(r=>Object.values(r))].map(row=>row.join(',')).join('\n'));
