import test from 'node:test';
import assert from 'node:assert/strict';
import { loadProductContent, Game } from '../helpers.js';
import { applyEvent } from '../../src/state.js';
import { scaleCreature } from '../../src/npcgen.js';
import { playerTurn } from '../../src/engine.js';
import { validateActionSelection } from '../../src/action_input.js';
import { preview } from '../../src/ui/model/combat_view.js';
import { plainSort } from '../../src/v4/ammo.js';
import { placeActor, projectBands } from '../../src/party_line.js';
import { joinHelper } from '../../src/combat.js';
import { linkText } from '../../src/v4/links.js';
import { trained, fight } from '../../tools/sim/k5/fixtures.mjs';
import { setup } from '../../tools/sim/combat.mjs';
import { campaign } from './patch8_lib.js';
import { secureChoice } from '../../src/v4/monster_patterns.js';
import { arrivalEvents } from '../../src/v4/arrival.js';
import { chartedTrip } from '../../src/v4/atlas_access.js';
import { trailAt } from '../../src/v4/trails.js';
import { playerTurnV4, replyTurnV4 } from '../../src/v4/turn.js';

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

async function bellVale() {
    let s=(await campaign(c,{seed:7})).state();
    const pc={class:'rogue',level:7,skills:['ranger.power_shot','ranger.twin_shot']};
    s.entities.pc.sheet=setup(c,{id:'bank',pc,band:'MEDIUM',opponent:{anchor:'wolf',type:'elite',level:7}},8101).state.entities.pc.sheet;
    const trip=chartedTrip(s,c,'Bell Vale');
    for (const e of trip.events) applyEvent(s,e);
    for (const e of arrivalEvents(s,c,{to:trip.id})) applyEvent(s,e);
    const {sign}=trailAt(s,trip.id);
    for (let i=0;i<2;i++) {
        const quote='I follow the '+sign;
        const r=playerTurnV4(s,c,quote,{c:true,msg:s.turn+20,commands:[{seq:1,type:'activity',kind:'search',what:sign,quote}]});
        s=replyTurnV4(r.state,c,{expected:{},deltas:[]},{prose:'A trail.'}).state;
    }
    return s;
}
const thief='mon.vale.thorn';
const shot={id:'shot',kind:'attack',skill:'weapon.bow_shot',target:thief};
const away={id:'step',kind:'move',dir:'away',target:thief};
const rope=s=>({id:'tie',...secureChoice(s)});

test('G1 · the projected bank decides between bite and theft, securing the rope stops both',async()=>{
    const s=await bellVale();
    const contact=execute(s,shot).state, open=execute(s,phase(shot,away)).state;
    const tie=rope(open);
    const before=structuredClone(open);
    for (const [state,choice,branch] of [
        [contact,rope(contact),'secured'],[open,tie,'secured'],
        [open,phase(tie,away),'secured'],[open,phase(away,tie),'secured'],
        [open,shot,'steal'],[open,{...away,dir:'closer'},'attack'],
    ]) {
        const p=draft(state,choice);
        assert.equal(p.status,'legal',p.reason);
        assert.equal(p.risks[0].branch,branch);
        const real=execute(state,choice).outcome.records;
        assert.equal(real.at(-1).branch,branch);
        if (branch==='secured') {
            assert.equal(p.objectiveDelta.length,1);
            assert.equal(p.objectiveDelta[0].intentId,real.find(r=>r.kind==='secure').intentId);
        } else if (branch==='steal') {
            const delta=p.objectiveDelta.find(d=>d.kind==='raid');
            assert.ok(delta.condition);
            assert.deepEqual([delta.min,delta.max,delta.healMax],[real.at(-1).stolen,real.at(-1).stolen,real.at(-1).healed]);
        }
    }
    const finish={...power,target:thief};
    assert.ok(draft(open,finish).objectiveDelta.find(d=>d.kind==='raid').condition);
    assert.deepEqual(execute(open,finish).outcome.records.map(r=>r.actor),['pc']);
    assert.equal(draft(open,{...tie,intentId:'old'}).status,'refused');
    assert.deepEqual(open,before);
    open.scene.concealed=[thief];
    assert.equal(draft(open,tie).status,'refused');
    const waiting=draft(open,{id:'pass',kind:'hold'});
    assert.deepEqual(waiting.risks,[]);
    assert.deepEqual(waiting.objectiveDelta,[]);
    assert.ok(!JSON.stringify(waiting).includes(thief));
});
test('G1 · a crossing can exhaust the cargo before the grab, including a conditional second arrow',async()=>{
    const open=execute(await bellVale(),phase(shot,away)).state;
    placeActor(open.encounter,thief,1);
    for (const stock of [1,2]) {
        open.encounter.field.stock=stock;
        const p=draft(open,shot), played=execute(open,shot).outcome.records;
        assert.equal(p.objectiveDelta[0].remainingMin,stock-1);
        assert.equal(p.risks[0].branch,stock===1?'lost':'steal');
        assert.equal(played.at(-1).branch,p.risks[0].branch);
        assert.equal(p.objectiveDelta[1]?.healMax,played.at(-1).healed);
        assert.equal(open.encounter.field.stock,stock);
    }
    // A saved announcement keeps its own reference. The public prediction
    // publishes only the resulting limit, never the private commitment.
    const saved=structuredClone(open);
    Object.assign(saved.encounter.pending[thief],{reference:54,sourceRef:'private-source'});
    const projected=draft(saved,shot);
    assert.equal(projected.objectiveDelta[1].healMax,18);
    assert.equal(execute(saved,shot).outcome.records.at(-1).healed,18);
    assert.ok(!JSON.stringify(projected).includes('private-source'));
    const twin=draft(open,{...shot,skill:'ranger.twin_shot'});
    assert.deepEqual([twin.objectiveDelta[0].remainingMin,twin.objectiveDelta[0].remainingMax],[0,1]);
    assert.equal(twin.risks[0].branch,'lost');
    assert.equal(twin.objectiveDelta.length,1);
});

test('K4 · ordered protection against actual recipient, price and timing, no effect IDs',()=>{
    const s=active(), helper='npc.fellow';
    s.entities[helper]={id:helper,kind:'npc',name:'Fellow',status:'alive',sheet:structuredClone(s.entities.pc.sheet),at:s.scene.at};
    s.scene.present.push(helper);
    s.scene.positions[helper]={band:'SHORT',cover:'none'};
    joinHelper(s.encounter,s,c,{id:helper,via:'agreement'},{c:true});
    const guard={id:'give',kind:'skill',skill:'warrior.guard',target:helper};
    for (const choice of [phase(guard,power),phase(power,guard)]) {
        const p=draft(s,choice);
        assert.equal(p.status,'legal',p.reason);
        const real=execute(s,choice).outcome.records.find(r=>r.actor==='pc' && r.protection);
        const [projected]=p.protection;
        for (const key of ['source','recipient','kind','value','family','expires','skillRef'])
            assert.equal(projected[key],real.protection[key]);
        assert.equal(projected.recipient,helper);
        assert.equal(!!projected.condition,choice.steps[1]===guard);
        assert.equal(projected.effectId,undefined);
        assert.equal(p.ledger.find(r=>r.kind==='skill').after,real.cost.after);
    }
    s.scene.concealed=[helper];
    assert.equal(draft(s,guard).status,'refused');
});

test('K5 · a link costs both resources once, previews the one-off benefit and cannot be replayed',()=>{
    for (const bow of [false,true]) {
        const {s,ids}=trained(c,bow,bow?'hybrid':'offense');
        for (const i of [0,1]) {
            const x=fight(c,s,123,[['armored_beast',15,'ENGAGED','elite']]);
            const open=playerTurn(x.state,c,'Open',{intent:{kind:'attack',skill:ids[i],target:'foe0'},c:true}).state;
            for (const mode of ['pierce','ward']) {
                const choice=linkText(open,c,'I use linked '+mode+'.');
                const before=structuredClone(open);
                const p=draft(open,choice);
                assert.equal(p.status,'legal',p.reason);
                assert.deepEqual(open,before);
                const real=execute(open,choice);
                const hit=real.outcome.records[0];
                assert.deepEqual(p.costs.map(r=>r.resource),[hit.cost.resource,hit.bonusCost.resource]);
                assert.deepEqual(p.ledger.filter(r=>['sta','mp'].includes(r.resource)).map(r=>[r.slot,r.cost,r.after]),
                    [hit.cost,hit.bonusCost].map(r=>['whole',r.amount,r.after]));
                assert.equal(p.link.mode,mode);
                assert.equal(p.link.cap,hit.link.cap);
                assert.equal(p.link.effectId,undefined);
                assert.equal(p.strikes.length,1);
                if (mode==='ward') {
                    const [ward]=p.protection;
                    assert.deepEqual([ward.recipient,ward.family,ward.value],['pc','ward',hit.link.cap]);
                    assert.equal(ward.effectId,undefined);
                } else {
                    assert.match(p.notes.join(' '),/Linked Pierce/);
                    assert.ok(hit.strikes[0].link_bonus<=p.link.cap);
                }
                assert.equal(draft(real.state,choice).status,'refused');
                const lacking=structuredClone(open);
                lacking.encounter.combatants.pc.current[hit.bonusCost.resource]=0;
                assert.equal(draft(lacking,choice).status,'refused');
                const hidden=structuredClone(open);
                hidden.scene.concealed=['foe0'];
                assert.equal(draft(hidden,choice).status,'refused');
                assert.ok(!JSON.stringify(draft(hidden,choice)).includes('foe0'));
            }
        }
    }
});
