import test from 'node:test';
import assert from 'node:assert/strict';
import {rig,rigType,playRig} from '../../src/ui/stage/rig.js';

const publicActor=(species,weapon)=>({kind:'monster',label:'Old Foe',species,weapon});
function take(f,action,recipe={}) {
    const svg=rig(f),traces={};
    const joints=[...svg.matchAll(/data-joint="(.*?)"/g)].map(m=>m[1]);
    assert.equal(new Set(joints).size,joints.length);
    const el={matches:()=>true,dataset:{rig:rigType(f),weapon:f.weapon},querySelectorAll:()=>joints.map(joint=>({
        dataset:{joint},animate:(frames,options)=>traces[joint]={frames,options}
    }))};
    assert.ok(playRig(el,action,1000,recipe).length);
    for(const {frames} of Object.values(traces)) {
        assert.doesNotMatch(JSON.stringify(frames),/undefined|Infinity|null|NaN/);
        let at=-1;
        for(const k of frames)if(k.offset!=null){
            assert.ok(k.offset>at && k.offset<=1,action+' '+k.offset);
            at=k.offset;
        }
    }
    return traces;
}

test('Public species beats role. Explicit gear beats a starter costume and never injects markup.',()=>{
    const scout=publicActor('goblin scout','spear');
    assert.equal(rigType({...scout,role:'Ranger'}),'scout');
    assert.equal(rigType({...scout,species:'',label:'Scout'}),'unknown');
    assert.equal(rigType({...scout,species:'boar',role:'Mage'}),'unknown');
    assert.equal(rigType({kind:'npc',label:'Guild Scholar'}),'traveller');
    assert.match(rig(scout),/data-weapon="spear"/);
    assert.doesNotMatch(rig({...scout,weapon:'"><script>ZZ'}),/script|ZZ|bowstring/);
    const mage={kind:'pc',role:'Mage'};
    assert.match(rig(mage),/data-joint="crystal"/);
    assert.doesNotMatch(rig({...mage,weapon:''}),/data-joint="crystal"/);
    assert.match(rig({...mage,weapon:'bow'}),/data-joint="bowstring"/);
});

test('All starter cues have different joint choreography and align a pose with the booked peak',()=>{
    const poses=[];
    for(const [role,cues] of [
        ['Mage','spark bolt ward flame wave blink focus'],
        ['Rogue','cut razor thrust lunge dodge fan guarded'],
        ['Warrior','slash heavy guard cleave quick charge deflect']
    ])for(const pose of cues.split(' ')){
        const samples=take({kind:'pc',role},'attack',{pose,peak:.41});
        assert.ok(samples.root.frames.some(f=>f.offset===.41),pose);
        poses.push(JSON.stringify(samples));
    }
    assert.equal(new Set(poses).size,21);
});

test('Walking loops join without a rest stop. Bosses keep their own bodies during reactions.',()=>{
    for(const species of ['goblin chief','goblin shaman','armoured skeleton','ghoul lord','crystal beetle queen',
        'goblin scout','mineral slime','spirit','wolf']) {
        const f=publicActor(species,'');
        for(const action of ['walk','run','sneak']){
            const moves=take(f,action,{loop:true});
            for(const {frames,options} of Object.values(moves)){
                assert.equal(options.iterations,Infinity);
                assert.equal(frames[0].transform,frames.at(-1).transform);
            }
        }
        for(const pose of ['attack','hit','guard','death'])take(f,pose);
    }
});
