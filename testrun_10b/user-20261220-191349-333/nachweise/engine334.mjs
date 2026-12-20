import {gunzipSync} from 'node:zlib';
import {readFileSync} from 'node:fs';
import {foldChat,rec,messageEvents} from './src/host.js';
import {loadProductContent} from './tests/helpers.js';
import {applyWorld} from './src/v4/world.js';
import {groupJoiners} from './src/v4/group_combat.js';
const chat=gunzipSync(readFileSync(process.env.U+'/chat.original.jsonl.gz')).toString().trim().split('\n').slice(1).map(l=>JSON.parse(l));
const c=await loadProductContent(), state=i=>foldChat(chat.slice(0,i+1)).state;
const again=i=>applyWorld(state(i-1),c,rec(chat[i]).extraction.raw,{msg:i,prose:chat[i].mes});
import {ENGINE_VERSION} from './src/util.js';
import {playerTurn} from './src/engine.js';
import {validateState} from './src/validate.js';
import {attackTargetHere} from './src/v4/scene_handles.js';
import {nativeAction} from './src/v4/native_actions.js';
import assert from 'node:assert/strict';
const red=ENGINE_VERSION.endsWith('.333');
const rows=JSON.parse(gunzipSync(readFileSync(process.env.U+'/events.original.json.gz')));
assert.deepEqual(rows.map(x=>[x.i,x.events]),chat.map((m,i)=>[i,messageEvents(m)]).filter(x=>x[1]?.length));
for(let i=0;i<chat.length;i++){
    const f=foldChat(chat.slice(0,i+1));
    assert.deepEqual([...f.errors,...f.failures,...validateState(f.state,c)],[]);
}
console.log(ENGINE_VERSION,'folds',chat.length,'messages',rows.length,'events',rows.flatMap(x=>x.events).length);
const creatures=s=>s.scene.present.filter(id=>s.entities[id]?.kind==='creature');
const play=(s,i)=>playerTurn(s,c,chat[i].mes,{intent:rec(chat[i]).action_input.selection,c:true});
const start=r=>r.events.find(e=>e.t==='encounter.started')?.d.encounter;
const join=s=>groupJoiners(s,c,creatures(s).slice(0,1),{c:true,pcAttacks:true});
const replay=(i,life)=>{
    const a=structuredClone(rec(chat[i]).extraction.raw);
    if(life)for(const d of a.deltas)if(d.type==='creature.new')d.life=life;
    const r=applyWorld(state(i-1),c,a,{msg:i,prose:chat[i].mes});
    assert.deepEqual(validateState(r.state,c),[]);
    return r;
};
const sneak=replay(32,red?null:'alive').state;
assert.ok(sneak.scene.concealed.includes('pc'));
assert.equal(creatures(sneak).length,3);
assert.ok(creatures(sneak).every(id=>sneak.scene.awareness[id]==='unaware'));
assert.equal(join(sneak).now.length,0);
assert.equal(join(sneak).later.length,red?0:2);
assert.equal(start(play(sneak,59)).ambush,true);
console.log('M32 stealth: concealed, unaware x3, later',join(sneak).later.length);
const back=again(58).state;
const ids=creatures(back),enc=start(play(back,59));
console.log('M58 awareness',ids.map(id=>back.scene.awareness[id]),'M59 fighters',Object.keys(enc.combatants).length,'ambush',enc.ambush);
assert.equal(ids.length,3);
assert.equal(join(state(58)).now.length,red?0:2);
assert.equal(Object.keys(enc.combatants).length,red?2:4);
assert.equal(enc.ambush,red);
if(!red){
    for(const id of ids)assert.equal(back.scene.awareness[id],'aware');
    const x=state(58);
    x.scene.positions[ids[0]].cluster='north';x.scene.positions[ids[1]].cluster='south';
    x.scene.positions[ids[2]].cover='full';
    assert.deepEqual(join(x).now,[]);
}
for(const i of [52,54,56,58]){
    const s=state(i),r=nativeAction(s,c,'#quiver recover',i+1);
    const n=r.events.find(e=>e.t==='ammo.recovered')?.d.arrows.reduce((n,a)=>n+a.qty,0)||0;
    assert.equal(n,i===58?0:2);console.log('M'+i,'recovered',n);
}
const capture=nativeAction(state(92),c,chat[93].mes,93);
const check=capture.events.find(e=>e.t==='check.recorded').d;
assert.equal(check.roll,49);
assert.ok(check.success);
assert.ok(capture.events.some(e=>e.t==='entity.updated' && e.d.set.custody==='pc'));
console.log('M93 catch, roll',check.roll,'custody pc');
const body=rec(chat[113]).action_input.selection.target;
assert.equal(messageEvents(chat[113]).find(e=>e.t==='xp.changed').d.amount,420);
for(const life of red?[null]:[null,'remains','unknown','alive']){
    const s=replay(112,life).state;
    const attack=attackTargetHere(s,body);
    assert.equal(!!attack,red||life==='alive');
    const r=play(s,113);
    const xp=r.events.find(e=>e.t==='xp.changed')?.d.amount||0;
    if(!attack){
        assert.ok(!s.entities[body] && !start(r));
        assert.ok(!r.events.some(e=>['xp.changed','ammo.recoverable','item.changed','quest.status'].includes(e.t)));
    }else assert.equal(xp,420);
    console.log('M112 life',life||'absent','M113 target',!!attack,'XP',xp);
}
import {travelOptions} from './src/v4/travel_options.js';
import {validateActionSelection} from './src/action_input.js';
import {playerTurnV4,replyTurnV4} from './src/v4/turn.js';
import {chartedTrip} from './src/v4/atlas_access.js';
for(const [name,minutes] of [['Quillpine',390],['Inkblack Ridge',490],['Spring Hills',285],['High Prism',415],['Bleak Halo',695]]){
    const s=state(126),trip=chartedTrip(s,c,name);
    let next=s,o=trip?.option || travelOptions(s,c).options.find(o=>s.places[o.to]?.name===name);
    assert.equal(o.minutes,minutes);
    const stops=[];
    for(let i=0;i<4;i++){
        const v=validateActionSelection({id:'atlas',kind:'go',move:o.kind,to:o.to,label:o.label,stealth:false},next,c);
        assert.ok(v.ok);
        const r=playerTurnV4(next,c,o.label,{commands:v.mapped.commands,c:true,msg:127+2*i});
        next=replyTurnV4(r.state,c,{expected:{},deltas:[]},{msg:128+2*i,prose:'The trail stretches ahead.'}).state;
        assert.deepEqual(validateState(next,c),[]);
        stops.push([next.clock.minute-s.clock.minute,r.events.some(e=>e.t==='pulse.rolled')?'pulse':'no roll']);
        if(!next.scene.passage)break;
        o=travelOptions(next,c).options.find(o=>o.group==='underway');
    }
    assert.equal(next.places[next.scene.at].name,name);
    assert.equal(next.clock.minute-s.clock.minute,minutes);
    console.log(name,stops,'arrived');
}
import {indexSheets,projectAtlas} from './src/ui/stage/world/projection.js';
const read=k=>JSON.parse(readFileSync('src/ui/stage/world/plates/'+k+'.json'));
const world=read('world'), stock=indexSheets(world,world.filter(o=>o.realm).map(o=>read(o.id)));
const end=state(126),model=projectAtlas(end,c,stock);
let total=0,bound=0,fresh=0;
for(const o of Object.values(model.db).filter(o=>['scene','wild'].includes(o.t))){
    const p=model.entries.get(model.reverse.get(o.id));
    const direct=model.groups.flatMap(g=>g.options).find(t=>!t.disabled&&p?.travel?.some(v=>v.key===t.key)&&t.to===p.id);
    const route=chartedTrip(end,c,o.n);
    total++;
    if(route)fresh++;else if(direct)bound++;else console.log('unavailable',o.id,o.n,p?.name,p?.here);
    if(!red)assert.ok(o.guide,o.n);
    const option=direct||route?.option;
    assert.ok(option && validateActionSelection({id:'atlas',kind:'go',move:option.kind,to:option.to,label:option.label,stealth:false},end,c).ok,o.n);
}
console.log('M126 public',total,bound,fresh);
