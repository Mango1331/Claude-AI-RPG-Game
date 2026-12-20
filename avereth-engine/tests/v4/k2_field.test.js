import test from 'node:test';
import assert from 'node:assert/strict';
import {setup} from '../../tools/sim/combat.mjs';
import {loadProductContent} from '../helpers.js';
import {attackAction, damagePreview, initEncounter} from '../../src/combat.js';
import {placeActor} from '../../src/party_line.js';
import {fieldEdge, projectFieldImpact} from '../../src/v4/battlefield.js';
import {applyEvent} from '../../src/state.js';

const c=await loadProductContent();
const spell='mage.flame_lance';
function fight(atlas='vale-09b') {
    const ctx=setup(c,{id:'bank',pc:{level:10,class:'mage',skills:[spell,'mage.arcane_wave']},
        band:'MEDIUM',opponent:{anchor:'goblin_shaman',type:'elite',level:10}},8101);
    const s=ctx.state;
    s.scene.at='bank';
    s.places.bank={id:'bank',atlas};
    s.scene.present=['pc','foe0'];
    ctx.enc=encounter(ctx);
    return ctx;
}
function encounter({state,dice}) {
    return initEncounter(state,c,dice,{actor:'pc',target:'foe0',engage:true},[{id:'foe0'}],'bank',{c:true});
}

test('Stone on the line mitigates in both directions. No crossing or no feature means ordinary damage',()=>{
    for (const [a,b,skill] of [['pc','foe0',spell],['foe0','pc',null]]) {
        const plain=fight('vale-09a'), stone=fight(), across=fight();
        assert.equal(plain.enc.field,undefined);
        placeActor(across.enc,'pc',1);
        const hit=t=>attackAction(t,a,b,skill).strikes[0];
        const full=hit(plain), guarded=hit(stone);
        assert.equal(hit(across).final,full.final);
        assert.ok(guarded.final<full.final);
        assert.equal(guarded.fieldImpact.spent,0);
        assert.equal(guarded.fieldImpact.before,undefined);
        assert.equal(plain.dice.n,stone.dice.n);
    }
});

test('Moving over the gap, an immediate return, and arrival from the other bank',()=>{
    const ctx=fight(), {state:s,enc}=ctx;
    assert.equal(fieldEdge(enc),0.5);
    assert.equal(damagePreview(enc,c,'foe0',s).find(k=>k.skill===spell).cover,'applies');
    placeActor(enc,'pc',1);
    applyEvent(s,{t:'encounter.started',d:{encounter:enc}});
    applyEvent(s,{t:'encounter.ended',d:{}});
    assert.equal(fieldEdge(encounter(ctx)),-0.5);
    s.places.west={id:'west',atlas:'vale-08a'};
    for (const at of ['west','bank']) applyEvent(s,{t:'scene.moved',d:{at,track_history:true,reset_present:true}});
    const fresh=encounter(ctx);
    assert.equal(fresh.field.orientation,-1);
    assert.equal(fieldEdge(fresh),0.5);
    assert.ok(projectFieldImpact(fresh,'foe0','pc',{}));
});
