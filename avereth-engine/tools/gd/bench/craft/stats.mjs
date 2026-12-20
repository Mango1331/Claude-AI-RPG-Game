import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';

const [keys,...lines]=readFileSync(new URL('paired.csv',import.meta.url),'utf8').trim().split('\n').map(l=>l.split(','));
const all=lines.map(line=>Object.fromEntries(keys.map((k,i)=>[k,isNaN(+line[i])?line[i]:+line[i]])));
const id=r=>[r.style,r.level,r.seed,r.hidden].join('/');
const byPath=p=>new Map(all.filter(r=>r.path===p).map(r=>[id(r),r]));
const market=byPath('market'),choice=byPath('choice'),alt=byPath('alt'),soft=byPath('soft');
assert.equal(market.size,384);
const paths=['sell','market','bulk','choice','alt','soft'];
const round=x=>Number(x.toFixed(3));
const count=(rows,pred)=>rows.filter(pred).length;
const avg=(rows,fn)=>rows.length?round(rows.reduce((n,r)=>n+fn(r),0)/rows.length):'-';
const inputs=r=>r.huntInputs+r.inputs+r.fieldInputs;
const pair=r=>market.get(id(r));
// Descriptive only: a seed is deliberately reused across several conditions.
function wilson(n,hits) {
    const z=1.959963984540054,p=hits/n,b=1+z*z/n;
    const spread=z*Math.sqrt(p*(1-p)/n+z*z/(4*n*n));
    return [-1,1].map(s=>round((p+z*z/(2*n)+s*spread)/b));
}
function mcnemar(a,b) {
    const n=a+b;
    let x=2**(-n),p=x;
    for(let i=1;i<=Math.min(a,b);i++) {x*=(n+1-i)/i;p+=x;}
    return Number(Math.min(1,2*p).toPrecision(4));
}
function describe(rows) {
    const n=rows.length,wins=count(rows,r=>r.won);
    const gains=count(rows,r=>r.won && !pair(r).won),losses=count(rows,r=>!r.won && pair(r).won);
    const both=rows.filter(r=>r.won&&pair(r).won);
    const twenty=(a,b)=>Math.abs(a.hp-b.hp)>=.2*a.hpCap;
    let weight='-';
    if(rows[0].path==='choice') weight=count(rows,r=>{
        const values=[r,alt.get(id(r)),soft.get(id(r))].map(x=>x.hp);
        return Math.max(...values)-Math.min(...values)>=.2*r.hpCap;
    });
    return {n,wins,gains,losses,p:mcnemar(gains,losses),low:wilson(n,wins)[0],high:wilson(n,wins)[1],
        crafted:count(rows,r=>r.parts),avgGold:avg(rows,r=>r.gold),avgPaid:avg(rows,r=>r.paid),
        avgSold:avg(rows,r=>r.sold),avgHP:avg(rows,r=>r.hp),avgMP:avg(rows,r=>r.mp),avgSTA:avg(rows,r=>r.sta),
        avgXP:avg(rows,r=>r.xp),avgPP:avg(rows,r=>r.pp),avgHits:avg(rows,r=>r.actions),avgEntry:avg(rows,r=>r.entry),
        avgInputs:avg(rows,inputs),jointPct:round(100*(rows.reduce((n,r)=>n+inputs(r)-r.inputs+r.joined,0)/rows.reduce((n,r)=>n+inputs(pair(r)),0)-1)),extraPct:round(100*(rows.reduce((n,r)=>n+inputs(r),0)/rows.reduce((n,r)=>n+inputs(pair(r)),0)-1)),
        diffGold:avg(rows,r=>r.gold-pair(r).gold),diffHP:avg(rows,r=>r.hp-pair(r).hp),
        diff20:count(rows,r=>twenty(r,pair(r))),weight,both:both.length,faster:count(both,r=>r.actions<pair(r).actions),
        slower:count(both,r=>r.actions>pair(r).actions),deltaCost:avg(both,r=>r.cost-pair(r).cost),
        deltaEntry:avg(rows,r=>r.entry-pair(r).entry),deltaInputs:avg(both,r=>inputs(r)-inputs(pair(r)))};
}
const out=[];
for(const group of ['total','rank','level','style','style+rank','style+hidden','style+level+hidden','style+quality']){
    const cells=new Map();
    for(const marketRow of market.values()){
        const cell=group.split('+').map(k=>marketRow[k]??'all').join('/');
        if(!cells.has(cell))cells.set(cell,new Set());
        cells.get(cell).add(id(marketRow));
    }
    for(const [cell,ids] of cells)for(const path of paths){
        const rows=all.filter(r=>r.path===path&&ids.has(id(r)));
        for(const r of rows){
            assert.equal(r.rng,pair(r).rng);
            assert.equal(r.hp0,pair(r).hp0);
            assert.equal(r.hpCap,pair(r).hpCap);
            if(path==='bulk') {
                const b=r.parts?choice.get(id(r)):pair(r);
                for(const k of ['actions','won','hp','mp','sta','entry','effect'])assert.equal(r[k],b[k]);
            }
        }
        out.push({group,cell,path,...describe(rows)});
    }
}
console.log([Object.keys(out[0]),...out.map(r=>Object.values(r))].map(x=>x.join(',')).join('\n'));
