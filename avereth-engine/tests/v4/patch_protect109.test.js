import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {loadProductContent} from '../helpers.js';
import {applyWorld} from './adapted/world.js'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)
import {applyEvent} from '../../src/state.js';
import {applyWorld as worldLines} from '../../src/v4/world.js';
import {parseExtraction,worldVocab} from '../../src/v4/extract.js';
const content=await loadProductContent(), f=JSON.parse(fs.readFileSync(new URL('./fixtures/batch2_trade_people.json',import.meta.url)));
function run(prose,name='the gap in the rocks') {
 const state=structuredClone(f['005_121'].state),at='loc.test_destination';
 state.places[at]={id:at,name,kind:'site',parent:state.scene.location,realm:state.places[state.scene.at]?.realm};
 const r=applyWorld(state,content,{scene:'here',expected:{},deltas:[{seq:1,type:'arrive',at,with:null,forced_by:prose}]},{prose,msg:500});
 const replay=structuredClone(state);for(const e of JSON.parse(JSON.stringify(r.events)))applyEvent(replay,e);assert.deepEqual(replay,r.state);
 return {state,r,at};
}
// Arch-P3/4 (§13.4.3, §13.8): the arrive delta and its forced_by relocation are gone (P3); the converted answer is no line.
// ADAPTED MOCK (Arch-P3/4): the same reply as the line contract reports it – the destination as a place line he is in
// (alaric_here) – read by the one parser; without a way of his it moves him neither
function runLine(prose,name='the gap in the rocks') {
 const state=structuredClone(f['005_121'].state),at='loc.test_destination';
 state.places[at]={id:at,name,kind:'site',parent:state.scene.location,realm:state.places[state.scene.at]?.realm};
 const p=parseExtraction(JSON.stringify({type:'place',ref:at,name,known:'here',alaric_here:true}),worldVocab(content.deltaVocab,state),{places:Object.keys(state.places),quests:[],objects:[]},{},{state});
 return {state,r:worldLines(structuredClone(state),content,p.value,{prose,msg:500,invalid:p.rejected}),at};
}
/** Arch-P3/4 (§13.4.3, §13.8): no change of place without his own step, whatever the story's words; nothing to refuse. */
function stays(text,name) {
 for (const {state,r} of [run(text,name),runLine(text,name)]) {
  assert.equal(r.state.scene.at,state.scene.at);
  assert.ok(!r.events.some(e=>e.t==='scene.moved'));
  assert.ok(!r.rejected.some(x=>x.rule==='no_go'),JSON.stringify(r.rejected));
 }
}
for(const [text,name] of [
 ['Alaric watched guards drag the cart to the gap in the rocks.'],
 ['Alaric helped drag the merchant to the gap in the rocks.'],
 ['Alaric dragged the cart to the gap in the rocks.'],
 ['The guards dragged Alaric to the south gate.','North Gate'],
 ['The guards dragged Alaric to the north tower.','North Gate'],
 ['The guards dragged Alaric to the old mill.','Old Mill Gate'],
// Arch-P3/4 (§13.4.3, §13.8): not moved + no_go refusal → not moved; the arrive is no line, there is nothing to refuse
])test(`protect109 refuses: ${text}`,()=>stays(text,name));
for(const [text,name] of [
 ['The guards dragged Alaric to the north gate.','North Gate'],
 ['Alaric was dragged to the gap in the rocks.'],
 ['He was forcibly carried to the gap in the rocks.'],
 ['He fell into the gap in the rocks.'],
 ['The flood swept him to the gap in the rocks.'],
 ['The guards pushed him down into the gap in the rocks.'],
// Arch-P3/4 (§13.4.3, §13.8): moved by an external cause (forced_by) → forced relocation is removed: no change of place
// without his own step, in the converted answer and in the contract's place line alike
])test(`protect109 no longer moves him (forced relocation removed): ${text}`,()=>stays(text,name));
