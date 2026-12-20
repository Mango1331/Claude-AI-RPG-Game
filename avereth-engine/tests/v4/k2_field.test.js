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

import {establishAnchorEvents} from '../../src/v4/anchors.js';
import {placeWagon} from '../../src/v4/field_cargo.js';
import {cargoStatus, fieldProblems} from '../../src/v4/battlefield.js';
import {orderedPhase} from '../../src/combat.js';

function wagon({concealed=false}={}) {
    const ctx=fight('vale-09c'), s=ctx.state, emit=e=>applyEvent(s,e);
    const id='anchor.w.vale.thorn';
    Object.assign(s.entities.foe0,{threat:false,special:id});
    if (concealed) s.scene.concealed=['foe0'];
    establishAnchorEvents(s,{id,kind:'being',place:'bank',owner:{kind:'world'},origin:'content',spec:{name:'Thornjaw'}})
        .events.forEach(emit);
    emit({t:'anchor.bound',d:{id,ref:'foe0',at:'bank',how:'search'}});
    placeWagon(s,id,'foe0',emit);
    ctx.enc=encounter(ctx);
    return ctx;
}
test('A guarded wagon needs the actual visible trail. Neither map lookup nor a repeated visit creates stock',()=>{
    assert.equal(fight('vale-09c').enc.field,undefined);
    assert.equal(wagon({concealed:true}).enc.field,undefined);
    const ctx=wagon(), {state:s,enc}=ctx;
    assert.equal(enc.field.stock,3);
    const shot={kind:'attack',target:'foe0',skill:spell};
    const before=JSON.stringify(s), n=ctx.dice.n;
    assert.ok(orderedPhase(ctx,[shot],{preview:true}).records);
    assert.equal(JSON.stringify(s),before);
    assert.equal(ctx.dice.n,n);
    assert.equal(enc.field.stock,3);
    const [hit]=orderedPhase(ctx,[shot]).records[0].strikes;
    assert.equal(hit.fieldImpact.after,2);
    assert.equal(cargoStatus(s).stock,3);
    const e={t:'encounter.started',d:{encounter:enc}};
    applyEvent(s,e);
    applyEvent(s,{...e,t:'encounter.updated'});
    assert.equal(cargoStatus(s).stock,2);
    placeWagon(s,'anchor.w.vale.thorn','foe0',()=>assert.fail('duplicate shipment'));
    assert.equal(encounter(ctx).field.stock,2);
    assert.deepEqual(fieldProblems(s),[]);
    assert.throws(()=>applyEvent(s,{t:'encounter.updated',d:{encounter:{...enc,field:{...enc.field,stock:3}}}}));
});
test('Last dose absorbs the crossing even with a barrier. Bypassing and full cover never spend it',()=>{
    const ctx=wagon(),{enc,state:s}=ctx;
    enc.field.stock=1;
    const target=enc.combatants.foe0;
    target.current.cover='full';
    assert.ok(attackAction(ctx,'pc','foe0',spell).illegal);
    assert.equal(enc.field.stock,1);
    target.current.cover='none';
    target.current.effects.push({kind:'barrier',hp:1000});
    const hit=attackAction(ctx,'pc','foe0',spell).strikes[0];
    assert.equal(hit.hp_after,hit.hp_before);
    assert.equal(hit.fieldImpact.spent,1);
    assert.equal(enc.field.stock,0);
    assert.equal(attackAction(ctx,'foe0','pc',null).strikes[0].fieldImpact,undefined);
    applyEvent(s,{t:'encounter.started',d:{encounter:enc}});
    assert.equal(cargoStatus(s).phase,'empty');
    assert.equal(encounter(ctx).field.stock,0);
});
