import {readFileSync,writeFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const {fields,cells,controls,arms} = JSON.parse(readFileSync(new URL('./pairs.json',import.meta.url)));
const mean = xs => +(xs.reduce((a,b)=>a+b,0)/xs.length).toFixed(3);
const won = r=>r[0]==='won';

// Per fixed situation only. Heterogeneous strata are descriptive.
function wilson(x,n) {
    const z=1.96, q=x/n, d=1+z*z/n, c=(q+z*z/(2*n))/d;
    const h=z*Math.sqrt((q*(1-q)+z*z/(4*n))/n)/d;
    return [+Math.max(0,c-h).toFixed(4),+Math.min(1,c+h).toFixed(4)];
}
function mcnemar(b,c) {
    const n=b+c;
    let bin=2**(-n), p=bin;
    for(let i=1;i<=Math.min(b,c);i++) { bin*=(n-i+1)/i; p+=bin; }
    return +Math.min(1,2*p).toFixed(6);
}
function describe(rows,intervals=false) {
    const stats={};
    for (const arm of Object.keys(arms)) {
        const a = rows.map(r=>r.out[arm]);
        const wins = a.filter(won).length;
        stats[arm] = {wins,means:Object.fromEntries(fields.slice(1,7).map((field,i)=>[field,mean(a.map(r=>r[i+1]))])),
            ...(intervals?{wilson95:wilson(wins,a.length)}:{})};
    }
    const pairs = {};
    for (const [left,right] of [['A','V1'],['A','V2'],['A','V2_safe'],['A','V2_look'],
        ['A_look','V2_look'],['V1','V1_safe'],['V2','V2_look'],['V2_safe','V2_counter']]) {
        const b=rows.filter(r=>won(r.out[left])&&!won(r.out[right])).length;
        const c=rows.filter(r=>!won(r.out[left])&&won(r.out[right])).length;
        pairs[left+'→'+right] = {lost:b,gained:c,...(intervals?{exact:mcnemar(b,c)}:{})};
    }
    const both = rows.filter(r=>r.safe && r.counter);
    const choice = {};
    for(const arm of ['A','V2']) {
        const d=both.map(r=>r.out[arm+'_counter'][1]-r.out[arm+'_safe'][1]);
        choice[arm] = {both:d.length, counterBetter:d.filter(x=>x>0).length,
            safeBetter:d.filter(x=>x<0).length, delta20:d.filter(x=>Math.abs(x)>=20).length,
            winChanged:both.filter(r=>won(r.out[arm+'_counter'])!==won(r.out[arm+'_safe'])).length,
            counterAtLessCost:both.filter(r=> {
                const a=r.out[arm+'_counter'],b=r.out[arm+'_safe'];
                return won(a) && won(b) && a[5]<b[5] && a[1]<b[1];
            }).length};
    }
    const used={};
    for(const r of rows.filter(r=>r.round)) used[r.choices.v2]=(used[r.choices.v2]||0)+1;
    return {n:rows.length,cues:rows.filter(r=>r.round).length,safe:rows.filter(r=>r.safe).length,
        counter:rows.filter(r=>r.counter).length,used,stats,pairs,choice};
}

const summarize = cs=>describe(cs.flatMap(c=>c.pairs));
const oneBy = get=>Object.fromEntries([...new Set(cells.map(get))].map(k=>[k,summarize(cells.filter(c=>get(c)===k))]));
assert.equal(cells.length,48);
assert.equal(new Set(cells.flatMap(c=>c.pairs.map(r=>r.seed))).size,768);
const out = {controls:controls.length,overall:summarize(cells),
    rank:oneBy(c=>c.rank),style:oneBy(c=>c.style),anchor:oneBy(c=>c.sc.opponent.anchor),
    cell:oneBy(c=>c.style+'.'+c.sc.opponent.anchor),
    fixed:cells.map(({style,rank,sc,pairs})=>({style,rank,sc,...describe(pairs,true)}))};
writeFileSync(new URL('./summary.json',import.meta.url),JSON.stringify(out)+'\n');
for (const set of [{ALL:out.overall},out.rank,out.style,out.anchor,out.cell]) {
    for (const [k,v] of Object.entries(set)) console.log(k,v.n,v.cues,v.safe,v.counter,
        Object.values(v.stats).map(a=>a.wins).join('/'),JSON.stringify(v.choice));
}
console.log(out.overall);
