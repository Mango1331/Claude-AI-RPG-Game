import {done} from './stable.mjs';
import assert from 'node:assert/strict';
import {writeFileSync} from 'node:fs';
const {c,sites,begin,fork,reload,rest,search,fight,clue}=await import('./game.mjs');
const {occurs}=await import('./trail.mjs');

done();
const rows=[], counts=[];
const population=Array.from({length:1024},(_,i)=>i+1);
const enrolled=new Map();
for (const site of sites) {
    const {p,s}=begin(site,1,'shield');
    const atlas=s.places[p.area].atlas;
    const valid=population.filter(n=>occurs(n,atlas,p.species));
    const seeds=valid.slice(0,8);
    counts.push({site,atlas,seeds,pass:valid.length,fixed:p.regional?0:valid.length});
    for (const n of valid) enrolled.set(n,(enrolled.get(n)||0)+1);
    for(const style of ['shield','dagger','bow','staff']) for(const seed of seeds) {
        const w=begin(site,seed,style);
        assert.equal(clue(w.s,c,p.key),null);
        const first=fight(w,search(w));
        reload(w);
        const row={band:w.band,seed,style,trip:w.minutes,first};
        rows.push(row);
        if(first.outcome!=='won') continue;
        const before=JSON.stringify(w.s);
        const sign=clue(w.s,c,p.key);
        assert.ok(sign);
        assert.equal(!!clue(w.s,c,p.key,'fixed'),!p.regional);
        assert.equal(JSON.stringify(w.s),before);
        const attempt=(origin,how,policy='off')=>{
            const x=fork(origin);
            const found=search(x,how);
            const out=fight(x,found,policy);
            if(how.follow && out.outcome==='won') {
                assert.equal(clue(x.s,c,p.key),null);
                assert.ok(x.s.entities[sign.id].looted);
            }
            reload(x);
            return out;
        };
        // One explicit preparation choice. All other comparisons start rested.
        row.now=attempt(w,{follow:true});
        rest(w);
        row.plain=attempt(w,{});
        row.strong=attempt(w,{stronger:true});
        row.elite=attempt(w,{follow:true});
        if(['bear','boar'].includes(p.anchor)) {
            row.safe=attempt(w,{follow:true},'safe');
            row.counter=attempt(w,{follow:true},'counter');
        }
        // Repeat the next contact after loading the post-rest save.
        reload(w);
        assert.deepEqual(clue(w.s,c,p.key),sign);
        assert.deepEqual(attempt(w,{follow:true}),row.elite);
    }
    console.log(site[0],rows.length);
}
const names=['first','now','plain','strong','elite','safe','counter'];
function group(rs) {
    return Object.fromEntries(names.map(k=>{
        const r=rs.filter(x=>x[k]);
        const won=r.filter(x=>x[k].outcome==='won');
        const sum=fn=>r.reduce((n,x)=>n+fn(x[k],x),0);
        const avg=fn=>r.length?+(sum(fn)/r.length).toFixed(2):null;
        return [k,{n:r.length,won:won.length,dead:sum(x=>+(x.outcome==='dead')),
            other:r.length-won.length-sum(x=>+(x.outcome==='dead')),
            open:sum(x=>+!!x.response),counter:sum(x=>+(x.response?.[2]===true)),
            special:sum(x=>+(x.special.length>0)),hp:avg(x=>x.hp),xp:avg(x=>x.xp),pp:avg(x=>x.pp),
            value:avg((x,w)=>x.value-(k==='first'?0:w.first.value)),arrows:avg(x=>x.arrows),
            turns:avg(x=>x.steps.length),inputs:avg((x,w)=>x.inputs-(k==='first'?0:w.first.inputs))}];
    }));
}
function cuts(key) {
    return Object.fromEntries([...new Set(rows.map(r=>r[key]))].map(k=>[k,group(rows.filter(r=>r[key]===k))]));
}
const summary={population:population.length,any:enrolled.size,counts,all:group(rows),band:cuts('band'),style:cuts('style')};
const save=(name,text)=>writeFileSync(new URL(name,import.meta.url),text+'\n');
save('rows.jsonl',rows.map(r=>JSON.stringify(r)).join('\n'));
save('summary.json',JSON.stringify(summary,null,2));
console.log(JSON.stringify(summary.all));
