import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {loadProductContent} from '../helpers.js';
import {foldChat} from '../../src/host.js';
import {playerTurn} from '../../src/engine.js';
import {applyEvent} from '../../src/state.js';
import {projectBands} from '../../src/party_line.js';
import {validateActionSelection} from '../../src/action_input.js';
import {npcTemplate} from '../../src/content.js';
import {humanSheet} from '../../src/npcgen.js';
import {joinHelper} from '../../src/combat.js';
import {combatCast,combatView,combatSkillInfo,preview,resultView} from '../../src/ui/model/combat_view.js';
import {openingWarning} from '../../src/ui/model/area_aim.js';
import {duel} from '../../tools/stage_gallery/duels.mjs';

const content=await loadProductContent();
const chat=gunzipSync(fs.readFileSync(new URL('../v4/fixtures/user22_277.jsonl.gz',import.meta.url)))
    .toString().trim().split('\n').slice(1).map(l=>JSON.parse(l));
const original=foldChat(chat,27).state;
const [left,right]=[1,2].map(n=>'mon.mossback_warrens_c1_l1_e1_'+n);
const visitor='npc.visitor',dole='npc.dole',hild='npc.hild';
function field() {
    const s=structuredClone(original);
    Object.assign(s.encounter.line.x,{pc:0,[left]:-1,[right]:1});
    projectBands(s.encounter);
    return s;
}
function person(s,id,name,band='SHORT',sheet) {
    const entity={id,name,kind:'npc',status:'alive',location:s.scene.location,at:s.scene.at,template:'guard',...sheet?{sheet}:{}};
    applyEvent(s,{t:'entity.created',d:{entity}});
    applyEvent(s,{t:'scene.entered',d:{id,band,cover:'none'}});
    applyEvent(s,{t:'scene.awareness',d:{id,level:'aware'}});
}
const turn=(s,intent)=>playerTurn(s,content,'Ich handle.',{intent,c:true});
const entered=(s,r)=>resultView(r.state,'next',{before:s,events:r.events}).timeline.filter(e=>e.kind==='enter').map(e=>e.actor);
const lance=target=>({kind:'attack',skill:'mage.flame_lance',target});

test('Opening initiative shows possible second turns, distinct from an ambush or a step alone',()=>{
    const skill='rogue.fan_of_blades', s=duel(content,skill).api.receipt.before;
    const initiative=s.encounter.combatants.pc.fixed.init;
    s.encounter=null;
    const target='mon.a', peer='mon.b';
    for (const id of [target,peer]){
        s.scene.positions[id].band='MEDIUM';
        s.entities[id].group='band';
        s.entities[id].profile.init=initiative+1;
    }
    const attack={id:'a',kind:'attack',skill,target,aim:'target'};
    const selection={id:'p',kind:'phase',steps:[{id:'m',kind:'move',dir:'closer',target:null},attack]};
    const plan=(state=s)=>preview(state,'r',content,{base_revision:'r',encounter:state.encounter?.id,selection});
    const run=()=>turn(s,validateActionSelection(selection,s,content).mapped.intent);
    const before=structuredClone(s), p=plan();
    assert.deepEqual(s,before);
    assert.deepEqual(p.ahead,[target,peer]);
    assert.equal(p.responders,2);
    assert.match(openingWarning(p,x=>x),/twice before your next choice/);
    const r=run();
    assert.deepEqual(r.outcome.records.filter(x=>x.actor===target).map(x=>x.round),[1,2]);
    assert.equal(r.state.encounter.current,'pc');
    assert.equal(openingWarning(plan(r.state),x=>x),'');
    s.scene.awareness[target]='unaware';
    assert.deepEqual(plan().ahead,[]);
    assert.deepEqual(run().outcome.records.filter(x=>x.actor===target).map(x=>x.round),[1]);
    s.scene.awareness[target]='aware';
    s.scene.concealed=[peer];
    s.entities[target].profile.init=initiative;
    assert.deepEqual(plan().ahead,[target],'a tie can go either way');
    assert.doesNotMatch(JSON.stringify(plan()),/mon\.b|2 enemies/);
    s.entities[target].profile.init=initiative-1;
    assert.equal(openingWarning(plan(),x=>x),'');
    s.entities[target].profile.init=initiative+1;
    s.scene.positions[target].band='LONG';
    selection.steps[0].target=target;
    const step=plan();
    assert.equal(step.status,'approach_only');
    assert.equal(openingWarning(step,x=>x),'');
});

test('G20 · Direkter Angriff auf einen Außenstehenden belegt genau einen Eintritt vor dem Angriff',()=>{
    const s=field();
    person(s,visitor,'Rita');
    const v=combatView(s,'r',content);
    assert.ok(!v.menu.targets.some(t=>t.id===visitor));
    assert.equal(v.figures.find(f=>f.id===visitor)?.target,true);
    assert.equal(v.figures.find(f=>f.id===visitor)?.movement,false);
    assert.equal(validateActionSelection({...lance(visitor),id:'r'},s,content).ok,true);
    const r=turn(s,lance(visitor));
    assert.equal(r.state.encounter.combatants[visitor]?.side,'hostile');
    assert.ok(combatCast(combatView(r.state,"next",content)).some(f=>f.id===visitor));
    assert.deepEqual(entered(s,r),[visitor]);
    assert.equal(resultView(r.state,'next',{before:s,events:r.events}).timeline[0].kind,'enter');
    s.encounter.combatants.pc.current.mp=s.entities.pc.sheet.mp=0;
    const refusal=turn(s,lance(visitor));
    assert.equal(!!refusal.state.encounter.combatants[visitor],false);
    assert.deepEqual(resultView(refusal.state,'next',{before:s,events:refusal.events})?.timeline.filter(e=>e.kind==='enter')??[],[]);
});
test('G20 · Ein bisher außerhalb stehender Gefährte tritt der laufenden Begegnung bei',()=>{
    const s=field(),enc=s.encounter;
    delete enc.combatants[dole];
    delete enc.line.x[dole];
    delete enc.participation[dole];
    enc.order=enc.order.filter(id=>id!==dole);
    enc.turn_index=enc.order.indexOf('pc');
    const r=turn(s,lance(right));
    assert.equal(r.events.find(e=>e.t==='encounter.updated').d.encounter.combatants[dole]?.side,'ally');
    assert.deepEqual(entered(s,r),[dole]);
    assert.deepEqual(entered(s,JSON.parse(JSON.stringify(r))),[dole]);
    r.state.scene.concealed.push(dole);
    assert.deepEqual(entered(s,r),[]);
});

import {combatResult} from '../../src/ui/stage/combat.js';
function companions() {
    const s=field();
    person(s,hild,'Hild','MEDIUM',humanSheet(npcTemplate(content,2,'guard'),{class:'warrior'},content));
    applyEvent(s,{t:'helper.agreement',d:{who:hild,phase:'accepted',via:'agreement',at:s.scene.at,turn:s.turn,quote:'Hild, help me!'}});
    joinHelper(s.encounter,s,content,{id:hild,via:'agreement'},{c:true});
    s.encounter.line.x[dole]=-1;
    projectBands(s.encounter);
    return s;
}
const wave=(target,band)=>({kind:'attack',id:'w',skill:'mage.arcane_wave',target,...band?{band,aim:'band'}:{aim:'target'}});
const plan=(target,band)=>({id:'p',kind:'phase',steps:[{id:'m',kind:'move',dir:'closer',target:left},wave(target,band)]});
const result=(before,{events,state})=>combatResult({state,revision:'next',content,receipt:{before,events}});

test('G20 · Gleiche Figur, verschiedene Rollen. Anker, Band und Schritt bleiben getrennt',()=>{
    const s=companions();
    const fromAlaric=combatView(s,'r',content),fromDole=combatView(s,'r',content,{relativeTo:dole});
    assert.equal(fromAlaric.figures.find(f=>f.id===hild).role,'helper');
    assert.equal(fromDole.figures.find(f=>f.id===right).band,'MEDIUM');
    assert.equal(fromAlaric.figures.find(f=>f.id===right).band,'SHORT');
    assert.deepEqual(fromAlaric.party.map(m=>m.id),[dole]);
    for(const [target,band] of [[right,'MEDIUM'],[left,'ENGAGED'],[right,null]]) {
        const p=preview(s,'r',content,{base_revision:'r',encounter:s.encounter.id,selection:plan(target,band)});
        assert.equal(p.status,'legal',p.reason);
        assert.deepEqual(p.paths.map(m=>[m.from,m.to]),[[0,-1]]);
        assert.deepEqual(p.impact.targets,[target]);
        assert.equal(p.impact.aim,band?'band':'target');
        assert.equal(p.costs[0].amount,14);
    }
    const {mapped}=validateActionSelection(plan(left,'ENGAGED'),s,content);
    const r=turn(s,mapped.intent),log=result(s,r).timeline;
    assert.equal(r.state.encounter.round,3);
    assert.equal(r.state.encounter.current,'pc');
    assert.ok(log.some(e=>e.kind==='path' && e.actor===hild && Number.isFinite(e.via)));
    assert.ok(log.some(e=>e.kind==='attack' && e.text.includes('14 MP')));
    assert.equal(log.some(e=>e.kind==='enter'),false);
    assert.deepEqual(log,JSON.parse(JSON.stringify(result(s,r))).timeline);
});
test('G20 · Sofortiges Ende ohne aktive Begegnung, keine Animation allein aus dem alten Log',()=>{
    const s=field(),r=turn(s,{kind:'attack',skill:'mage.arcane_wave',target:right});
    assert.equal(r.state.encounter,null);
    const feedback=result(s,r);
    assert.equal(feedback.timeline.at(-1).kind,'end');
    assert.equal(feedback.timeline.at(-1).xp,165);
    // The level difference leaves the second lookout on 1 HP. Retaliation and Dole's hit finish this same turn.
    assert.deepEqual(feedback.timeline.filter(e=>e.kind==='hit').map(e=>[e.actor,e.target]),
        [['pc',left],['pc',right],[right,'pc'],[dole,right]]);
    assert.equal(result(s,{state:r.state,events:[]}),null);
    r.state.scene.concealed.push(right);
    assert.equal(JSON.stringify(result(s,r)).includes(right),false);
});

test('Stufe P5 · Die Leiste und der geprüfte Entwurf zeigen dieselben tatsächlichen Kosten',()=>{
    const s=field(),selection={id:'a',...lance(right)};
    s.encounter.combatants.pc.fixed.actions[selection.skill].prof=5;
    const p=preview(s,'r',content,{base_revision:'r',encounter:s.encounter.id,selection});
    const info=combatSkillInfo(s,content,selection.skill);
    assert.equal(info.amount,14);
    assert.equal(info.amount,p.costs[0].amount);
    assert.equal(info.resource,p.costs[0].resource);
});

test('U36 · bystanders keep positions and explicit targeting without occupying the battlefield',()=>{
    for(const [fighters,bystanders] of [[4,2],[1,10]]){
        const s=field(),enc=s.encounter;
        enc.combatants={pc:enc.combatants.pc,[left]:enc.combatants[left]};
        enc.combatants[left].label='Bandit';
        enc.line.x={pc:0,[left]:-1};
        s.scene.present=[left];
        for(let i=1;i<fighters;i++){
            const id='npc.bandit'+i;
            person(s,id,'Bandit '+i);
            enc.combatants[id]={...enc.combatants[left],id,label:'Bandit '+i};
            enc.line.x[id]=1;
        }
        for(let i=0;i<bystanders;i++){
            const id='npc.onlooker'+i;
            person(s,id,bystanders===2?'Horse':'Visitor');
            if(bystanders===2)Object.assign(s.entities[id],{kind:'creature',species:'horse',threat:false});
            enc.line.x[id]=2;
        }
        const before=structuredClone(s),v=combatView(s,'r',content);
        assert.equal(combatCast(v).length,1+fighters);
        const prep={...v,encounter:null,phase:'pending',menu:{...v.menu,tactical:true}};
        assert.equal(combatCast(prep).length,1+fighters);
        assert.equal(combatCast(v,{list:true}).length,1+fighters+bystanders);
        assert.equal(combatCast(v,{selected:'npc.onlooker0'}).length,2+fighters);
        assert.equal(combatCast(v,{affected:['npc.onlooker0','npc.onlooker1']}).length,3+fighters);
        assert.deepEqual(s,before);
    }
});
