// Independent check on option selection and order. No edits to game or hunt fixtures.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {done} from '../hunt/stable.mjs';
const {c,begin,sites,search,fight,rest,fork,clue,put,reload}=await import('../hunt/game.mjs');
done();
const {occurs,contact}=await import('../hunt/trail.mjs');
const {Dice}=await import('../../../../src/rng.js');

const rows=readFileSync(new URL('../hunt/rows.jsonl',import.meta.url),'utf8').trim().split('\n').map(JSON.parse);
const won=x=>x?.outcome==='won';
const n=(a,f)=>a.filter(f).length;
const level=x=>x.group.reduce((v,[l])=>v+l,0);
const rs=rows.filter(r=>won(r.first));
assert.equal(rows.length,160);
assert.equal(rs.length,159);
const accepted=rs.filter(r=>won(r.elite)&&won(r.plain));
const original={
    pairs:rs.length,
    lowerLevel:n(rs,r=>level(r.strong)<level(r.plain)),
    sameGroupSize:n(rs,r=>r.strong.group.length===r.plain.group.length),
    above:n(rs,r=>level(r.strong)>level(r.plain)),
    eliteLowerXP:n(rs,r=>r.elite.xp<r.plain.xp),
    bothWin:accepted.length,
    eliteLowerBoth:n(accepted,r=>r.elite.xp<r.plain.xp),
    eliteWins:n(rs,r=>won(r.elite)),
    onlyPlain:n(rs,r=>won(r.plain)&&!won(r.elite)),
    onlyElite:n(rs,r=>won(r.elite)&&!won(r.plain))
};
function witness(site,seed,style) {
    const w=begin(site,seed,style);
    assert.equal(clue(w.s,c,w.p.key),null);
    const first=fight(w,search(w));
    reload(w);
    return {w,first};
}
function pair(base,order,id) {
    const w=fork(base), entries=[];
    for(const action of order) {
        const elite=action==='E', before=w.log.length;
        const offer=clue(w.s,c,w.p.key);
        if(elite) assert.equal(offer?.id,id);
        const found=search(w,elite?{follow:true}:{});
        assert.equal(found.ref===id,elite);
        const command=w.log.slice(before).find(e=>e.t==='turn.begun').d.input;
        const {group,outcome,hp,xp,pp,steps,special}=fight(w,found);
        reload(w);
        const after=clue(w.s,c,w.p.key);
        if(won({outcome})&&elite) assert.equal(after,null);
        entries.push({command,group,outcome,hp,xp,pp,actions:steps.length,special,clue:!!after});
        if(!won({outcome})) break;
    }
    return entries;
}
const checks=[], absent=[];
for (const site of sites) {
    const [band]=site;
    const {p,s}=begin(site,1,'shield');
    const active=seed=>occurs(seed,s.places[p.area].atlas,p.species);
    const seeds=Array.from({length:1024},(_,i)=>1024-i);
    const holdout=seeds.filter(active).slice(0,2);
    const negative=seeds.find(n=>!active(n));
    const neg=witness(site,negative,'shield');
    assert.equal(clue(neg.w.s,c,p.key),null);
    absent.push({band,seed:negative,first:neg.first.outcome});
    for(const seed of holdout) for(const style of ['shield','dagger','bow','staff']) {
        assert.ok(!rows.some(r=>r.seed===seed));
        const {w,first}=witness(site,seed,style);
        const row={band,seed,style,first:first.outcome}; checks.push(row);
        if(!won(first)) continue;
        rest(w);reload(w);
        const id=clue(w.s,c,p.key)?.id;
        assert.ok(id);
        row.NE=pair(w,'NE',id);
        row.EN=pair(w,'EN',id);
    }
}
// Test the helper contract on copies. This is a type/binding probe only.
// The successful world search is a precondition on the caller in B.
const origin=witness(sites[0],2,'shield').w;
const id=clue(origin.s,c,origin.p.key).id;
const bindings=[{follow:true},{follow:'false',ref:id},{follow:true,ref:'other'},
    {follow:true,ref:id,stronger:true},{follow:false,ref:id},{follow:true,ref:id}].map(how=>{
    const w=fork(origin),dice=Dice.from(w.s);
    const old=w.log.length;
    const found=contact(w.s,c,w.p.key,how,dice,e=>put(w,e));
    return {how,elite:found?.ref===id,events:w.log.length-old};
});
assert.ok(bindings.slice(0,-1).every(b=>!b.elite&&b.events===0));
assert.ok(bindings.at(-1).elite);
const pairs=checks.filter(r=>r.NE);
assert.ok(pairs.every(r=>r.NE[0].command!==r.EN[0].command));
const complete=a=>a.length===2&&a.every(won);
const summarize=a=>({n:a.length,ordinary:n(a,r=>won(r.NE[0])),postponed:n(a,r=>r.NE[0].clue),
    elite:n(a,r=>won(r.EN[0])),NE:n(a,r=>complete(r.NE)),EN:n(a,r=>complete(r.EN)),
    onlyNE:n(a,r=>complete(r.NE)&&!complete(r.EN)),onlyEN:n(a,r=>complete(r.EN)&&!complete(r.NE)),
    neither:n(a,r=>!complete(r.NE)&&!complete(r.EN)),both:n(a,r=>complete(r.EN)&&complete(r.NE)),
    differentCommands:n(a,r=>r.NE[0].command!==r.EN[0].command),
    differentOrdinary:n(a,r=>r.EN[1]&&JSON.stringify(r.EN[1].group)!==JSON.stringify(r.NE[0].group)),
    sameSpecial:n(a,r=>complete(r.NE)&&complete(r.EN)&&JSON.stringify(r.NE[1].special)===JSON.stringify(r.EN[0].special)),
    attempts:a.reduce((n,r)=>n+r.NE.length+r.EN.length,0)});
const by=key=>Object.fromEntries([...new Set(pairs.map(r=>r[key]))].map(k=>[k,summarize(pairs.filter(r=>r[key]===k))]));
console.log(JSON.stringify({original,bindings,total:summarize(pairs),byBand:by('band'),byStyle:by('style'),absent}));
console.log(checks.map(r=>JSON.stringify(r)).join('\n'));
