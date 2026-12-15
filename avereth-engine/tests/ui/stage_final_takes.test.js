import test from 'node:test';
import assert from 'node:assert/strict';
import {loadProductContent} from '../helpers.js';
import {duel} from '../../tools/stage_gallery/duels.mjs';
import {battleScore} from '../../src/ui/stage/combat-timeline.js';
import {gestureVariants} from '../../src/ui/stage/rig-martial.js';
import {recipeFor} from '../../src/ui/stage/combat-recipes.js';

const c=await loadProductContent();
const selected=(result,id)=>battleScore(result).find(b=>b.e.skill===id || b.e.kind===id).recipe;
test('Final takes | approved starters, action and shared families are separate',()=>{
    for(const [id,take] of Object.entries({
        'warrior.cleave':'falling','warrior.deflect':'high','rogue.razor_cut':'cross','rogue.piercing_thrust':'low'
    })){
        const {result}=duel(c,id);
        const recipe=selected(result,id);
        assert.equal(recipe.variant,take,id);
        assert.ok(Object.hasOwn(gestureVariants[recipe.fx],take));
        const other=recipeFor({kind:'attack',skill:'learned.new',motion:{shape:recipe.fx}});
        assert.equal(other.variant,undefined);
    }
    const step=duel(c,null,{hero:'mage',action:{kind:'sidestep'}});
    assert.equal(selected(step.result,'sidestep').variant,'duck');
    const wave=duel(c,'mage.arcane_wave').result;
    assert.equal(selected(wave,'mage.arcane_wave').parts.wave,'rift');
    assert.equal(recipeFor({kind:'attack',skill:'learned.new',motion:{shape:'wave'}}).parts.wave,'pressure');
    assert.equal(recipeFor({kind:'attack',skill:'weapon.strike'},{weapon:'spear'}).variant,undefined);
});

test('Final takes | only the before-path of this Long Lunge selects spring, including an opening attack',()=>{
    const id='rogue.long_lunge';
    for(const engaged of [true,false]){
        const {result}=duel(c,id,{engaged}),copy=structuredClone(result);
        assert.equal(selected(result,id).variant,engaged?'deep':'spring');
        assert.equal(battleScore(result).filter(b=>b.e.kind==='path').length,engaged?0:1);
        assert.deepEqual(result,copy);
    }
    const {result}=duel(c,id);
    const [path,attack]=result.timeline;
    const take=change=>selected({...result,timeline:[{...path,...change},{...attack,opening:true}]},id).variant;
    assert.equal(take({}),'spring');
    for(const change of [{actor:'other'},{focus:'other'},{to:path.from},{step:'move'},
        {round:2},{slot:'minor'},{when:'after'},{when:'chase'}])assert.equal(take(change),'deep');
});
