import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=file=>readFileSync(new URL(file,import.meta.url),'utf8').trim();
const [columns,...data]=read('bear.csv').split('\n').map(l=>l.split(','));
const pairs=data.map(row=>Object.fromEntries(row.map((v,i)=>[columns[i],Number.isFinite(+v)?+v:v])));
assert.equal(pairs.length,384);
function compare(group){
    const sum=f=>group.reduce((a,x)=>a+f(x),0);
    return {n:group.length,win0:sum(x=>x.win0),win1:sum(x=>x.win1),
        only0:sum(x=>+(x.win0>x.win1)),only1:sum(x=>+(x.win1>x.win0)),
        moreEntry1:sum(x=>x.entry1-x.entry0),lessCost1:sum(x=>x.cost0-x.cost1),
        faster0:sum(x=>+(x.win0&&x.win1&&x.rounds0<x.rounds1)),
        faster1:sum(x=>+(x.win0&&x.win1&&x.rounds1<x.rounds0))};
}
const by=(fn,values)=>Object.fromEntries(Object.entries(Object.groupBy(values,fn)).map(([k,g])=>[k,compare(g)]));
const bear=by(x=>x.kind+' '+x.style,pairs);
const openBow=by(x=>x.kind,pairs.filter(x=>x.style==='shortbow'&&x.opening===1));
const orders=JSON.parse(read('orders.json'));
const receipts=Object.entries(Object.groupBy(orders,x=>x.state)).map(([state,rs])=>({state,n:rs.length,
    received:rs.filter(x=>x.piece).length,loss:rs.filter(x=>!x.piece&&x.partSpent).length}));
const guild=JSON.parse(read('guild.json'));
const field=guild.rows.filter(x=>x.choice);
const routes={n:field.length,guideFasterByTen:field.filter(x=>x.minutes-x.guide===10).length,
    explicitOrInGoal:field.filter(x=>x.explicitOrInGoal).length,
    waitActions:field.map(x=>x.waitActions).sort((a,b)=>a-b)};
assert(!guild.rows.some(r=>r.issue));
// Re-read the original pairs independently, matching on style, level, seed and awareness.
const [keys,...trials]=read('../craft/paired.csv').split('\n').map(l=>l.split(','));
const source=trials.map(row=>Object.fromEntries(row.map((v,i)=>[keys[i],v])));
const key=r=>[r.style,r.level,r.seed,r.hidden].join('/');
const choices=new Map(source.filter(x=>x.path==='choice').map(x=>[key(x),x]));
const control=source.filter(x=>x.path==='market');
assert.equal(new Set(control.map(key)).size,choices.size);
const market=Object.entries(Object.groupBy(control,x=>x.quality)).map(([quality,rs])=>{
    const alt=rs.map(r=>choices.get(key(r)));
    assert(alt.every((x,i)=>x.quality==='superior'&&x.rng===rs[i].rng));
    const wins=g=>g.filter(x=>x.won==='1').length;
    return {quality,n:rs.length,control:wins(rs),choice:wins(alt),switches:rs.filter((x,i)=>x.won!==alt[i].won).map(key)};
});
console.log(JSON.stringify({receipts,market,bear,openBow,boards:guild.summary,routes},null,2));
