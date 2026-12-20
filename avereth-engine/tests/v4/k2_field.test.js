import test from 'node:test';
import assert from 'node:assert/strict';
import {setup} from '../../tools/sim/combat.mjs';
import {loadProductContent} from '../helpers.js';
import {attackAction, damagePreview, initEncounter, orderedPhase} from '../../src/combat.js';
import {placeActor} from '../../src/party_line.js';
import {cargoStatus, fieldEdge, fieldProblems, projectFieldImpact} from '../../src/v4/battlefield.js';
import {applyEvent} from '../../src/state.js';
import {establishAnchorEvents} from '../../src/v4/anchors.js';
import {cargoReceiver, placeWagon} from '../../src/v4/field_cargo.js';
import {ammoProfile, gainEvents, sortOf} from '../../src/v4/ammo.js';
import {nativeAction} from '../../src/v4/native_actions.js';
import {previewOnCopy} from '../../src/v4/commands.js';
import {staffGuildDesk} from '../../src/v4/shop_staff.js';

import {combatLine} from '../../src/ui/model/combat_line.js';
import {resultView} from '../../src/ui/model/combat_view.js';
import {inventoryModel, presentModel} from '../../src/ui/model/panes.js';
import {markerHtml} from '../../src/ui/stage/battlefield.js';
import {stageSlots} from '../../src/ui/stage/combat-timeline.js';

const c=await loadProductContent();
const spell='mage.flame_lance';
function fight(atlas='vale-09b') {
    const ctx=setup(c,{id:'bank',pc:{level:10,class:'mage',skills:[spell,'mage.arcane_wave']},
        band:'MEDIUM',opponent:{anchor:'goblin_shaman',type:'elite',level:10}},8101);
    const s=ctx.state;
    s.scene.at='bank';
    s.places.bank={id:'bank',atlas};
    s.scene.present=['pc','foe0'];
    ctx.enc=encounter(ctx);
    return ctx;
}
function encounter({state,dice}) {
    return initEncounter(state,c,dice,{actor:'pc',target:'foe0',engage:true},[{id:'foe0'}],'bank',{c:true});
}

test('Stone on the line mitigates in both directions. No crossing or no feature means ordinary damage',()=>{
    for (const [a,b,skill] of [['pc','foe0',spell],['foe0','pc',null]]) {
        const plain=fight('vale-09a'), stone=fight(), across=fight();
        assert.equal(plain.enc.field,undefined);
        placeActor(across.enc,'pc',1);
        const hit=t=>attackAction(t,a,b,skill).strikes[0];
        const full=hit(plain), guarded=hit(stone);
        assert.equal(hit(across).final,full.final);
        assert.ok(guarded.final<full.final);
        assert.equal(guarded.fieldImpact.spent,0);
        assert.equal(guarded.fieldImpact.before,undefined);
        assert.equal(plain.dice.n,stone.dice.n);
    }
});

test('Moving over the gap, an immediate return, and arrival from the other bank',()=>{
    const ctx=fight(), {state:s,enc}=ctx;
    assert.equal(fieldEdge(enc),0.5);
    assert.equal(damagePreview(enc,c,'foe0',s).find(k=>k.skill===spell).cover,'applies');
    placeActor(enc,'pc',1);
    applyEvent(s,{t:'encounter.started',d:{encounter:enc}});
    applyEvent(s,{t:'encounter.ended',d:{}});
    assert.equal(fieldEdge(encounter(ctx)),-0.5);
    s.places.west={id:'west',atlas:'vale-08a'};
    for (const at of ['west','bank']) applyEvent(s,{t:'scene.moved',d:{at,track_history:true,reset_present:true}});
    const fresh=encounter(ctx);
    assert.equal(fresh.field.orientation,-1);
    assert.equal(fieldEdge(fresh),0.5);
    assert.ok(projectFieldImpact(fresh,'foe0','pc',{}));
});

function wagon({concealed=false,blocked=false}={}) {
    const ctx=fight('vale-09c'), s=ctx.state, emit=e=>applyEvent(s,e);
    const id='anchor.w.vale.thorn';
    Object.assign(s.entities.foe0,{threat:false,special:id});
    if (concealed) s.scene.concealed=['foe0'];
    if (blocked) {
        s.entities.foe1={...structuredClone(s.entities.foe0),id:'foe1',threat:true,special:null};
        s.scene.present.push('foe1');
        s.scene.positions.foe1={band:'MEDIUM',cover:'none'};
    }
    establishAnchorEvents(s,{id,kind:'being',place:'bank',owner:{kind:'world'},origin:'content',spec:{name:'Thornjaw'}})
        .events.forEach(emit);
    emit({t:'anchor.bound',d:{id,ref:'foe0',at:'bank',how:'search'}});
    placeWagon(s,id,'foe0',emit);
    ctx.enc=encounter(ctx);
    return ctx;
}
test('A guarded wagon needs the actual visible trail. Neither map lookup nor a repeated visit creates stock',()=>{
    assert.equal(fight('vale-09c').enc.field,undefined);
    assert.equal(wagon({concealed:true}).enc.field,undefined);
    assert.equal(wagon({blocked:true}).enc.field,undefined);
    const ctx=wagon(), {state:s,enc}=ctx;
    assert.equal(enc.field.stock,3);
    const shot={kind:'attack',target:'foe0',skill:spell};
    const before=JSON.stringify(s), n=ctx.dice.n;
    assert.ok(orderedPhase(ctx,[shot],{preview:true}).records);
    assert.equal(JSON.stringify(s),before);
    assert.equal(ctx.dice.n,n);
    assert.equal(enc.field.stock,3);
    const [hit]=orderedPhase(ctx,[shot]).records[0].strikes;
    assert.equal(hit.fieldImpact.after,2);
    assert.equal(cargoStatus(s).stock,3);
    const e={t:'encounter.started',d:{encounter:enc}};
    applyEvent(s,e);
    applyEvent(s,{...e,t:'encounter.updated'});
    assert.equal(cargoStatus(s).stock,2);
    placeWagon(s,'anchor.w.vale.thorn','foe0',()=>assert.fail('duplicate shipment'));
    assert.equal(encounter(ctx).field.stock,2);
    assert.deepEqual(fieldProblems(s),[]);
    assert.throws(()=>applyEvent(s,{t:'encounter.updated',d:{encounter:{...enc,field:{...enc.field,stock:3}}}}));
});
test('Last dose absorbs the crossing even with a barrier. Full cover refuses it',()=>{
    const ctx=wagon(),{enc,state:s}=ctx;
    enc.field.stock=1;
    const target=enc.combatants.foe0;
    target.current.cover='full';
    assert.ok(attackAction(ctx,'pc','foe0',spell).illegal);
    assert.equal(enc.field.stock,1);
    target.current.cover='none';
    target.current.effects.push({kind:'barrier',hp:1000});
    const hit=attackAction(ctx,'pc','foe0',spell).strikes[0];
    assert.equal(hit.hp_after,hit.hp_before);
    assert.equal(hit.fieldImpact.spent,1);
    assert.equal(enc.field.stock,0);
    assert.equal(attackAction(ctx,'foe0','pc',null).strikes[0].fieldImpact,undefined);
    applyEvent(s,{t:'encounter.started',d:{encounter:enc}});
    assert.equal(cargoStatus(s).phase,'empty');
    assert.equal(encounter(ctx).field.stock,0);
});

test('Recovery needs a secured site. Only the present clerk can take one sealed case, exactly once',()=>{
    const ctx=wagon(), {state:s,enc}=ctx;
    const {cargoRef:object,destination}=cargoStatus(s);
    const command=(type,opts={})=>previewOnCopy(s,c,{type,object,...opts});
    assert.equal(command('take').status,'refused');
    enc.combatants.foe0.current.hp=1;
    attackAction(ctx,'pc','foe0',spell);
    const emit=e=>applyEvent(s,e);
    emit({t:'encounter.started',d:{encounter:enc}});
    assert.equal(command('take').status,'refused');
    emit({t:'encounter.ended',d:{}});
    assert.ok(cargoStatus(s).secured);
    const nearby=presentModel(s,c).ground.find(o=>o.id===object);
    assert.ok(nearby.take);
    assert.match(nearby.name,/2 of 3/);
    assert.equal(command('take').status,'resolved');
    assert.equal(cargoStatus(s).phase,'carried');
    assert.equal(s.entities.pc.sheet.inventory[object],1);
    for (const type of ['take','drop','use','give']) assert.equal(command(type,{to:'foe0'}).status,'refused');
    assert.equal(encounter(ctx).field.stock,0);
    emit({t:'scene.moved',d:{location:'loc.alderwatch',at:destination,track_history:true,reset_present:true}});
    staffGuildDesk(s,emit,true);
    const to=cargoReceiver(s,s.objects[object]);
    assert.ok(to);
    const carried=inventoryModel(s,c).groups.flatMap(g=>g.items).find(o=>o.id===object);
    assert.equal(carried.drop,false);
    assert.equal(carried.receiver,to);
    assert.match(carried.hint,/2 of 3/);
    s.scene.concealed=[to];
    assert.equal(command('give',{to}).status,'refused');
    s.scene.concealed=[];
    assert.equal(command('give',{to,qty:2}).status,'refused');
    assert.equal(command('give',{to:'foe0'}).status,'refused');
    const before=JSON.parse(JSON.stringify(s)), r=command('give',{to});
    assert.equal(r.status,'resolved');
    assert.deepEqual(r.events.map(e=>e.t),['object.moved']);
    r.events.forEach(e=>applyEvent(before,e));
    const received=cargoStatus(s);
    assert.equal(received.phase,'received');
    assert.equal(received.stock,2);
    assert.equal(received.recipientRef,to);
    assert.equal(received.receivedAt,destination);
    assert.deepEqual(cargoStatus(before),received);
    assert.equal(command('give',{to}).status,'refused');
    assert.equal(command('take').status,'refused');
    assert.equal(s.entities.pc.sheet.inventory[object],undefined);
    assert.throws(()=>emit({t:'object.moved',d:{id:object,to:{entity:'pc'}}}));
});

test('Combat line, projected marker and committed animation keep separate stock',()=>{
    const ctx=wagon(), {state:s,enc}=ctx;
    const record=attackAction(ctx,'pc','foe0',spell);
    const events=[{t:'encounter.started',d:{encounter:enc}},
        {t:'outcome.recorded',d:{outcome:{kind:'combat',records:[record]}}}];
    applyEvent(s,events[0]);
    const line=combatLine(s,id=>id);
    assert.equal(line.field.edge,0.5);
    assert.equal(line.field.stock,2);
    const marker=markerHtml(line.field,{status:'legal',strikes:record.strikes},false);
    assert.match(marker,/2 of 3/);
    assert.match(marker,/Crossing/);
    assert.doesNotMatch(marker,/anchor\.|foe0/);
    const result=resultView(s,1,{events});
    assert.equal(result.field.stock,3);
    const slots=stageSlots(result.cast,[]);
    const mid=slots.atEdge(0.5);
    assert.ok(slots.at(slots.initial.get('pc'))<mid && mid<slots.at(slots.initial.get('foe0')));
    assert.equal(result.timeline.find(e=>e.kind==='hit').fieldImpact.after,2);
    assert.equal(resultView(s,1,{events:[]}),null);
    assert.equal(cargoStatus(s).stock,2);
});

function archer() {
    const ctx=wagon(), {state:s}=ctx, sh=s.entities.pc.sheet;
    for (const id of ['ranger.twin_shot','rogue.reedline_shot','ranger.power_shot'])
        sh.skills[id]={...sh.skills[spell]};
    sh.equipment.weapon='starter_shortbow';
    sh.equipment.quiver='starter_quiver';
    sh.inventory.standard_arrow=0;
    const profile=ammoProfile(c,{rank:'F',quality:'exceptional',effect:'piercing'});
    const ammo=sortOf(c,profile);
    const book=events=>events.forEach(e=>applyEvent(s,e));
    book(gainEvents(s,c,'pc',ammo,profile,3,{how:'test'}));
    book(nativeAction(s,c,'#quiver load exceptional F-Rank Piercing Arrow',1).events);
    ctx.enc=encounter(ctx);
    return {ctx,ammo};
}

test('Reedline bypass and a DEF-piercing arrow fork the same last dose',()=>{
    const {ctx,ammo}=archer(), {state:s,enc}=ctx;
    enc.field.stock=1;
    applyEvent(s,{t:'encounter.started',d:{encounter:enc}});
    const saved=JSON.stringify(s);
    for (const skill of ['rogue.reedline_shot','ranger.power_shot','rogue.reedline_shot']) {
        const state=JSON.parse(saved), enc=structuredClone(state.encounter);
        const r=attackAction({...ctx,state,enc},'pc','foe0',skill,{ammo});
        assert.ok(!r.illegal,r.illegal);
        assert.equal(r.ammo.used,1);
        assert.ok(r.strikes[0].steps.some(x=>x.startsWith('Piercing ignores')));
        const bypass=skill==='rogue.reedline_shot';
        assert.equal(r.strikes[0].fieldImpact.bypass,bypass);
        applyEvent(state,{t:'encounter.updated',d:{encounter:enc}});
        assert.equal(cargoStatus(state).stock,bypass?1:0);
        assert.equal(cargoStatus(state).phase,bypass?'site':'empty');
        assert.equal(cargoStatus(s).stock,1);
    }
});

test('Twin Shot pays for both arrows. The last dose covers only the first. A dead target stops consumption',()=>{
    for (const kill of [false,true]) {
        const {ctx,ammo}=archer(), {enc}=ctx;
        enc.field.stock=kill?3:1;
        enc.combatants.foe0.current.hp=kill?1:500;
        const r=attackAction(ctx,'pc','foe0','ranger.twin_shot',{ammo});
        assert.ok(!r.illegal,r.illegal);
        assert.equal(r.ammo.used,2);
        assert.equal(r.strikes.length,kill?1:2);
        assert.equal(r.strikes[0].fieldImpact.spent,1);
        assert.equal(r.strikes[1]?.fieldImpact,undefined);
        assert.equal(enc.field.stock,kill?2:0);
    }
});

test('A wave spends in native target order. Sidestep and existing partial cover never stack',()=>{
    const ctx=wagon(), {state:s,dice}=ctx;
    s.entities.foe1={...structuredClone(s.entities.foe0),id:'foe1',threat:true,special:null};
    s.scene.present.push('foe1');
    s.scene.positions.foe1={band:'MEDIUM',cover:'none'};
    s.scene.awareness.foe1='aware';
    const list=['foe0','foe1'].map(id=>({id,side:'hostile'}));
    ctx.enc=initEncounter(s,c,dice,{actor:'pc',target:'foe0',engage:true},list,'wave',{c:true});
    ctx.enc.field.stock=1;
    const attack=()=>attackAction(ctx,'pc','foe0','mage.arcane_wave');
    const order=attackAction(ctx,'pc','foe0','mage.arcane_wave',{validateOnly:true}).targets;
    assert.equal(order.length,2);
    const first=ctx.enc.combatants[order[0]].current;
    first.cover='partial';
    first.effects.push({kind:'sidestep'});
    const hits=attack().strikes;
    assert.deepEqual(hits.map(h=>h.target),order);
    assert.deepEqual(hits.map(h=>h.fieldImpact?.spent),[1,undefined]);
    assert.equal(hits[0].steps.filter(x=>/Partial Cover|Sidestep/.test(x)).length,1);
    assert.equal(hits[1].cover,undefined);
    assert.equal(ctx.enc.field.stock,0);
});

test('Fleeing, an open PULSE, rest or a return reset positions without restoring cargo',()=>{
    for (const why of ['flee','pulse','rest','travel']) {
        const ctx=wagon(), {state:s,enc}=ctx, emit=e=>applyEvent(s,e);
        const hit=attackAction(ctx,'foe0','pc',null).strikes[0];
        assert.equal(hit.fieldImpact.spent,1);
        placeActor(enc,'pc',1);
        enc.combatants.pc.current.escaped=why==='flee';
        emit({t:'encounter.started',d:{encounter:enc}});
        emit({t:'encounter.ended',d:{}});
        if (why!=='flee') assert.equal(fieldEdge(encounter(ctx)),-0.5);
        if (why==='pulse') emit({t:'pulse.rolled',d:{frame:'wild',open:true,turn:s.turn,kind:'contact'}});
        if (why==='rest') emit({t:'time.advanced',d:{why,minutes:5}});
        if (why==='travel') {
            s.places.back={id:'back',atlas:'vale-10b'};
            for (const at of ['back','bank']) emit({t:'scene.moved',d:{at,track_history:true,reset_present:true}});
            emit({t:'scene.entered',d:{id:'foe0',band:'MEDIUM'}});
        }
        const next=encounter(ctx);
        assert.equal(fieldEdge(next),0.5);
        assert.equal(next.field.orientation,why==='travel'?-1:1);
        assert.equal(next.field.stock,2);
        assert.equal(cargoStatus(s).phase,'site');
    }
});

test('A changed position invalidates the remembered side, including an out-and-back between fights',()=>{
    const ctx=wagon(), {state:s,enc}=ctx, emit=e=>applyEvent(s,e);
    placeActor(enc,'foe0',-2);
    emit({t:'encounter.started',d:{encounter:enc}});
    emit({t:'encounter.ended',d:{}});
    const position=band=>emit({t:'scene.position',d:{id:'foe0',band}});
    position('MEDIUM');
    assert.equal(encounter(ctx).line.x.foe0,-2);
    position('SHORT');
    position('MEDIUM');
    assert.equal(encounter(ctx).line.x.foe0,2);
});
