import test from 'node:test';
import assert from 'node:assert/strict';
import {duelTime} from '../../src/ui/stage/combat-motion.js';
import {poses} from '../../src/ui/stage/rig-motion.js';
import {loadProductContent} from '../helpers.js';
import {duel} from '../../tools/stage_gallery/duels.mjs';
import {battleScore} from '../../src/ui/stage/combat-timeline.js';

test('Duel · gather, release, hit and end remain aligned on one monotone presentation clock',async()=>{
    const c=await loadProductContent();
    for(const id of ['mage.flame_lance','warrior.basic_attack','rogue.basic_attack']){
        const {result}=duel(c,id);
        const b=battleScore(result).find(b=>b.e.kind==='attack');
        for(const t of [0,b.contact,b.duration])assert.equal(duelTime(b,t),t);
        if(b.recipe.projectile)assert.equal(duelTime(b,b.recipe.windup),b.recipe.windup);
        for(let t=0;t<b.duration;t++)assert.ok(duelTime(b,t+1)>duelTime(b,t));
        assert.ok(duelTime(b,b.contact+50)<b.contact+50);
        assert.equal(duelTime({...b,hits:[]},b.contact+50),b.contact+50);
    }
});
test('Stance shifts in combat while the first and last idle anchors remain identical',()=>{
    const idle=poses('warrior','idle','sword'),ready=poses('warrior','idle','sword',{ready:true});
    assert.deepEqual(ready[0],idle[0]);
    assert.deepEqual(ready.at(-1),idle.at(-1));
    assert.notDeepEqual(ready[2],idle[2]);
});
