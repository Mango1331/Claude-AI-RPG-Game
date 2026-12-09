import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { loadProductContent } from '../helpers.js';
import { foldChat, rec, setRec } from '../../src/host.js';
import { applyEvent } from '../../src/state.js';
import { applyWorld } from './adapted/world.js'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)
import { extractionRequest, runExtraction } from './adapted/runtime.js'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)
import { parseExtraction } from './adapted/extract.js'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)
import { applyWorld as worldLines } from '../../src/v4/world.js';
import { parseExtraction as parseLines, worldVocab } from '../../src/v4/extract.js';
const content = await loadProductContent();
const f = JSON.parse(fs.readFileSync(new URL('./fixtures/run14_world.json', import.meta.url)));
const clone = structuredClone, npc = 'npc.marda', hall = 'loc.ashbridge.guild_hall';
const before = () => foldChat(clone(f.messages), 44).state;
function pending() {
 const chat=clone(f.messages);setRec(chat[44],{...rec(chat[44]),events:[],extraction:{status:'pending'}});return chat;
}
const request = () => extractionRequest(pending(),44,content);
const parse = (answer, req=request()) => parseExtraction(typeof answer==='string'?answer:JSON.stringify(answer),req.vocab,req.ids,req.expectedKeys,{sceneRequired:true,startScene:before().scene.at});
function corrected() {
 const a=JSON.parse(f.answers['58']);a.deltas[3].object={new:a.deltas[2].name};
 for(const d of a.deltas)if(d.seq<7)d.scene=before().scene.at;
 a.deltas[1]={seq:2,type:'enter',who:npc,scene:before().scene.at};
 return a;
}
function scene(present=true) {
 const s=before();s.last.outcome={c:true,auth:{c:true,gos:[]},expected_keys:{}};
 s.scene.present=s.scene.present.filter(id=>id!==npc);if(present)s.scene.present.push(npc);
 return s;
}
const item=(seq,name='gift bread')=>({seq,type:'object.new',name,kind:'item',qty:1,holder:npc});
const move=(seq,name='gift bread')=>({seq,type:'object.move',object:{new:name},to:'pc'});
const call=(s,deltas)=>applyWorld(s,content,{scene:s.scene.at,expected:{},deltas},{msg:44,prose:'Marda hands him the bread.'});
const gifts=r=>Object.values(r.state.objects).filter(o=>o.name==='gift bread'&&o.holder?.entity==='pc');
// Arch-P3/4 (§13.7.1, §13.7.3): strict parser rejection of the object link → the lines are read one by one and the world
// resolves the reference: 58's invented id is no object ('object'), 59's own ref links its object line now, but Marda is
// not with him ('open_p_identity'); either way the hand-over stays open, the bread stays hers, the quest pays 40 once
for(const n of ['58','59'])test(`Run14 original ${n}: the unresolvable hand-over stays open: the bread stays Marda's, the payout books once`,()=>{
 const p=parse(f.answers[n]);assert.equal(p.valid,true,JSON.stringify(p.errors));assert.deepEqual(p.rejected,[]);
 const r=applyWorld(before(),content,p.value,{msg:44,prose:f.messages[44].mes});
 const refused=r.rejected.filter(x=>x.type==='object.move');
 assert.deepEqual(refused.map(x=>x.rule),[n==='58'?'object':'open_p_identity']);
 assert.match(refused[0].why,n==='58'?/unknown object/:/Marda was not with him this turn: the hand-over stays open/);
 assert.deepEqual(Object.values(r.state.objects).filter(o=>o.name==='heel of bread and hard cheese').map(o=>o.holder),[{entity:npc}]);
 assert.equal(r.state.entities.pc.sheet.gold,70);assert.equal(r.events.filter(e=>e.t==='coin.changed'&&e.d.delta===40).length,1);
});
test('Run14: unchanged new-name reference is sufficient for the complete original sequence',()=>{
 const a=corrected(),p=parse(a);assert.equal(p.valid,true,JSON.stringify(p.errors));
 const s=before(),r=applyWorld(s,content,p.value,{msg:44,prose:f.messages[44].mes});
 assert.equal(r.state.scene.at,hall);assert.equal(r.state.entities.pc.sheet.gold,70);
 assert.ok(Object.values(r.state.quests).some(q=>q.status==='completed'));
 assert.equal(Object.values(r.state.objects).filter(o=>o.name==='heel of bread and hard cheese'&&o.holder?.entity==='pc').length,1);
 assert.equal(r.events.filter(e=>e.t==='coin.changed'&&e.d.delta===40).length,1);
});
test('Run14: prefix events cannot silently inherit the final scene in a multi-place reply',()=>{
 const a=corrected();for(const d of a.deltas)delete d.scene;
 const p=parse(a);assert.equal(p.valid,true);assert.deepEqual(p.issues, []);
 const r=applyWorld(before(),content,p.value,{msg:44});assert.equal(gifts(r).length,0);
});
test('Run14: the recorded answer is read in one call, no repair request; the invented link stays open, the payout books once',async()=>{
 // Arch-P3/4 (§13.7.3, §13.7.4): the parser's 'schema' rejection of the invented link → the world leaves that one
 // hand-over open ('object'); one call, no repair request, the payout books once
 const chat=pending(),calls=[];await runExtraction(chat,44,content,async req=>{
  calls.push(req);return calls.length===1?f.answers['58']:JSON.stringify(corrected());
 });
 assert.equal(calls.length,1);
 assert.ok(rec(chat[44]).rejected.some(d => d.type === 'object.move' && d.rule === 'object'));
 assert.equal(rec(chat[44]).extraction.status,'applied');
 const events=rec(chat[44]).events;assert.equal(events.filter(e=>e.t==='coin.changed'&&e.d.delta===40).length,1);
 const again=await runExtraction(chat,44,content,async()=>{throw Error('must not retry an applied reply');});assert.equal(again.changed,false);
});
test('Run14: invented IDs are read but move nothing (the hand-over stays open); a local ref declaration links its line',()=>{
 // Arch-P3/4 (§13.7.1, §13.7.3): parser rejections → the lines are read, the world resolves: an invented id moves nothing
 // (the hand-over stays open, 'object'), with or without a supplied catalog; 59's own ref is the contract's link now
 const bread=r=>Object.values(r.state.objects).filter(o=>o.name==='heel of bread and hard cheese'&&o.holder?.entity==='pc').length;
 for(const n of ['58','59']){const p=parse(f.answers[n]);assert.deepEqual(p.rejected,[]);assert.equal(bread(applyWorld(before(),content,p.value,{msg:44})),0);}
 assert.deepEqual(parse(f.answers['59']).value.deltas.find(d=>d.type==='object.move').object,{new:'heel of bread and hard cheese'});
 const a=corrected();a.deltas[3].object='obj.unknown';
 for(const p of [parse(a),parseExtraction(JSON.stringify(a),request().vocab)]){
  assert.equal(p.value.deltas.find(d=>d.type==='object.move').object,'obj.unknown');
  const r=applyWorld(before(),content,p.value,{msg:44,prose:f.messages[44].mes});
  assert.ok(r.rejected.some(x=>x.type==='object.move'&&x.rule==='object'),'unknown IDs move nothing even without a supplied catalog');
  assert.equal(bread(r),0);assert.equal(r.events.filter(e=>e.t==='coin.changed'&&e.d.delta===40).length,1);
 }
});
test('Run14: an unknown or forward new-name reference transfers nothing',()=>{
 for(const ds of [[move(1)],[move(1),item(2)]])assert.equal(gifts(call(scene(),ds)).length,0);
});
test('Run14: two same-name declarations cannot select the last object by accident',()=>{
 // .282 K2 (E2-A, ENT-379): the same name reported twice at the same giver in one reply is one piece (until .281 two
 // pieces, and the move between them was ambiguous); that one piece is handed over, never a second one
 const r=call(scene(),[item(1),item(2),move(3)]);assert.equal(gifts(r).length,1);
 assert.equal(Object.values(r.state.objects).filter(o=>o.name==='gift bread').length,1);
 // Arch-P3/4 (§13.8 object_identity, §13.7.3): the second line refused 'object_identity' → it names that one piece, nothing
 // refused, one piece made, handed over once
 assert.deepEqual(r.rejected,[]);assert.equal(r.events.filter(e=>e.t==='object.created').length,1);
 assert.equal(r.events.filter(e=>e.t==='object.moved'&&e.d.to?.entity==='pc').length,1);
 // two different things of a giver stay two; a move by an ambiguous name still selects none
 const two=call(scene(),[item(1),item(2,'gift bread loaf'),move(3,'gift')]);assert.equal(gifts(two).length,0);
});
test('Run14: an ordinary present giver can hand over a new or already known item',()=>{
 let r=call(scene(),[item(1),move(2)]);assert.equal(gifts(r).length,1);
 const s=scene();s.objects.known={id:'known',name:'gift bread',qty:1,holder:{entity:npc},kind:'item'};
 r=call(s,[{seq:1,type:'object.move',object:'known',to:'pc'}]);assert.equal(gifts(r).length,1);
});
test('Run14: an absent giver may hold property but cannot hand it to Alaric',()=>{
 const r=call(scene(false),[item(1),move(2)]);assert.equal(gifts(r).length,0);
 assert.ok(Object.values(r.state.objects).some(o=>o.name==='gift bread'&&o.holder?.entity===npc));
 // Arch-P3/4 (§13.7.3, §13.7.5, §13.8 npc_presence): refusal 'npc_presence' → the hand-over stays open with a visible hint
 assert.ok(r.rejected.some(x=>x.rule==='open_p_identity'&&/Marda was not with him this turn: the hand-over stays open/.test(x.why)));
 assert.ok(r.hints.some(h=>h.kind==='open_p_identity'));
});
test('Run14: a person line shows Marda here again and her one bread is his once; not shown here, neither holder nor an existing object hands anything over',()=>{
 // Arch-P3/4 (§13.5, §13.6, §13.7.3, §13.8 npc_continuity): the reply's line showing Marda here was refused, and with it
 // her new and her known bread → presence follows the narration: she is here again, and her one bread (the new line of
 // the same name at the same holder is that piece) is his once, the second move books nothing; not shown here, neither a
 // new thing of hers nor her known one reaches him (the hand-over stays open)
 const s=scene(false);s.objects.known={id:'known',name:'gift bread',qty:1,holder:{entity:npc},kind:'item'};
 const r=call(s,[{seq:1,type:'person.new',ref:npc,name:'Marda',role:'villager',desc:[],present:true},
 item(2),move(3),{seq:4,type:'object.move',object:'known',to:'pc'}]);
 assert.ok(r.state.scene.present.includes(npc));
 assert.deepEqual(gifts(r).map(o=>o.id),['known']);assert.ok(!r.events.some(e=>e.t==='object.created'&&e.d.object.name==='gift bread'));
 assert.equal(r.events.filter(e=>e.t==='object.moved'&&e.d.to?.entity==='pc').length,1);
 assert.ok(r.rejected.some(x=>x.seq===4&&x.rule==='engine_booked'));
 const t=scene(false);t.objects.known={id:'known',name:'gift bread',qty:1,holder:{entity:npc},kind:'item'};
 const q=call(t,[item(2),move(3),{seq:4,type:'object.move',object:'known',to:'pc'}]);
 assert.equal(gifts(q).length,0);assert.deepEqual(q.state.objects.known.holder,{entity:npc});
 assert.ok(!q.events.some(e=>e.t==='object.moved'));
 assert.deepEqual(q.rejected.map(x=>x.rule),['open_p_identity','open_p_identity']);
});
test('Run14: autonomous enter releases holder references and permits the actual gift without player GO',()=>{
 const r=call(scene(false),[{seq:1,type:'enter',who:npc},item(2),move(3)]);assert.equal(gifts(r).length,1);
});
test('Run14: repeated object.move cannot book the same gift twice',()=>{
 const r=call(scene(),[item(1),move(2),move(3)]);assert.equal(gifts(r).length,1);
 assert.equal(r.events.filter(e=>e.t==='object.moved'&&e.d.to?.entity==='pc').length,1);
});
test('Run14: false scene cannot authorize a journey or a gift',()=>{
 // Arch-P3/4 (§13.7.2, §13.7.3, §13.8 scene_context): the envelope's false scene refused Marda's gift → scene field and
 // arrive are gone, the converted answer is her plain gift where both are: he stays, no coin moves, her bread is his once.
 // A false scene still authorizes nothing: in the contract's lines (a place line puts him into the hall, no GO) he stays
 // and the hall clerk's thing stays the clerk's (the hand-over stays open)
 const s=scene();const a={scene:hall,expected:{},deltas:[{seq:1,type:'arrive',at:hall,with:[]},item(2),move(3)]};
 const r=applyWorld(s,content,a,{msg:44});assert.equal(r.state.scene.at,s.scene.at);assert.equal(gifts(r).length,1);
 assert.equal(r.events.filter(e=>e.t==='object.moved'&&e.d.to?.entity==='pc').length,1);
 assert.equal(r.state.entities.pc.sheet.gold,30);
 // ADAPTED MOCK (Arch-P3/4): the false scene in the contract's lines; the giver is the hall's clerk, not with him
 const t=scene(),lines=[{type:'place',ref:hall,name:"Adventurers' Guild hall",known:'here',alaric_here:true},
  {type:'object',ref:'bread',name:'gift bread',kind:'item',qty:1,holder:'npc.clerk_greyhair'},{type:'object_moved',object:'bread',to:'pc'}];
 const p=parseLines(lines.map(x=>JSON.stringify(x)).join('\n'),worldVocab(content.deltaVocab,t),{places:Object.keys(t.places),quests:Object.keys(t.quests),objects:Object.keys(t.objects)},{},{state:t});
 const q=worldLines(clone(t),content,p.value,{msg:44,invalid:p.rejected});
 assert.equal(q.state.scene.at,t.scene.at);assert.ok(!q.events.some(e=>e.t==='scene.moved'));assert.equal(gifts(q).length,0);
 assert.ok(q.rejected.some(x=>x.rule==='open_p_identity'));
 assert.deepEqual(Object.values(q.state.objects).filter(o=>o.name==='gift bread').map(o=>o.holder),[{entity:'npc.clerk_greyhair'}]);
 assert.equal(q.state.entities.pc.sheet.gold,30);
});
test('Run14: event replay/JSON reload and alternate reply do not duplicate payout, loot or identity',()=>{
 const s=before(),r=applyWorld(s,content,corrected(),{msg:44,prose:f.messages[44].mes}),replay=clone(s);
 for(const e of JSON.parse(JSON.stringify(r.events)))applyEvent(replay,e);
 assert.deepEqual(JSON.parse(JSON.stringify(replay)),JSON.parse(JSON.stringify(r.state)));
 const alternate=applyWorld(clone(s),content,corrected(),{msg:44,prose:f.messages[44].mes});
 assert.deepEqual(alternate.state,r.state);assert.equal(Object.values(r.state.objects).filter(o=>/Scale Plate|Turtle Claw/.test(o.name)&&o.holder?.entity==='pc').reduce((n,o)=>n+o.qty,0),7);
});
test('Run14: legacy extraction still accepts its historical unannotated shape',()=>{
 const a=corrected();for(const d of a.deltas)delete d.scene;
 const req=request(),p=parseExtraction(JSON.stringify(a),req.vocab,req.ids,req.expectedKeys);
 assert.equal(p.valid,true,JSON.stringify(p.errors));
 const s=scene(false);s.meta.ruleset=1;assert.equal(gifts(call(s,[item(1),move(2)])).length,1);
});
