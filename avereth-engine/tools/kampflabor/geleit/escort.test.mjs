import test from 'node:test';
import assert from 'node:assert/strict';
import {load} from '../../sim/combat.mjs';
import {applyEvent} from '../../../src/state.js';
import {classPaths} from '../../../src/v4/class_growth.js';
import {eligible, encounters, opening, simulate} from './escort.mjs';

const content = await load();
const start = (build,i,seed,mp) => opening(content,build,encounters[i-1],seed,mp);
const play = (build,i,seed,policy,mp) => simulate(start(build,i,seed,mp),build,policy,true);

test('Only a nearby active partner and pure defensive effects are eligible', () => {
    const ctx = start('mage',3,61402);
    const ward = content.skills.get('mage.arcane_ward');
    const ok = () => eligible(ctx,'scout',ward);
    assert.ok(ok());
    assert.ok(!eligible(ctx,'pc',ward));
    assert.ok(!eligible(ctx,'foe0',ward));
    assert.ok(!eligible(ctx,'scout',content.skills.get('mage.folded_road')));
    assert.ok(eligible(ctx,'scout',{...ward,id:'custom',name:'Winter',effects:[{kind:'temp_mdef'}]}));
    const {current} = ctx.enc.combatants.scout;
    current.effects.push({name:ward.name});
    assert.ok(!ok());
    current.effects.pop();
    current.defeated = true;
    assert.ok(!ok());
    assert.ok(!eligible(start('mage',2,83500),'scout',ward));
});

test('Same boss and costs, keeping the second Guard loses the scout', () => {
    const once = play('warrior',14,61400,'once');
    const twice = play('warrior',14,61400,'watch');
    assert.equal(once.spent,twice.spent);
    assert.deepEqual([once.ally,twice.ally,twice.effective,twice.credit],[0,7,2,1]);
    assert.deepEqual(twice,play('warrior',14,61400,'watch'));
});

test('Preventing an immediate defeat can still lose the objective', () => {
    const one = play('mage',14,61403,'once');
    const again = play('mage',14,61403,'watch');
    assert.deepEqual(one.proof,again.proof);
    assert.deepEqual([one.proof.without,one.proof.with,one.ally,again.ally,again.credit],[0,26,26,0,0]);
    assert.equal(again.event.d.proofs.defense,undefined);
    assert.equal(play('mage',2,83500,'close',20).win,0);
    assert.equal(play('mage',2,83500,'watch',20).win,1);
});

test('Repeated successful defense counts once. Two independent sources qualify for Steadfast', () => {
    const ctx = start('mage',9,61405);
    const first = simulate(ctx,'mage','watch',true);
    assert.equal(first.effective,4);
    assert.equal(first.noPersonal,1);
    assert.equal(ctx.enc.pp.used['mage.arcane_ward'],undefined);
    const state = structuredClone(ctx.state);
    const defense = () => classPaths(state).find(p=>p.id==='defense');
    applyEvent(state,first.event);
    assert.equal(defense().n,1);
    assert.equal(defense().earned,false);
    const duplicate = structuredClone(state);
    applyEvent(duplicate,first.event);
    assert.equal(duplicate.career.proofs.defense.count,1);
    assert.equal(duplicate.career.repeated.length,1);
    applyEvent(state,play('mage',3,61402,'watch').event);
    assert.equal(defense().n,2);
    assert.equal(defense().earned,true);
});
