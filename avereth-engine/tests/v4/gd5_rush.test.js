import test from 'node:test';
import assert from 'node:assert/strict';
import {setup} from '../../tools/sim/combat.mjs';
import {loadProductContent} from '../helpers.js';
import {runCombat,distance,creatureCombatant} from '../../src/combat.js';
import {combatBeats} from '../../src/v4/combat_director.js';
const c=await loadProductContent();
function duel() {
    const x=setup(c,{id:'charge',pc:{level:12,class:'warrior',skills:['warrior.heavy_slash','warrior.guard']},
        band:'MEDIUM',opponent:{anchor:'boar',type:'elite',level:11}},3);
    const e=x.state.entities.foe0;
    e.tactic='rush';
    x.enc.combatants.foe0.fixed.tactic=creatureCombatant(x.state,'foe0').fixed.tactic;
    x.enc.trigger=null;
    return x;
}
for(const [answer,result] of [['closer','stop'],['away','miss'],['guard','charge']]) test('Straight rush · '+answer,()=>{
    const x=duel();
    const prep=runCombat(x,null);
    assert.deepEqual(prep.records.map(r=>r.rush),['prepare']);
    assert.equal(prep.stopped,'pc_turn');
    assert.equal(distance(x.enc,'foe0','pc'),'SHORT');
    assert.ok(combatBeats(x.state,{...x.state,encounter:x.enc},prep,{content:c}).some(b=>b.beat==='rush'));
    const r=runCombat(x,answer==='guard'?{kind:'skill',skill:'warrior.guard'}:{kind:'move',dir:answer,target:'foe0'});
    const actions=r.records.filter(r=>r.actor==='foe0');
    assert.equal(actions[0].rush,result);
    assert.equal(actions.filter(r=>r.kind==='attack').length,Number(answer==='guard'));
    assert.equal(x.enc.combatants.foe0.current.rush,'spent');
});
test('No signal against a precommitted player turn',()=>{
    const r=runCombat(duel(),{kind:'skill',skill:'warrior.guard'});
    assert.ok(!r.records.some(r=>r.rush));
});
