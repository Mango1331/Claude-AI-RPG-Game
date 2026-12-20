import test from 'node:test';
import assert from 'node:assert/strict';
import {load} from '../../sim/combat.mjs';
import {orderedPhase} from '../../../src/combat.js';
import {Dice} from '../../../src/rng.js';
import {make} from './ufer.mjs';
import {turn, outcome} from './feld.mjs';

const content=await load();
const shot={kind:'attack',target:'foe0',skill:'weapon.bow_shot'};
const away={kind:'move',dir:'away',target:'foe0'};
const side={kind:'sidestep'};
function open(mode,scene='zoll') {
    const ctx=make(content,scene,'bow','common')(8101,mode);
    assert.deepEqual(turn(ctx,null),[]); // Archer has the first choice.
    return ctx;
}

test('Both crossing shots draw from the same cargo. The boar at contact ignores it',()=>{
    const play=mode=>turn(open(mode),shot).map(r=>r.strikes[0]);
    const plain=play('plain'), load=play('load'), stone=play('stone'), crate=play('crate');
    assert.deepEqual(load.map(s=>s.obstacle),[2,1,undefined]);
    assert.deepEqual(stone.map(s=>s.obstacle),[-1,-1,undefined]);
    assert.deepEqual(crate.map(s=>s.obstacle),[0,undefined,undefined]);
    for (const i of [0,1]) {
        assert.ok(load[i].final<plain[i].final);
        assert.equal(load[i].final,stone[i].final);
    }
    assert.equal(crate[0].final,load[0].final);
    assert.equal(crate[1].final,plain[1].final);
    assert.equal(load[2].final,plain[2].final);
});

test('The step before firing changes the line of fire for both sides',()=>{
    const ctx=open('load');
    const records=turn(ctx,{phase:[{...away,dir:'closer'},shot]});
    assert.equal(ctx.enc.line.x.pc,1);
    assert.deepEqual(records.filter(r=>r.strikes).map(r=>r.actor),['pc','foe0']);
    assert.ok(records.every(r=>!r.strikes?.[0].cover));
    assert.equal(ctx.enc.field.stock,3);
});

test('Sidestep and cargo reduce damage only once. A bypassing shot spares the load',()=>{
    const incoming=mode=>turn(open(mode),{phase:[side,shot]})[2].strikes[0];
    const both=incoming('load');
    assert.equal(both.obstacle,1);
    assert.equal(both.final,incoming('plain').final);
    assert.equal(both.final,turn(open('load'),shot)[1].strikes[0].final);

    const ctx=open('load');
    const skill='rogue.reedline_shot';
    ctx.enc.combatants.pc.fixed.actions[skill]={prof:1,pp:0};
    const [own,reply]=turn(ctx,{...shot,skill});
    assert.equal(own.strikes[0].bypass,true);
    assert.equal(own.strikes[0].cover,undefined);
    assert.equal(reply.strikes[0].obstacle,2);
});

test('Preview and rejected follow-up leave the cargo, quiver, signal and dice intact',()=>{
    const snapshot=ctx=>JSON.stringify([ctx.enc,ctx.dice.n,ctx.dice.log]);
    const ctx=open('echo'), before=snapshot(ctx);
    const phase=[shot,away];
    assert.equal(orderedPhase(ctx,phase,{preview:true}).records[1].to,-1);
    assert.equal(snapshot(ctx),before);
    assert.equal(turn(ctx,{phase})[0].strikes[0].obstacle,2);

    const far=open('load','spur'), original=snapshot(far);
    const power={...shot,skill:'ranger.power_shot'};
    assert.equal(orderedPhase(far,[power],{preview:true}).records[0].band,'LONG');
    assert.ok(orderedPhase(far,[power,away]).illegal);
    assert.equal(snapshot(far),original);
});

test('Only contact at the caster’s slot counts. The multiplier expires after one action',()=>{
    for (const [site,mode,factor] of [['zoll','trap',0],['zoll','echo',0.7],['nebel','echo',1.4]]) {
        const ctx=open(mode,site), {enc}=ctx;
        assert.equal(enc.field.mark.hunter,'foe1');
        assert.equal(enc.line.x.foe1,-1);
        const atk=enc.combatants.foe0.fixed.atk;
        const records=turn(ctx,side);
        assert.equal(enc.line.x.foe1,0);
        const cast=records.find(r=>r.trap);
        assert.equal(cast.actor,'foe0');
        assert.equal(cast.factor,factor);
        assert.equal(cast.kind,factor?'attack':'hold');
        if (factor) assert.equal(cast.raw,Math.round(atk*factor));
        assert.equal(enc.combatants.foe0.fixed.atk,atk);
        assert.equal(enc.field.mark,undefined);
        assert.ok(!turn(ctx,side).some(r=>r.trap));
    }
});

test('The caller cannot chase out of range, fire after surrender or pass the cast to a survivor',()=>{
    const ctx=open('echo');
    const cast=turn(ctx,away).find(r=>r.trap);
    assert.equal(cast.kind,'hold');
    assert.equal(ctx.enc.line.x.foe0,2);
    assert.equal(ctx.enc.field.stock,3);
    for (const surrender of [false,true]) {
        const other=open('echo');
        if (surrender) other.enc.intents.foe0='surrender';
        else other.enc.combatants.foe0.current.hp=1;
        const records=turn(other,shot);
        assert.ok(!records.some(r=>r.trap));
        assert.equal(records.find(r=>r.actor==='foe0')?.kind,surrender?'surrender':undefined);
        assert.ok(records.some(r=>r.actor==='foe1'));
        assert.equal(other.enc.field.mark,undefined);
    }
});

test('Reload preserves the pending cast. Flight with intact cargo is not victory',()=>{
    const ctx=open('echo');
    const copy={...ctx,enc:JSON.parse(JSON.stringify(ctx.enc)),dice:new Dice(ctx.dice.seed,ctx.dice.n)};
    assert.deepEqual(turn(copy,shot),turn(ctx,shot));
    assert.equal(copy.dice.n,ctx.dice.n);
    const fleeing=open('echo');
    turn(fleeing,{kind:'flee'});
    assert.equal(outcome(fleeing.enc),'flight');
    assert.equal(fleeing.enc.field.stock,3);
    assert.equal(fleeing.enc.field.mark,undefined);
});

test('Boss sacrifices one attack to heal from remaining stock, or attacks normally in contact',()=>{
    const shot={kind:'attack',target:'foe0',skill:'mage.flame_lance'};
    const advance={phase:[{kind:'move',dir:'closer',target:'foe0'},shot]};
    for (const close of [false,true]) {
        const ctx=make(content,'furt','book','common')(64200,'theft');
        const {enc}=ctx;
        turn(ctx,null);
        assert.equal(enc.field.steal,undefined);
        turn(ctx,advance);
        assert.equal(enc.field.steal.actor,'foe0');
        const log=turn(ctx,close?advance:shot);
        const casts=log.filter(r=>r.actor==='foe0');
        assert.equal(casts.length,1);
        assert.equal(casts[0].kind,close?'attack':'hold');
        assert.equal(casts[0].heal,close?undefined:72);
        assert.equal(enc.field.stock,close?2:0);
        assert.equal(enc.combatants.pc.current.hp,close?107:159);
        assert.equal(enc.field.steal,undefined);
    }
});
