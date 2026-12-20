import assert from 'node:assert/strict';
import {writeFileSync} from 'node:fs';
const stable=process.argv[2]!=='--v2';
const hook=stable?await import('./stable.mjs'):null;
const {c,begin,sites,travel,search,fight,rest,fork,clue,reload,put}=await import('./game.mjs');
hook?.done();
const {fold}=await import('../../../../src/state.js');
const {findIndividual}=await import('../../../../src/v4/quarry.js');
const {Dice}=await import('../../../../src/rng.js');
const {contact}=await import('./trail.mjs');

const cases=[];
for (const seed of [2,14,25,28,30,34,37,39]) {
    const w=begin(sites[1],seed,'shield');
    const {p}=w;
    const see=x=>clue(x.s,c,p.key);
    const prefix=w.log.length;
    const one=search(w);
    assert.equal(see(w),null);
    assert.equal(fight(w,one).outcome,'won');
    reload(w);
    const sign=see(w);
    assert.ok(sign);
    assert.equal(clue(w.s,c,p.key,'fixed'),null);
    assert.equal(clue(fold(w.log.slice(0,prefix)),c,p.key),null);
    for(const bad of [{follow:true},{follow:'false',ref:sign.id},{follow:true,ref:'other'},
        {follow:true,ref:sign.id,stronger:true},{follow:false,ref:sign.id}])
        assert.equal(contact(w.s,c,p.key,bad,Dice.from(w.s),()=>assert.fail('stale choice')),null);
    const malformed={
        known:s=>s.places[p.area].known='reported',
        unknown:s=>delete s.places[p.area].visited,
        duplicate:s=>s.places.duplicate={...s.places[p.area],id:'duplicate'},
        contract:s=>s.quests.other={status:'active',hunt:{area:p.area,species:p.species}},
        pending:s=>s.pending_combat=[{by:'unresolved'}],
        falseKill:s=>one.ids.forEach(id=>s.entities[id].looted='different'),
        orphan:s=>delete s.places[p.area].atlas,
    };
    for(const edit of Object.values(malformed)) {
        const test=fork(w); edit(test.s);
        assert.equal(see(test),null);
        const invalid=contact(test.s,c,p.key,{follow:true,ref:sign.id},Dice.from(test.s),()=>assert.fail('side effect'));
        assert.equal(invalid,null);
    }
    const renamed=fork(w);
    put(renamed,{t:'place.updated',d:{id:p.area,set:{name:'A new landmark'}}});
    assert.deepEqual(see(renamed),sign);
    rest(w);
    // Compare the unselected path with the unmodified hunt materializer.
    const reference=flag=>{
        const z=fork(w), dice=Dice.from(z.s), emit=e=>put(z,e);
        const q={...p,age:'adult',goal:'individual',population:p.key};
        if(flag) contact(z.s,c,p.key,{},dice,emit);
        else findIndividual(z.s,c,q,dice,emit);
        return z.log.slice(w.log.length);
    };
    assert.deepEqual(reference(true),reference(false));
    const kill=x=>{
        const found=search(x,{follow:true});
        assert.equal(found.ref,sign.id);
        const {hp,max_hp}=x.s.entities[sign.id].profile, before=hp??max_hp;
        const r=fight(x,found);
        assert.equal(r.outcome,'won');
        reload(x);
        assert.equal(see(x),null);
        const drops=Object.values(x.s.objects).filter(o=>o.kind==='resource'||o.source?.how==='special_reward')
            .map(o=>[o.name,o.qty,o.profile||null]);
        assert.equal(x.log.filter(e=>e.t==='entity.updated' && e.d.id===sign.id && e.d.set.looted).length,1);
        assert.equal(contact(x.s,c,p.key,{follow:true,ref:sign.id},Dice.from(x.s),()=>assert.fail('double')),null);
        return {before,hp:r.hp,xp:r.xp,value:r.value,special:r.special,drops};
    };
    const direct=kill(fork(w));
    const x=fork(w), found=search(x,{follow:true});
    const escaped=fight(x,found,'flee');
    assert.equal(escaped.outcome,'fled');
    assert.equal(escaped.xp,0);
    const animal=x.s.entities[sign.id].profile;
    assert.ok(animal.hp>0 && animal.hp<animal.max_hp);
    reload(x);
    travel(x,'loc.alderwatch');
    assert.equal(see(x),null);
    rest(x,1440);
    travel(x,p.area);
    reload(x);
    assert.ok(see(x)?.again);
    const alt=fork(x);
    assert.ok(!search(alt).ids.includes(sign.id));
    assert.equal(see(alt),null);
    const loaded=fork(x);
    reload(loaded);
    const again=kill(x);
    assert.equal(again.before,animal.hp);
    assert.deepEqual(again,kill(loaded));
    const different=JSON.stringify(direct.drops)!==JSON.stringify(again.drops);
    if(stable) assert.ok(!different);
    const strip=({drops,...data})=>data;
    cases.push({seed,direct:strip(direct),escaped:escaped.steps,returned:strip(again),different});
}
writeFileSync(new URL(stable?'v3.json':'v2.json',import.meta.url),JSON.stringify(cases,null,2)+'\n');
console.log(stable?'v3':'v2',cases.filter(r=>r.different).length,'changed of',cases.length);
