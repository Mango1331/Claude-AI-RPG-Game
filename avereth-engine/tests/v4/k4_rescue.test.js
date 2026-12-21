import test from 'node:test';
import assert from 'node:assert/strict';
import {setup} from '../../tools/sim/combat.mjs';
import {loadProductContent} from '../helpers.js';
import {applyEvent} from '../../src/state.js';
import {playerTurn} from '../../src/engine.js';
import {unlistedDecision} from '../../src/v4/unlisted.js';
import {applyWorld} from '../../src/v4/world.js';
import {appendClock} from '../../src/v4/runtime.js';
import {playerTurnV4} from '../../src/v4/turn.js';
import {partyControl,partyControls} from '../../src/v4/party_actions.js';
import {rescueCourierEvents,courierId,rescueAgreement,rescueRequest} from '../../src/v4/rescue.js';
import {combatClock} from '../../src/v4/combat_director.js';
import {partyBook} from '../../src/ui/stage/books-world.js';
import {journal} from '../../src/ui/stage/books-model.js';
import {arrivalEvents,travelTimeEvents} from '../../src/v4/arrival.js';
import {travelPlan} from '../../src/v4/routes.js';
import {watchWindows,goalState,latchEvents} from '../../src/v4/objectives.js';
import {restPreview} from '../../src/v4/commands.js';
import {joinableHelpers} from '../../src/v4/fight_help.js';
import {ownershipViolation} from '../../src/v4/ownership.js';
import {registered} from './chain_lib.js';
import {worldView,bookOffer} from '../../src/v4/quests/index.js';
import {today} from '../../src/v4/domain.js';
import {acceptContract,completeContract} from '../../src/v4/guild.js';
import crossroads from '../../src/v4/quests/families/crossroads.js';
import {findIndividual} from '../../src/v4/quarry.js';
import {trailAt,selectTrail,confirmTrail} from '../../src/v4/trails.js';
import {Dice} from '../../src/rng.js';
import {awardXp,assignStat} from '../../src/progression.js';
const c=await loadProductContent();
const at='loc.alderwatch.umland.bell_vale',ref='obj.w.vale.bell_wagon',person=courierId(ref);
const town='loc.alderwatch',goal=town+'.guild_hall';
const book=(s,events)=>{for(const e of events)applyEvent(s,e);return s;};
const reload=s=>JSON.parse(JSON.stringify(s));
function site(){
    const {state:s}=setup(c,{id:'k4',pc:{level:9,class:'warrior',skills:['warrior.heavy_slash','warrior.guard']},
        band:'SHORT',opponent:{anchor:'boar',type:'normal',level:3}},72);
    s.places[at]={atlas:'vale-09c',id:at,name:'Bell Vale',kind:'wilderness',known:'visited',parent:'realm.valedorn_crown',realm:'realm.valedorn_crown'};
    s.places[town].known='visited';
    s.scene.at=at;s.scene.present.push('foe0');
    Object.assign(s.entities.foe0,{threat:false,special:'fixture'});
    return book(s,rescueCourierEvents(s,c,ref));
}
async function request(s){
    const option=partyControls(s,c).find(x=>x.ref===person+' -> '+goal);
    assert.ok(option);
    const result=await partyControl(s,c,{...option,source:'#party help '+option.ref,revision:'a'},()=>assert.fail('pre-existing offer'));
    assert.equal(result.events[1]?.t,'rescue.agreed',result.command.panels.join());
    return book(s,result.events);
}
const fight=(s,intent)=>playerTurn(s,c,'',{intent,c:true});
const engage={kind:'engage',targets:['foe0']},hold={kind:'hold'},hit={kind:'attack',skill:'warrior.heavy_slash',target:'foe0'};
function clock(s,ev){
    const out=[];
    const watch=watchWindows(s,c,emit);
    function emit(e){applyEvent(s,e);out.push(e);watch(e);}
    emit(ev);
    return out;
}
const pause=(s,minutes,kind='wait')=>playerTurnV4(s,c,'I '+kind,{c:true,skipPulse:kind==='wait',
    commands:[{seq:1,type:'activity',kind,minutes,quote:'I '+kind}]});
async function escaped({start=540,extra=0}={}){
    const s=site();
    s.clock.minute=start;
    await request(s);
    const opened=fight(s,engage);
    const step=fight(opened.state,hold);
    const {encounter:enc}=step.state;
    assert.equal(enc.breakouts[person].round,2);
    assert.equal(enc.participation[person],undefined);
    assert.ok(!step.state.scene.present.includes(person));
    assert.equal(step.state.clock.minute,start);
    const saved=reload(step.state);
    assert.deepEqual(book(reload(opened.state),step.events),saved);
    let next=saved;
    for(let i=0;i<extra;i++)next=fight(next,hold).state;
    const end=fight(next,hit);
    assert.ok(end.outcome.ended);
    assert.equal(end.outcome.ended.xp_shares[person],undefined);
    assert.equal(end.state.entities[person].fled,undefined);
    clock(end.state,combatClock(end.outcome));
    return end.state;
}

test('K4.4 · one living person, no automatic consent, no benefit from a hidden threat or unrelated encounter',async()=>{
    const s=site();
    assert.deepEqual(rescueCourierEvents(s,c,ref),[]);
    assert.deepEqual(joinableHelpers(s,['foe0']),[]);
    s.scene.concealed=['foe0'];
    assert.ok(!partyControls(s,c).some(a=>a.act==='help'));
    s.scene.concealed=[];
    await request(s);
    assert.deepEqual(joinableHelpers(s,['other']),[]);
    assert.equal(joinableHelpers(s,['foe0'])[0].id,person);
    assert.equal(rescueAgreement(s,c,{personRef:person,goalRef:goal}),null);
    const no=fight(fight(s,engage).state,{kind:'flee'});
    assert.ok(no.outcome.ended?.pc_escaped);
    assert.equal(no.state.rescues[person].phase,'cancelled');
    assert.equal(no.state.entities[person].at,at);
    assert.ok(!no.events.some(e=>e.t==='rescue.departed'));
});

test('K4.4 · a normal helper decides on the route separately. False or omitted never grants travel',async()=>{
    for(const answer of [{decision:'decline'},{decision:'accept'},{decision:'accept',escape:false},{decision:'accept',escape:true}]) {
        const s=site();delete s.entities[person].courier;s.scene.threats=['foe0'];
        let calls=0;
        const r=await partyControl(s,c,{act:'help',ref:person,source:'Help and run to the Adventurers’ Guild hall, Alderwatch!',revision:'rv'},messages=>{
            calls++;
            const {who,request}=JSON.parse(messages[1].content);
            return {content:JSON.stringify({request,who,...answer})};
        });
        assert.equal(calls,1);
        assert.equal(r.events[0]?.d.phase,answer.decision==='decline'?'declined':'accepted',r.command.panels[0]);
        assert.equal(r.events.some(e=>e.t==='rescue.agreed'),!!answer.escape,r.command.panels[0]);
    }
});
test('K4.5 · longer combat does not push back departure. Boundary, chronological jump, refold and no private quest',async()=>{
    const early=await escaped(),late=await escaped({extra:7});
    assert.ok(late.clock.minute>early.clock.minute);
    const r=late.rescues[person];
    assert.equal(r.departedAt,early.rescues[person].departedAt);
    assert.equal(r.due,r.departedAt+travelPlan(late,c,at,goal).minutes);
    assert.ok(!r.arrivedAt);
    const short=pause(late,r.due-late.clock.minute-1);
    assert.equal(short.state.rescues[person].phase,'travelling');
    assert.equal(short.state.rescues[person].lastAt,town);
    const arrived=pause(reload(short.state),1);
    assert.equal(arrived.state.rescues[person].arrivedAt,r.due);
    const jump=pause(late,60);
    assert.equal(jump.state.rescues[person].arrivedAt,r.due);
    assert.equal(jump.events.filter(e=>e.t==='rescue.arrived').length,1);
    assert.deepEqual(book(reload(late),jump.events),jump.state);
    assert.equal(jump.state.entities[person].at,goal);
    assert.equal(jump.state.scene.at,at);
    assert.ok(!jump.state.scene.present.includes(person));
    assert.equal(jump.state.entities.pc.sheet.gold,late.entities.pc.sheet.gold);
    assert.deepEqual(jump.state.quests,late.quests);
    assert.match(journal(jump.state,c)[0].text,/unconfirmed/);
    const again=pause(jump.state,15);
    assert.ok(!again.events.some(e=>e.t==='rescue.arrived'));
    assert.equal(ownershipViolation({kind:'delta',type:'position'},jump.events.find(e=>e.t==='rescue.arrived'),late)?.includes('party'),true);
    for(const event of arrivalEvents(again.state,c,{to:goal}))clock(again.state,event);
    assert.equal(again.state.scene.present.filter(id=>id===person).length,1);
    assert.match(journal(again.state,c)[0].text,/Arrived/);
});

test('K4.5 · immediate following uses PC travel once and has a witnessed arrival',async()=>{
    const s=await escaped(),now=s.clock.minute,minutes=travelPlan(s,c,at,goal).minutes;
    for(const e of arrivalEvents(s,c,{to:goal}))clock(s,e);
    assert.ok(!s.scene.present.includes(person));
    for(const e of travelTimeEvents(s,c,minutes))clock(s,e);
    assert.equal(s.clock.minute,now+minutes);
    assert.equal(s.rescues[person].metAt,s.clock.minute);
    assert.equal(s.scene.present.filter(id=>id===person).length,1);
});

test('K4.5 · a changed link, closed hall and death stop a journey. A late live arrival retains its date',async()=>{
    const s=await escaped();
    const blocked=reload(s);
    blocked.links={bar:{a:at,b:goal,both:true,feature:'lock'}};
    blocked.features={lock:{status:'active'}};
    assert.equal(rescueRequest(blocked,c,person,goal),null);
    const halt=pause(blocked,60);
    assert.equal(halt.state.rescues[person].phase,'stopped');
    assert.equal(halt.state.entities[person].at,at);
    assert.ok(halt.state.scene.present.includes(person));
    assert.equal(halt.state.helpers?.[person],undefined);
    const closed=pause(await escaped({start:1290}),60);
    assert.equal(closed.state.rescues[person].phase,'stopped');
    assert.equal(closed.state.entities[person].at,town);
    const dead=reload(s);
    clock(dead,{t:'entity.status',d:{id:person,status:'dead'}});
    assert.equal(pause(dead,60).state.rescues[person].phase,'dead');
    for(const offset of [-1,0,1]) {
        const x=reload(s);
        const r=x.rescues[person];
        r.deadline=r.due+offset;
        const a=pause(x,60).state;
        assert.equal(a.rescues[person].arrivedAt,r.due);
        assert.equal(a.rescues[person].arrivedAt<=r.deadline,offset>=0);
        clock(a,{t:'entity.status',d:{id:person,status:'dead'}});
        assert.equal(a.rescues[person].phase,'arrived');
    }
});

test('K4.5 · pause risk and PULSE interruption are owned by the normal pause path alone',async()=>{
    const s=await escaped();
    assert.match(restPreview(s,c,{minutes:60}),/Passage due/);
    const prior=c.rules.pulse.force;
    try {
        c.rules.pulse.force={open:true,kind:'strange'};
        const cut=pause(s,60,'rest');
        const used=cut.state.clock.minute-s.clock.minute;
        assert.ok(cut.outcome.auth.pulse.interrupt,JSON.stringify(cut.outcome.auth.pulse));
        assert.equal(used,cut.outcome.auth.pulse.interrupt.after_min);
        assert.equal(cut.state.rescues[person].phase,cut.state.clock.minute>=s.rescues[person].due?'arrived':'travelling');
        assert.equal(cut.events.filter(e=>e.t==='pulse.rolled').length,1);
    } finally { c.rules.pulse.force=prior; }
});

import {Chat4} from './harness.js';
import {foldChat,rec} from '../../src/host.js';

test('K4.5 · native host accepts a visible courier offer without a model, folds it and reverses it on deletion',async()=>{
    const g=new Chat4(c,{seed:7});
    await g.player('Warrior');await g.player('Heavy Slash and Guard');
    const before=site();
    const history=rec(g.chat.findLast(m=>rec(m))).events;
    history.push({t:'place.created',d:{place:before.places[at]}},
        {t:'scene.moved',d:{at,location:before.scene.location,reset_present:true}},
        {t:'entity.created',d:{entity:before.entities.foe0}},{t:'scene.entered',d:{id:'foe0',band:'SHORT'}});
    history.push(...rescueCourierEvents(g.state(),c,ref));
    const prior=g.chat.length,count=g.calls.length;
    const buttons=new Map(),commands=[];
    const html=partyBook({s:g.state(),c,pc:{party:[]},ui:{invites:new Set()},api:{},model:{},
        act:(label,click)=>{buttons.set(label,click);return label;},
        command:cmd=>commands.push(cmd),tabs:()=>'',on:()=>'',split:(a,b)=>a+b,title:x=>x,note:x=>x});
    assert.match(html,/Ask for combat support/);
    const route=[...buttons.keys()].find(label=>label.includes('escape →'));
    assert.match(route,/Ise Vale.*35 min/);
    assert.deepEqual(commands,[]);
    buttons.get(route)();
    assert.deepEqual(commands,['#party help '+person+' -> '+goal]);
    const r=await g.player(commands[0]);
    assert.equal(r.action,'panels',JSON.stringify(r.notice));
    assert.equal(g.calls.length,count);
    assert.equal(g.state().rescues?.[person]?.phase,'agreed',r.panels?.join());
    assert.equal(foldChat(reload(g.chat)).state.rescues[person].goalRef,goal);
    assert.equal(foldChat(g.chat,prior).state.rescues?.[person],undefined);
});

test('K4.4 · actual recipient, wrong place, revocation and an existing conflict',async()=>{
    for(const arrived of [true,false]){
        const s=site();
        const receiverRef='npc.receiver';
        s.entities[receiverRef]={id:receiverRef,kind:'npc',status:'alive',at:arrived?goal:town};
        const d={who:person,via:'agreement',phase:'accepted',at,request:'agreement',escapeTo:goal};
        applyEvent(s,{t:'helper.agreement',d});
        const agreement=rescueAgreement(s,c,{personRef:person,goalRef:goal,receiverRef});
        applyEvent(s,agreement);
        const withdrawn=reload(s);
        clock(withdrawn,{t:'helper.agreement',d:{...d,phase:'withdrawn'}});
        assert.equal(withdrawn.rescues[person].phase,'cancelled');
        const end=fight(fight(fight(s,engage).state,hold).state,hit);
        clock(end.state,combatClock(end.outcome));
        const result=pause(end.state,60).state.rescues[person];
        assert.equal(result.phase,'arrived');
        assert.equal(result.receivedAt,arrived?result.arrivedAt:undefined);
    }
    const s=fight(site(),engage).state;
    assert.ok(!s.encounter.combatants[person]);
    await request(s);
    const joined=fight(s,hold);
    assert.ok(joined.state.encounter.helpers[person]);
    assert.ok(!joined.state.encounter.participation[person]);
});

import {humanSheet} from '../../src/npcgen.js';
import {npcTemplate} from '../../src/content.js';
import {attackAction,skillAction,joinHelper,endEncounterEvents} from '../../src/combat.js';

// Regression I1 → I3. On 74f60fdaf three fresh rats gave the PC 3 × 60 XP
// even though every battle ended before the selected escape reached his slot.
test('I3 · repeatable helper-only defeats buy neither XP nor personal career credit',async()=>{
    const s=setup(c,{id:'k4i',pc:{level:1,class:'warrior',skills:['warrior.heavy_slash','warrior.guard']},
        band:'ENGAGED',opponent:{anchor:'rat',level:1}},41).state;
    const who='npc.ise',rat=structuredClone(s.entities.foe0);
    delete s.entities.foe0;
    const sheet=humanSheet(npcTemplate(c,2,'guard'),{class:'warrior',level:12},c);
    book(s,[{t:'entity.created',d:{entity:{id:who,status:'alive',kind:'npc',name:'Ise',at:s.scene.at,location:s.scene.location,sheet}}},
        {t:'scene.entered',d:{id:who,band:'ENGAGED'}},{t:'scene.awareness',d:{id:who,level:'aware'}}]);
    for(let i=1;i<=3;i++){
        const id='mon.rat_'+i;
        book(s,[{t:'entity.created',d:{entity:{...rat,id}}},{t:'scene.entered',d:{id,band:'ENGAGED'}},{t:'scene.awareness',d:{id,level:'aware'}}]);
        const help=await partyControl(s,c,{act:'help',ref:who,source:'Ise, please help.',revision:'r'+i},msgs=>{
            const {request}=JSON.parse(msgs[1].content);
            return {content:JSON.stringify({request,who,decision:'accept'})};
        });
        book(s,help.events);
        book(s,fight(s,{kind:'engage',targets:[id]}).events);
        const turn=fight(reload(s),{kind:'flee'});
        const {ended,records}=turn.outcome;
        assert.deepEqual(records.map(r=>r.actor),[who]);
        assert.deepEqual(ended.helperOnly,[id]);
        assert.equal(ended.xp_awarded,0);
        assert.equal(ended.xp_pool,0);
        book(s,[...turn.events,combatClock(turn.outcome)]);
        assert.equal(s.entities[id].status,'dead');
        assert.equal(s.entities[id].party_resolution.actor,who);
        assert.equal(s.career.stats.foes_defeated,0);
        assert.equal(s.entities.pc.sheet.xp,0);
        assert.equal(s.helpers[who],undefined);
        const repeat=fight(reload(s),{...hit,target:id});
        assert.ok(!repeat.events.some(e=>e.t==='xp.changed'));
    }
});

test('I3 · a tested Ward earns the full shared XP of its attacker, never that of the other helper-only kill',()=>{
    for(const tested of [true,false]){
        const x=setup(c,{id:'k4-share',band:'ENGAGED',opponent:{anchor:'boar',type:'normal',level:14,count:2},
            pc:{level:14,class:'mage',skills:['mage.arcane_bolt','mage.arcane_ward']}},31);
        const {state:s,enc:e}=x;
        s.entities[person]={id:person,kind:'npc',name:'Ise',status:'alive',sheet:structuredClone(s.entities.pc.sheet),at:s.scene.at};
        s.scene.present.push(person,'foe0','foe1');
        s.scene.positions[person]={band:'ENGAGED',cover:'none'};
        joinHelper(e,s,c,{id:person,via:'agreement'},{c:true});
        e.round=1;
        const cast=skillAction(x,'pc','mage.arcane_ward',{target:person});
        assert.ok(cast.protection);
        e.log.push(cast);
        if(tested) {
            const blow=attackAction(x,'foe0',person);
            assert.ok(blow.strikes[0].absorbed>0);
            e.log.push(blow);
        }
        for(const target of ['foe0','foe1']){
            e.combatants[target].current.hp=5;
            e.log.push(attackAction(x,person,target,'mage.arcane_bolt'));
        }
        const {summary}=endEncounterEvents(s,c,e);
        assert.deepEqual(summary.helperOnly,tested?['foe1']:['foe0','foe1']);
        assert.equal(summary.xp_awarded,tested?e.combatants.foe0.fixed.defeat_xp:0);
        assert.equal(summary.xp_shares[person],undefined);
    }
});

// Engine-generated names, roads, career, Guild and quarry. Pin the offer
// and train the PC before the expedition so board mix and bot choices
// cannot silently turn this into a test of another solution.
test('H1 × E1 · real trail, explicit offer, separate escape, meeting at the staffed hall and one receipt',async()=>{
    const {g}=await registered({board:null});
    const s=structuredClone(g.state()),emit=e=>applyEvent(s,e);
    for(const [id,q] of Object.entries(s.quests))if(q.status==='listed')delete s.quests[id];
    awardXp(s.entities.pc.sheet,3100,c,'training').forEach(emit);
    assignStat(s.entities.pc.sheet,'AGI',20,c).events.forEach(emit);
    const need={branch:town,rank:'Novice',day:today(s),missing:5,have:[]};
    const offer=crossroads.offers(worldView(s,c,need))[1];
    const {id}=bookOffer(s,c,need,{...offer,family:'crossroads'},'quest.field',emit);
    const q=s.quests[id];
    assert.equal(q.rescue.personRef,person);
    assert.equal(q.rescue.goalRef,goal);
    acceptContract(s,c,q,emit);
    function go(to){
        const {minutes}=travelPlan(s,c,s.scene.at,to);
        assert.equal(minutes,35);
        for(const e of arrivalEvents(s,c,{to}))clock(s,e);
        for(const e of travelTimeEvents(s,c,minutes))clock(s,e);
    }
    go(q.fieldJob.at);
    const select=()=>{
        const t=trailAt(s,s.scene.at);
        return selectTrail(s,{what:t.label,trailRef:t.id},{},s.scene.at);
    };
    confirmTrail(s,select(),emit);
    assert.equal(s.entities[person],undefined);
    const {ref:foe}=findIndividual(s,c,select(),Dice.from(s),emit);
    assert.ok(s.scene.present.includes(person));
    assert.equal(s.rescues?.[person],undefined);
    assert.deepEqual(joinableHelpers(s,[foe]),[]);
    await request(s);
    assert.equal(s.rescues[person].contractRef,id);
    for(const intent of [{kind:'engage',targets:[foe]},hold,hold]){
        book(s,fight(s,intent).events);
    }
    assert.equal(s.rescues[person].via,'breakout');
    assert.equal(s.rescues[person].phase,'travelling');
    const exit=fight(s,{kind:'flee'});
    book(s,exit.events);
    assert.ok(exit.outcome.ended.pc_escaped);
    assert.deepEqual(exit.outcome.ended.defeated,[]);
    clock(s,combatClock(exit.outcome));
    assert.equal(goalState(s,c,q).ready,false);
    checkArrivalBoundaries(s,id,foe);
    book(s,pause(s,60).events);
    const r=s.rescues[person];
    assert.equal(r.arrivedAt,r.deadline-1);
    assert.equal(r.arrivedAt,r.departedAt+35);
    assert.equal(r.metAt,undefined);
    assert.ok(goalState(s,c,q).ready);
    assert.ok(!completeContract(s,c,q,emit,{c:true}).ok);
    go(goal);
    assert.ok(s.scene.present.includes(person));
    assert.ok(s.rescues[person].metAt);
    const receipt=completeContract(s,c,q,emit,{c:true});
    assert.ok(receipt.ok);
    assert.equal(q.receipt.chosenPath,'rescue');
    assert.deepEqual(q.receipt.metPaths,['rescue']);
    assert.ok(receipt.pay>0 && receipt.xp>0);
    assert.ok(!completeContract(s,c,q,emit,{c:true}).ok);
});

function checkArrivalBoundaries(s,id,foe) {
    const ready=x=>goalState(x,c,x.quests[id]).ready;
    // Real PULSE claims a cut before the clock actually advances. No part of
    // the unrealised rest counts. A courier already there keeps her receipt.
    const prior=c.rules.pulse.force;
    try {
        c.rules.pulse.force={open:true,kind:'strange'};
        for(const [minutes,arrived] of [[30,false],[90,true]]) {
            const cut=pause(s,minutes,'rest'),a=cut.state;
            assert.equal(cut.outcome.auth.pulse.interrupt.minute,a.clock.minute);
            assert.equal(a.rescues[person].phase,arrived?'arrived':'travelling');
            assert.equal(ready(a),arrived);
            assert.deepEqual(book(reload(s),cut.events),a);
        }
    } finally { c.rules.pulse.force=prior; }
    // The world movement path can mark a road halt before booking its
    // proportional travel time. A halt alone proves neither time nor arrival.
    const road=reload(s);
    const events=clock(road,{t:'time.advanced',d:{minutes:35,why:'travel'}});
    assert.equal(latchEvents(road,events,{haltAt:0}).length,1);
    assert.deepEqual(latchEvents(road,events.slice(1),{haltAt:0}),[]);
    assert.deepEqual(latchEvents(road,[{t:'pulse.rolled',d:{halt:true,interrupt:{minute:road.clock.minute-1}}},...events]),[]);
    // A long wait may straddle both dates. Late arrival, an exact hit,
    // a beaten deadline and death after delivery are distinct results.
    for(const delta of [-1,0,1]){
        const before=reload(s),trip=before.rescues[person];
        trip.deadline=trip.due+delta;
        const a=pause(before,60).state;
        assert.ok(a.clock.minute>trip.deadline);
        assert.equal(a.rescues[person].arrivedAt,trip.due);
        assert.equal(ready(a),delta>=0);
        clock(a,{t:'entity.status',d:{id:person,status:'dead'}});
        assert.equal(ready(a),delta>=0);
    }
    // Pick up the same trail again. A new withdrawal settles the journey's
    // last minute in the host, after the combat action had already resolved.
    const b=pause(s,34).state,t=trailAt(b,at);
    const sel=selectTrail(b,{what:t.label,trailRef:t.id},{},at);
    assert.ok(findIndividual(b,c,sel,Dice.from(b),e=>applyEvent(b,e)).again);
    const engaged=fight(b,{kind:'engage',targets:[foe]}).state;
    const escape=fight(engaged,{kind:'flee'});
    assert.ok(escape.outcome.ended.pc_escaped);
    appendClock(engaged,c,escape.events,combatClock(escape.outcome));
    const a=book(reload(engaged),escape.events);
    assert.equal(a.rescues[person].arrivedAt,a.clock.minute);
    assert.equal(escape.events.filter(e=>e.t==='quest.objective' && e.d.by==='rescue.arrived').length,1);
    assert.ok(ready(a));
}

test('K4 · the traveller cannot be summoned by the planner or made a witness during the journey',async()=>{
    const s=await escaped();
    const name=s.entities[person].name,prose=name+' came back.';
    const planner=unlistedDecision(s,c,{type:'party',act:'follow',who:person,
        unlisted:{kind:'person',name,here:true}},{recent:prose});
    assert.equal(planner.events,undefined);
    const x=applyWorld(s,c,{expected:{},deltas:[
        {seq:1,type:'person',id:person,here:true},
        {seq:2,type:'memory',who:['pc',person],text:prose},
        {seq:3,type:'learn',who:person,s:'pc',p:'met',o:'a traveller',how:'rumor'}
    ]},{msg:5,prose});
    assert.equal(x.state.rescues[person].phase,'travelling');
    assert.ok(!x.state.scene.present.includes(person));
    assert.deepEqual(x.state.memories,s.memories);
    assert.deepEqual(x.state.knowledge[person],s.knowledge[person]);
    assert.deepEqual(book(reload(s),x.events),reload(x.state));
});
