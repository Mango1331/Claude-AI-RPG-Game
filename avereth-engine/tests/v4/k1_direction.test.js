// K1 B/C + K4, deterministic engine only.
import test from 'node:test';
import assert from 'node:assert/strict';
import {loadProductContent} from '../helpers.js';
import {dangerRef, dangerKey, qualifiedHit} from '../../src/v4/danger.js';

const content = await loadProductContent();

test('Danger follows a birth, not an encounter, current group, leader survival or room', () => {
    const s = {entities:{a:{id:'a', group:'wolf pack', dangerBirth:'a'},
        b:{id:'b', group:'wolf pack', dangerBirth:'a'}, c:{id:'c', group:'wolf pack', dangerBirth:'c'},
        d:{id:'d', slot:{dungeon:'pit', floor:2, id:'nest', cycle:2, instance:'r2'}}}};
    const key = id => dangerKey(dangerRef(s,{id:'opening'},id));
    const a=key('a'), d=key('d');
    assert.ok(a && d);
    assert.equal(a, key('b'));
    assert.notEqual(a, key('c'));
    s.entities.a.status='dead';
    s.entities.b.group='rest';
    assert.equal(a, dangerKey(dangerRef(structuredClone(s),{id:'later'},'b')));
    s.entities.d.slot.instance='r3';
    assert.notEqual(d, key('d'));
    assert.equal(key('missing'),null);
    delete s.entities.b.dangerBirth;
    assert.equal(key('b'),null);
    const foe = {fixed:{level:10}};
    assert.ok(qualifiedHit(content, {fixed:{level:14}}, foe, {rank:'F'}));
    assert.ok(!qualifiedHit(content, {fixed:{level:14}}, foe));
    assert.ok(!qualifiedHit(content, {fixed:{level:15}}, {fixed:{level:12}}, {rank:'F'}));
});

import {attackAction} from '../../src/combat.js';
import {strikePressure} from '../../src/v4/protection_impact.js';
function effect(kind, source='pc', n=5, recipient='pc') {
    return {kind, source, recipient, skillRef:kind==='barrier'?'mage.ward':'warrior.guard', family:kind,
        name:kind, actionId:'cast:'+source, effectId:source+':'+kind, revision:1, value:n, hp:n, pct:n};
}
function strike({hp=5, raw=13, armor=0, effects=[], defense=armor, magic=false, id='pc', level=1}={}) {
    let rolls=0;
    const combatants={};
    for (const actor of ['pc','helper','friend','enemy']) {
        const foe=actor==='enemy';
        combatants[actor]={id:actor,side:foe?'hostile':actor==='pc'?'pc':'ally',model:'creature',
            fixed:{level:foe?level:1,def:0,mdef:0,atk:raw,attack:{name:'Strike',range:'ENGAGED',damage_type:magic?'magical':'physical'}},
            current:{hp:30,effects:[],band:'ENGAGED'}};
    }
    const target=combatants[id];
    Object.assign(target.current,{hp,effects});
    Object.assign(target.fixed,{def:defense, armor_class:armor?'Medium':null,armor_direct:{def:armor,name:'Mail'}});
    const ctx={content,enc:{id:'enc.1',round:2,combatants,defeated:[]},state:{entities:{enemy:{id:'enemy'}}},dice:{variance(){rolls++;return 1;}}};
    const hit=attackAction(ctx,'enemy',id).strikes[0];
    assert.equal(rolls,1);
    return {hit,ctx};
}

test('FP-03 two donors: overlapping pressure and ward relief, no second roll or double HP total', () => {
    const {hit}=strike({effects:[effect('temp_def','helper'),effect('barrier','pc',8)]});
    assert.deepEqual([hit.hp_after,hit.absorbed,hit.final],[5,8,8]);
    assert.deepEqual(hit.protectionImpact.map(e=>[e.provider,e.statSaved,e.absorbed,e.hpSaved,e.eligible]),[
        ['helper',5,0,0,true],['pc',0,8,5,true]]);
    const lethal=strike({raw:20,effects:[effect('barrier','pc',3)]}).hit;
    assert.deepEqual([lethal.hp_after,lethal.protectionImpact[0].absorbed,lethal.protectionImpact[0].hpSaved,lethal.protectionImpact[0].eligible],[0,3,0,false]);
    const barriers=strike({raw:10,effects:[effect('barrier','helper',4),effect('barrier','pc',5)]}).hit;
    assert.deepEqual(barriers.protectionImpact.map(e=>e.hpSaved),[0,4]);
});

test('FP-03 real floor, physical/magical split, reductions and pierce in one resolveStrike', () => {
    const {hit,ctx}=strike({hp:30,raw:20,armor:3,effects:[effect('temp_def'),effect('incoming_damage_reduction','pc',25),effect('damage_reduction_next','pc',50)]});
    assert.deepEqual(hit.protectionImpact.map(e=>e.statSaved),[3,5,3,4]);
    assert.equal(hit.final,5);
    assert.ok(!ctx.enc.combatants.pc.current.effects.some(e=>e.kind==='damage_reduction_next'));
    const floor=strike({hp:30,defense:20,armor:4,effects:[effect('temp_def')]}).hit;
    assert.deepEqual(floor.protectionImpact.map(e=>e.statSaved),[0,0]);
    const magic=strike({hp:30,magic:true,armor:3,effects:[effect('temp_def')]}).hit;
    assert.equal(magic.protectionImpact,undefined);
    const p=strikePressure(ctx,ctx.enc.combatants.enemy,ctx.enc.combatants.pc,{},20,2,false);
    assert.equal(p.finalDamage(),18);
    assert.deepEqual(p.impacts.map(e=>e.statSaved),[0,2]);
});

import {setup} from '../../tools/sim/combat.mjs';
import {skillAction,joinHelper,terminal,endEncounterEvents} from '../../src/combat.js';
import {noteUse,skillFightQualifies} from '../../src/skills.js';
import {applyEvent} from '../../src/state.js';
import {directionProofs} from '../../src/v4/direction_evidence.js';
import {fightFeats,personalDefeats} from '../../src/v4/feats.js';
import {classDrafts,offerClass,acceptClass,directionReason} from '../../src/v4/class_growth.js';
import {awardXp} from '../../src/progression.js';

function battle(id='fight',count=2,mage=false) {
    const x=setup(content,{id,band:'ENGAGED',opponent:{anchor:'boar',type:'normal',level:14,count},
        pc:{level:14,class:mage?'mage':'warrior',skills:mage?['mage.arcane_bolt','mage.arcane_ward']:['warrior.charge','warrior.guard']}},31);
    const {state:s,enc:e}=x;
    for (let i=0;i<count;i++) {
        const foe='foe'+i;
        s.scene.present.push(foe);
        e.combatants[foe].current.hp=5;
    }
    s.scene.threats=Object.keys(e.combatants).slice(1);
    e.round=1;
    return x;
}
function act(x,r) {
    assert.ok(!r.illegal,r.illegal);
    noteUse(x,r);
    x.enc.log.push(r);
    return r;
}
const finish=(x,id='foe0')=>act(x,attackAction(x,'pc',id,'warrior.charge'));
const payload=x=>fightFeats(x.state,content,x.enc)[0]?.d;

test('FP-01 · weak strike + strong spectator cannot prove defence, subsequent real test can, PP remains independent',()=>{
    for (const second of [false,true]) {
        const x=battle();
        const {enc:e,state:s}=x;
        e.combatants.foe0.fixed.level=1;
        const cast=act(x,skillAction(x,'pc','warrior.guard'));
        assert.equal(cast.target,'pc');
        act(x,attackAction(x,'foe0','pc'));
        assert.ok(skillFightQualifies(s,content,e,'warrior.guard'));
        assert.equal(e.pp.used['warrior.guard'],'a defense under attack');
        finish(x);
        if (second) {act(x,attackAction(x,'foe1','pc'));finish(x,'foe1');}
        else e.combatants.foe1.current.escaped=true;
        const d=payload(x);
        assert.equal(d.style.defense,1);
        assert.equal(d.style['armor.Medium'],1);
        assert.equal(!!d.proofs.defense,second);
        assert.equal(!!d.proofs.offense,second);
        if (second) assert.equal(d.proofs.defense.origins[0].foe,'foe1');
        assert.ok(e.career.evidence.some(p=>p.reason==='weak-foe'));
    }
});

test('FP-02 · independent sources bought together, split pack and later nonparticipant, JSON reload and duplicate fold',()=>{
    const x=battle('both',4), {state:s,enc:e}=x;
    for(const id of ['foe0','foe1']) Object.assign(s.entities[id],{group:'pack',dangerBirth:'foe0'});
    finish(x); finish(x,'foe1'); finish(x,'foe2');
    e.combatants.foe3.current.escaped=true;
    assert.ok(terminal(e));
    const d=endEncounterEvents(s,content,e).events.find(e=>e.t==='career.recorded').d;
    assert.deepEqual(d.proofs.offense.origins.map(p=>p.foe),['foe0','foe2']);
    const initial=structuredClone(s);
    const book=(state,data)=>applyEvent(state,{t:'career.recorded',d:JSON.parse(JSON.stringify(data))});
    book(s,d);
    for(const key of ['offense','weapon','mobility']) assert.equal(s.career.proofs[key].count,2);
    const later=battle('other',1);
    later.state.career=structuredClone(s.career);
    Object.assign(later.state.entities.foe0,{group:'renamed',dangerBirth:'foe0'});
    finish(later);
    assert.deepEqual(payload(later).proofs,{});
    const repeated={...d,source:'fight:old-snapshot'};
    book(s,repeated);
    assert.equal(s.career.proofs.offense.count,2);
    book(initial,d);book(initial,repeated);
    assert.deepEqual(initial.career,s.career);
    assert.equal(Object.keys(s.career.credited.pc).length,2);
});

test('FP-01 · armour alone needs a meaningful contribution, a late weapon change cannot rewrite an impact',()=>{
    for (const [incoming,substantial] of [[16,true],[51,false]]) {
        const x=battle('body',1),{state:s,enc:e}=x;
        const pc=e.combatants.pc;
        const armor=pc.fixed.armor_direct;
        assert.equal(armor.def,4);
        e.combatants.foe0.fixed.atk=incoming+pc.fixed.def-armor.def;
        x.dice.variance=()=>1;
        act(x,attackAction(x,'foe0','pc'));
        finish(x);
        pc.fixed.weapon_family='bow';
        e.log=[];
        const original=JSON.stringify(e);
        const shadow=mode=>directionProofs(s,content,e,true,personalDefeats(content,e),mode);
        assert.ok(shadow('B1').proofs.defense);
        assert.ok(!shadow('B2').proofs.defense);
        assert.equal(JSON.stringify(e),original);
        const d=payload(x);
        assert.equal(d.proofs.offense.origins[0].family,'melee');
        assert.equal(!!d.proofs.defense,substantial);
    }
});

test('FP-01 · real ally Ward, victory by helper, documented breakout, no self-PP or fictitious kill',()=>{
    const x=battle('escort',1,true),{state:s,enc:e}=x;
    const ally='npc.ally', ward='mage.arcane_ward';
    s.entities[ally]={id:ally,kind:'npc',name:'Ise',status:'alive',sheet:structuredClone(s.entities.pc.sheet),at:s.scene.at};
    s.scene.present.push(ally);
    s.scene.positions[ally]={band:'ENGAGED',cover:'none'};
    joinHelper(e,s,content,{id:ally,via:'agreement'},{c:true});
    const cast=act(x,skillAction(x,'pc',ward,{target:ally}));
    assert.equal(cast.target,ally);
    assert.ok(!e.pp.guarding && !e.pp.wait && !e.pp.minorGuard);
    const hit=act(x,attackAction(x,'foe0',ally)).strikes[0];
    assert.ok(hit.absorbed>0 && hit.protectionImpact.some(p=>p.provider==='pc' && p.hpSaved>0));
    assert.equal(e.pp.used[ward],'a defence tested on an ally');
    assert.ok(!skillFightQualifies(s,content,e,ward));
    act(x,attackAction(x,ally,'foe0','mage.arcane_bolt'));
    assert.ok(terminal(e));
    const d=payload(x);
    assert.equal(d.stats.foes_defeated,0);
    assert.equal(d.stats.fights_won,0);
    assert.equal(d.proofs.defense.origins[0].kind,'rescue');
    assert.equal(d.proofs.defense.origins[0].beneficiary,ally);
    assert.ok(d.proofs.arcane);
    assert.match(directionReason('defense',{proofs:{defense:{skill:'Ward',count:1,kind:'rescue'}}}),/ally protected/);
    e.combatants.pc.current.escaped=true;
    assert.deepEqual(payload(x).proofs,{});
    e.combatants[ally].current.escaped=true;
    e.breakouts={[ally]:{round:2,minutes:1,encounterId:'other'}};
    assert.deepEqual(payload(x).proofs,{});
    e.breakouts[ally].encounterId=e.id;
    assert.ok(payload(x).proofs.defense);
    e.combatants[ally].current.hp=0;
    assert.deepEqual(payload(x).proofs,{});
    e.combatants[ally].current.hp=1;
    e.combatants.pc.current.defeated=true;
    assert.deepEqual(payload(x).proofs,{});
});

test('FP-01 · a qualifying E offer freezes earned hybrid and preferred mobility through later evidence',()=>{
    const x=battle('paths'), {state:s,enc:e}=x;
    const sh=s.entities.pc.sheet, pc=e.combatants.pc;
    sh.skills['mage.arcane_bolt']={prof:1,pp:0};
    pc.fixed.actions['mage.arcane_bolt']={prof:1,pp:0};
    pc.current.mp=50;
    for(const id of ['foe0','foe1']) {
        e.combatants[id].current.hp=40;
        act(x,attackAction(x,'pc',id,'mage.arcane_bolt'));
        finish(x,id);
    }
    const proof=payload(x);
    applyEvent(s,{t:'career.recorded',d:proof});
    for (const event of awardXp(sh,14*content.rules.progression.xp_to_next_per_level,content,'E test')) applyEvent(s,event);
    s.entities.pc.sheet.preference='mobility';
    const offer=offerClass(s,content,classDrafts(s,content));
    const decision=offer.events[0].d.decision;
    assert.equal(decision.options.length,3);
    const hybrid=decision.options.find(o=>o.direction==='hybrid');
    assert.ok(hybrid && decision.options.some(o=>o.direction==='mobility'));
    applyEvent(s,offer.events[0]);
    const old=structuredClone(s.decisions);
    applyEvent(s,{t:'career.recorded',d:{source:'fight:another',stats:{},style:{},feats:[],proofs:{defense:{skill:'Legacy'}}}});
    assert.deepEqual(s.decisions,old);
    const accepted=acceptClass(s,content,hybrid.id);
    assert.ok(accepted.booked,accepted.refuse);
});
