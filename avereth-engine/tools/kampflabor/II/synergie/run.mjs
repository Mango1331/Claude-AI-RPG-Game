import assert from 'node:assert/strict';
import {load} from '../../../sim/combat.mjs';
import {builds,recruit,scene,scenes,budgets} from './setup.mjs';
import {match,policies} from './match.mjs';

const c=await load();
const metrics=['win','other','hp','sta','mp','shots','turns','links','wards','health','shifts'];
const sum=(sample,key)=>sample.reduce((n,r)=>n+r[key],0);
const ordinary=policies.slice(0,6);
const stronger=(rows,a,b)=>sum(rows[b],'win')-sum(rows[a],'win') ||
    sum(rows[b],'hp')-sum(rows[a],'hp') || sum(rows[a],'turns')-sum(rows[b],'turns') || a.localeCompare(b);
const show=process.argv.slice(2);
if (show.length) {
    const [build,passive,place,budget,policy,seed]=show;
    const {state,ids,training}=recruit(c,build,passive==='leech');
    const trace=[];
    const result=match(scene(state,c,scenes[place],place,budgets[budget])(Number(seed)),ids,policy,trace);
    console.log(JSON.stringify({training,ids,trace,result},null,2));
    process.exit(0);
}

const rows=[['build','passive','foes','stock','bestControl','policy','n',...metrics,'vsMix','vsMixLost',
    'vsBest','vsBestLost','vsCut','vsCutLost','vsWard','vsWardLost','flipToWard','flipToCut'].join(',')];
for (const build of Object.keys(builds)) for (const leech of [false,true]) {
    const {state,ids}=recruit(c,build,leech);
    for (const [place,foes] of Object.entries(scenes)) {
        let full;
        for (const [stock,pools] of Object.entries(budgets)) {
            const start=scene(state,c,foes,place,pools);
            const batch=(first,n,list)=>Object.fromEntries(list.map(policy=>[policy,
                Array.from({length:n},(_,i)=>match(start(first+i),ids,policy))]));
            const calibration=batch(12400,4,ordinary);
            const best=ordinary.toSorted((a,b)=>stronger(calibration,a,b))[0];
            const test=batch(12500,24,policies);
            if (stock==='full') full=test;
            for (const [policy,arr] of Object.entries(test)) {
                const compare=ref=>[1,-1].map(dir=>arr.filter((r,i)=>(r.win-test[ref][i].win)*dir>0).length);
                const flip=(a,b)=>arr.filter((_,i)=>test[a][i].win>test[b][i].win && full[a][i].win<full[b][i].win).length;
                // Count reversals only once per paired sample, on the read row.
                rows.push([build,leech?'leech':'none',place,stock,best,policy,arr.length,...metrics.map(k=>sum(arr,k)),
                    ...['mix',best,'cut','ward'].flatMap(compare),...(policy==='read'?[flip('ward','cut'),flip('cut','ward')]:['',''])].join(','));
                assert.equal(sum(arr,'other'),0,'review non-defeat outcomes before comparing winners');
            }
        }
    }
}
console.log(rows.join('\n'));
