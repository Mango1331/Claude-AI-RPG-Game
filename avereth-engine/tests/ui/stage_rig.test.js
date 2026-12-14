import test from 'node:test';
import assert from 'node:assert/strict';
import {rig,rigType,playRig} from '../../src/ui/stage/rig.js';

test('Actor drawing reads only a public motif, role or caption, never hidden attributes',()=>{
    assert.equal(rigType({kind:'pc',label:'Alaric',role:'Mage'}),'mage');
    assert.equal(rigType({kind:'monster',label:'Gray Wolf A'}),'wolf');
    assert.equal(rigType({kind:'monster',label:'Restless Skeleton C'}),'skeleton');
    assert.equal(rigType({kind:'monster',label:'Gallery Warden',species:'armoured skeleton'}),'warden');
    assert.equal(rigType({kind:'monster',label:'Gallery Warden'}),'unknown');
    assert.equal(rigType({kind:'monster',label:'Herding dog',species:'dog'}),'unknown');
    assert.equal(rigType({kind:'monster',label:'Old Foe',species:'gray wolf'}),'wolf');
    const disguised={kind:'monster',label:'?',id:'mon.wolf',anchor:'skeleton',sheet:{class:'mage'},traits:'armoured skeleton'};
    assert.equal(rigType(disguised),'unknown');
    assert.equal(rig(disguised),rig({kind:'monster',label:'?'}));
    assert.equal(rigType({kind:'npc',label:'Wolfgang'}),'traveller');
    const bad='"><image onload="bad" href="https://invalid">';
    assert.doesNotMatch(rig({id:bad,kind:bad,role:bad,label:bad,archetype:bad}),/bad|<image|href=|onload|https:|<script/);
});

function sample(type,action) {
    const svg=rig({archetype:type});
    const names=Array.from(svg.matchAll(/data-joint="([^"]+)"/g),m=>m[1]);
    assert.ok(names.length>0);
    assert.equal(names.length,new Set(names).size);
    const el={matches:()=>true,dataset:{rig:type},querySelectorAll:()=>names.map(joint=>({
        dataset:{joint},animate:(frames,options)=>({joint,frames,options})
    }))};
    return Object.fromEntries(playRig(el,action,960).map(a=>[a.joint,a]));
}

test('Every gesture uses finite, synchronized, cancellable joint keyframes. Only a fall holds its last frame.',()=>{
    for(const type of ['mage','warrior','skeleton','warden','wolf','rogue','ranger','traveller','unknown'])
        for(const action of ['idle','walk','run','cast','wave','attack','hit','guard','victory','death']){
            const moves=Object.values(sample(type,action));
            assert.ok(moves.length,type+' '+action);
            for(const {frames,options} of moves) {
                assert.equal(options.duration,960);
                assert.equal(options.iterations,action==='idle'?Infinity:1);
                assert.equal(options.fill,action==='death'?'forwards':'none');
                assert.doesNotMatch(JSON.stringify(frames),/NaN|Infinity|undefined|null/);
                if(action==='idle')assert.equal(frames[0].transform,frames.at(-1).transform);
            }
        }
});

test('A stride alternates knees, a swing rotates hand and elbow, the wolf uses four limbs and a jaw',()=>{
    const run=sample('warrior','run'), wolf=sample('wolf','run');
    assert.notDeepEqual(run.knee.frames,run.farKnee.frames);
    assert.ok(run.foot && run.farFoot && run.cape);
    assert.ok(wolf.knee && wolf.farKnee && wolf.elbow && wolf.farElbow && wolf.tail);
    assert.ok(sample('wolf','attack').jaw);
    assert.equal(sample('warden','death').eyes.frames.at(-1).opacity,0);
    const swing=sample('warden','attack'),spell=sample('mage','cast');
    assert.ok(swing.hand && swing.elbow && spell.hand && spell.elbow);
    assert.notDeepEqual(swing.hand.frames,spell.hand.frames);
    assert.deepEqual(playRig(null,'run',1000),[]);
});
