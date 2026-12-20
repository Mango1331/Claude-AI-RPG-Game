import {load} from '../sim/combat.mjs';
import {fixture,matrix} from './profiles.mjs';
import {fight} from './fights.mjs';

const c=await load();
const rows=new Map();
console.log('build,scene,policy,n,wins,hp,sta,turns,evasive,onlyVsWatch,watchOnly');
for (const cell of matrix()) {
    if (!['knife','bow'].includes(cell.build)) continue;
    const make=fixture(c,cell);
    for(let i=0;i<24;i++) for (const kind of ['sweep','spring']) {
        let control;
        for(const policy of ['watch','routine','layer']) {
            const ctx=make(9920+i);
            const r=fight(ctx,'tell',policy,kind);
            control ??= r;
            const key=[cell.build,cell.scene,policy].join(',');
            if (!rows.has(key)) rows.set(key,Array(8).fill(0));
            const total=rows.get(key);
            const used=ctx.enc.log.filter(x=>x.actor==='pc'&&x.skill==='rogue.evasive_step').length;
            [1,r.hp>0,r.hp,r.sta,r.turns,used,!control.hp&&r.hp>0,!r.hp&&control.hp>0]
                .forEach((value,j)=>total[j]+=Number(value));
        }
    }
}
for(const [k,v] of rows) console.log([k,...v].join(','));
