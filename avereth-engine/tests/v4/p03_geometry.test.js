import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {loadProductContent} from '../helpers.js';
import {foldChat} from '../../src/host.js';
import {negotiationRevision} from '../../src/state.js';
import {playerTurn} from '../../src/engine.js';
import {availableActions, validateActionSelection} from '../../src/action_input.js';
import {projectBands} from '../../src/party_line.js';
const content = await loadProductContent();
const fixture = file => gunzipSync(fs.readFileSync(new URL('./fixtures/'+file+'.gz',import.meta.url))).toString();
const u29 = JSON.parse(fixture('user29_287.json')).chat;
const u22 = fixture('user22_277.jsonl').trim().split('\n').slice(1).map(l=>JSON.parse(l));
const [A,B] = [1,2].map(n=>'mon.mossback_warrens_c1_l1_e1_'+n);
const at = (chat,n)=>structuredClone(foldChat(chat,n).state);
const check = (s,sel)=>validateActionSelection(sel,s,content);
const turn = (s,intent)=>playerTurn(s,content,'I act.',{intent,c:true});
test('P03 G02/G16/G17: coordinates alone never grant group actions, participation or group flight',()=>{
    const s=at(u29,112), e=s.encounter;
    e.line={lo:-3,hi:3,x:Object.fromEntries(Object.keys(e.combatants).map(k=>[k,k==='pc'?0:2]))};
    projectBands(e);
    assert.doesNotThrow(()=>negotiationRevision(s));
    assert.ok(!availableActions(s,content).actions.some(a=>a.key.endsWith(':group')));
    assert.equal(check(s,{id:'f',kind:'flee',together:true}).ok,false);
    const r=turn(s,{kind:'flee'});
    assert.equal(r.outcome.records[0].escaped,true);
    assert.ok(!r.outcome.ended.xp_shares);
    assert.equal(r.state.encounter,null);
});
import {moveAction,sprintAction,initEncounter,attackAction,orderedPhase,distance} from '../../src/combat.js';
import * as geometry from '../../src/party_line.js';
const field=(left=-1,right=1)=>{
    const s=at(u22,27);
    Object.assign(s.encounter.line.x,{pc:0,[A]:left,[B]:right});
    projectBands(s.encounter);
    return s;
};
const ctx=s=>({enc:s.encounter,state:s,content,c:true});
test('P03 G01/G03: sign, symmetry, two sides, translation and a deliberate direction',()=>{
    const s=field(), e=s.encounter;
    assert.equal(distance(e,A,B),'MEDIUM');
    assert.equal(distance(e,'pc',A),'SHORT');
    assert.equal(geometry.relation(e.line,'pc',A).dx,-1);
    assert.equal(geometry.relation(e.line,A,'pc').dx,1);
    assert.ok(geometry.projectedStep(e,'pc','closer').illegal);
    for(const id in e.line.x)e.line.x[id]+=7;
    assert.equal(geometry.projectedStep(e,'pc','closer',null,{direction:'left'}).to,6);
    assert.equal(geometry.projectedStep(e,'pc','away',null,{direction:'right'}).to,8);
    assert.equal(distance(e,A,B),'MEDIUM');
});
test('P03 G04/G05: no start wall, both steps or neither, real steps beyond LONG',()=>{
    const s=field(-2,3),e=s.encounter;
    e.line.x.pc=-3; projectBands(e);
    const path=sprintAction(ctx(s),'pc','away',A);
    assert.deepEqual([path.from,path.via,path.to],[-3,-4,-5]);
    assert.ok(moveAction(ctx(s),'pc','away',A).illegal);
    assert.equal(geometry.relation(e.line,'pc',B).steps,8);
    assert.equal(distance(e,'pc',B),'LONG');
    assert.equal(sprintAction(ctx(s),'pc','closer',B).to,-3);
    e.line.x.pc=-4; projectBands(e);
    const old=structuredClone(s);
    assert.ok(sprintAction(ctx(s),'pc','away',A).illegal);
    assert.deepEqual(s,old);
    assert.equal(geometry.memberX(-3,'SHORT',null,[-2]),-4);
});
test('P03 G02: new solo encounter and focused Cleave reach both, no party ledger',()=>{
    const s=at(u29,97);
    const e=initEncounter(s,content,null,{actor:'pc',target:A},[A,B].map(id=>({id,side:'hostile'})),'preview',{c:true,preview:true});
    assert.equal(e.line.x[A],1);
    assert.equal(e.line.x[B],1);
    assert.equal(e.participation,undefined);
    const sel=u29[97].extra.avereth_action_input.selection;
    assert.deepEqual(check(s,sel).preview.targets.sort(),[A,B]);
});

import {actionBands,hudCommands} from '../../src/action_input.js';
const wave={id:'w',kind:'attack',skill:'mage.arcane_wave',target:B,aim:'target'};
test('P03 G03/G06: movement focus, null and side survive lowering, preview and execution',()=>{
    const s=field(),before=structuredClone(s);
    const compact={...wave,move_target:A,approach:true,band:'MEDIUM'};
    const phase={id:'p',kind:'phase',steps:[{id:'m',kind:'move',dir:'closer',target:A},{...wave,band:'MEDIUM'}]};
    assert.equal(hudCommands(compact)[0].target,A);
    assert.deepEqual(actionBands({...wave,approach:true,move_target:A},s,content).map(t=>t.band),['ENGAGED','MEDIUM']);
    for (const sel of [compact,phase,{...compact,move_target:null,direction:'left'}]) {
        const v=check(s,sel);
        assert.ok(v.ok,v.reason);
        assert.deepEqual(v.preview.targets,[B]);
        const r=turn(s,v.mapped.intent);
        const hit=r.outcome.records.find(r=>r.actor==='pc' && r.kind==='attack');
        assert.equal(hit?.area_band,'MEDIUM');
        assert.deepEqual(hit.strikes.map(k=>k.target),[B]);
    }
    assert.equal(check(s,{...compact,move_target:null}).ok,false);
    assert.deepEqual(check(s,{...phase,steps:[{...wave,band:'SHORT'},phase.steps[0]]}).preview.targets.sort(),[A,B]);
    assert.deepEqual(s,before);
    const next=field(0,2);
    const free=check(next,{...compact,target:A,move_target:null,band:'SHORT'});
    assert.ok(free.ok,free.reason);
    assert.deepEqual(free.preview.targets.sort(),[A,B]);
});
test('P03 G05/G07: four steps are still LONG after the declared step, no spent resources or cover',()=>{
    const s=field(-4,4);
    s.encounter.combatants.pc.current.cover='partial';
    const old=structuredClone(s);
    const r=attackAction(ctx(s),'pc',A,wave.skill,{move:'closer'});
    assert.ok(r.illegal);
    assert.deepEqual(s,old);
    const m=moveAction(ctx(s),'pc','closer',A);
    assert.equal(m.to,-1);
    assert.equal(distance(s.encounter,'pc',A),'LONG');
    assert.equal(s.encounter.combatants.pc.current.cover,'none');
});

import {combatView,preview,resultView} from '../../src/ui/model/combat_view.js';
import {renderHud} from '../../src/hud.js';
test('P03 G18–G20: visible views, unsigned gaps bounded, ordered paths, revision and preface',()=>{
    const s=field(),e=s.encounter;
    e.line.x[B]=200;
    s.scene.concealed.push(B);
    const v=combatView(s,'r1',content);
    assert.ok(v.line.cells.length<=9);
    assert.ok(!JSON.stringify(v).includes(B));
    assert.ok(!renderHud(s,content).includes(B));
    assert.equal(v.figures.find(f=>f.id===A).dx,-1);
    assert.equal(preview(s,'r1',content,{base_revision:'r1',encounter:e.id,selection:wave}).status,'refused');
    s.scene.concealed.pop();
    e.line.x[B]=1;
    const draft={encounter:e.id,base_revision:'r1',selection:{...wave,approach:true,move_target:A}};
    const before=structuredClone(s);
    const p=preview(s,'r1',content,draft);
    assert.equal(p.status,'legal');
    assert.deepEqual([p.impact.x,p.impact.targets,p.impact.band,p.costs[0].amount],[-1,[B],'MEDIUM',14]);
    assert.deepEqual(s,before);
    assert.equal(preview(s,'r2',content,draft).status,'refused');
    e.preface=[{actor:A,kind:'hold',round:0}];
    const r=turn(s,check(s,draft.selection).mapped.intent);
    const view=resultView(r.state,'r2',r);
    const actions=view.timeline;
    assert.ok(!actions.some(a=>a.round===0));
    assert.deepEqual(actions.filter(a=>a.actor==='pc').slice(0,3).map(a=>a.kind),['path','attack','hit']);
    assert.equal(new Set(actions.map(x=>x.key)).size,actions.length);
    assert.deepEqual(resultView(JSON.parse(JSON.stringify(r.state)),'r2',JSON.parse(JSON.stringify(r))),view);
    assert.equal(resultView(s,'r1',{}),null);
});


import {withContentSkills,planContext,parsePlan,mapPlan} from '../../src/v4/planner.js';
import {buildCatalog} from '../../src/v4/catalog.js';
test('P03 G19: planner side, fixed reference and rejected contradictions',()=>{
    const s=field(),ctx=withContentSkills(planContext(s,content,buildCatalog(s,content)),content,s);
    const commands=[{seq:1,type:'move',dir:'closer',target:null,direction:'left',quote:'I move left'},
        {seq:2,type:'use_skill',skill:wave.skill,target:B,expected_band:'MEDIUM',quote:'I cast Wave at B in MEDIUM'}];
    const text=commands.map(c=>c.quote).join('. ');
    const parse=()=>parsePlan(JSON.stringify({commands}),content.commandVocab,ctx,text);
    const parsed=parse();
    assert.ok(parsed.commands,JSON.stringify(parsed.errors));
    const mapped=mapPlan(parsed.commands,ctx,content,text,s,{orderedTurn:true});
    const [step,cast]=mapped.intent.phase;
    assert.deepEqual([step.direction,step.target,cast.expected_band,cast.target],['left',null,'MEDIUM',B]);
    const r=turn(s,mapped.intent);
    assert.deepEqual(r.outcome.records.find(r=>r.actor==='pc' && r.kind==='attack').strikes.map(k=>k.target),[B]);
    commands[0].direction='east';
    assert.ok(parse().errors.length);
    assert.equal(check(s,{id:'m',kind:'move',target:A,dir:'closer',direction:'right'}).ok,false);
});
import {applyEvent} from '../../src/state.js';
import {npcTemplate} from '../../src/content.js';
import {humanSheet} from '../../src/npcgen.js';
import {joinHelper} from '../../src/combat.js';
function withHild(s,band='SHORT') {
    const id='npc.hild';
    const sheet=humanSheet(npcTemplate(content,2,'guard'),{class:'warrior'},content);
    for(const ev of [
        {t:'entity.created',d:{entity:{id,kind:'npc',name:'Hild',status:'alive',location:s.scene.location,at:s.scene.at,template:'guard',sheet}}},
        {t:'scene.entered',d:{id,band,cover:'none'}},
        {t:'scene.awareness',d:{id,level:'aware'}},
        {t:'helper.agreement',d:{who:id,phase:'accepted',via:'agreement',at:s.scene.at,turn:s.turn,quote:'Hild, help me!'}}
    ]) applyEvent(s,ev);
    return s;
}
test('P03 G13/G14: an agreement and an actual melee intervention name the same foe',()=>{
    for(const deed of [true,false]){
        const s=withHild(at(u29,97));
        const e=initEncounter(s,content,null,{actor:'pc',target:A},[{id:A,side:'hostile'}],'trial',
            {c:true,preview:true,helpers:[{id:'npc.hild',foe:A,via:'stance',deed}]});
        assert.equal(e.line.x['npc.hild'],deed?1:-1);
        assert.equal(e.participation['npc.hild'],undefined);
    }
});
test('P03 G18/G20: Dole and Hild, a left-hand Wave, round 3 after reload, undo the entry',()=>{
    const base=field(),s=withHild(structuredClone(base),'MEDIUM');
    const e=s.encounter;
    joinHelper(e,s,content,{id:'npc.hild',via:'agreement'},{c:true});
    e.line.x['npc.dole']=-1;
    projectBands(e);
    const sel={id:'p',kind:'phase',steps:[
        {id:'m',kind:'move',dir:'closer',target:A},
        {...wave,target:A,band:'ENGAGED',aim:'band'}]};
    const v=check(s,sel);
    assert.deepEqual(v.preview.targets,[A]);
    const r=turn(s,v.mapped.intent), after=r.state.encounter;
    assert.equal(after.round,3);
    assert.equal(after.current,'pc');
    assert.equal(after.combatants[B].current.hp,6);
    assert.ok(r.outcome.records.some(x=>x.kind==='sprint' && x.actor==='npc.hild'));
    const loaded=JSON.parse(JSON.stringify(s));
    for(const ev of JSON.parse(JSON.stringify(r.events)))applyEvent(loaded,ev);
    assert.deepEqual(loaded,r.state);
    const next={kind:'attack',target:B,skill:wave.skill};
    assert.deepEqual(turn(loaded,next).state,turn(r.state,next).state);
    assert.ok(!base.encounter.helpers && !base.entities['npc.hild']);
});
test('P03 G10/G13: an old body and an unlocated spectator do not gain scene positions',()=>{
    const s=at(u29,97);
    s.entities[B].status='dead';
    const id='npc.unknown';
    s.scene.present.push(id);
    s.entities[id]={id,kind:'npc',status:'alive'};
    const e=initEncounter(s,content,null,{actor:'pc',target:A},[{id:A,side:'hostile'}],'trial',{c:true,preview:true});
    assert.ok(!(id in e.line.x) && !(B in e.line.x));
    assert.deepEqual(e.line.x[A],1);
});

import {reachesThisTurn} from '../../src/combat.js';
import {Dice} from '../../src/rng.js';
test('P03 G07: Charge alone, with an ordinary step and beyond both steps',()=>{
    const s=at(u29,97);
    s.entities.pc.sheet.skills['warrior.charge']={prof:1,pp:0};
    const skill='warrior.charge';
    const enc=initEncounter(s,content,null,{actor:'pc',target:A},[{id:A,side:'hostile'}],'trial',{c:true,preview:true});
    const trial={enc,state:s,content,c:true,dice:Dice.from(s)};
    enc.line.x[A]=2; projectBands(enc);
    const before=structuredClone(enc);
    assert.ok(attackAction(trial,'pc',A,skill).illegal);
    assert.deepEqual(enc,before);
    const sta=enc.combatants.pc.current.sta;
    const r=attackAction(trial,'pc',A,skill,{move:'closer'});
    assert.deepEqual([r.move.from,r.move.via,r.move.to,r.band],[0,1,2,'ENGAGED']);
    assert.equal(sta-enc.combatants.pc.current.sta,8);
    before.line.x[A]=3;projectBands(before);
    const far=structuredClone(before);
    assert.ok(attackAction({...trial,enc:far},'pc',A,skill,{move:'closer'}).illegal);
    assert.deepEqual(far,before);
});
test('P03 GPT-P03-02: MEDIUM cannot reach from four in one step, a nearby ally is a valid retreat reference',()=>{
    const s=field(6,7),e=s.encounter,id='npc.dole',d=e.combatants[id];
    d.fixed.actions={[wave.skill]:{prof:1,pp:0}};
    d.fixed.weapon_family='focus';
    d.current.mp=100;
    e.line.x[id]=2;projectBands(e);
    assert.equal(reachesThisTurn(ctx(s),id,A),false);
    e.line.x[id]=3;projectBands(e);
    assert.equal(reachesThisTurn(ctx(s),id,A),true);
    e.line.x[id]=5;projectBands(e);
    assert.equal(distance(e,'pc',A),'LONG');
    assert.equal(moveAction(ctx(s),A,'away',id).to,7);
});

function autoWave(s, direction, {target=null, first=false, dir='closer'}={}) {
    const context=withContentSkills(planContext(s,content,buildCatalog(s,content)),content,s);
    const commands=[{type:'move',dir,target,direction,quote:'I move '+direction},
        {type:'use_skill',skill:wave.skill,target:null,quote:'I cast Arcane Wave'}];
    if(first) commands.reverse();
    commands.forEach((c,i)=>c.seq=i+1);
    const text=commands.map(c=>c.quote).join('. ');
    const parsed=parsePlan(JSON.stringify({commands}),content.commandVocab,context,text);
    assert.ok(parsed.commands,JSON.stringify(parsed.errors));
    return mapPlan(parsed.commands,context,content,text,s,{orderedTurn:true}).intent;
}
test('REST-01: an earlier step splits SHORT, a later one cannot alter the chosen band',()=>{
    for(const direction of ['left','right']) {
        const s=field();
        for(const id of [A,B]) s.encounter.combatants[id].current.hp=100; // keep the trailing step live
        const before=structuredClone(s);
        assert.equal(autoWave(s,direction).kind,'no_target');
        assert.equal(autoWave(s,direction,{dir:'away'}).kind,'no_target');
        const act=autoWave(s,direction,{first:true});
        assert.equal(act.target_how,'unique area band');
        assert.deepEqual(s,before);
        const mine=turn(s,act).outcome.records.filter(r=>r.actor==='pc');
        assert.deepEqual(mine.map(r=>r.kind),['attack','move']);
        assert.deepEqual(mine[0].strikes.map(k => [k.target, k.hp_before, k.final, k.hp_after]).sort(),
            [[A,100,24,76],[B,100,21,79]]);
        assert.deepEqual(mine[0].cost, {resource:'mp', amount:14, before:58, after:44});
    }
});
test('REST-01: only the step makes SHORT unique, movement focus is not the anchor',()=>{
    for(const [x,direction] of [[2,'right'],[-2,'left']]) {
        const s=field(0,x);
        assert.equal(autoWave(s,direction,{first:true}).kind,'no_target');
        const act=autoWave(s,direction,{target:B});
        assert.equal(act.target_how,'unique area band');
        const [step,attack]=act.phase;
        assert.deepEqual([step.direction,step.target,attack.target,attack.move],[direction,B,A,null]);
        const mine=turn(s,act).outcome.records.filter(r=>r.actor==='pc');
        assert.deepEqual(mine.map(r=>r.kind),['move','attack']);
        assert.deepEqual([mine[0].from,mine[0].to,mine[1].area_band],[0,x/2,'SHORT']);
        assert.deepEqual(mine[1].strikes.map(k=>k.target).sort(),[A,B]);
    }
});

const visitor='npc.visitor', stray='mon.stray', mate='mon.packmate';
const lance={kind:'attack',skill:'mage.flame_lance',target:visitor};
function spectator(s,id,{band='SHORT',group}={}) {
    const body=id.startsWith('npc.') ? {kind:'npc',name:'Rita',template:'guard'} : {kind:'creature',species:'goblin',anchor:'goblin'};
    const entity={id,...body,group,status:'alive',location:s.scene.location,at:s.scene.at};
    applyEvent(s,{t:'entity.created',d:{entity}});
    applyEvent(s,{t:'scene.entered',d:{id,band,cover:'none'}});
    applyEvent(s,{t:'scene.awareness',d:{id,level:'unaware'}});
    return s;
}
function noMana(s) {
    s.encounter.combatants.pc.current.mp=s.entities.pc.sheet.mp=0;
    return s;
}
test('REST-02: no MP, no new enemy, awareness, sheet or profile rolls',()=>{
    for(const id of [visitor,stray]) {
        const s=noMana(spectator(field(),id)),r=turn(s,{...lance,target:id});
        assert.match(r.outcome.illegal,/mp/i);
        assert.deepEqual(r.outcome.records,[]);
        assert.equal(r.state.rng.n,s.rng.n);
        assert.deepEqual(r.state.entities[id],s.entities[id]);
        assert.equal(r.state.scene.awareness[id],'unaware');
        assert.ok(!r.state.encounter.combatants[id]);
        assert.equal(r.state.encounter.current,'pc');
    }
});
test('REST-02: an invalid area cannot pass its aggression to a simultaneous independent commitment',()=>{
    const s=noMana(spectator(field(),stray));
    spectator(s,visitor,{group:'other',band:'MEDIUM'});
    spectator(s,mate,{group:'other',band:'LONG'});
    s.pending_combat=[{by:visitor}];
    const r=turn(s,wave);
    assert.match(r.outcome.illegal,/mp/i);
    assert.equal(r.state.encounter.combatants[visitor]?.side,'hostile');
    for(const id of [stray,mate]) {
        assert.ok(!r.state.encounter.combatants[id],id);
        assert.equal(r.state.scene.awareness[id],'unaware');
        assert.equal(r.state.entities[id].profile,undefined);
    }
});
test('REST-02: the legal single target and a legal area with a group still enter once',()=>{
    const r=turn(spectator(field(),visitor),lance);
    assert.equal(r.state.encounter.combatants[visitor]?.side,'hostile');
    assert.equal(r.outcome.records.filter(a=>a.actor==='pc' && a.target===visitor).length,1);
    const s=spectator(field(),stray,{group:'pack'});
    spectator(s,mate,{group:'pack',band:'LONG'});
    const legal=turn(s,wave);
    assert.ok(legal.outcome.records.find(r=>r.actor==='pc').strikes.some(k=>k.target===stray));
    for(const id of [stray,mate]) assert.equal(legal.state.encounter.order.filter(k=>k===id).length,1);
});
test('REST-02: the earlier initiative runs exactly as without the illegal declaration',()=>{
    const s=noMana(spectator(field(),stray)),enc=s.encounter;
    enc.current=A;
    enc.turn_index=enc.order.indexOf(A);
    const control=turn(s,{...lance,target:B}),r=turn(s,{...lance,target:stray});
    assert.ok(control.outcome.records.some(a=>a.actor===A));
    assert.deepEqual(r.outcome.records,control.outcome.records);
    assert.deepEqual(r.state.encounter,control.state.encounter);
    assert.deepEqual(r.state.rng,control.state.rng);
    assert.match(r.outcome.illegal,/mp/i);
});

test('REST-02: range alone allows the step but does not enlist the spectator',()=>{
    const s=spectator(field(),stray,{band:'LONG'});
    s.encounter.line.x[stray]=4;
    const r=turn(s,{...lance,target:stray,skill:wave.skill,move:'closer'});
    assert.deepEqual(r.outcome.records.filter(a=>a.actor==='pc').map(a=>[a.kind,a.from,a.to,!!a.attack_not_made]),[['move',0,1,true]]);
    assert.ok(!r.state.encounter.combatants[stray]);
    assert.equal(r.state.entities[stray].profile,undefined);
    assert.equal(r.state.scene.awareness[stray],'unaware');
});

test('REST-02: moving first checks the fixed band on the copy, with no paid step on refusal',()=>{
    const s=spectator(field(),stray);
    const act=expected_band=>{
        const attack={...wave,target:stray,expected_band};
        return turn(s,{...attack,phase:[{kind:'move',dir:'closer',target:A,direction:'left'},attack]});
    };
    const rejected=act('SHORT');
    assert.ok(rejected.outcome.illegal);
    assert.deepEqual(rejected.outcome.records,[]);
    assert.deepEqual(rejected.state.rng,s.rng);
    assert.equal(rejected.state.encounter.line.x.pc,0);
    assert.ok(!rejected.state.encounter.combatants[stray]);
    const accepted=act('MEDIUM');
    assert.equal(accepted.outcome.records[1]?.area_band,'MEDIUM');
    assert.ok(accepted.outcome.records[1].strikes.some(k=>k.target===stray));
});

const projected=(s,selection)=>preview(s,'r1',content,{base_revision:'r1',encounter:s.encounter?.id,selection});
const leftStep={id:'m',kind:'move',dir:'closer',target:A,direction:'left'};
const sequence=(...steps)=>({id:'combo',kind:'phase',steps});
test('REST-03A: both approach-only forms show exactly the paid path and no attack costs',()=>{
    for(const dir of [-1,1]) {
        const s=field(4*dir,-dir), attack={...wave,target:A};
        const step={...leftStep,direction:dir===1?'right':'left'};
        const before=structuredClone(s);
        for(const sel of [{...attack,approach:true,direction:step.direction},sequence(step,attack)]) {
            const p=projected(s,sel);
            assert.equal(p.status,'approach_only',p.reason);
            const r=turn(s,check(s,sel).mapped.intent);
            const [move]=r.outcome.records;
            assert.ok(move.attack_not_made);
            assert.deepEqual(p.paths.map(m=>[m.from,m.to,m.when]),[[move.from,move.to,'before']]);
            assert.deepEqual([p.impact.x,p.impact.targets,p.costs],[dir,[],[]]);
            assert.deepEqual(s,before);
        }
        noMana(s);
        assert.equal(projected(s,sequence(step,attack)).status,'refused');
    }
});
test('REST-03A: an unseen approach before combat also gives the allowed step',()=>{
    const s=field();
    s.encounter=null;
    s.scene.awareness[A]='unaware';
    s.scene.positions[A].band='LONG';
    s.entities.pc.sheet.skills['warrior.basic_attack']={prof:1,pp:0};
    const sel=sequence({id:'m',kind:'move',dir:'closer',target:A},{id:'a',kind:'attack',skill:'warrior.basic_attack',target:A});
    const p=projected(s,sel);
    assert.equal(p.status,'approach_only',p.reason);
    assert.deepEqual(p.paths.map(m=>[m.from,m.to]),[[0,1]]);
});
test('REST-03B: the single strike band in a phase belongs to the impact position',()=>{
    for(const first of [true,false]) {
        const s=field(),attack={...lance,target:B,id:'a'};
        for(const id of [A,B]) s.encounter.combatants[id].current.hp=100;
        const sel=first ? sequence(attack,leftStep) : sequence(leftStep,attack);
        const p=projected(s,sel);
        assert.equal(p.status,'legal',p.reason);
        const r=turn(s,check(s,sel).mapped.intent);
        const hit=r.outcome.records.find(a=>a.actor==='pc' && a.kind==='attack');
        assert.equal(hit.band,first?'SHORT':'MEDIUM');
        assert.deepEqual([p.impact.x,p.impact.band],[first?0:-1,hit.band]);
        const shown=resultView(r.state,'r2',r).timeline.find(a=>a.actor==='pc' && a.kind==='attack');
        assert.deepEqual([shown.band,shown.cost],[hit.band,hit.cost]);
    }
});
test('REST-03C: immediate and alerted group entries bracket the records, once each',()=>{
    const s=spectator(field(),stray,{group:'pack'});
    spectator(s,mate,{group:'pack',band:'LONG'});
    s.scene.concealed.push('pc');
    const r=turn(s,wave);
    assert.deepEqual(r.outcome.started.joined,[stray,mate]);
    const view=resultView(r.state,'r2',r);
    const log=view.timeline;
    assert.deepEqual(log.filter(x=>x.kind==='enter').map(x=>x.actor),[stray,mate]);
    assert.equal(log[0].actor,stray);
    assert.ok(log.findIndex(x=>x.kind==='attack' && x.actor==='pc')>0);
    assert.deepEqual([log.at(-1).kind,log.at(-1).actor],['enter',mate]);
    assert.deepEqual(resultView(r.state,'r2',JSON.parse(JSON.stringify(r))),view);
    r.state.scene.concealed.push(mate);
    assert.ok(!resultView(r.state,'r2',r).timeline.some(x=>x.actor===mate));
});
import {itemProfile} from '../../src/v4/items.js';
import {recordLine} from '../../src/context.js';
import {turnPanel} from '../../src/display.js';
test('REST-03D: HP and mana receipts show the effective restoration even when capped',()=>{
    for(const [name,resource] of [['minor healing potion','hp'],['minor mana potion','mp']]) {
        const s=field(),pc=s.encounter.combatants.pc;
        const object={id:'obj.potion',kind:'item',name,qty:1,use:'consumable',holder:{entity:'pc'},marks:[],for_quests:[],
            profile:itemProfile(content,{name,kind:'item'})};
        applyEvent(s,{t:'object.created',d:{object}});
        pc.current[resource]=s.entities.pc.sheet[resource]=pc.fixed['max_'+resource]-3;
        const dose=resource==='hp'?13:25;
        const before=JSON.stringify(s);
        const sel={id:'drink',kind:'use',object:object.id};
        const projected=preview(s,'draft',content,{selection:sel,base_revision:'draft',encounter:s.encounter.id});
        assert.deepEqual([projected.restore.of,projected.restore.amount],[dose,3]);
        assert.equal(check(s,sel).preview.restore.of,dose);
        assert.ok(availableActions(s,content).actions.some(a=>a.object===object.id && a.label.includes(dose+' '+resource.toUpperCase())));
        assert.equal(JSON.stringify(s),before);
        const r=turn(s,{kind:'item',item:object.id});
        const receipt=r.outcome.records[0];
        assert.deepEqual([receipt.restore.resource,receipt.restore.amount],[resource,3]);
        assert.deepEqual(receipt.restore,projected.restore);
        assert.match(recordLine(r.state,receipt), /the rest lost at his maximum/);
        assert.ok(turnPanel(r.state,content).includes('(max '+receipt.restore.max+')'));
        const replay=JSON.parse(before);
        for(const e of JSON.parse(JSON.stringify(r.events)))applyEvent(replay,e);
        assert.deepEqual(replay.entities.pc.sheet,r.state.entities.pc.sheet);
        assert.deepEqual(replay.objects[object.id],r.state.objects[object.id]);
        const shown=resultView(r.state,'r2',r).timeline.find(a=>a.kind==='item');
        assert.deepEqual(shown.restore,receipt.restore);
        assert.equal(shown.item,object.id);
        assert.notEqual(shown.restore,receipt.restore);
    }
});

test('REST-03C: a real opening shows the initial opponents before the strike and the alarm after it',()=>{
    const s=field();
    s.encounter=null;
    s.scene.concealed=['pc'];
    s.scene.awareness[A]=s.scene.awareness[B]='unaware';
    Object.assign(s.entities[A].profile,{hp:300,max_hp:300});
    const r=turn(s,{...lance,target:A});
    assert.ok(r.outcome.started.ambush);
    assert.deepEqual(r.outcome.started.joined,[B]);
    const log=resultView(r.state,'r2',r).timeline;
    const strike=log.findIndex(e=>e.kind==='attack' && e.opening);
    assert.ok(log.slice(0,strike).some(e=>e.kind==='enter' && e.actor===A));
    assert.deepEqual(log.filter(e=>e.actor===B).map(e=>e.kind),['enter']);
    assert.equal(log.at(-1).actor,B);
});

import {interceptors,sceneSprint} from '../../src/v4/scene_handles.js';
import {groupJoiners} from '../../src/v4/group_combat.js';
test('Visible pack intercepts one open approach in initiative. Wait yields the turn without attacking',()=>{
    const s=at(u29,97);
    s.scene.concealed=[];
    for(const id of [A,B]){
        Object.assign(s.entities[id],{group:'pack',threat:true});
        s.entities[id].profile.temperament='aggressive';
        s.scene.positions[id]={band:'LONG',cover:'none'};
        s.scene.awareness[id]='aware';
    }
    const sel={id:'step',kind:'move',dir:'closer',target:A};
    assert.deepEqual(interceptors(s,sel).sort(),[A,B]);
    assert.deepEqual(interceptors(s,{...sel,dir:'away'}),[]);
    assert.deepEqual(interceptors(s,{...sel,manner:{kind:'stealth'}}),[]);
    const mapped=check(s,sel).mapped;
    assert.equal(mapped.route,'v3');
    assert.deepEqual(mapPlan([{seq:1,type:'move',target:A,dir:'closer',quote:'I advance'}],{},content,'I advance',s).intent,mapped.intent);
    const first=turn(s,mapped.intent);
    assert.ok(first.state.encounter);
    assert.equal(first.outcome.records.filter(x=>x.actor==='pc').length,1);
    assert.equal(first.outcome.records.find(x=>x.actor==='pc').kind,'move');
    assert.equal(check(s,{id:'wait',kind:'hold'}).ok,false);
    const wait=check(first.state,{id:'wait',kind:'hold'});
    assert.ok(wait.ok);
    const second=turn(first.state,wait.mapped.intent);
    assert.deepEqual(second.outcome.records.filter(x=>x.actor==='pc').map(x=>x.kind),['hold']);
    assert.ok(second.outcome.records.some(x=>x.actor!== 'pc'));
    s.scene.awareness[A]=s.scene.awareness[B]='unaware';
    assert.deepEqual(interceptors(s,sel),[]);
    assert.deepEqual(sceneSprint(s,sel).aware.sort(),[A,B]);
    s.entities[B].group='other';
    assert.deepEqual(sceneSprint(s,sel).aware,[A]);
    s.entities[B].group='pack';
    s.entities[A].threat=s.entities[B].threat=false;
    assert.deepEqual(interceptors(s,{...sel,kind:'sprint'}),[]);
    const join=()=>groupJoiners(s,content,[A],{c:true,pcAttacks:true}).now;
    assert.deepEqual(join(),[B]); // U40: the fixture is a hostile Living Dungeon slot, even before detection
    delete s.entities[A].slot;
    delete s.entities[B].slot;
    assert.deepEqual(join(),[B]); // U42: neutral until a pack member is attacked
    s.entities[A].anchor=s.entities[B].anchor='slime';
    assert.deepEqual(join(),[B]);
    s.pending_intents[B]='flee';
    assert.deepEqual(join(),[]);
});

import { characterCombatant } from '../../src/combat.js';
import {guardCommands} from '../../src/v4/agency.js';
import {combatResult} from '../../src/ui/stage/combat-timeline.js';
import {guardContext} from '../../src/v4/catalog.js';
test('U37 · switch a bow to a dagger on the same line, by HUD and by a guarded plan',()=>{
    const s=field(0,1),sh=s.entities.pc.sheet;
    sh.class='rogue';sh.skills={'rogue.basic_attack':{prof:1,pp:0},'rogue.razor_cut':{prof:1,pp:0}};
    sh.equipment.weapon='starter_shortbow';Object.assign(sh.inventory,{starter_dagger:1,standard_arrow:4});
    const pc=s.encounter.combatants.pc;
    const fresh=characterCombatant(s,'pc',content,pc.side);pc.fixed=fresh.fixed;pc.current.ammo=fresh.current.ammo;
    const sel={id:'a',kind:'switch_weapon',object:'item.starter_dagger'},strike={id:'b',kind:'attack',skill:'rogue.razor_cut',target:A}
    const combo={id:'test',kind:'phase',steps:[sel,strike]};
    assert.ok(availableActions(s,content).actions.some(a=>a.kind===sel.kind && a.object===sel.object));
    const orig=structuredClone(s);
    const valid=check(s,combo);
    assert.ok(valid.ok,valid.reason);
    assert.deepEqual(s,orig);
    const switched=turn(s,valid.mapped.intent);
    const next=switched.state;
    assert.deepEqual(switched.outcome.records.filter(r=>r.actor==='pc').map(r=>[r.kind,r.phase_slot]),[['switch_weapon','minor'],['attack','major']]);
    assert.equal(next.encounter.id,s.encounter.id);
    assert.deepEqual(next.encounter.order,s.encounter.order);
    assert.equal(next.encounter.combatants.pc.fixed.weapon_family,'precision');
    assert.equal(next.entities.pc.sheet.inventory.starter_shortbow,1);
    assert.equal(next.entities.pc.sheet.inventory.starter_dagger,undefined);
    assert.ok(!check(next,sel).ok);
    assert.ok(!check(s,{...combo,steps:[sel,sel]}).ok);
    assert.ok(!check(s,{...combo,steps:[sel,{...strike,skill:'weapon.bow_shot'}]}).ok);
    const alone=turn(s,check(s,sel).mapped.intent);
    assert.equal(alone.outcome.records.filter(r=>r.actor==='pc').length,1);
    assert.ok(alone.outcome.records.some(r=>r.actor!=='pc'));
    const shot=turn(s,check(s,{...combo,steps:[{...strike,skill:'weapon.bow_shot'},sel]}).mapped.intent);
    assert.equal(shot.state.entities.pc.sheet.inventory.standard_arrow,3);
    assert.equal(shot.state.encounter.combatants.pc.current.ammo.standard_arrow,3);
    assert.equal(shot.state.entities.pc.sheet.equipment.weapon,'starter_dagger');
    const prop=(before,res)=>combatResult({state:res.state,content,revision:1,receipt:{before,events:res.events}}).cast.find(f=>f.id==='pc').weapon;
    assert.equal(prop(s,shot),'bow');
    assert.equal(prop(s,switched),'knife');
    const draw={...sel,object:'item.starter_shortbow'};
    assert.ok(!availableActions(next,content).actions.some(a=>a.skill==='weapon.bow_shot'));
    assert.ok(availableActions(next,content,draw.object).actions.some(a=>a.skill==='weapon.bow_shot'));
    assert.equal(next.entities[A].status,'dead');
    assert.ok(!check(next,{...combo,steps:[draw,{...strike,skill:'weapon.bow_shot'}]}).ok);
    const drawShot=check(next,{...combo,steps:[draw,{...strike,skill:'weapon.bow_shot',target:B}]});
    assert.ok(drawShot.ok,drawShot.reason);
    const fired=turn(next,drawShot.mapped.intent);
    assert.equal(fired.state.entities.pc.sheet.inventory.standard_arrow,3);
    assert.equal(prop(next,fired),'bow');
    const invalid=turn(s,{...valid.mapped.intent,phase:[valid.mapped.intent.phase[0],{...valid.mapped.intent.phase[1],skill:'weapon.bow_shot'}]});
    assert.ok(invalid.outcome.illegal);
    assert.equal(invalid.state.entities.pc.sheet.equipment.weapon,'starter_shortbow');
    assert.ok(!invalid.events.some(e=>e.t==='item.equipped'));
    sh.inventory.starter_heavy_armor=1;
    assert.ok(!check(s,{...sel,object:'item.starter_heavy_armor'}).ok);
    next.entities.pc.sheet.equipment.offhand='starter_shield';
    assert.ok(!check(next,{...sel,object:'item.starter_shortbow'}).ok);
    const ctx=withContentSkills(planContext(s,content,buildCatalog(s,content)),content,s)
    const commands=[{seq:1,type:'equip',slot:'weapon',object:sel.object,quote:'I draw my dagger'},{seq:2,type:'use_skill',skill:strike.skill,target:A,quote:'use Razor Cut on A'}];
    const text=commands.map(c=>c.quote).join(' and '),parsed=parsePlan(JSON.stringify({commands}),content.commandVocab,ctx,text)
    assert.deepEqual(parsed.errors,[]);
    const guarded=guardCommands(text,parsed.commands,guardContext(s,content,ctx.catalog));
    assert.deepEqual(guarded.dropped,[]);
    const mapped=mapPlan(guarded.kept,ctx,content,text,s,{orderedTurn:true});
    const result=turn(s,mapped.intent);
    assert.equal(result.state.entities.pc.sheet.equipment.weapon,'starter_dagger');
    assert.deepEqual(result.outcome.records,switched.outcome.records);
});

test('.338: an active target still has waiting companions. Only a legal attack brings them in',()=>{
    const s=spectator(field(),mate,{group:'pack'});
    s.entities[A].group='pack';
    s.entities[mate].slot=s.entities[A].slot;
    s.entities[mate].threat=false;
    s.encounter.intents[mate]='hold';
    const act={...lance,target:A};
    const invalid=turn(noMana(structuredClone(s)),act);
    assert.match(invalid.outcome.illegal,/mp/i);
    assert.ok(!invalid.state.encounter.order.includes(mate));
    const valid=check(s,{id:'proof',...act,approach:false});
    assert.ok(valid.ok);
    const r=turn(s,act);
    assert.equal(r.state.encounter.order.filter(id=>id===mate).length,1);
    assert.equal(r.state.encounter.intents[mate],undefined);
    assert.equal(s.encounter.intents[mate],'hold');
});
