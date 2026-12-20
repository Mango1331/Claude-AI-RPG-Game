import test from 'node:test';
import assert from 'node:assert/strict';
import {setup} from '../../tools/sim/combat.mjs';
import {loadProductContent} from '../helpers.js';
import {skillAction,joinHelper,protectionTargets,orderedPhase,helperStandsDown,runCombat} from '../../src/combat.js';
import {projectBands} from '../../src/party_line.js';
import {availableActions,validateActionSelection} from '../../src/action_input.js';
import {withContentSkills,planContext,parsePlan,mapPlan} from '../../src/v4/planner.js';
import {buildCatalog} from '../../src/v4/catalog.js';
const content=await loadProductContent();
const guard='warrior.guard',ward='mage.arcane_ward',helper='npc.ise',ally='npc.ria',watcher='npc.nim';
function setupFight(skill=guard) {
    const warrior=skill===guard;
    const x=setup(content,{id:'k4',pc:{level:7,class:warrior?'warrior':'mage',
        skills:warrior?['warrior.heavy_slash',guard]:['mage.arcane_bolt',ward]},
        band:'ENGAGED',opponent:{anchor:'boar',type:'normal',level:6}},34);
    const {state:s,enc:e}=x;
    s.scene.present.push('foe0');
    s.scene.threats=['foe0'];
    for(const id of [helper,ally,watcher]){
        s.entities[id]={id,kind:'npc',name:id.slice(4),status:'alive',sheet:structuredClone(s.entities.pc.sheet),at:s.scene.at};
        s.scene.present.push(id);
        s.scene.positions[id]={band:'SHORT',cover:'none'};
        if(id!==watcher)joinHelper(e,s,content,{id,via:'agreement'},{c:true});
    }
    delete e.helpers[ally];e.participation[ally]={from:0};
    e.trigger_done=true;
    e.order=['pc',helper,ally,'foe0'];e.turn_index=0;e.round=1;e.current='pc';
    s.encounter=e;s.mode='combat';
    return x;
}
const selection=(skill,target)=>({id:'s',kind:'skill',skill,target});

test('K4.1 · same eligibility in skill, selection and targeting. No state/dice cost for invalidated help',()=>{
    const x=setupFight(),{state:s,enc:e}=x;
    const targets=()=>protectionTargets(s,e,'pc',guard,e.line,content);
    assert.deepEqual(targets(),['pc',helper,ally]);
    assert.deepEqual(availableActions(s,content).actions.filter(a=>a.protect).map(a=>a.protect),[helper,ally]);
    const step=selection(guard,helper);
    const attack={id:'a',kind:'attack',target:'foe0',skill:'warrior.heavy_slash'};
    const phase={id:'z',kind:'phase',steps:[step,attack]};
    const v=validateActionSelection(phase,s,content);
    assert.ok(v.ok,v.reason);
    assert.equal(v.preview.protection.recipient,helper);
    s.scene.concealed=[helper];
    assert.deepEqual(targets(),['pc',ally]);
    s.scene.concealed=[];
    e.participation[ally].to=0;
    helperStandsDown(e,helper);
    assert.deepEqual(targets(),['pc']);
    const before=JSON.stringify(s),rolls=x.dice.n;
    assert.ok(orderedPhase(x,[attack,step]).illegal);
    assert.equal(x.dice.n,rolls);
    assert.equal(JSON.stringify(s),before);
    for(const target of [watcher,'foe0',helper,ally])
        assert.ok(skillAction(x,'pc',guard,{target}).illegal);
});

test('K4.1 · Guard and attack, step then Ward, distinct charges, no forced movement',()=>{
    const x=setupFight(), y=setupFight(ward);
    const cast=selection(guard,helper);
    const attack={kind:'attack',skill:'warrior.heavy_slash',target:'foe0'};
    const move={id:'m',kind:'move',dir:'closer',target:'foe0'};
    assert.ok(orderedPhase(x,[move,cast]).illegal);
    assert.ok(orderedPhase(y,[selection(ward,helper),{...attack,skill:'mage.arcane_bolt'}]).illegal);
    const r=orderedPhase(x,[cast,attack]);
    assert.deepEqual(r.records.map(k=>k.phase_slot),['minor','major']);
    assert.equal(x.enc.combatants.pc.current.effects.length,0);
    assert.equal(x.enc.combatants[helper].current.effects[0].skillRef,guard);
    const e=y.enc;
    Object.assign(e.line.x,{[helper]:2,foe0:2});projectBands(e);
    const before=JSON.stringify(e),chosen=selection(ward,helper);
    assert.ok(skillAction(y,'pc',ward,{target:helper}).illegal);
    const plan=validateActionSelection({id:'p',kind:'phase',steps:[move,chosen]},y.state,content);
    assert.ok(plan.ok,plan.reason);
    assert.equal(JSON.stringify(e),before);
    const resolved=orderedPhase(y,[move,chosen]);
    assert.equal(resolved.records[1].target,helper);
    assert.equal(e.combatants[helper].current.effects[0].hp,resolved.records[1].protection.value);
    assert.equal(e.combatants.pc.current.effects.length,0);
    helperStandsDown(e,helper);
    assert.equal(e.combatants[helper].current.effects.length,0);
});

test('K4.2 · superfluous cast refused, real barrier rest and later expiry independently permit replacement',()=>{
    const x=setupFight(ward),e=x.enc;
    const beneficiary=e.combatants[helper].current;
    const cast=who=>skillAction(x,who,ward,{target:helper});
    assert.ok(cast('pc').protection);
    const first=structuredClone(beneficiary.effects[0]),mp=e.combatants.pc.current.mp;
    assert.ok(cast('pc').illegal);
    assert.equal(e.combatants.pc.current.mp,mp);
    assert.deepEqual(beneficiary.effects[0],first);
    beneficiary.effects[0].hp=1;
    const refill=cast('pc');
    assert.equal(refill.protection.replaces.rest,1);
    assert.notEqual(beneficiary.effects[0].effectId,first.effectId);
    e.turn_index=2;e.current=ally;
    e.combatants[ally].fixed.stats.WIL=1;
    const weaker=cast(ally);
    assert.ok(weaker.protection.replaces.longer);
    assert.equal(beneficiary.effects.length,1);
    assert.equal(beneficiary.effects[0].source,ally);
    assert.ok(beneficiary.effects[0].hp<first.hp);
    e.turn_index=0;e.current='pc';
    assert.ok(cast('pc').protection);
    assert.equal(beneficiary.effects[0].hp,first.hp);
    e.combatants.foe0.current.hp=e.combatants.foe0.fixed.max_hp=500;
    const done=runCombat(x,{kind:'hold'});
    assert.equal(done.stopped,'pc_turn');
    assert.ok(!beneficiary.effects.some(f=>f.source==='pc'));
});

test('K4 · planner preserves a named beneficiary, ambiguous request cannot become a self cast',()=>{
    const s=setupFight().state,ctx=withContentSkills(planContext(s,content,buildCatalog(s,content)),content,s);
    function plan(target,quote){
        const commands=[{seq:1,type:'use_skill',skill:guard,target,quote}];
        const p=parsePlan(JSON.stringify({commands}),content.commandVocab,ctx,quote);
        assert.ok(p.commands,JSON.stringify(p.errors));
        return mapPlan(p.commands,ctx,content,quote,s,{orderedTurn:true});
    }
    assert.equal(plan(helper,'I guard Ise').intent.target,helper);
    assert.equal(plan(null,'I guard her').route,'panel');
    assert.equal(plan(null,'I guard myself').intent.target,null);
});
