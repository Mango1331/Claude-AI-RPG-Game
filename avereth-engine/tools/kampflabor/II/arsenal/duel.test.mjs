import test from 'node:test';
import assert from 'node:assert/strict';
import {load} from '../../../sim/combat.mjs';
import {kit,draw,start,choose,step} from './duel.mjs';
import {validateActionSelection,availableActions} from '../../../../src/action_input.js';
import {orderedPhase,runCombat,terminal} from '../../../../src/combat.js';
import {quiverOf} from '../../../../src/v4/ammo.js';
import {playerTurn} from '../../../../src/engine.js';
import {applyEvent} from '../../../../src/state.js';

const c=await load();
const profile={scene:'hide',opening:'open',sort:'barbed',build:'keen',armor:'heavy_armor',sta:36};
const shot=(ammo,skill='ranger.power_shot')=>({kind:'attack',skill,target:'foe0',ammo});
const cut={kind:'attack',target:'foe0',skill:'rogue.twin_fang'};
function action(s,act) {
    const steps=(act.phase||[act]).map((a,i)=>({...a,id:'a'+i}));
    return validateActionSelection(steps.length===1?steps[0]:{id:'p',kind:'phase',steps},s,c);
}
function play(s,act) {
    const checked=action(s,act);
    assert.ok(checked.ok,checked.reason);
    const r=playerTurn(s,c,'Combat',{intent:checked.mapped.intent,c:true});
    assert.ok(!r.outcome.illegal,r.outcome.illegal);
    // Compare serialized event replay, including pack and number of remaining arrows.
    const replay=structuredClone(s);
    for(const e of JSON.parse(JSON.stringify(r.events))) applyEvent(replay,e);
    const snap=state=>JSON.stringify([state.entities.pc.sheet,state.encounter,state.objects,state.rng]);
    assert.equal(snap(replay),snap(r.state));
    return r;
}
const hits=records=>records.map(r=>[r.actor,r.kind,r.skill,r.ammo?.used,r.cost?.amount,
    r.strikes?.map(s=>[s.target,s.hp_before,s.hp_after,s.reduced])]);

for (const policy of ['draw','reload','twin']) for (const opening of ['open','ambush'])
test(opening+' '+policy+' • full HUD turn path agrees with combat loop and JSON replay',()=>{
    const f=kit(c,{...profile,opening}),seed=7101;
    const run=start(f,seed,policy);
    let s=structuredClone(f.s);
    s.rng={seed,n:0};
    let act=null;
    do {
        const r=play(s,act||shot(f.key,policy==='twin'?'ranger.twin_shot':'ranger.power_shot'));
        assert.deepEqual(hits(r.outcome.records),hits(step(run,act)));
        s=r.state;
        if(!s.encounter) break;
        assert.equal(s.rng.n,run.ctx.dice.n);
        act=choose(run);
    } while (s.encounter.round<40);
    assert.ok(terminal(run.ctx.enc));
    assert.equal(quiverOf(s,c).total,Object.values(run.ctx.enc.combatants.pc.current.ammo).reduce((a,b)=>a+b,0));
});

test('one mark strengthens both dagger strikes and expires, bow and quiver survive both swaps',()=>{
    const {s,key}=kit(c,profile);
    const first=play(s,shot(key)).state;
    for(const phase of [[draw,draw],[draw,{kind:'refill'}],[draw,shot(key)],[draw,{kind:'move',dir:'closer',target:'foe0'}]])
        assert.ok(!action(first,{phase}).ok);
    const second=play(first,{phase:[draw,cut]});
    const marks=second.outcome.records.find(r=>r.skill===cut.skill).strikes.map(s=>s.reduced);
    assert.deepEqual(marks,[['Barbed Arrow +10%'],['Barbed Arrow +10%']]);
    assert.ok(!second.state.encounter.combatants.foe0.current.effects.some(e=>e.name==='Barbed Arrow'));
    const {object}=availableActions(second.state,c).actions.find(a=>a.kind==='switch_weapon');
    const again=play(second.state,{phase:[{kind:'switch_weapon',object},shot(key)]}).state;
    assert.equal(again.encounter.combatants.pc.fixed.weapon_family,'bow');
    assert.equal(quiverOf(again,c).total,0);
    assert.deepEqual(quiverOf(again,c).reserve,{standard_arrow:5});
    assert.equal(Object.values(again.objects).filter(o=>o.profile?.slot==='weapon'&&o.qty>0).length,2);
});

test('rejected volley or incompatible shot after draw changes neither state nor rolls',()=>{
    const run=start(kit(c,profile),15,'reload');
    step(run,null);
    const {ctx,key}=run;
    const snapshot=()=>JSON.stringify([ctx.state,ctx.enc,ctx.dice]);
    const old=snapshot();
    for(const phase of [[draw,shot(key)],[shot(key,'ranger.twin_shot'),draw],[draw,draw],[draw,{kind:'refill'}]]) {
        assert.ok(orderedPhase(ctx,phase).illegal);
        assert.equal(snapshot(),old);
    }
});

test('no ambush double action, no free draw or free roll',()=>{
    const {ctx,key}=start(kit(c,{...profile,opening:'ambush'}),2,'reload');
    ctx.enc.trigger.phase=[shot(key),draw];
    const before=JSON.stringify([ctx.enc,ctx.dice]);
    assert.match(runCombat(ctx,null).illegal,/single attack/);
    assert.equal(JSON.stringify([ctx.enc,ctx.dice]),before);
});

test('killing first strike stops the volley, but still spends two arrows',()=>{
    const run=start(kit(c,{...profile,opening:'ambush',sort:'frost'}),7,'twin');
    run.ctx.enc.combatants.foe0.current.hp=1;
    const [opening]=step(run,null);
    assert.equal(opening.strikes.length,1);
    assert.equal(opening.ammo.used,2);
    assert.equal(run.ctx.enc.combatants.pc.current.ammo[run.key],0);
});

import {scenes} from './duel.mjs';
import {classDrafts,offerClass,acceptClass} from '../../../../src/v4/class_growth.js';
import {awardXp} from '../../../../src/progression.js';

test('Steadfast from waiting for two trivial wolf bites • contrast armour and timing',()=>{
    scenes.trivial=[14,'ENGAGED',['wolf',1],['wolf',1]];
    for(const [armor,wait] of [['heavy_armor',true],['light_armor',true],['heavy_armor',false]]) {
        let {s}=kit(c,{...profile,armor,scene:'trivial',sort:'plain'});
        const start=s.entities.pc.sheet;
        const toE=14*c.rules.progression.xp_to_next_per_level;
        for(const e of awardXp(start,toE-120,c,'arsenal fixture')) applyEvent(s,e);
        for(const target of ['foe0','foe1']) {
            s=playerTurn(s,c,'Engage',{intent:{kind:'engage',targets:[target]},c:true}).state;
            if(wait) s=play(s,{kind:'hold'}).state;
            s=play(s,{...shot('standard_arrow'),target}).state;
            assert.ok(!s.encounter);
        }
        assert.equal(s.entities.pc.sheet.level,15);
        assert.equal(s.career.proofs?.precision,undefined);
        for(const e of offerClass(s,c,classDrafts(s,c)).events) applyEvent(s,e);
        const choice=s.decisions.find(x=>x.kind==='class').options.find(x=>x.direction==='defense');
        if(armor==='heavy_armor'&&wait) {
            assert.equal(s.entities.pc.sheet.hp,258);
            assert.equal(s.career.proofs.defense.count,2);
            assert.equal(choice.name,'Steadfast Rogue');
            for(const e of acceptClass(s,c,choice.id).events) applyEvent(s,e);
            assert.equal(s.entities.pc.sheet.evolution.direction,'defense');
        } else assert.equal(choice,undefined);
    }
});
