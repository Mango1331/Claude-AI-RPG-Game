import {load} from '../../../sim/combat.mjs';
import {builds,recruit,scene,scenes,budgets} from './setup.mjs';
import {match} from './match.mjs';
import assert from 'node:assert/strict';

const c=await load();
const rows=[['build','passive','foes','stock','policy','n','win','hp','turns','links','sta','mp','vsCut','vsCutLost'].join(',')];
for (const build of Object.keys(builds)) for (const leech of [false,true]) {
    const {state,ids}=recruit(c,build,leech);
    for (const [place,foes] of Object.entries(scenes)) for (const [stock,pools] of Object.entries(budgets)) {
        const start=scene(state,c,foes,place,pools);
        let cut;
        for (const policy of ['cut','mix','ward','light']) {
            const runs=Array.from({length:16},(_,i)=>match(start(12600+i),ids,policy));
            if (!cut) cut=runs;
            assert.ok(runs.every(r=>!r.other));
            const sum=k=>runs.reduce((total,r)=>total+r[k],0);
            const exclusive=d=>runs.filter((r,i)=>(r.win-cut[i].win)*d>0).length;
            rows.push([build,leech?'leech':'none',place,stock,policy,runs.length,
                ...['win','hp','turns','links','sta','mp'].map(sum),exclusive(1),exclusive(-1)].join(','));
        }
    }
}
console.log(rows.join('\n'));
