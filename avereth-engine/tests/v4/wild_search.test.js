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
        const o=mode==='hunt'?wildChoices(s,c)[0]:{label:'local landmarks',hint:mode==='camp'?'30':'15'};
        assert.ok(o,name+JSON.stringify(wildChoices(s,c)));
        const sel=mode==='hunt'?{kind:'wild.search',at:s.scene.at,key:o.key,label:o.label,id:'field'}:
            {kind:'area.explore',at:s.scene.at,tracks:false,id:'field'};
        const v=validateActionSelection(sel,s,c);
        assert.ok(v.ok);
        if(mode==='hunt') for (const patch of [{at:'other'},{key:'loot'},{minutes:1},{label:'boss'}])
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
        if(mode==='hunt') assert.ok(!validateActionSelection(sel,r.state,c).ok);
        else assert.equal(r.events.filter(e=>e.t==='encounter.started').length,0);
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

test('U42 · only species are selectable and one draw survives replay',()=>{
    const s=arrive('Silt Tongue');
    const choices=wildChoices(s,c),o=choices[0];
    assert.ok(choices.every(x=>x.key.startsWith('hunt.') && !/Lv |possible/.test(x.hint)));
    for(const key of ['camp','voices','ruin','pack.1']) assert.ok(!validateActionSelection({
        kind:'wild.search',id:'s',at:s.scene.at,key,label:o.label},s,c).ok);
    assert.ok(o);
    const sel={kind:'wild.search',at:s.scene.at,key:o.key,label:o.label,id:'field'};
    const v=validateActionSelection(sel,s,c);
    const r=playerTurnV4(s,c,o.label,{c:true,msg:24,commands:v.mapped.commands});
    const result=r.outcome.search_checks[0];
    const ids=result.result.ids;
    assert.ok(ids.length>=1);
    const replay=playerTurnV4(JSON.parse(JSON.stringify(s)),c,o.label,{c:true,msg:24,commands:v.mapped.commands});
    assert.deepEqual(replay.events,r.events);
    assert.ok(ids.every(id=>r.state.entities[id].species===result.quarry.species));
    assert.equal(r.state.clock.minute-s.clock.minute,45);
    assert.equal(wildChoices(r.state,c).length,0);
    assert.deepEqual(validateState(r.state,c),[]);
    assert.ok(!validateActionSelection(sel,r.state,c).ok);
    const limited=playerTurnV4(s,c,'I look for five minutes.',{c:true,msg:24,commands:[
        {seq:1,type:'activity',kind:'search',what:o.label,minutes:5,quote:'I look for five minutes.'}
    ]});
    assert.ok(!limited.outcome.search_checks.some(x=>x.expedition));
});

test('U42 · continuing in the open books one local span, a step does not',()=>{
    const s=arrive('Quiet Chase'),input='I keep going through the trees.';
    function move(state,relation){
        return playerTurnV4(state,c,input,{c:true,msg:24,commands:[{seq:1,type:'go',to:{scene:'through the trees'},relation,quote:input}]});
    }
    const step=move(s,'approach');
    assert.equal(step.state.clock.minute,s.clock.minute);
    const first=move(s,'continue');
    assert.equal(first.outcome.search_checks[0].expedition.kind,'camp');
    assert.equal(first.state.scene.at,s.scene.at);
    assert.ok(!first.state.encounter);
    const again=move(JSON.parse(JSON.stringify(first.state)),'continue');
    assert.equal(Object.values(again.state.places).filter(p=>p.wildCamp).length,1);
    assert.deepEqual(validateState(again.state,c),[]);
});

test('U42 · following a regional sign realizes that mark once',async()=>{
    const s=arrive('Quiet Chase'),at=s.scene.at;
    const {rangeAt}=await import('../../src/v4/ranges.js');
    const {marksOf}=await import('../../src/v4/movement.js');
    const id='thread.t1.1',text=rangeAt(s,c).camp.sign;
    const stamp={turn:s.turn,minute:s.clock.minute};
    s.threads[id]={id,kind:'sign',status:'open',text,at,recall_at:at,since:stamp,updated:stamp,source:{kind:'narration',msg:20}};
    const quote='I follow that trail.';
    const r=playerTurnV4(s,c,quote,{c:true,msg:24,commands:[{seq:1,type:'go',to:null,relation:'reach',mark:id,quote}]});
    assert.equal(r.state.scene.at,at);
    assert.ok(Object.values(r.state.places).some(p=>p.wildCamp && p.realizes===id));
    assert.ok(!marksOf(r.state,c).some(t=>t.id===id));
    assert.deepEqual(validateState(r.state,c),[]);
});

test('U42 live · long concealed crossing keeps the observer check and its own time',()=>{
    const s=arrive('Tumbled Grey');
    const quote='I keep going deeper, giving the crawler a wide berth.';
    const step={seq:1,type:'go',to:{scene:'along the slope'},relation:'continue',quote,manner:{kind:'stealth',scope:'action'}};
    const run=relation=>playerTurnV4(s,c,quote,{c:true,msg:24,commands:[{...step,relation}]});
    const r=run('continue');
    assert.equal(r.state.clock.minute-s.clock.minute,20);
    assert.ok(r.outcome.auth.sneak);
    assert.ok(!r.events.some(e=>e.t==='place.created'));
    assert.equal(run('approach').state.clock.minute,s.clock.minute);
    assert.deepEqual(validateState(r.state,c),[]);
});
