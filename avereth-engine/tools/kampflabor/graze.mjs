// Follow-up: same first warning and first turn, no automatic loss of the next hostile strike at SHORT.
import {load} from '../sim/combat.mjs';
import {matrix,fixture} from './profiles.mjs';
import {fight} from './fights.mjs';
import assert from 'node:assert/strict';
const c=await load();
const rows=new Map();
console.log('slice,first,mode,policy,n,wins,hp,round,sta,mp,onlyWatch,onlyRoutine');
for(const cell of matrix()) {
    const make=fixture(c,cell);
    for(let seed=9600;seed<9612;seed++) {
        const run=(mode,policy,kind='-')=>fight(make(seed),mode,policy,kind);
        function collect(first,mode,policy,r,watch=0,routine=0) {
            for(const slice of ['all',cell.scene,cell.build]) {
                const key=[slice,first,mode,policy].join(',');
                if (!rows.has(key)) rows.set(key,Array(8).fill(0));
                const v=rows.get(key);
                [1,Number(r.outcome==='win'),r.hp,r.round,r.sta,r.mp,watch,routine].forEach((a,i)=>v[i]+=a);
            }
        }
        collect('-','gd5','routine',run('gd5','routine'));
        for (const kind of ['sweep','spring']) {
            let firstAction;
            for (const mode of ['tell','graze']) {
                const a=run(mode,'routine',kind),b=run(mode,'watch',kind);
                if (mode==='tell') firstAction=[a.choice,b.choice];
                else assert.deepEqual([a.choice,b.choice],firstAction);
                collect(kind,mode,'routine',a);
                collect(kind,mode,'watch',b,Number(!a.hp&&b.hp>0),Number(!b.hp&&a.hp>0));
            }
        }
    }
}
for(const [k,v] of rows) console.log([k,...v].join(','));
