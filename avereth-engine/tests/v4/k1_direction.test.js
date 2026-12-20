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
