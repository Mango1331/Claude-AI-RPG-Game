import {c} from '../bench/craft/game.mjs';
import {begin,sites,travel} from '../bench/hunt/game.mjs';
import {playerTurnV4} from '../../../src/v4/turn.js';
import {nativeAction} from '../../../src/v4/native_actions.js';
import {lodgedAt} from '../../../src/v4/domain.js';
import {applyEvent} from '../../../src/state.js';
import assert from 'node:assert/strict';
import {writeFileSync} from 'node:fs';

const w=begin(sites[1],1,'shield');
const land=structuredClone(w.s);
travel(w,'loc.alderwatch');
travel(w,'loc.alderwatch.guild_hall');
const hall=w.s,inn='loc.town.alderwatch.at12';
function fresh(scene,minute,seed=1){
    const s=structuredClone(scene);
    s.clock.minute=2880+minute;
    s.meta.seed=s.rng.seed=seed;s.turn=9;s.pulse={counts:{},recent:[]};s.inputs=[];
    Object.assign(s.entities.pc.sheet,{hp:10,mp:0,sta:0});
    return s;
}
const results={};
function record(id,s,text,commands=null){
    const v=commands?playerTurnV4(s,c,text,{c:true,msg:20,commands}):nativeAction(s,c,text,20);
    const replay=structuredClone(s);
    for(const e of v.events)applyEvent(replay,e);
    for(const key of ['clock','entities','scene','pulse','growth','rng','lodging'])assert.deepEqual(replay[key],v.state[key]);
    const q=v.state,pc=q.entities.pc.sheet,p=v.events.filter(e=>e.t==='pulse.rolled').map(e=>e.d);
    assert.ok(p.length<=1);
    results[id]={start:s.clock.minute,end:q.clock.minute,at:q.scene.at,eligibleBedAtStart:lodgedAt(s,s.scene.at),
        times:v.events.filter(e=>e.t==='time.advanced').map(e=>[e.d.why,e.d.minutes]),
        hp:pc.hp,mp:pc.mp,sta:pc.sta,roll:p[0]?.exposure||v.outcome.auth.pulse?.reason||null,
        cut:p[0]?.interrupt?.after_min??null,pp:v.events.filter(e=>e.t==='skill.progress').map(e=>e.d.gained),
        training:q.growth?.training?.['warrior.heavy_slash']??null};
    return q;
}
const text='I go to Pip & Pint and rest until dawn';
record('goThenRest',fresh(hall,1320),text,[
    {seq:1,type:'go',to:inn,quote:'I go to Pip & Pint'},
    {seq:2,type:'activity',kind:'rest',until:'dawn',quote:'rest until dawn'}]);
assert.equal(results.goThenRest.at,inn);
assert.equal(results.goThenRest.end-results.goThenRest.start,480);
for(const [id,left] of [['bed45',45],['bed0',0]]){
    const s=fresh(hall,1320);
    s.scene.at=inn;s.clock.minute-=1440-left;
    applyEvent(s,{t:'service.granted',d:{service:'lodging',at:inn,by:'npc.test'}});
    s.clock.minute+=1440-left;
    assert.equal(s.lodging.until-s.clock.minute,left);
    record(id,s,'#rest until dawn');
}
for(const [id,minute,seed] of [['split',1410,1],['midnight',1380,1],['cut',1320,4],['ordinary',1320,1]]){
    const s=fresh(land,minute,seed);
    const next=record(id,s,'#practice Heavy Slash 1h');
    if(id==='split')record('finish',next,'#practice Heavy Slash 30');
}
assert.deepEqual(results.split.pp,[]);
assert.equal(results.finish.pp.length,1);
assert.ok(results.cut.cut>0&&results.cut.cut<60);
assert.deepEqual(results.cut.pp,[]);
assert.equal(results.ordinary.pp.length,1);
assert.equal(results.ordinary.hp,10);
writeFileSync(new URL('boundaries.json',import.meta.url),JSON.stringify(results,null,2)+'\n');
console.log(JSON.stringify(results));
