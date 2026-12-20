import test from 'node:test';
import assert from 'node:assert/strict';
import { loadProductContent, Game } from '../helpers.js';
import { applyEvent } from '../../src/state.js';
import { scaleCreature } from '../../src/npcgen.js';
import { playerTurn } from '../../src/engine.js';
import { validateActionSelection } from '../../src/action_input.js';
import { preview } from '../../src/ui/model/combat_view.js';
import { plainSort } from '../../src/v4/ammo.js';
import { projectBands } from '../../src/party_line.js';

const c=await loadProductContent(), arrow=plainSort(c);
const target='mon.boar';
const power={id:'bow',kind:'attack',skill:'ranger.power_shot',target};
const reload={id:'reload',kind:'refill'};
const phase=(...steps)=>({id:'combo',kind:'phase',steps});
function draft(state,selection,base_revision='r') {
    return preview(state,'r',c,{base_revision,scene:state.scene.at,encounter:state.encounter?.id,selection});
}
function execute(s,choice) {
    const v=validateActionSelection(choice,s,c);
    assert.ok(v.ok,v.reason);
    return playerTurn(s,c,'I act.',{intent:v.mapped.intent,c:true});
}
function scene() {
    const g=new Game(c);
    g.turn('Warrior');
    g.turn('Heavy Slash and Guard');
    const s=g.state, sh=s.entities.pc.sheet;
    for (const id of ['ranger.power_shot','ranger.twin_shot']) sh.skills[id]={...sh.skills['warrior.heavy_slash']};
    sh.equipment.weapon='starter_shortbow';
    sh.equipment.quiver='starter_quiver';
    sh.inventory.standard_arrow=25;
    const profile=scaleCreature(c.anchors.get('boar'),6,'normal',c);
    applyEvent(s,{t:'entity.created',d:{entity:{id:target,kind:'creature',name:null,descriptors:['boar'],
        anchor:'boar',species:'boar',status:'alive',location:s.scene.location,profile}}});
    applyEvent(s,{t:'scene.entered',d:{id:target,band:'LONG',cover:'none'}});
    applyEvent(s,{t:'scene.awareness',d:{id:target,level:'aware'}});
    return s;
}
const active=()=>execute(scene(),power).state;

test('K1 · a private preview leaves inputs unchanged, preserves atomic failure and the revision',()=>{
    const s=active(), before=structuredClone(s);
    const plan=phase(power,reload), p=draft(s,plan);
    assert.equal(p.status,'legal');
    for (let n=0;n<20;n++) assert.deepEqual(draft(s,plan),p);
    for (const bad of [phase(reload,reload),{...power,ammo:'bogus'}]) assert.equal(draft(s,bad).status,'refused');
    assert.equal(draft(s,plan,'old').status,'refused');
    assert.deepEqual(s,before);
    const real=execute(s,plan).outcome.records.filter(r=>r.actor==='pc');
    assert.deepEqual(p.ledger.map(x=>[x.step,x.resource,x.change,x.after]),[
        [1,'sta',-real[0].cost.amount,real[0].cost.after],[1,'ammo',-real[0].ammo.used,18],
        [2,'ammo',real[1].refill.n,20],[2,'reserve',-real[1].refill.n,3]]);
    assert.ok(p.ledger[2].condition);
    assert.deepEqual(execute(s,plan).outcome,execute(before,plan).outcome);
});
test('K1 · effective charges, reserve and limits apply in step order, including a reload first',()=>{
    const s=active(), pc=s.encounter.combatants.pc;
    for (const sta of [35,36]) {
        pc.current.sta=sta;
        const p=draft(s,power);
        assert.equal(p.followUp.uses,sta===35?1:2);
        assert.equal(p.ledger[0].after,sta-12);
    }
    pc.current.ammo[arrow]=0;
    assert.equal(draft(s,phase(power,reload)).status,'refused');
    const p=draft(s,phase(reload,power));
    assert.deepEqual(p.ledger.map(r=>[r.resource,r.after]),[['ammo',5],['reserve',0],['sta',24],['ammo',4]]);
    pc.current.ammo[arrow]=1;
    const one=draft(s,power);
    assert.equal(one.followUp.uses,0);
    assert.deepEqual([one.followUp.afterRefill.uses,one.followUp.afterRefill.slot],[2,'minor']);
});
test('K1 · two arrows paid even on a lethal first strike, barrier and second contact are conditional',()=>{
    const s=active(), e=s.encounter, foe=e.combatants[target];
    e.line.x[target]=1;
    projectBands(e);
    foe.current.hp=1;
    foe.current.effects=[{kind:'barrier',hp:1,name:'Shell',value:1,source:target}];
    const twin={...power,skill:'ranger.twin_shot'};
    const p=draft(s,twin);
    assert.deepEqual(p.strikes.map(x=>[x.id,x.ordinal,x.conditional,x.barrier]),[[target,1,false,1],[target,2,true,1]]);
    assert.deepEqual(p.ledger.map(x=>x.cost),[11,2]);
    e.combatants.pc.current.sta=35;
    assert.equal(draft(s,twin).alternatives.find(x=>x.id===power.skill).uses,2);
    const attack=execute(s,twin).outcome.records.find(x=>x.actor==='pc');
    assert.deepEqual([attack.ammo.used,attack.strikes.length,attack.strikes[0].absorbed],[2,1,1]);
});
test('K1 · impact stays at the shot, threat comes from the projected endpoint',()=>{
    const s=active(), e=s.encounter;
    e.line.x[target]=1;
    projectBands(e);
    assert.equal(draft(s,power).risks[0].reach,'step');
    const p=draft(s,phase(power,{kind:'move',dir:'away',target,id:'step'}));
    assert.deepEqual([p.impact.x,p.end.x,p.risks[0].reach],[0,-1,'outside']);
    assert.ok(p.end.condition);
});
test('K1 · different concealed creatures leave the same public prediction and no identifiable ordinal gap',()=>{
    const s=active(), e=s.encounter;
    const hidden='mon.not_seen';
    s.scene.present.push(hidden);
    s.entities[hidden]={...structuredClone(s.entities[target]),id:hidden};
    s.scene.concealed=[hidden];
    e.line.x[hidden]=1;
    e.combatants[hidden]={...structuredClone(e.combatants[target]),id:hidden};
    e.order.push(hidden);
    const before=draft(s,power);
    assert.ok(!JSON.stringify(before).includes(hidden));
    e.line.x[hidden]=-2;
    e.combatants[hidden].fixed.init=900;
    e.combatants[hidden].current.effects=[{kind:'barrier',hp:500}];
    assert.deepEqual(draft(s,power),before);
    assert.equal(draft(s,{...power,target:hidden}).status,'refused');
});

test('K2 · projected cargo crosses once per actual visible contact in order, never spent on inspection',()=>{
    const s=active(), e=s.encounter;
    e.line.x[target]=1;
    projectBands(e);
    e.field={kind:'wagon',stock:3,capacity:3,orientation:1,origin:0,edge2:1,anchorRef:'anchor.w.test'};
    const twin={...power,skill:'ranger.twin_shot'};
    const p=draft(s,twin);
    assert.deepEqual(p.strikes.map(x=>[x.cover,x.fieldImpact.before,x.fieldImpact.after]),[
        ['partial',3,2],['partial',2,1]]);
    assert.deepEqual([p.objectiveDelta[0].remainingMin,p.objectiveDelta[0].remainingMax],[1,2]);
    assert.equal(e.field.stock,3);
    const across=draft(s,phase({id:'go',kind:'move',dir:'closer',target},twin));
    assert.deepEqual(across.strikes.map(h=>h.cover),['none','none']);
    assert.deepEqual(across.objectiveDelta,[]);
    e.field.stock=1;
    assert.deepEqual(draft(s,twin).strikes.map(h=>h.cover),['partial','none']);
});

test('K3 · the announced branch follows the end position without acting or leaking a concealed cue',()=>{
    const s=active(), e=s.encounter;
    e.pending={[target]:{actor:target,id:'plan',patternRef:'sweep',targetRef:'pc'}};
    assert.equal(draft(s,power).risks[0].branch,'attack');
    const move={id:'step',kind:'move',dir:'away',direction:'left',target};
    const p=draft(s,move);
    assert.equal(p.risks[0].branch,'miss');
    assert.equal(e.line.x.pc,0);
    s.scene.concealed=[target];
    const hide=draft(s,{id:'hold',kind:'hold'});
    assert.deepEqual(hide.risks,[]);
});

test('K4 · planned Guard has the actual value, Sidestep explains distance and no projection writes effect IDs',()=>{
    const s=active(), e=s.encounter;
    const guard={kind:'skill',id:'g',skill:'warrior.guard'};
    const before=structuredClone(e);
    const p=draft(s,phase(guard,power));
    assert.equal(p.protection[0].recipient,'pc');
    assert.ok(p.protection[0].value>0);
    assert.equal(p.protection[0].effectId,undefined);
    assert.match(draft(s,{id:'step',kind:'sidestep'}).notes.join(' '),/distance/);
    assert.deepEqual(e,before);
});
