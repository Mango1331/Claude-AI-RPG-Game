// .317 Mechanik-Verknüpfung, Paket 1 (Reise, Welt, Stealth, Atlas): MV-01/04/05/12/13/15/17, GV-04/05/11/12.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {loadProductContent} from '../helpers.js';
import {campaign,inject} from './patch8_lib.js';
import {foldChat} from '../../src/host.js';
import {applyEvent} from '../../src/state.js';
import {atlasPlaces} from '../../src/v4/geography.js';
import {travelPlan,passageAt} from '../../src/v4/routes.js';
import {travelOptions} from '../../src/v4/travel_options.js';
import {arrivalFloor} from '../../src/v4/arrival.js';
import {atlasModel} from '../../src/ui/stage/atlas-model.js';
import {runCommands} from '../../src/commands.js';
import {validateActionSelection} from '../../src/action_input.js';
import {playerTurnV4} from '../../src/v4/turn.js';

const c=await loadProductContent();
const fixture=file=>gunzipSync(fs.readFileSync(new URL('./fixtures/'+file+'.gz',import.meta.url))).toString();
function address(id){
    const row=atlasPlaces.get(id);
    return {t:'place.created',d:{place:{id,name:row.name,atlas:id,kind:row.kind,parent:row.realm,realm:row.realm,tags:[],known:'reported'}}};
}
async function wild(){
    const s=(await campaign(c,{seed:2})).state();
    for(const id of ['vale-09a','vale-01b'])applyEvent(s,address(id));
    const realm=s.places['vale-09a'].realm;
    s.places.kid={id:'kid',kind:'site',name:'A willow stand',parent:'vale-09a',realm,known:'visited'};
    s.places.kid2={id:'kid2',kind:'site',name:'A hollow under the willows',parent:'kid',realm,known:'visited'};
    return s;
}
const option=(s,id)=>travelOptions(s,c).options.find(o=>o.to===id);

test('MV-01 · a story place inside a charted area is priced from that area, both ways and nested',async()=>{
    const s=await wild(),town=s.scene.at,local=c.rules.time.engine_clock.go_min_same_settlement;
    const area=travelPlan(s,c,town,'vale-09a').minutes,far=travelPlan(s,c,'vale-09a','vale-01b').minutes;
    assert.ok(area>local*2 && far>area);
    for(const [a,b,want] of [[town,'kid',area+local],['kid',town,area+local],['kid2',town,area+local],['kid','vale-01b',far+local]]){
        const plan=travelPlan(s,c,a,b);
        assert.equal(plan.minutes,want,a+' → '+b);
        assert.equal(plan.legs.filter(l=>l.kind==='local').length,1);
        assert.ok(plan.legs.some(l=>['wild','road','overland'].includes(l.kind)),'a mapped stretch for the road windows');
    }
    // inside the same area: one local stretch, never two, and no detour over the map
    assert.equal(travelPlan(s,c,'vale-09a','kid').minutes,local);
    assert.equal(travelPlan(s,c,'kid','vale-09a').minutes,local);
    // the places with their own address are unchanged
    assert.equal(travelPlan(s,c,town,'vale-09a').legs.some(l=>l.kind==='local'),false);
    // one figure for the travel card, the arrival floor and the booking basis
    s.scene.at='kid';
    assert.equal(option(s,town).minutes,area+local);
    assert.equal(arrivalFloor(s,c,'kid',town),area+local);
    // a saved passage from such a trip keeps its paid minutes on reload (no steps, the plan is derived again)
    const plan=travelPlan(s,c,'kid',town),saved=passageAt(plan,'kid',30);
    assert.equal(saved.steps,undefined);
    s.scene.passage=saved;
    assert.equal(travelPlan(s,c,'kid',town).minutes,plan.total-30);
});

test('MV-05/MV-04 · atlas offers the journey under way where he stands; a goal can be given up without undoing the way',async()=>{
    const s=await wild();
    applyEvent(s,{t:'intent.set',d:{intent:{id:'int.1',goal:'reach Flint Scree',place:'vale-01b',status:'paused',updated:{turn:s.turn,minute:s.clock.minute}}}});
    s.scene.at='vale-09a';
    const before=atlasModel(s,c);
    const row=before.ongoing.find(o=>o.intent==='int.1');
    assert.ok(row,'the goal is continued from here');
    assert.ok(before.entries.get('vale-01b').travel.some(o=>o.key===row.key));
    s.scene.passage={at:'vale-09a',from:s.places['vale-09a'].parent,to:'vale-01b',total:600,paid:40,path:'wild'};
    assert.equal(atlasModel(s,c).goal,'vale-01b');
    const clock=s.clock.minute,at=s.scene.at;
    const r=runCommands(s,c,'#goal drop int.1');
    assert.deepEqual(r.events.map(e=>[e.t,e.d.intent.status]),[['intent.set','dropped']]);
    assert.match(r.panels[0],/GOAL DROPPED/);
    for(const e of r.events)applyEvent(s,e);
    assert.equal(s.clock.minute,clock);
    assert.equal(s.scene.at,at);
    assert.equal(s.scene.passage.paid,40);
    assert.ok(!travelOptions(s,c).options.some(o=>o.intent==='int.1'));
    assert.match(runCommands(s,c,'#goal drop int.1').panels[0],/NOT GIVEN UP/);
    assert.equal(runCommands(s,c,'#goal drop int.1').events.length,0);
});

test('MV-12 · a quiet step of the scene rolls the existing stealth; an open step stays open and in a fight nothing changes',()=>{
    const u29=JSON.parse(fixture('user29_287.json')).chat;
    const s=structuredClone(foldChat(u29,97).state);
    const [A,B]=[1,2].map(n=>'mon.mossback_warrens_c1_l1_e1_'+n);
    s.scene.concealed=[];
    for(const id of [A,B]){
        Object.assign(s.entities[id],{group:'pack',threat:true});
        s.entities[id].profile.temperament='aggressive';
        s.scene.positions[id]={band:'LONG',cover:'none'};
        s.scene.awareness[id]='aware';
    }
    const open=validateActionSelection({id:'o',kind:'move',dir:'closer',target:A},s,c);
    assert.equal(open.mapped.route,'v3','an aware pack meets an open approach');
    const quiet=validateActionSelection({id:'q',kind:'move',dir:'closer',target:A,stealth:true},s,c);
    assert.ok(quiet.ok);
    assert.equal(quiet.mapped.route,'v4');
    assert.deepEqual(quiet.mapped.commands[0].manner,{kind:'stealth',scope:'action'});
    const turn=playerTurnV4(s,c,'I creep closer.',{commands:quiet.mapped.commands,c:true});
    assert.ok(turn.events.some(e=>e.t==='scene.position' && e.d.id===A));
    assert.ok(turn.events.some(e=>e.t==='check.recorded'),'the stealth check is rolled');
    assert.equal(turn.state.encounter ?? null,null);
    assert.equal(validateActionSelection({id:'x',kind:'move',dir:'closer',target:A,stealth:false},s,c).ok,false);
    const fight=structuredClone(s);
    fight.pending_combat=[A];
    assert.equal(validateActionSelection({id:'f',kind:'move',dir:'closer',target:A,stealth:true},fight,c).ok,false);
});

import {pulseBegin} from '../../src/v4/pulse.js';
import {gatherEvents} from '../../src/v4/living.js';
import {recoveryEvents} from '../../src/v4/commands.js';
import {deriveCharacter} from '../../src/derived.js';

test('GV-04 · a lesson keeps a learning message quiet, never a journey or a rest in the same message',async()=>{
    const s=await wild();
    s.scene.at='vale-09a';
    const go={seq:1,type:'go',to:'vale-01b'},train={seq:2,type:'activity',kind:'train',minutes:60},rest={seq:2,type:'activity',kind:'rest',minutes:60};
    const reason=ordered=>pulseBegin(s,c,ordered,{c:true}).reason;
    assert.equal(reason([go]),null);
    assert.equal(reason([{...train,seq:1}]),'learning');
    assert.equal(reason([go,train]),null);
    assert.equal(reason([{...train,seq:1},{...go,seq:2}]),null);
    assert.equal(reason([{...train,seq:1},rest]),null);
    assert.equal(reason([{seq:1,type:'activity',kind:'study',minutes:30},{seq:2,type:'say',text:'Thank you.'}]),'learning');
    for(const kind of ['search','gather','work','craft','errand'])assert.equal(reason([{seq:1,type:'activity',kind,minutes:30},train]),null,kind);
});

test('CP317-01 · a search still stands beside a refused lesson, neither needs a scene roll',async()=>{
    const s=await wild();
    s.scene.at='vale-09a';
    const search={seq:1,type:'activity',kind:'search',what:'landmarks',minutes:30,quote:'I search for landmarks'};
    const study={seq:2,type:'activity',kind:'study',learn:'guard',minutes:30,quote:'and study the guard'};
    const turn=cmds=>playerTurnV4(structuredClone(s),c,cmds.map(x=>x.quote).join(' '),{c:true,commands:cmds});
    const rolled=t=>t.events.filter(e=>e.t==='pulse.rolled').map(e=>[e.d.exposure,e.d.roll]);
    const alone=turn([search]),mixed=turn([search,study]),lesson=turn([{...study,seq:1}]);
    assert.deepEqual(rolled(alone),[]);
    assert.equal(alone.outcome.auth.pulse.reason,'narrator');
    assert.deepEqual(mixed.outcome.resolutions.map(r=>r.status),['authorized','refused'],'the search stands, the lesson without a source is refused');
    assert.deepEqual(rolled(mixed),rolled(alone));
    assert.equal(mixed.outcome.auth.pulse.reason,'narrator');
    assert.deepEqual(rolled(lesson),[]);
});

test('GV-05 · free gathering takes the vein it names, or the one vein for general words; never another named thing',()=>{
    const root='loc.glimmer',room='loc.glimmer.r1';
    const node={id:'vein',floor:1,name:'glimmer crystal vein',item:'Glimmer Crystal Shard',qty:3,value_gold:4};
    const make=(nodes=[node])=>({turn:5,objects:{},scene:{at:room},
        places:{[root]:{id:root,kind:'site',dungeon:{real:true}},[room]:{id:room,kind:'interior',parent:root,level:1}},
        dungeons:{[root]:{cycle:1,resources_spec:nodes,run:{resources:Object.fromEntries(nodes.map(n=>[n.id,n.qty]))},floors:{1:{rank:{min:'F'}}}}}});
    assert.equal(gatherEvents(make(),root,'pick up moss from the walls'),null);
    assert.equal(gatherEvents(make(),root,'some herbs'),null);
    const named=gatherEvents(make(),root,'gather glimmer crystal');
    assert.equal(named.events[0].d.object.qty,3);
    const general=gatherEvents(make(),root,'I gather what I can here');
    assert.equal(general.item,'Glimmer Crystal Shard');
    const two=[node,{...node,id:'moss',name:'glowmoss bed',item:'Glowmoss'}];
    assert.equal(gatherEvents(make(two),root,'I gather what I can here'),null,'two veins: he names one');
    assert.equal(gatherEvents(make(two),root,'glowmoss').item,'Glowmoss');
    // CP317-02: a short word names a thing too; nothing of the vein is booked for it
    for(const words of ['pick up ore','collect sap','collect gems','I take some ore from the walls'])assert.equal(gatherEvents(make(),root,words),null,words);
    for(const words of ['crystal shards','the vein','I gather everything I can','collect what I can','He gathers what he can find here'])assert.equal(gatherEvents(make(),root,words)?.item,'Glimmer Crystal Shard',words);
});

test('GV-12 · a pause too short for one whole point says so; full resources still say full',async()=>{
    const s=await wild(),sh=s.entities.pc.sheet,dv=deriveCharacter(sh,c);
    Object.assign(sh,{hp:1,mp:1,sta:1});
    const one=recoveryEvents(s,c,1,'rest');
    assert.equal(one.events.length,0);
    assert.match(one.text,/^too short to recover a whole point/);
    assert.ok(recoveryEvents(s,c,60,'rest').events.length>0);
    Object.assign(sh,{hp:dv.maxHp,mp:dv.maxMp,sta:dv.maxSta});
    assert.match(recoveryEvents(s,c,1,'rest').text,/^nothing to recover/);
});

import {wayBetween} from '../../src/v4/dungeon.js';

test('MV-13 · the way back through a room with foes left behind is chosen and halts in that room, never beyond',()=>{
    const u29=JSON.parse(fixture('user29_287.json')).chat;
    const s=structuredClone(foldChat(u29,120).state);
    const gate='loc.mossback_warrens',mid='loc.mossback_warrens.l1_s1';
    const proto=Object.values(s.entities).find(e=>e.kind==='creature');
    s.entities['mon.left_x']={...structuredClone(proto),id:'mon.left_x',status:'alive',left:{at:mid}};
    const w=wayBetween(s,s.scene.at,gate);
    assert.equal(w.path,undefined,'no free way for the other readers of wayBetween');
    assert.equal(w.danger.at,mid);
    assert.deepEqual(w.through.path,[s.scene.at,mid,gate]);
    const exit=travelOptions(s,c).options.find(o=>o.key===`go:${gate}:`);
    assert.equal(exit.disabled,undefined);
    assert.match(exit.sub,/^stops in .* · left behind there: /);
    assert.doesNotMatch(JSON.stringify(travelOptions(s,c).options),/wo er/);
    const t=playerTurnV4(s,c,'I head out.',{commands:[{seq:1,type:'go',to:gate,relation:'reach',quote:'I head out.'}],c:true});
    assert.equal(t.outcome.auth.go.stop,mid);
    assert.ok(t.outcome.extra.some(x=>x.startsWith('LEFT BEHIND — ')));
    // without foes there the way goes through as before
    delete s.entities['mon.left_x'].left;
    assert.ok(wayBetween(s,s.scene.at,gate).path);
});

test('GV-11/MV-15 · the atlas remembers a pack he saw alive and its size, the level only after a fight',async()=>{
    const s=await wild();
    s.places['vale-09a'].known='visited';
    const minute=s.clock.minute;
    for(let i=1;i<=5;i++)s.entities['mon.w'+i]={id:'mon.w'+i,kind:'creature',status:'alive',species:'grey wolf',habitat:'vale-09a',group:'pack.1',
        created:{turn:s.turn,minute},source:{kind:'narration',msg:3},profile:{level:3}};
    s.entities['mon.lone']={id:'mon.lone',kind:'creature',status:'alive',species:'old boar',habitat:'vale-09a',created:{turn:s.turn,minute},source:{kind:'narration',msg:3},profile:{level:9}};
    s.entities['mon.slot']={id:'mon.slot',kind:'creature',status:'alive',species:'cave troll',habitat:'vale-09a',slot:'x',created:{turn:s.turn,minute},source:{kind:'engine'},profile:{level:20}};
    const hints=()=>atlasModel(s,c).entries.get('vale-09a').hints;
    const day=Math.floor(minute/1440)+1;
    assert.ok(hints().includes(`Seen · grey wolf · group 5 · day ${day}`));
    assert.ok(hints().includes(`Seen · old boar · alone · day ${day}`));
    assert.ok(!hints().some(h=>/Lv/.test(h)),'no level of a creature he only saw');
    assert.ok(!hints().some(h=>/troll/.test(h)),'no reserved dungeon foe');
    for(let i=1;i<=5;i++){
        s.entities['mon.w'+i].status='dead';
        s.facts['f.w'+i]={id:'f.w'+i,s:'mon.w'+i,p:'status',o:'dead',since:{turn:s.turn,minute},until:null,visibility:'public',hard:true,source:{kind:'engine',encounter:'enc.1'}};
    }
    assert.ok(hints().some(h=>/^Past encounter · grey wolf · Lv 3 · group 5/.test(h)));
    assert.ok(!hints().some(h=>/^Seen · grey wolf/.test(h)));
});

import {restPreview} from '../../src/v4/commands.js';
import {nativeAction} from '../../src/v4/native_actions.js';

test('MV-17 · travel cards name the arrival, a rest its end and recovery; #rest knows the other ends of the day',async()=>{
    const s=await wild();
    const o=option(s,'vale-01b');
    assert.ok(o.arrive && o.sub.includes('arrive ≈ '+o.arrive));
    s.clock.minute=Math.floor(s.clock.minute/1440)*1440+20*60+33;
    const at=option(s,'vale-01b').arrive;
    assert.match(at,/\(night\)|\(early morning\)|\(morning\)/);
    Object.assign(s.entities.pc.sheet,{hp:1,mp:1,sta:1});
    assert.match(restPreview(s,c,{minutes:120}),/^120 min · ends Day \d+, 22:33 .* · HP 1→/);
    assert.match(restPreview(s,c,{until:'dawn'}),/ends Day \d+, 06:00/);
    const turn=nativeAction(s,c,'#rest until noon',null);
    assert.ok(turn.events.some(e=>e.t==='time.advanced'));
});
