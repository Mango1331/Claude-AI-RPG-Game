import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {foldChat} from '../../src/host.js';
import {loadProductContent} from '../helpers.js';
import {portrait} from '../../src/ui/stage/portraits.js';
import {battleArt} from '../../src/ui/stage/combat-art.js';
import {rig} from '../../src/ui/stage/rig.js';
import {poses} from '../../src/ui/stage/rig-motion.js';
import {companions} from '../../src/ui/stage/voyage.js';

const content=await loadProductContent();
const {scenarios}=JSON.parse(gunzipSync(fs.readFileSync(new URL('./fixtures/scenarios.json.gz',import.meta.url))));
function at(key) {
    const chat=scenarios[key].chat;
    return {chat,state:structuredClone(foldChat(chat).state),content};
}
test('Sera · the clerk, Sera and Dann have distinct costumes. The same Sera follows to the gate.',()=>{
    const guild=at('s02_gildenbrett'),gate=at('s09_party');
    const before=structuredClone(gate);
    const actors=guild.state.scene.present.slice(1).map(id=>portrait(guild.state,guild.chat,{id,kind:'npc'},content));
    const sera=actors.find(a=>a.id==='npc.sera');
    assert.equal(actors[0].resident.craft,'ink');
    assert.equal(new Set(actors.map(rig)).size,3);
    const together=companions(gate);
    assert.deepEqual(together.map(a=>a.id).sort(),['npc.npcwiry_adventurer','npc.sera']);
    assert.equal(rig(together.find(a=>a.id===sera.id)),battleArt(sera,{}).html);
    assert.equal(battleArt(sera,{}).jointed,true);
    // Both visits record her bow publicly. The clerk has no such evidence.
    const arms=Object.values(guild.state.facts).find(f=>f.s===sera.id && f.p==='armed');
    assert.deepEqual([arms.o,arms.visibility,arms.until],['bow','public',null]);
    assert.match(rig(sera),/data-weapon="bow" data-armor="cloth"/);
    assert.match(rig(actors[0]),/data-weapon="" data-armor="cloth"/);
    assert.doesNotMatch(rig(sera),/npc\.sera|Sera|NaN|undefined/);
    assert.deepEqual(gate.state,before.state);
    gate.state.party.members[sera.id].mode='wait';
    gate.state.scene.concealed=['npc.npcwiry_adventurer'];
    assert.deepEqual(companions(gate),[]);
    assert.equal(portrait(gate.state,gate.chat,{kind:'npc',id:'npc.npcwiry_adventurer'},content).resident,undefined);
});
test('Street gestures · finite joints, identical entry and exit',()=>{
    for(const action of ['offer','listen','speak','scout','trail','study','ease']){
        const frames=poses('traveller',action,'');
        assert.ok(frames.length>4);
        assert.deepEqual(frames[0],{...frames.at(-1),at:0});
        for(const pose of frames)assert.ok(Object.values(pose).flat().every(Number.isFinite));
    }
});

import {travelCamera} from '../../src/ui/stage/world/navigator.js';
test('All bends in overview, steady centre at a hairpin and coincident points',()=>{
    const track=[[0,0],[0,75],[0,75],[2,-50],[3,0]];
    const camera=travelCamera(track),{dx,dy,scale}=camera(0);
    for(const [x,y] of track)assert.ok(Math.abs(dx+x*scale-120)<=81 && Math.abs(dy+y*scale-74)<=40);
    let prev=camera(0);
    for(let i=1;i<=2000;i++){
        const frame=camera(i/30);
        assert.ok(Object.values(frame).every(Number.isFinite));
        assert.ok(Math.hypot(frame.dx-prev.dx,frame.dy-prev.dy)<10);
        prev=frame;
    }
});
test('Four companions may travel together without rendering concealed or waiting members',()=>{
    const api=at('s09_party'),s=api.state;
    for(const who of ['npc.c','npc.d','npc.e']){
        s.entities[who]={...s.entities['npc.sera'],id:who};
        s.party.members[who]={who,mode:'follow'};
        s.scene.present.push(who);
    }
    s.scene.concealed=['npc.c'];
    assert.equal(companions(api).length,4);
    assert.ok(!companions(api).some(f=>f.id==='npc.c'));
});

test('U36 · Slate Crow uses a winged silhouette from a visible name',async()=>{
    const {rig}=await import('../../src/ui/stage/rig.js');
    assert.match(rig({kind:'monster',label:'Slate Crow A'}),/data-rig="crow".*data-joint="wing"/s);
    const {intention}=await import('../../src/ui/stage/living.js');
    assert.equal(intention({is_user:true,mes:'I look around for a slate crow.'}),'trail');
});
