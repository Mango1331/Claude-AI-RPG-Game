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
    assert.match(rig(sera),/data-weapon="" data-armor="cloth"/);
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
