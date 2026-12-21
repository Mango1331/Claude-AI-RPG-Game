import test from 'node:test';
import assert from 'node:assert/strict';
import {loadProductContent} from '../helpers.js';
import {campaign} from './patch8_lib.js';
import {applyEvent} from '../../src/state.js';
import {validateState} from '../../src/validate.js';
import {chartedTrip} from '../../src/v4/atlas_access.js';
import {arrivalEvents} from '../../src/v4/arrival.js';
import {playerTurnV4,replyTurnV4} from '../../src/v4/turn.js';
import {validateActionSelection} from '../../src/action_input.js';
import {wildChoices} from '../../src/v4/wild_search.js';
import {turnContext} from '../../src/engine.js';

const c=await loadProductContent();
const start=(await campaign(c,{seed:31})).state();
function arrive(name){
    const s=structuredClone(start);
    const trip=chartedTrip(s,c,name);
    trip.events.forEach(e=>applyEvent(s,e));
    arrivalEvents(s,c,{to:trip.id}).forEach(e=>applyEvent(s,e));
    return s;
}

for(const [name,mode] of [['Silt Tongue','voices'],['Needle Choir','hunt'],['Quiet Chase','camp']]){
    test('Free expeditions · '+mode+' from a real Atlas destination',()=>{
        const s=arrive(name);
        const o=wildChoices(s,c).find(x=>x.key.startsWith(mode));
        assert.ok(o,name+JSON.stringify(wildChoices(s,c)));
        const sel={kind:'wild.search',at:s.scene.at,key:o.key,label:o.label,id:'field'};
        const v=validateActionSelection(sel,s,c);
        assert.ok(v.ok);
        for (const patch of [{at:'other'},{key:'loot'},{minutes:1},{label:'boss'}])
            assert.equal(validateActionSelection({...sel,...patch},s,c).ok,false);
        const run=commands=>playerTurnV4(s,c,o.label,{c:true,msg:24,commands});
        const r=run(v.mapped.commands);
        assert.deepEqual(validateState(r.state,c),[]);
        const check=r.events.find(e=>e.t==='check.recorded')?.d;
        assert.ok(check?.expedition,JSON.stringify(r.outcome.resolutions));
        assert.equal(check.stat,null);
        assert.equal(r.state.scene.at,s.scene.at);
        assert.deepEqual(r.state.quests,s.quests);
        assert.deepEqual(r.state.entities.pc.sheet,s.entities.pc.sheet);
        assert.ok(!validateActionSelection(sel,r.state,c).ok);
        assert.equal(r.state.clock.minute-s.clock.minute,parseInt(o.hint));
        const text=turnContext(r.state,c,{input:o.label,outcome:r.outcome}).text;
        assert.ok(text.includes(o.label));
        assert.ok(!text.includes('WILD COUNTRY'));
        const final=replyTurnV4(r.state,c,{expected:{},deltas:[]},{prose:'A rustle in the trees.'});
        assert.deepEqual(validateState(final.state,c),[]);
        assert.equal(final.state.clock.minute,r.state.clock.minute);
        const copy=structuredClone(s);
        for(const e of [...r.events,...final.events])applyEvent(copy,structuredClone(e));
        assert.deepEqual(copy,final.state);
        // Same option through the planner's search vocabulary.
        const prose=run([{seq:1,type:'activity',kind:'search',what:o.label,quote:o.label}]);
        assert.deepEqual(prose.state.scene,r.state.scene);
        assert.equal(prose.state.clock.minute,r.state.clock.minute);
        assert.ok(!run([{seq:1,type:'activity',kind:'search',what:'tracks'}]).events.some(e=>e.d.expedition));
    });
}

test('Deliberate group hunt · extra time, same local species and level range, no scaled or duplicate foes',()=>{
    const s=arrive('Silt Tongue');
    const o=wildChoices(s,c).find(x=>x.key.startsWith('pack.'));
    assert.ok(o);
    const sel={kind:'wild.search',at:s.scene.at,key:o.key,label:o.label,id:'field'};
    const v=validateActionSelection(sel,s,c);
    const r=playerTurnV4(s,c,o.label,{c:true,msg:24,commands:v.mapped.commands});
    const result=r.outcome.search_checks[0];
    const ids=result.result.ids;
    assert.ok(ids.length>=2);
    assert.ok(ids.every(id=>r.state.entities[id].species===result.quarry.species));
    assert.equal(r.state.clock.minute-s.clock.minute,90);
    assert.equal(wildChoices(r.state,c).length,0);
    assert.deepEqual(validateState(r.state,c),[]);
    assert.ok(!validateActionSelection(sel,r.state,c).ok);
    const limited=playerTurnV4(s,c,'I look for five minutes.',{c:true,msg:24,commands:[
        {seq:1,type:'activity',kind:'search',what:o.label,minutes:5,quote:'I look for five minutes.'}
    ]});
    assert.ok(!limited.outcome.search_checks.some(x=>x.expedition));
});
