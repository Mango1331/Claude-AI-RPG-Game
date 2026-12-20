import test from 'node:test';
import assert from 'node:assert/strict';
import {setup} from '../../tools/sim/combat.mjs';
import {loadProductContent} from '../helpers.js';
import {campaign} from './patch8_lib.js';
import {readTurn} from '../../src/ir.js';
import {recordLine} from '../../src/context.js';
import {commentRequest,combatSinceBlock} from '../../src/v4/combat_director.js';
import {applyEvent} from '../../src/state.js';
import {arrivalEvents} from '../../src/v4/arrival.js';
import {chartedTrip} from '../../src/v4/atlas_access.js';
import {trailAt} from '../../src/v4/trails.js';
import {playerTurnV4,replyTurnV4} from '../../src/v4/turn.js';
import {runCombat,distance,creatureCombatant,attackAction,characterCombatant,terminal} from '../../src/combat.js';
import {placeActor} from '../../src/party_line.js';
import {checkSignature,visiblePatterns,swarmCount,swarmCue,patternMemory} from '../../src/v4/monster_patterns.js';
import {gearOfferProfile,wornPiece} from '../../src/v4/items.js';
import {mintGear} from '../../src/gear.js';
import {deriveCharacter} from '../../src/derived.js';
import {combatView} from '../../src/ui/model/combat_view.js';

const c=await loadProductContent();
const body={spring:'feline',sweep:'bear',swarm:'arthropod',rush:'boar'};
const hold={kind:'hold'};
function duel(tactic,count=1,band='ENGAGED') {
    const x=setup(c,{id:'k3',pc:{level:17,class:'warrior',skills:['warrior.heavy_slash','warrior.guard']},
        band,opponent:{anchor:body[tactic],type:'elite',level:11,count}},3);
    const e=x.state.entities.foe0;
    Object.assign(e,{tactic,special:'anchor.w.test'});
    x.enc.combatants.foe0.fixed.tactic=creatureCombatant(x.state,'foe0').fixed.tactic;
    x.enc.order=['pc','foe0',...(count>1?['foe1']:[])];
    x.enc.trigger_done=true;
    return x;
}
function announced(kind='spring',count=1) {
    const x=duel(kind,count);
    assert.equal(runCombat(x,null).stopped,'pc_turn');
    assert.equal(x.enc.pending.foe0.patternRef,kind);
    return x;
}

test('Eligibility follows the declared individual, not rank or rarity',()=>{
    for (const tactic of ['unknown',['sweep','spring'],'rush']) assert.throws(()=>checkSignature({body:'bear',tactic}));
    const x=duel('sweep',2);
    for(const bad of [{anchor:'wolf'},{type:'normal'},{rank:'C'},{type:'boss'}]) {
        const s=structuredClone(x.state);
        Object.assign(s.entities.foe0.profile,bad);
        assert.equal(creatureCombatant(s,'foe0').fixed.tactic,undefined);
    }
    assert.equal(x.enc.combatants.foe1.fixed.tactic,undefined);
});

for (const kind of ['sweep','spring']) for(const steps of [0,1,2]) test(kind+' / '+steps+' steps · booked slot on reload',()=>{
    const x=announced(kind);
    const plan=structuredClone(x.enc.pending);
    assert.equal(runCombat(x,null).records.length,0);
    assert.ok(runCombat(x,{phase:[{kind:'skill',skill:'nonexistent'}]}).illegal);
    assert.deepEqual(x.enc.pending,plan);
    x.enc=JSON.parse(JSON.stringify(x.enc));
    const me=x.enc.combatants.foe0.fixed;
    if(steps===2) placeActor(x.enc,'pc',-2);
    const result=runCombat(x,steps===1?{kind:'move',dir:'away',target:'foe0'}:hold);
    const r=result.records.at(-1), strike=steps===0 || steps===1 && kind==='spring';
    assert.equal(r.pattern,kind);
    assert.equal(r.kind,strike?'attack':'hold');
    if(strike) {
        assert.equal(r.strikes.length,1);
        assert.equal(r.raw,me.atk*(kind==='sweep' || steps===1?1.2:1));
        assert.equal(distance(x.enc,'pc','foe0'),'ENGAGED');
    }
    assert.ok(!x.enc.pending);
    assert.ok(!runCombat(x,hold).records.some(r=>r.pattern));
});

test('FP-04 · hidden from PC still follows through, no intent leaked',()=>{
    const x=announced();
    x.state.encounter=x.enc;
    assert.equal(combatView(x.state,1,c).patterns.length,1);
    x.state.scene.concealed=['foe0'];
    assert.deepEqual(visiblePatterns(x.state),[]);
    assert.deepEqual(combatView(x.state,1,c).patterns,[]);
    const a=runCombat(x,hold).records.at(-1);
    assert.equal(a.branch,'attack');
    assert.ok(a.strikes[0].final);
    const line=recordLine(x.state,a,id=>id);
    assert.match(line,/Unseen source.*damage.*pc HP/);
    const board={hp:[{id:'foe0',hp:50,max:80}],labels:{foe0:'Hidden Fangs'}};
    const outcome={records:[a],board};
    const comment=commentRequest(x.state,x.state,outcome,c).facts;
    const later=combatSinceBlock([{outcome,local:{concealed:['foe0']}}]);
    for (const text of [line,comment,later]) {
        assert.match(text,/Unseen source/);
        assert.doesNotMatch(text,/Hidden Fangs|foe0|spring/i);
    }
});
test('Commitment never retargets or revives after the target, contact rights or the slot are lost',()=>{
    for (const change of [x=>x.enc.combatants.pc.current.cover='full',
        x=>x.enc.combatants.foe0.current.priority={kind:'target',target:'foe1'},
        x=>x.enc.agreements=[{pairs:[['foe0','pc']]}],x=>x.enc.combatants.foe0.side='neutral',
        x=>x.enc.combatants.foe0.current.defeated=true]) {
        const x=announced('sweep',2);
        change(x);
        const r=runCombat(x,hold);
        assert.ok(!r.records.some(r=>r.actor==='foe0' && r.strikes));
        assert.equal(x.enc.pending,undefined);
    }
    const x=announced();
    x.enc.intents.foe0='surrender';
    assert.equal(runCombat(x,hold).records.at(-1).kind,'surrender');
    assert.equal(x.enc.pending,undefined);
});
test('Initiative decides between simultaneous candidates, untouched companion attack retains its slot',()=>{
    const x=duel('spring',2);
    x.enc.combatants.foe1.fixed.tactic='spring';
    x.enc.order=['foe1','pc','foe0'];
    runCombat(x,null);
    assert.equal(x.enc.pending.foe0.dueActorTurn,1);
    assert.deepEqual(runCombat(x,hold).records.map(r=>r.actor),['pc','foe0','foe1']);
    assert.equal(x.enc.pending.foe1.dueActorTurn,3);
});
test('No signal before precommitted input, no extra pending for Split Tusk, including in company',()=>{
    const x=duel('sweep');
    assert.ok(!runCombat(x,hold).records.some(r=>r.pattern));
    for (const count of [1,2]) {
        const y=duel('rush',count,'MEDIUM');
        runCombat(y,hold);
        assert.equal(visiblePatterns(y.state,y.enc).length,count===1?1:0);
        assert.equal(y.enc.pending,undefined);
    }
});
test('Swarm counts density at attack time, moves once, spends one opening, stops if lethal',()=>{
    const x=duel('swarm',1,'SHORT');
    const me=x.enc.combatants.foe0, pc=x.enc.combatants.pc;
    for(const [hp,max,n] of [[5,10,1],[5,11,1],[6,11,2],[0,11,0],[11,11,2]]) {
        me.fixed.max_hp=max;
        me.current.hp=hp;
        assert.equal(swarmCount(me),n);
        if(n) assert.match(swarmCue(me),new RegExp(n+' sting'));
    }
    assert.ok(attackAction(x,'foe0','pc',null).illegal);
    pc.current.effects=[{kind:'barrier',hp:5},{kind:'damage_reduction_next',pct:50}];
    const r=attackAction(x,'foe0','pc',null,{move:'closer',opening:true});
    assert.equal(r.move.bands,1);
    assert.equal(r.pattern,'swarm');
    assert.deepEqual(r.strikes.map(s=>s.index),[0,1]);
    assert.deepEqual(r.strikes.map(s=>s.absorbed),[5,0]);
    assert.deepEqual(r.strikes.map(s=>!!s.crit?.ambush),[true,false]);
    assert.deepEqual(r.strikes.map(s=>s.steps.some(l=>l.includes('Endure'))),[true,false]);
    pc.current.hp=1;
    assert.equal(attackAction(x,'foe0','pc',null).strikes.length,1);
});

for(const [name,kind] of [['Clovermeet','spring'],['Beacon Stand','sweep'],['Ferryman’s Blue','swarm']])
    test('Hunt, observe and meet the same elite again · '+name,async()=>{
        let s=(await campaign(c,{seed:7})).state();
        const trip=chartedTrip(s,c,name),at=trip.id;
        for(const e of trip.events) applyEvent(s,e);
        for(const e of arrivalEvents(s,c,{to:at})) applyEvent(s,e);
        const t=trailAt(s,at);
        const follow=()=>{
            const text='I follow the '+t.sign;
            const r=playerTurnV4(s,c,text,{c:true,msg:s.turn+20,commands:[{seq:1,type:'activity',kind:'search',what:t.sign,quote:text}]});
            s=replyTurnV4(r.state,c,{expected:{},deltas:[]},{prose:'A trail.'}).state;
        };
        follow();follow();
        const id=trailAt(s,at).ref;
        assert.equal(creatureCombatant(s,id).fixed.tactic,kind);
        assert.doesNotMatch(trailAt(s,at).text,/Bestiary/);
        const x=duel(kind);
        x.state=s;
        x.enc.combatants[id]=creatureCombatant(s,id);
        delete x.enc.combatants.foe0;
        x.enc.order=['pc',id];
        x.enc.line.x[id]=0;
        runCombat(x,null);
        const emit=e=>applyEvent(s,e);
        patternMemory(s,x.enc,[],emit);
        assert.doesNotMatch(trailAt(s,at).text,/Bestiary/);
        const r=runCombat(x,hold);
        patternMemory(s,x.enc,r.records,emit);
        assert.match(trailAt(s,at).text,new RegExp('Bestiary · '+kind));
        emit({t:'scene.left',d:{id}});
        emit({t:'time.advanced',d:{minutes:180,why:'rest'}});
        follow();
        assert.equal(trailAt(s,at).ref,id);
        if(kind!=='swarm') assert.equal(creatureCombatant(s,id).current.patternSpent,true);
    });

// Revisit the two counterexamples with one action and native strikes.
function opposition(mage,area) {
    const skills=mage?['mage.flame_lance','mage.arcane_wave']:['rogue.guarded_cut','rogue.fan_of_blades'];
    const x=setup(c,{id:'knot',pc:{class:mage?'mage':'rogue',level:10,skills,stats:mage?{INT:2,WIL:1,VIT:2}:{AGI:3,PER:1,VIT:1}},
        opponent:{anchor:'arthropod',type:'elite',level:10,count:2},band:'SHORT'},mage?97207:97200);
    const sh=x.state.entities.pc.sheet;
    for(const base of mage?['runebook','robes']:['dagger','light_armor']) {
        const p=gearOfferProfile(c,{base,rank:'F',quality:'common'});
        const item=mintGear(c,x.state,p,{kind:'labor',key:base+'-common-F'});
        sh.equipment[p.slot]=wornPiece(item,{id:item.piece_id,name:item.title});
    }
    const d=deriveCharacter(sh,c);
    Object.assign(sh,{hp:d.maxHp,mp:d.maxMp,sta:d.maxSta});
    x.enc.combatants.pc=characterCombatant(x.state,'pc',c,x.enc.combatants.pc.side);
    for (const id of ['foe0','foe1']) x.enc.combatants[id].fixed.tactic='swarm';
    x.enc.trigger_done=true;
    runCombat(x,null);
    for(let i=0;i<5 && !terminal(x.enc);i++) {
        const shared=area || i>1;
        const target=shared || i===0?'foe0':'foe1', skill=skills[+shared];
        const legal=attackAction(x,'pc',target,skill,{validateOnly:true,autoNormalMove:true});
        const r=runCombat(x,{kind:'attack',target,skill,...(legal.move ? {move:'closer'} : {})});
        assert.ok(!r.illegal,r.illegal);
    }
    assert.ok(terminal(x.enc));
    return x.enc.combatants.pc.current.hp;
}
test('97207 · twin lances buy one wave. 97200 · the knife needs the fan immediately',()=>{
    assert.deepEqual([opposition(true,false),opposition(true,true),opposition(false,false),opposition(false,true)],[39,0,0,36]);
});

test('A single swarm attack spends two units of the same ward with distinct source indices',()=>{
    const x=duel('swarm'), pc=x.enc.combatants.pc;
    pc.current.effects=[{kind:'barrier',hp:10000,effectId:'cover',source:'pc',recipient:'pc',skillRef:'mage.arcane_ward',actionId:'setup',revision:1}];
    const attack=attackAction(x,'foe0','pc',null);
    const impacts=attack.strikes.map(hit=>hit.protectionImpact.find(e=>e.kind==='barrier'));
    assert.deepEqual(impacts.map(e=>e.strikeIndex),[0,1]);
    assert.equal(impacts[0].actionId,impacts[1].actionId);
    assert.equal(pc.current.effects[0].hp,10000-impacts.reduce((n,e)=>n+e.absorbed,0));
});

test('FP-04 · awareness is directional. No rush substitution or hidden attacker in commentary',()=>{
    for(const aware of ['unaware','aware']) {
        const x=announced();
        x.state.scene.concealed=['pc'];
        x.state.scene.awareness={foe0:aware};
        assert.equal(visiblePatterns(x.state,x.enc).length,Number(aware==='aware'));
        const r=runCombat(x,hold);
        assert.equal(r.records.at(-1).kind,aware==='aware'?'attack':'hold');
    }
    const y=duel('rush',1,'MEDIUM');
    runCombat(y,hold);
    y.state.scene.concealed=['foe0'];
    y.state.encounter=y.enc;
    assert.deepEqual(visiblePatterns(y.state),[]);
    placeActor(y.enc,'pc',y.enc.line.x.foe0);
    const result=runCombat(y,hold);
    assert.equal(result.records.at(-1).rush,'stop');
    const board={hp:[{id:'foe0',hp:50,max:80}],labels:{foe0:'Hidden Tusk'}};
    assert.doesNotMatch(commentRequest(y.state,y.state,{records:result.records,board},c).facts,/Hidden Tusk|Rush jammed/);
});

test('Defensive skill self by default. Names bind beneficiaries and reach the narrator',()=>{
    const x=duel('spring');
    const s=x.state;
    s.encounter=x.enc;
    assert.equal(readTurn('I use Guard.',s,c).intent.target,null);
    s.entities.ally={id:'ally',name:'Ise Vale',kind:'npc',status:'alive'};
    s.scene.present.push('ally');
    assert.equal(readTurn('I use Guard on Ise Vale.',s,c).intent.target,'ally');
    const r={kind:'skill',actor:'pc',target:'ally',protection:{recipient:'ally'},skill_name:'Guard',effects:['DEF +3']};
    assert.match(recordLine(s,r,id=>id),/protects ally/);
});
