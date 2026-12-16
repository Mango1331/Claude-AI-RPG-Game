import test from 'node:test';
import assert from 'node:assert/strict';
import {loadProductContent} from '../helpers.js';
import {campaign,say,inject,outcomeOf} from '../v4/patch8_lib.js';
import {foldChat} from '../../src/host.js';
import {applyEvent} from '../../src/state.js';
import {atlasPlaces} from '../../src/v4/geography.js';
import {travelPlan} from '../../src/v4/routes.js';
import {roadPulse} from '../../src/v4/pulse.js';
import {roadSection,roadEvidence,roadWindows} from '../../src/v4/road_exposure.js';
const c=await loadProductContent(),dest='town.matwick',stop='vale-10a';
async function sample(seed,known='visited'){
    const g=await campaign(c,{seed});
    inject(g,[{t:'place.updated',d:{id:'loc.crownheart',set:{known:'reported'}}}]);
    for(const id of ['town.raft-end',dest,stop]){
        const a=atlasPlaces.get(id);
        inject(g,[{t:'place.created',d:{place:{id,name:a.name,atlas:id,kind:a.kind,parent:a.realm,
            realm:a.realm,tags:[],known:id===stop?known:'reported'}}}]);
    }
    return g;
}
const trip=s=>travelPlan(s,c,s.scene.at,dest);
const decide=(s,plan=trip(s))=>roadPulse(s,c,{type:'travel',leg:{seq:1,go:{to:dest},minute:s.clock.minute}},plan);
const walk=g=>say(g,'I walk to Matwick.',{type:'go',to:dest});

test('Atlas III · two real windows, stop on a visited habitat, reload and continue once',async()=>{
    const g=await sample(667),start=g.state().clock.minute;
    assert.equal(c.rules.pulse.force??null,null);
    await walk(g);
    const auth=outcomeOf(g).auth;
    assert.equal(auth.go.halt,'road');
    assert.equal(auth.pulse.road.site.after,75);
    assert.equal(auth.pulse.road.site.at,stop);
    assert.equal(auth.pulse.road.site.species,'river slime');
    assert.deepEqual(auth.pulse.road.before.map(x=>[x.after,x.kind]),[[12,'meeting']]);
    await g.reply('Travellers wave. Later on a hostile creature bars the way.',{
        expected:{1:{arrived:false,at:null,with:null}},deltas:[{type:'time',during:'travel',minutes:300,seq:1}]});
    g.chat=JSON.parse(JSON.stringify(g.chat));
    const s=foldChat(g.chat).state;
    assert.equal(s.scene.at,stop);
    assert.equal(s.clock.minute-start,75);
    assert.equal(s.scene.passage.paid,75);
    assert.deepEqual(s.pulse.recent.map(x=>x.kind),['meeting','danger']);
    assert.equal(s.places['loc.crownheart'].known,'reported');
    assert.equal(s.places['town.raft-end'].known,'reported');
    assert.equal(trip(s).minutes,100);
    await walk(g); // repeating exactly the same input cannot skip the rest
    assert.deepEqual(outcomeOf(g).auth.pulse.road.site,{after:50,type:'highway',phase:'day',kind:'trace'});
    await g.reply('You enter Matwick.',{expected:{1:{arrived:true,at:dest,with:null}},deltas:[]});
    assert.equal(g.state().clock.minute-start,175);
    assert.equal(g.state().scene.at,dest);
    assert.deepEqual(g.state().pulse.recent.map(x=>x.kind),['meeting','danger','trace']);
    assert.equal(g.state().pulse.counts.outdoor,1);
});

test('Atlas III · hidden geography cannot leak through PULSE or be visited by transit',async()=>{
    const g=await sample(667,'unknown'),s=g.state(),plan=trip(s);
    assert.deepEqual([15,55,75,90,120].map(m=>roadSection(plan,m).area),
        ['vale-09c','vale-10b','vale-10a','vale-10c','vale-14c']);
    assert.equal(roadEvidence(s,plan)(75).at,undefined);
    await walk(g);
    const a=outcomeOf(g).auth.pulse;
    assert.equal(a.halt,true);
    assert.doesNotMatch(JSON.stringify(a),/vale-|river slime|risk|populations/);
    await g.reply('Something bars your way.',{expected:{1:{arrived:false,at:null,with:null}},deltas:[]});
    assert.equal(g.state().places[stop].known,'unknown');
    assert.notEqual(g.state().scene.at,stop);
    assert.equal(g.state().places[g.state().scene.at].kind,'realm');
    assert.equal(trip(g.state()).minutes,100);
    assert.equal(g.state().places['loc.crownheart'].known,'reported');
});

test('Atlas III · a prefix consumes only paid windows, also at the exact boundary',async()=>{
    const s=(await sample(667)).state(),plan=trip(s),d=decide(s);
    const initial=structuredClone(s);
    for(const cut of [1,11,12,13,44,60,74]){
        const part=structuredClone(initial);
        applyEvent(part,{t:'pulse.rolled',d});
        applyEvent(part,{t:'time.advanced',d:{why:'travel',minutes:cut}});
        assert.equal(part.pulse.recent.length,cut<12?0:1);
        assert.equal(part.pulse.road,undefined);
        const tail=decide(part,{...plan,paid:cut,minutes:plan.total-cut});
        assert.deepEqual(tail.road.checks.map(([m,k])=>[m+cut,k]),d.road.checks.filter(([m])=>m>cut));
    }
    const checks=(t,n)=>[...roadWindows(42,t,n)].map(w=>[t+w.after,w.roll]);
    assert.deepEqual(Array.from({length:400},(_,i)=>checks(540+i,1)).flat(),checks(540,400));
});

test('Atlas III · time, habitat and road character affect the same PULSE decision',async()=>{
    const s=(await sample(667)).state(),plan=trip(s);
    s.places[stop].populations=[{species:'grey wolf'}];
    const sampleAt=roadEvidence(s,plan);
    assert.equal(sampleAt(75).species,'grey wolf');
    const remote=roadEvidence(s,{...plan,legs:plan.legs.map(l=>({...l,type:'pass'}))});
    assert.ok(remote(75).danger>sampleAt(75).danger);
    const noon=decide(s);
    s.clock.minute=23*60;
    const night=decide(s);
    assert.equal(night.phase,'night');
    assert.ok(night.p>noon.p);
    let short=0,long=0;
    for(let i=1;i<=500;i++){
        s.rng.seed=i;
        if(decide(s,{...plan,minutes:10})?.open)short++;
        if(decide(s,plan)?.open)long++;
    }
    assert.ok(short>0 && long>short*5 && long<500);
});

test('Atlas III · long journey crosses midnight once, no implicit visits or extra travel time',async()=>{
    const g=await campaign(c,{seed:2}),src='town.netcross',to='town.crowlip';
    const events=[];
    for(const [id,r] of atlasPlaces)if(r.kind==='settlement'){
        events.push({t:'place.created',d:{place:{id,name:r.name,atlas:id,kind:'settlement',
            parent:r.realm,realm:r.realm,tags:[],known:'reported'}}});
    }
    inject(g,[...events,{t:'scene.moved',d:{at:src,reset_present:true}}]);
    const old=g.state(),plan=travelPlan(old,c,src,to);
    assert.equal(plan.minutes,1655);
    assert.equal(plan.legs.length,22);
    try{
        c.rules.pulse.force={open:false};
        await say(g,'I walk to Crowlip.',{type:'go',to});
        const r=await g.reply('After the long walk you reach Crowlip.',{
            expected:{1:{arrived:true,at:to,with:null}},deltas:[{type:'time',during:'travel',minutes:2000,seq:1}]});
        const s=g.state();
        assert.equal(s.scene.at,to);
        assert.equal(s.clock.minute,2195);
        assert.deepEqual(r.record.events.filter(e=>e.t==='time.advanced').map(e=>e.d.minutes),[1655]);
        for(const leg of plan.legs.slice(0,-1)){
            if(!leg.to.startsWith('@'))assert.equal(s.places[leg.to].known,'reported');
        }
    }finally{c.rules.pulse.force=null;}
});

test('Geographic PULSE · live evidence and motif at a visited site only, no extra decision',async()=>{
    for(const known of ['visited','unknown']){
        const g=await sample(82,known);
        await walk(g);
        const {auth,occasions}=outcomeOf(g);
        const d=auth.pulse;
        assert.equal(d.road.site.after,72);
        assert.equal(d.kind,'trace');
        assert.equal(d.passing,true);
        assert.equal(d.cue,'change');
        assert.equal(g.chat.findLast(m=>m.is_user).extra.avereth.events.filter(e=>e.t==='pulse.rolled').length,1);
        if(known==='visited'){
            assert.equal(d.place_motif,'water');
            assert.equal(d.anchor.ref,stop+'#river slime');
            assert.equal(d.anchor.key,auth.hint.key);
            assert.match(occasions.find(x=>x.kind==='hint').line,/river slime/);
        }else{
            assert.equal(d.anchor,undefined);
            assert.doesNotMatch(JSON.stringify({d,occasions}),/river slime|Petitioner|vale-10a/);
        }
    }
});

const crown='loc.crownheart',raft='town.raft-end';
const sequence=(g,...ids)=>say(g,'I walk to '+ids.join(' then ')+'.',...ids.map(to=>({type:'go',to})));
const decision=g=>g.chat.findLast(m=>m.is_user).extra.avereth.events.filter(e=>e.t==='pulse.rolled');
const charged=r=>r.record.events.filter(e=>e.t==='time.advanced').map(e=>[e.d.travelSeq,e.d.minutes]);

test('Chained GO · halt on the second leg cuts the third, replay remembers both windows',async()=>{
    const g=await sample(667),start=g.state().clock.minute;
    await sequence(g,crown,dest,raft);
    const o=outcomeOf(g),p=o.auth.pulse;
    assert.equal(decision(g).length,1);
    assert.equal(p.leg,2);
    assert.equal(p.road.site.after,15);
    assert.deepEqual(p.road.before.map(x=>[x.step,x.after,x.kind]),[[1,12,'meeting']]);
    assert.equal(o.resolutions[2].reason,'road halted');
    assert.equal(o.auth.gos.length,2);
    const r=await g.reply('Travellers wave. Beyond Crownheart a hostile group bars the way.',{
        expected:{1:{arrived:true,at:crown,with:null},2:{arrived:false,at:null,with:null}},deltas:[]});
    assert.deepEqual(charged(r),[[1,60],[2,15]]);
    const s=foldChat(JSON.parse(JSON.stringify(g.chat))).state;
    assert.equal(s.clock.minute-start,75);
    assert.equal(s.scene.at,stop);
    assert.equal(s.scene.passage.from,crown);
    assert.equal(trip(s).minutes,100);
    assert.equal(s.places[raft].known,'reported');
    assert.deepEqual(s.pulse.recent.map(x=>[x.kind,x.halt]),[['meeting',false],['danger',true]]);
    assert.equal(s.pulse.road,undefined);
});

for(const seed of [2,82])test('Chained GO · same timed checks as a single trip, even on a quiet last leg · '+seed,async()=>{
    const g=await sample(seed),s=g.state(),whole=decide(s);
    await sequence(g,crown,raft,dest);
    const [e]=decision(g);
    const expected={},stages=e.d.road.stages;
    let offset=0;
    const checks=stages.flatMap(({minutes,checks})=>{
        const values=checks.map(([minute,kind])=>[offset+minute,kind]);
        offset+=minutes;
        return values;
    });
    assert.equal(stages.length,3);
    assert.deepEqual(checks,whole.road.checks);
    assert.equal(e.d.halt,seed===2);
    assert.equal(e.d.leg,seed===2?3:2);
    for(const [i,id] of [crown,raft,dest].entries()){
        const arrived=i!==2 || !e.d.halt;
        expected[i+1]={arrived,at:arrived?id:null,with:null};
    }
    const r=await g.reply(e.d.halt?'After Raft End you are stopped.':'You reach Matwick.',{expected,deltas:[]});
    assert.deepEqual(charged(r),[[1,60],[2,55],[3,e.d.halt?57:60]]);
    const end=g.state();
    assert.equal(end.clock.minute-s.clock.minute,e.d.halt?172:175);
    assert.deepEqual(end.pulse.recent.map(x=>x.kind),checks.map(([,kind])=>kind).filter(Boolean));
    assert.equal(end.pulse.counts.outdoor,e.d.halt?0:2);
    assert.equal(end.pulse.road,undefined);
});

test('Chained GO · an earlier reported halt cancels the later forecast',async()=>{
    const g=await sample(82);
    await sequence(g,crown,raft,dest);
    assert.equal(outcomeOf(g).auth.pulse.leg,2);
    const r=await g.reply('The road is cut before Crownheart.',{
        expected:{1:{arrived:false,at:null,with:null}},
        deltas:[{type:'halt',step:1,reason:'A fallen tree blocks the lane.',minutes:25,seq:1}]});
    assert.deepEqual(charged(r),[[1,25]]);
    assert.equal(g.state().scene.passage.to,crown);
    assert.equal(g.state().pulse.road,undefined);
    assert.deepEqual(g.state().pulse.recent,[]);
});
