import assert from 'node:assert/strict';
import test from 'node:test';
import {load} from '../../../sim/combat.mjs';
import {runCombat} from '../../../../src/combat.js';
import {Dice} from '../../../../src/rng.js';
import {earned,play,preview,fee} from './link.mjs';
import {builds,recruit,scene,scenes} from './setup.mjs';

const c=await load();
const {state,ids}=recruit(c,'sword');
const start=scene(state,c,scenes.shell,'shell');
const hit=(skill,target='foe0')=>[{kind:'attack',skill,target}];
const first=hit(ids[0]), second=hit(ids[1]);

test('Three distinct fights earn a pair for either class choice and a physical spell',()=>{
    for (const build of Object.keys(builds)) {
        const {state:s,ids:pair,training}=recruit(c,build,true);
        assert.equal(s.entities.pc.sheet.evolution.direction,builds[build][4]);
        assert.deepEqual(training.map(r=>r.pair),[1,2,3]);
        assert.equal(earned(s,c,pair)[pair[1]].resource,'mp');
        const list=s.growth.pairs[[...pair].sort().join('+')];
        list[1].fight=list[0].fight;
        assert.equal(earned(s,c,pair),null);
    }
    assert.ok(state.skill_defs[ids[1]].dynamic);
    assert.equal(c.skills.get('mage.thunderstone').attack.damage_type,'physical');
});

test('Control matches native initiative, costs, RNG and events',()=>{
    const a=start(72),b=start(72);
    for (const phase of [first,second,first]) {
        assert.deepEqual(play(a,phase,null).records,runCombat(b,{phase}).records);
        assert.deepEqual(a.enc,b.enc);
        assert.deepEqual(a.dice,b.dice);
    }
});

test('Invalid extras and previews never spend. No stacking with Guard, retargeting or repeat',()=>{
    const x=scene(state,c,scenes.knot,'knot')(12502);
    play(x,first,ids);
    assert.ok(x.enc.link);
    const before=structuredClone(x.enc), n=x.dice.n;
    assert.equal(preview(x,second,'ward').cost,fee);
    for (const phase of [first,hit(ids[1],'foe1'),[...second,{kind:'skill',skill:'warrior.guard'}]]) {
        assert.ok(play(x,phase,ids,'cut').illegal);
    }
    assert.deepEqual(x.enc,before);
    assert.equal(x.dice.n,n);
    x.enc.combatants.pc.current.sta=fee-1;
    assert.ok(play(x,second,ids,'ward').illegal);
    assert.equal(x.enc.combatants.pc.current.sta,fee-1);
    assert.ok(x.enc.link);
    assert.ok(!play(x,[{kind:'move',dir:'away',target:'foe0'}],ids).illegal);
    assert.ok(!x.enc.link);
});

test('Status ends before the next initiative. Only the unlimited pilot may chain',()=>{
    const make=()=>{const x=start(12501);play(x,first,ids);return x;};
    const a=make(),b=make(),d=make(),e=make();
    const pc=x=>x.enc.combatants.pc.current;
    const attack=(x,choice)=>play(x,second,ids,choice).records.find(r=>r.actor==='pc');
    const base=attack(a,null), stronger=attack(b,'cut');
    attack(d,'ward');
    attack(e,'free');
    assert.equal(base.strikes[0].variance,stronger.strikes[0].variance);
    assert.equal(base.strikes[0].crit_roll,stronger.strikes[0].crit_roll);
    assert.ok(base.strikes[0].final<stronger.strikes[0].final);
    assert.equal(pc(a).sta-pc(b).sta,fee);
    assert.equal(pc(a).mp,pc(b).mp);
    assert.equal(pc(d).hp-pc(a).hp,21);
    assert.equal(pc(a).sta,pc(e).sta);
    assert.ok(a.enc.link && e.enc.link && !b.enc.link && !d.enc.link);
    for (const x of [a,b,d,e]) for (const fighter of Object.values(x.enc.combatants))
        assert.ok(!fighter.current.effects.some(f=>f.labLink));
});

test('Status survives JSON round trip, but expires when its target changes sides',()=>{
    const x=start(44);
    play(x,first,ids);
    const restored={...x,enc:JSON.parse(JSON.stringify(x.enc)),dice:new Dice(x.dice.seed,x.dice.n)};
    restored.enc.combatants.foe0.side='neutral';
    assert.equal(preview(restored,second,'cut'),null);
    restored.enc.combatants.foe0.side='hostile';
    assert.deepEqual(play(restored,second,ids,'ward').records,play(x,second,ids,'ward').records);
    assert.equal(restored.dice.n,x.dice.n);
});

test('No setup on barrier-only hits, basic attacks or a killed target',()=>{
    for (const kind of ['blocked','basic','dead']) {
        const x=start(12504);
        const foe=x.enc.combatants.foe0.current;
        if (kind==='blocked') foe.effects.push({kind:'barrier',hp:500});
        if (kind==='dead') foe.hp=1;
        const r=play(x,kind==='basic' ? hit('warrior.basic_attack') : first,ids);
        assert.ok(!r.illegal);
        assert.equal(x.enc.link,undefined);
    }
});

test('After a spell, charge MP even if its impact used physical defense',()=>{
    const r=recruit(c,'bow');
    const x=scene(r.state,c,scenes.shell,'shell')(12510);
    play(x,hit(r.ids[1]),r.ids);
    const shot=hit(r.ids[0]);
    assert.equal(preview(x,shot,'ward').resource,'mp');
    const before=x.enc.combatants.pc.current.mp;
    const records=play(x,shot,r.ids,'ward').records;
    assert.equal(records.find(a=>a.actor==='pc').ammo.used,1);
    assert.equal(x.enc.combatants.pc.current.mp,before-fee);
    assert.ok(records.some(a=>a.strikes?.some(h=>h.target==='pc' && h.absorbed>0)));
});

test('Light shield uses the already discounted actual cost of its source',()=>{
    const x=start(12501);
    const paid=play(x,first,ids).records.find(r=>r.actor==='pc').cost.amount;
    assert.equal(paid,6);
    const r=play(x,second,ids,'light');
    assert.equal(r.records.find(a=>a.actor==='pc').link.barrier,paid);
    assert.ok(r.records.some(a=>a.strikes?.some(h=>h.target==='pc' && h.absorbed===paid)));
});
