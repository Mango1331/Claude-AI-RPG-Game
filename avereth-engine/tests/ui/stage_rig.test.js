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

test('Cloth trails the shoulder independently of the grip, with a closed seam and exact landing',async()=>{
    const {poses}=await import('../../src/ui/stage/rig-motion.js');
    const read=(track,at)=>Number(track.frames.find(k=>Math.abs(k.offset-at)<1e-7).transform.match(/rotate\(([-.\d]+)/)[1]);
    const loop=sample('mage','idle');
    let trailing=false;
    for(const pose of poses('mage','idle','staff')){
        const lag=Math.abs(read(loop.scarf,pose.at)-pose.scarf);
        assert.ok(lag<=19.01);
        trailing ||= lag>1;
        const turn=read(loop.hand,pose.at)-pose.hand;
        assert.ok(Math.abs(turn-360*Math.round(turn/360))<.01);
    }
    assert.ok(trailing);
    for(const name of ['cape','scarf','hair','skirt']){
        assert.equal(read(loop[name],0),read(loop[name],1));
        const start=poses('mage','attack','staff')[0];
        const move=sample('mage','attack')[name];
        assert.ok(Math.abs(read(move,0)-start[name])<.01);
        assert.equal(read(move,1),read(move,0));
    }
});

test('Cleave keeps the planted rear ankle fixed through the shoulder drop',()=>{
    const joints=['root','farHip','farKnee'].map(joint=>({dataset:{joint},
        animate:frames=>frames.map(f=>[f.offset,...f.transform.match(/-?[.\d]+/g).map(Number)])}));
    const tracks=playRig({matches:()=>true,dataset:{rig:'warrior',weapon:'sword'},
        querySelectorAll:()=>joints},'cleave',1000,{variant:'falling'});
    function at(frames,t){
        const i=frames.findIndex(([offset])=>offset>=t);
        const a=frames[i-1],b=frames[i],u=(t-a[0])/(b[0]-a[0]);
        return a.slice(1).map((v,n)=>v+(b[n+1]-v)*u);
    }
    const rad=Math.PI/180;
    for(let i=0;i<=100;i++){
        const [[x,y],[hip],[knee]]=tracks.map(track=>at(track,.445+.225*i/100));
        const dx=x+9-42*(Math.sin(hip*rad)+Math.sin((hip+knee)*rad))-131;
        const dy=y+42*(Math.cos(hip*rad)+Math.cos((hip+knee)*rad))-187;
        assert.ok(Math.hypot(dx,dy)<.8);
    }
});
