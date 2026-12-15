import test from 'node:test';
import assert from 'node:assert/strict';
import {loadProductContent} from '../helpers.js';
import {duel} from '../../tools/stage_gallery/duels.mjs';
import {activeWard,survivingWard} from '../../src/ui/stage/combat-aegis.js';
const content=await loadProductContent();

test('The own ward built this round can carry across an absorbed reply and reload',()=>{
    const {api,result}=duel(content,'mage.arcane_ward',{reply:true});
    const {state,receipt}=api;
    const pc=state.encounter.combatants.pc.current;
    assert.equal(activeWard(receipt.before),false);
    assert.equal(activeWard(structuredClone(state)),true);
    assert.equal(result.timeline.find(e=>e.kind==='hit').absorbed,9);
    assert.equal(pc.effects[0].hp,6);
    assert.equal(result.timeline.filter(e=>e.shimmer).length,1);
    assert.equal(survivingWard(result,state),result.timeline[0]);
    assert.equal(JSON.stringify(receipt).includes('shimmer'),false);
    for(const mutate of [s=>s.effects[0].hp=0,s=>s.effects[0].source='other',s=>s.hp=0,s=>s.effects=[]]){
        const copy=structuredClone(state);
        mutate(copy.encounter.combatants.pc.current);
        assert.equal(activeWard(copy),false);
        assert.equal(survivingWard(result,copy),null);
    }
});
test('Do not infer a shield lifetime from a skill name, another encounter or an ambiguous round',()=>{
    const {api:{state},result}=duel(content,'mage.arcane_ward');
    for(const patch of [{phase:'ended'},{encounter:'other'},{timeline:[]},
        {timeline:[{...result.timeline[0],round:1}]},{timeline:[...result.timeline,...result.timeline]}]){
        assert.equal(survivingWard({...result,...patch},state),null);
    }
    assert.equal(activeWard({}),false);
    assert.equal(activeWard({...state,encounter:null}),false);
});
