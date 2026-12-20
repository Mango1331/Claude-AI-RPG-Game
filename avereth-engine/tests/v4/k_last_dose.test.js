// The Last Dose, deterministic host acceptance. No model or injected event after
// the veteran's starting sheet. Alternate histories branch from serialized chat.
import {scaleCreature} from '../../src/npcgen.js';
import {previewOnCopy} from '../../src/v4/commands.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import {all,whole,content as c,HALL,withForce,QUIET,settled,ACT} from './chain_lib.js';
import {lastDose,hud,reload,skill} from './k_last_dose_lib.js';
import {inject,say,walk,outcomeOf} from './patch8_lib.js';
import {onEditedV4,prepareGenerationAsync} from '../../src/v4/runtime.js';
import {validateActionSelection} from '../../src/action_input.js';
import {fieldContinuity,cargoStatus,fieldProblems} from '../../src/v4/battlefield.js';
import {cargoReceiver,recoveryBlocked} from '../../src/v4/field_cargo.js';
import {secureChoice} from '../../src/v4/monster_patterns.js';
import {goalState} from '../../src/v4/objectives.js';
import {termsProblems} from '../../src/v4/contract_terms.js';

import {trailAt} from '../../src/v4/trails.js';
import {dangerKey,dangerRef} from '../../src/v4/danger.js';

const save=g=>JSON.stringify(g.chat);
const restore=(g,chat)=>{g.chat=JSON.parse(chat);};
const snapshot=(g,label)=>{
    whole(g,label);
    assert.deepEqual(fieldProblems(g.state()),[]);
    assert.deepEqual(termsProblems(g.state(),c),[]);
};
const shoot=(x,use=skill[x.style],approach=false)=>({kind:'attack',target:x.foe,skill:use,approach});
const hits=g=>outcomeOf(g).records.flatMap(r=>r.strikes || []);
const quiet=fn=>withForce(QUIET,fn);

function checkReload(g,choice,label) {
    const draft=()=>validateActionSelection({...choice,id:'preview'},g.state(),c);
    const before=draft();
    assert.ok(before.ok,before.reason);
    snapshot(g,label);
    reload(g);
    assert.deepEqual(draft(),before);
}
async function consent({g,person}) {
    const r=await g.player('#party help '+person+' -> '+HALL);
    assert.equal(r.action,'panels');
    const s=g.state();
    assert.equal(s.rescues[person].phase,'agreed');
    assert.equal(s.rescues[person].agreedAt,s.clock.minute);
    assert.ok(!s.party?.members?.[person]);
}
async function finish(x) {
    const {g,foe}=x;
    for(let i=0;i<6 && g.state().encounter;i++) await hud(g,shoot(x,skill[x.style],x.style==='guard'));
    assert.equal(g.state().encounter,null);
    assert.equal(g.state().entities[foe].status,'dead');
    assert.equal(all(g,'entity.status').filter(e=>e.d.id===foe && e.d.status==='dead').length,1);
    snapshot(g,'the conflict is settled');
}
async function exchange(g,type) {
    const s=g.state(), {cargoRef:object}=cargoStatus(s);
    const to=type==='give'?cargoReceiver(s,s.objects[object]):null;
    const r=await quiet(()=>say(g,type==='give'?'I give the sealed medicine case to Maren.':'I pick up the case.',
        {type,object,qty:1,...to?{to}:{}}));
    if(r.action==='context')await g.reply('He reaches for the case.');
    const result=cargoStatus(g.state());
    assert.equal(result.phase,type==='give'?'received':'carried');
    return result;
}
async function back(g) {
    await quiet(()=>walk(g,HALL,{text:'I return to the Alderwatch Guild hall.'}));
    assert.equal(g.state().scene.at,HALL);
    snapshot(g,'return to the actual issuing hall');
}
async function settle({g,q},path) {
    const s=g.state();
    const before=s.entities.pc.sheet.gold;
    assert.ok(goalState(s,c,s.quests[q.id]).ready);
    assert.deepEqual(settled(g,q),[]);
    const action={kind:'quest.turn_in',quest:q.id};
    await quiet(()=>hud(g,action));
    const paid=g.state(), receipt=paid.quests[q.id].receipt;
    assert.equal(receipt.chosenPath,path);
    assert.deepEqual(settled(g,q),[q.settle.full.pay_gold]);
    assert.equal(paid.entities.pc.sheet.gold,before+q.settle.full.pay_gold);
    assert.equal(receipt.xpRefs.xp,q.settle.full.xp);
    assert.equal(validateActionSelection({...action,id:'second'},paid,c).ok,false);
    const retry=await quiet(()=>say(g,'I claim Medicine at Bell Vale again.',{type:'quest.turn_in',quest:q.id}));
    if (retry.action==='context') await g.reply('Maren checks the closed file.');
    assert.deepEqual(settled(g,q),[q.settle.full.pay_gold]);
    assert.deepEqual(g.state().quests[q.id].receipt,receipt);
    snapshot(g,path+' paid once');
    return receipt;
}

test('S1–S4 · two real arrows, last dose saved, courier breaks out first, both paths, one fee',async()=>{
    const x=await lastDose(),{g,person,foe}=x;
    assert.equal(g.state().entities[person].appearance,'woman with a braid');
    assert.match(fieldContinuity(g.state()),/woman with a braid/);
    const hidden=structuredClone(g.state());
    hidden.scene.concealed=[person];
    assert.doesNotMatch(fieldContinuity(hidden),/Ise Vale|braid/);
    const s1=save(g),two=shoot(x,'ranger.twin_shot');
    checkReload(g,two,'S1 wagon sighted');
    // Cross the edge before attacking: the same opening no longer consumes any stock.
    await hud(g,{...two,approach:true});
    assert.equal(cargoStatus(g.state()).stock,3);
    assert.equal(hits(g).filter(h=>h.target===foe).length,2);
    snapshot(g,'contact opening');
    restore(g,s1);
    await consent(x);
    const s2=save(g);
    const arrows=g.state().entities.pc.sheet.inventory.standard_arrow;
    await hud(g,two);
    const contact=hits(g).filter(h=>h.target===foe);
    assert.deepEqual(contact.map(h=>h.fieldImpact.after),[2,1]);
    assert.deepEqual(contact.map(h=>h.fieldImpact.strikeIndex),[0,1]);
    assert.equal(g.state().entities.pc.sheet.inventory.standard_arrow,arrows-2);
    assert.equal(g.state().rescues[person].phase,'agreed');
    const rope=secureChoice(g.state());
    checkReload(g,rope,'S3 visible theft intent');
    const s3=save(g);
    await hud(g,{kind:'move',dir:'away',target:foe});
    const theft=outcomeOf(g).records.find(e=>e.kind==='steal');
    assert.deepEqual([theft.stolen,theft.healed,cargoStatus(g.state()).phase],[1,12,'empty']);
    snapshot(g,'last dose lost');
    restore(g,s3);
    await hud(g,rope);
    const underway=g.state();
    assert.ok(underway.encounter && underway.encounter.breakouts[person]);
    assert.equal(underway.rescues[person].phase,'travelling');
    assert.equal(underway.rescues[person].via,'breakout');
    assert.match(fieldContinuity(underway),/woman with a braid · already left/);
    assert.ok(!underway.scene.present.includes(person));
    assert.equal(cargoStatus(underway).stock,1);
    await finish(x);
    assert.equal(cargoStatus(g.state()).phase,'site');
    const recovered=await exchange(g,'take');
    assert.equal(recovered.stock,1);
    const trip=g.state().rescues[person];
    assert.equal(trip.route.minutes,35);
    await back(g);
    assert.equal(g.state().rescues[person].arrivedAt,trip.due);
    assert.ok(trip.due<trip.deadline);
    const s4=save(g);
    // GPT-331-01, original D14 and provider reply 027. Even a ready rescue
    // remains the player's decision after the other path becomes complete.
    const give='I hand the sealed Bell Vale medicine case to Maren, the Guild clerk';
    const {cargoRef:object}=cargoStatus(g.state());
    // GPT-332-01: an anchored quote can still describe only the transfer.
    // Omitting give must neither settle the rescue nor move the case.
    const turn={type:'quest.turn_in',quest:x.q.id,partial:null,quote:give};
    const before=g.state().entities.pc.sheet;
    const alone=await quiet(()=>say(g,give+'.',turn));
    assert.equal(alone.action,'context');
    await g.reply('Maren waits.');
    reload(g);
    const after=g.state().entities.pc.sheet;
    assert.deepEqual([after.gold,after.xp,g.state().quests[x.q.id].status],[before.gold,before.xp,'active']);
    assert.deepEqual(settled(g,x.q),[]);
    assert.equal(cargoStatus(g.state()).phase,'carried');
    const mixed=async text=>{
        const r=await quiet(()=>say(g,text,
            {type:'give',object,qty:null,to:cargoReceiver(g.state(),g.state().objects[object]),quote:give},
            {...turn,needs:1}));
        if(r.action==='context')await g.reply('Maren accepts the case.');
        reload(g);
        assert.equal(cargoStatus(g.state()).phase,'received');
    };
    assert.match(fieldContinuity(g.state()),/already here.*\nCarrying 1 of 3/);
    for(const text of [give+' and collect my reward.',give+'. I also claim my reward.']){
        restore(g,s4);
        await mixed(text);
        assert.deepEqual(settled(g,x.q),[x.q.settle.full.pay_gold]);
    }
    for(const text of [give+' but do not turn in the contract.',give+'. Can I turn in the contract?',
        give+'. Tomorrow I will turn in the contract.',give+'. I will not claim my reward.',give+'.']){
        restore(g,s4);
        const {gold,xp}=g.state().entities.pc.sheet;
        await mixed(text);
        const sheet=g.state().entities.pc.sheet;
        assert.deepEqual([sheet.gold,sheet.xp,g.state().quests[x.q.id].status],[gold,xp,'active']);
        assert.match(fieldContinuity(g.state()),/received 1 of 3 doses/);
    }
    const receipt=await settle(x,'rescue');
    assert.deepEqual(receipt.metPaths,['medicine','rescue']);
    restore(g,s4);
    await settle(x,'rescue');
    await exchange(g,'give');
    assert.deepEqual(settled(g,x.q),[x.q.settle.full.pay_gold]);
    assert.equal(all(g,'object.moved').filter(e=>e.d.fieldTransfer==='received').length,1);
    snapshot(g,'S4 payment before the other path');
    restore(g,s2);
    assert.equal(g.state().rescues[person].phase,'agreed');
    assert.equal(cargoStatus(g.state()).stock,3);
});

test('S2 · wait, regenerate, swipe and edit to rest; late arrival cannot pre-empt the physical delivery',async()=>{
    const x=await lastDose(),{g,person,q}=x;
    await consent(x);
    const start=g.state().clock.minute;
    const wait='I wait for 10 minutes.';
    await quiet(async()=>{
        const result=await say(g,wait,ACT('wait',{minutes:10}));
        assert.equal(result.action,'context');
        assert.equal(g.state().clock.minute,start+10);
        const u=g.chat.length-1, record=structuredClone(g.record(u));
        for (const type of ['regenerate','swipe']) {
            const r=await prepareGenerationAsync(g.chat,g.content,{type,llm:req=>assert.fail(req.purpose)});
            assert.equal(r.action,'context');
            assert.deepEqual(g.record(u).events,record.events);
            assert.equal(g.state().clock.minute,start+10);
        }
        g.chat[u].mes='I rest for 10 minutes.';
        assert.ok(onEditedV4(g.chat,u,g.content).changed);
        assert.equal(g.state().clock.minute,start);
        g.plans=[JSON.stringify({commands:[{seq:1,type:'activity',kind:'rest',minutes:10,quote:g.chat[u].mes}]})];
        const changed=await prepareGenerationAsync(g.chat,g.content,{type:'normal',settings:{planner:true},llm:g.llm});
        assert.equal(changed.action,'context');
        assert.equal(g.state().clock.minute,start+10);
        assert.notDeepEqual(g.record(u).events,record.events);
        await g.reply('He rests at the roadside.');
    });
    snapshot(g,'rest revision stands alone');
    await hud(g,shoot(x,'ranger.twin_shot'));
    await hud(g,secureChoice(g.state()));
    await finish(x);
    await exchange(g,'take');
    await back(g);
    const arrival=g.state().rescues[person];
    assert.equal(arrival.phase,'arrived');
    assert.ok(arrival.arrivedAt>arrival.deadline);
    assert.ok(!goalState(g.state(),c,g.state().quests[q.id]).ready);
    await exchange(g,'give');
    await settle(x,'medicine');
});

test('S3 · Guard aimed at Ise vs self, actual mitigation only, paid for Thornjaw without taking cargo',async()=>{
    const x=await lastDose({style:'guard',seed:3}),{g,person}=x;
    await consent(x);
    for(let i=0;i<2;i++) await hud(g,shoot(x,skill.guard,true));
    const s3=save(g),ally={kind:'skill',skill:'warrior.guard',target:person};
    checkReload(g,ally,'S3 Guard');
    const before=g.state().entities.pc.sheet.sta;
    await hud(g,ally);
    assert.ok(g.state().entities.pc.sheet.sta<before);
    assert.equal(g.state().rescues[person].phase,'travelling');
    // She got away before the strike. Her unused defence is not personal protection.
    assert.ok(!hits(g).some(h=>h.protectionImpact?.some(p=>p.skillRef==='warrior.guard')));
    const lost=g.state().entities.pc.sheet.hp;
    await finish(x);
    assert.equal(g.state().career.proofs.defense,undefined);
    restore(g,s3);
    await hud(g,{...ally,target:'pc'});
    assert.ok(g.state().entities.pc.sheet.hp>lost);
    assert.ok(hits(g).some(h=>h.protectionImpact?.some(p=>p.skillRef==='warrior.guard' && p.statSaved>0)));
    await finish(x);
    assert.equal(g.state().career.proofs.defense.count,1);
    assert.equal(cargoStatus(g.state()).phase,'site');
    await back(g);
    await settle(x,'quarry');
});

test('S1 · no contract, same wagon, real Ward, voluntary recovery and free handover',async()=>{
    const x=await lastDose({style:'ward',accept:false}),{g,q}=x;
    await hud(g,shoot(x));
    const mp=g.state().entities.pc.sheet.mp;
    await hud(g,{kind:'skill',skill:'mage.arcane_ward',target:'pc'});
    assert.ok(g.state().entities.pc.sheet.mp<mp);
    assert.ok(hits(g).some(h=>h.absorbed>0 && h.protectionImpact.some(p=>p.hpSaved>0)));
    await finish(x);
    assert.equal(g.state().career.proofs.defense.count,1);
    await exchange(g,'take');
    await back(g);
    const gold=g.state().entities.pc.sheet.gold;
    await exchange(g,'give');
    assert.equal(g.state().entities.pc.sheet.gold,gold);
    assert.ok(!g.state().quests[q.id].receipt);
    assert.deepEqual(settled(g,q),[]);
    assert.equal(all(g,'rescue.agreed').length,0);
    snapshot(g,'free trip');
});

test('S3 · withdraw after Twin Shot, identity and wounds survive, one rematch without a second raid',async()=>{
    const x=await lastDose(),{g,foe,person,q}=x;
    const s1=save(g);
    for(const agree of [false,true]) {
        restore(g,s1);
        if(agree) await consent(x);
        await hud(g,shoot(x,'ranger.twin_shot'));
        const first=g.state(), combat=first.encounter;
        const origin=dangerKey(dangerRef(first,combat,foe));
        const wounded=combat.combatants[foe].current.hp;
        const one=cargoStatus(first);
        assert.equal(one.stock,1);
        assert.ok(secureChoice(first));
        // Seed 21 fails the first breakaway in contact. The courier can still
        // get out on her own activation before the player's second attempt.
        await hud(g,{kind:'flee'});
        assert.ok(g.state().encounter);
        assert.equal(g.state().rescues?.[person]?.phase,agree?'travelling':undefined);
        await hud(g,{kind:'flee'});
        const withdrawn=g.state();
        assert.equal(outcomeOf(g).ended.pc_escaped,true);
        assert.equal(outcomeOf(g).ended.xp_awarded,0);
        assert.equal(withdrawn.career.proofs?.precision,undefined);
        assert.equal(withdrawn.entities[foe].profile.hp,wounded);
        assert.ok(withdrawn.entities[foe].patternSpent);
        assert.ok(!withdrawn.scene.present.includes(foe));
        assert.equal(cargoStatus(withdrawn).secured,false);
        assert.equal(previewOnCopy(structuredClone(withdrawn),c,{type:'take',object:one.cargoRef}).status,'refused');
        snapshot(g,'withdrawn');
        const at=withdrawn.scene.at,t=trailAt(withdrawn,at);
        assert.ok(t.active && t.ref===foe);
        reload(g);
        await quiet(()=>hud(g,{kind:'area.explore',at,tracks:true,trailRef:t.id,label:t.label}));
        const again=g.state();
        assert.equal(again.clock.minute-withdrawn.clock.minute,15);
        assert.ok(again.scene.present.includes(foe));
        assert.equal(again.entities[foe].profile.hp,wounded);
        assert.equal(dangerKey(dangerRef(again,null,foe)),origin);
        assert.equal(cargoStatus(again).cargoRef,one.cargoRef);
        assert.equal(cargoStatus(again).stock,1);
        await hud(g,shoot(x,'weapon.bow_shot',true));
        assert.notEqual(g.state().encounter.id,combat.id);
        assert.ok(!secureChoice(g.state()));
        await finish(x);
        assert.equal(g.state().career.proofs.precision.count,1);
        assert.equal(trailAt(g.state(),at).active,false);
        assert.equal(cargoStatus(g.state()).stock,1);
        // Deliberately leave the surviving case at the site.
        await back(g);
        assert.equal(cargoStatus(g.state()).phase,'site');
        if(agree) {
            assert.equal(g.state().rescues[person].phase,'arrived');
            await settle(x,'rescue');
        } else {
            assert.deepEqual(settled(g,q),[]);
            assert.ok(!goalState(g.state(),c,g.state().quests[q.id]).ready);
            assert.equal(all(g,'rescue.departed').length,0);
        }
    }
});


test('GPT-327-01 · the guard falls before withdrawal, then a different foe guards the same three doses',async()=>{
    const x=await lastDose({style:'guard',seed:3}), {g,foe,q}=x;
    const s=g.state(), {cargoRef:object}=cargoStatus(s);
    // Controlled wound and independent late arrival. Use real host actions from here.
    const id='mon.test.boar', a=c.anchors.get('boar');
    const enter={t:'scene.entered',d:{id,band:'SHORT'}};
    inject(g,[
        {t:'entity.updated',d:{id:foe,set:{profile:{...s.entities[foe].profile,hp:1}}}},
        {t:'entity.created',d:{entity:{id,kind:'creature',name:a.name,anchor:a.id,status:'alive',
            location:s.scene.location,profile:scaleCreature(a,4,'normal',c),threat:true}}},
        enter,{t:'scene.awareness',d:{id,level:'aware'}}
    ]);
    for(let i=0;i<2;i++) await hud(g,shoot(x,skill.guard,true));
    const during=g.state();
    assert.ok(during.encounter?.combatants[foe]?.current.defeated);
    assert.ok(during.encounter.combatants[id].current.hp>0);
    for(let n=0;n<5 && g.state().encounter;n++) await hud(g,{kind:'flee'});
    const fled=reload(g).state();
    assert.ok(outcomeOf(g).ended.pc_escaped);
    assert.equal(fled.entities[foe].status,'dead');
    assert.equal(fled.scene.fieldAccess,undefined);
    assert.equal(cargoStatus(fled).secured,true);
    assert.equal(cargoStatus(fled).stock,3);
    const denied=state=>assert.equal(previewOnCopy(structuredClone(state),c,{type:'take',object}).status,'refused');
    denied(during);
    if(!fled.scene.present.includes(id)) inject(g,[enter]);
    const danger=reload(g).state();
    assert.equal(recoveryBlocked(danger,danger.objects[object]),'foes');
    denied(danger);
    for(let n=0;n<5 && g.state().entities[id].status==='alive';n++)
        await hud(g,{kind:'attack',target:id,skill:skill.guard,approach:true});
    const clear=reload(g).state();
    assert.equal(clear.entities[id].status,'dead');
    assert.ok(!clear.encounter);
    assert.equal(cargoStatus(clear).cargoRef,object);
    assert.equal(cargoStatus(clear).stock,3);
    assert.equal(recoveryBlocked(clear,clear.objects[object]),null);
    assert.equal(all(g,'entity.status').filter(e=>e.d.id===foe && e.d.status==='dead').length,1);
    const pending=structuredClone(clear);
    pending.pending_combat=[{by:id}];
    denied(pending);
    await exchange(g,'take');
    denied(reload(g).state());
    await back(g);
    await exchange(g,'give');
    const delivered=reload(g).state(), to=cargoStatus(delivered).recipientRef;
    assert.equal(previewOnCopy(structuredClone(delivered),c,{type:'give',object,to}).status,'refused');
    assert.equal(all(g,'object.moved').filter(e=>e.d.fieldTransfer==='received').length,1);
    const receipt=await settle(x,'quarry');
    assert.deepEqual(receipt.metPaths,['medicine','quarry']);
});
