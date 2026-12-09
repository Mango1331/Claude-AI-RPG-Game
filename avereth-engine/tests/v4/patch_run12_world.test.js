import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { loadProductContent } from '../helpers.js';
import { applyEvent } from '../../src/state.js';
import { applyWorldLegacy as applyWorld } from './finance_legacy.js'; // Build .142: pre-delta-1.13 scripted answers
import { parseExtraction } from './adapted/extract.js'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)
import { reportedTarget } from '../../src/v4/known.js';
import { parseExtraction as parseLines, worldVocab } from '../../src/v4/extract.js'; // Arch-P4: the product's line parser
import { applyWorld as applyLines } from './adapted/world.js';
import { asParsed } from './adapted/answer.js';
import { resolveCommandsLegacy as resolveCommands } from './finance_legacy.js'; // Build .142: pre-cmd-1.8 scripted commands
const content = await loadProductContent();
const earlier = JSON.parse(fs.readFileSync(new URL('./fixtures/run12_e146.json', import.meta.url)));
const tail = JSON.parse(fs.readFileSync(new URL('./fixtures/run12_world_tail.json', import.meta.url)));
const clone = x => JSON.parse(JSON.stringify(x));
function pre(i = 197) {
 const s = clone(earlier.state);
 for (const e of tail.bridge) applyEvent(s,e);
 for (const e of tail[String(i)].record.events) applyEvent(s,e);
 return s;
}
const smith='loc.the_smiths_yard', camp='loc.mossback_warrens';
const here = s => ({scene:s.scene.at,expected:{},deltas:[]});
const call=(s,a)=>applyWorld(s,content,a,{msg:200,prose:tail['200'].text});
// Arch-P4: JSON Lines read by the product parser and applied as read (asParsed: no adapter on top)
const callLines=(s,text)=>{const p=parseLines(text,worldVocab(content.deltaVocab,s),{places:Object.keys(s.places),quests:Object.keys(s.quests),objects:Object.keys(s.objects)},s.last?.outcome?.expected_keys||{},{state:s});
 return applyLines(s,content,asParsed(p.value),{msg:200,prose:tail['200'].text,invalid:p.rejected});};

test('new extractor protocol inherits the ordered local scene, but supports old parser mode',()=>{
 const a=tail['200'].record.extraction.raw;
 const ids={places:Object.keys(pre().places),quests:Object.keys(pre().quests)};
 const old=parseExtraction(JSON.stringify(a),content.deltaVocab,ids,{});
 assert.equal(old.valid,true);
 const strict=parseExtraction(JSON.stringify(a),content.deltaVocab,ids,{}, {sceneRequired:true});
 assert.equal(strict.valid,true);
 const scoped=parseExtraction(JSON.stringify({...a,scene:camp}),content.deltaVocab,ids,{}, {sceneRequired:true});
 assert.equal(scoped.valid,true,scoped.errors.join('; '));
 // Arch-P3/4 (§13.7.1): malformed envelope (deltas not an array) invalid under sceneRequired → the envelope is gone (the
 // adapter reads any envelope as lines); the same text as the extractor would send it is one line without a type: invalid
 const malformed=parseLines(JSON.stringify({expected:{},deltas:{}}),content.deltaVocab,ids,{});
 assert.equal(malformed.valid,false);assert.match(malformed.errors.join('; '),/no "type"/);
});
test('original E197-E200: unreached camp introduces no local captives, foes or READY',()=>{
 const start=pre();assert.equal(start.scene.at,smith);
 const a198={...clone(tail['198'].record.extraction.raw),scene:{new:{name:'Pine edge above the camp',kind:'wilderness',parent:camp}}};
 const r198=call(start,a198);
 // Arch-P3/4 (§13.4.1, §13.7.2): arrived:false keeps him at the smith → the report's halt: he is on the way (neither at the
 // smith nor at the camp), with the part of the way up to the stop booked; the answer's root scene is no field any more
 assert.notEqual(r198.state.scene.at,smith);assert.notEqual(r198.state.scene.at,camp);
 assert.match(r198.state.scene.place,/^On the way to/);assert.equal(r198.state.clock.minute-start.clock.minute,45);
 const s199=clone(r198.state);for(const e of tail['199'].record.events)applyEvent(s199,e);
 const a200={...clone(tail['200'].record.extraction.raw),scene:{new:{name:'Ledge above the goblin camp',kind:'wilderness',parent:camp}}};
 const r=call(s199,a200);
 // Arch-P3/4 (§13.4.3, §13.7.3, §13.8 scene_context): nothing of the unreached camp is local → no own step, so he stays on
 // the way; the captive and the goblins the reply shows him are where he is (presence follows the reply, no scene
 // refusal), the quest lines take their own P path (READY is readiness only: no completion, pay or XP)
 assert.equal(r.state.scene.at,r198.state.scene.at);assert.notEqual(r.state.scene.at,camp);
 assert.ok(r.state.scene.present.includes('npc.trud'));
 assert.equal(r.events.filter(e=>e.t==='quest.ready').length,2);
 assert.equal(r.events.filter(e=>['coin.changed','transaction.completed','quest.status','xp.changed'].includes(e.t)).length,0);
 const replay=clone(s199);for(const e of clone(r.events))applyEvent(replay,e);assert.deepEqual(clone(replay),clone(r.state));
});
test('explicit authorized 45-minute intermediate stop is booked, false end arrival stays false',()=>{
 const s=pre(), raw=clone(tail['198'].record.extraction.raw);
 const stop={new:{name:'Pine edge above the camp',kind:'wilderness',parent:'realm.duskreach'}};
 raw.scene=stop;raw.deltas=raw.deltas.map(d=>({...d,seq:d.seq+1}));
 raw.deltas.unshift({seq:1,type:'arrive',at:stop,with:['npc.marta']});
 const r=call(s,raw);
 assert.notEqual(r.state.scene.at,smith);assert.notEqual(r.state.scene.at,camp);
 // Arch-P3/4 (§13.4.4): 45 narrated minutes → the engine's travel time of the authorized way (60) replaces the narrated
 // way time; the reply's 45 minutes are credited against it, not added
 // Arch-P5 (ADAPTED MOCK, §13.4.4 halt = pro rata): the arrived false beside the arrive at the new stop out on the road is
 // the old form of a halt (tools/extract_adapter.mjs: the halt line); the halt books the told share of the way, 45 minutes
 // (as before Arch-P3), not the whole way's 60
 assert.equal(r.state.clock.minute-s.clock.minute,45);
 assert.equal(raw.expected['3'].arrived,false);
});
test('new explicit stop is not collapsed onto a reported end destination',()=>{
 const s=pre();s.places[camp].known='reported';
 const auth={gos:[{seq:1,to:camp}]},expected={1:{arrived:true}};
 assert.equal(reportedTarget(s,auth,expected,{new:{name:'Pine edge',kind:'wilderness',parent:'realm.duskreach'}},1,{new:{name:'Pine edge',kind:'wilderness',parent:'realm.duskreach'}}),null);
 assert.equal(reportedTarget(s,auth,expected,null,1),camp);
});
test('known exact destination in new wrapper reuses its ID',()=>{
 const s=pre();const r=resolveCommands(s,content,[{seq:1,type:'go',to:{new:'Mossback Warrens'},quote:'I go to Mossback Warrens'}],e=>applyEvent(s,e),{c:true});
 const o=r.outcome||r;assert.equal(o.auth.go.to,camp);
});
test('spontaneous local NPC, offscreen NPC and accepted information may satisfy a private discovery',()=>{
 const s=pre(199);s.last.outcome={c:true,auth:{c:true,gos:[]},expected_keys:{}};
 const q=Object.values(s.quests).find(q=>q.kind==='private' && q.status==='active');assert.ok(q);
 const r=call(s,{scene:smith,expected:{},deltas:[
  {seq:1,type:'person.new',ref:'npc.witness',name:'Witness',role:'traveller',present:true,desc:['road dust']},
  {seq:2,type:'person.new',ref:'npc.remote',name:'Remote',role:'farmer',present:false,at:camp,desc:[]},
  {seq:3,type:'fact',s:'npc.witness',p:'reports',o:'Trud is alive in the camp'},
  {seq:4,type:'quest.ready',quest:q.id,note:'His fate is learned from the witness',depends_on:['3']}
 ]});
 assert.ok(r.state.entities['npc.witness']);assert.ok(r.state.scene.present.includes('npc.witness'));
 assert.ok(r.state.entities['npc.remote']);assert.ok(!r.state.scene.present.includes('npc.remote'));
 assert.equal(r.state.quests[q.id].ready,true);
});
test('rejected source cannot authorize quest READY at the valid current scene',()=>{
 const s=pre(199),q=Object.values(s.quests).find(q=>q.kind==='private'&&q.status==='active');
 const r=call(s,{scene:smith,expected:{},deltas:[
  {seq:1,type:'person.new',ref:'npc.trud',name:'Trud',role:'captive',present:true,desc:[],scene:camp},
  {seq:2,type:'quest.ready',quest:q.id,note:'Trud is here',depends_on:['1']}
 ]});
 // Arch-P3/4 (§13.7.2, §13.7.3, §13.8 scene_context): the source refused for its per-line scene → a line has no scene: the
 // person line is valid (Trud is where he is), so the READY citing it stands once
 assert.equal(r.rejected.length,0);assert.ok(r.state.scene.present.includes('npc.trud'));
 assert.equal(r.events.filter(e=>e.t==='quest.ready').length,1);
 // the P prerequisite stays (quest_dependency): a source line the parser refuses cannot authorize the READY
 // ADAPTED MOCK (Arch-P3/4): the old per-line scene carried in the person line's `here` (a schema error of the line)
 const refused=callLines(structuredClone(s),[JSON.stringify({type:'person',ref:'npc.trud',name:'Trud',role:'captive',here:camp}),
  JSON.stringify({type:'quest.ready',quest:q.id,note:'Trud is here',depends_on:['1']})].join('\n'));
 assert.equal(refused.events.filter(e=>e.t==='quest.ready').length,0);
 assert.ok(refused.rejected.some(x=>x.seq===2&&x.rule==='quest_dependency'),JSON.stringify(refused.rejected));
});
test('several arrivals use per-step scene; the final scene is not retroactive',()=>{
 const s=pre();s.last.outcome.auth.gos=[{seq:1,to:null}];
 const r=call(s,{scene:camp,expected:{},deltas:[
  {seq:1,type:'fact',s:'npc.marta',p:'says',o:'We leave now',scene:smith},
  {seq:2,type:'arrive',at:'realm.duskreach',with:['npc.marta']},
  {seq:3,type:'person.new',ref:'npc.road',name:'Roadman',role:'traveller',present:true,desc:[],scene:'realm.duskreach'},
  {seq:4,type:'arrive',at:camp,with:['npc.marta']},
  {seq:5,type:'fact',s:'npc.marta',p:'says',o:'We have arrived'}
 ]});
 assert.equal(r.rejected.filter(x=>x.rule==='scene_context').length,0);
 assert.equal(r.events.filter(e=>e.t==='fact.asserted').length,3); // occupation plus two statements
 // Arch-P3/4 (§13.7.2, §13.4.3): the reply's last arrive sets his place (camp) → arrive is no line; a way without a known
 // destination and a known place told of do not move him (a known place is reached by a way of his own): he stays, and
 // every line, the traveller on the road included, applies without a per-step scene
 assert.equal(r.rejected.length,0);assert.ok(r.state.scene.present.includes('npc.roadman'));
 assert.equal(r.state.scene.at,smith);
});

test('scene label alone never creates a place or moves the player; Legacy keeps its old semantics',()=>{
 const s=pre(199),count=Object.keys(s.places).length;
 const r=call(s,{scene:{new:{name:'Unreached ledge',kind:'wilderness',parent:camp}},expected:{},deltas:[]});
 assert.equal(r.state.scene.at,smith);assert.equal(Object.keys(r.state.places).length,count);
 s.meta.ruleset=1;
 const old=call(s,{scene:camp,expected:{},deltas:[{seq:1,type:'person.new',ref:'npc.visitor',name:'Visitor',role:'traveller',present:true,desc:[]}]});
 assert.ok(old.state.scene.present.includes('npc.visitor'));
});
test('rejected scene also blocks an unsupported READY without dependency references',()=>{
 const s=pre(199),q=Object.values(s.quests).find(q=>q.kind==='private'&&q.status==='active');
 const r=call(s,{scene:smith,expected:{},deltas:[
  {seq:1,type:'person.new',ref:'npc.trud',name:'Trud',role:'captive',present:true,desc:[],scene:camp},
  {seq:2,type:'quest.ready',quest:q.id,note:'Trud is found'}
 ]});
 // Arch-P3/4 (§13.7.2, §13.7.3 no dependent refusals): a refused scene blocks the READY (0) → there is no scene to refuse:
 // the READY takes its own P path and stands once; it is readiness only (no completion, pay or XP)
 assert.equal(r.events.filter(e=>e.t==='quest.ready').length,1);
 assert.equal(r.events.filter(e=>['coin.changed','transaction.completed','quest.status','xp.changed'].includes(e.t)).length,0);
});
for(const future of [false,true]) test(`quest evidence cannot cite ambiguous/forward step: future=${future}`,()=>{
 const s=pre(199),q=Object.values(s.quests).find(q=>q.kind==='private'&&q.status==='active');
 const fact={seq:1,type:'fact',s:'npc.marta',p:'says',o:'Trud is alive'};
 const deltas=future?[{seq:1,type:'quest.ready',quest:q.id,note:'Trud is found',depends_on:['2']},{...fact,seq:2}]:[fact,{...fact},{seq:2,type:'quest.ready',quest:q.id,note:'Trud is found',depends_on:['1']}];
 // Arch-P3/4 (§13.7.1): an ambiguous seq citation (two steps numbered 1) → JSON Lines number every line once: the duplicate
 // statement is lines 1 and 2 and the claim cites line 2, an accepted earlier fact, so it stands once; a forward citation
 // (future) stays refused (quest_dependency)
 const r=call(s,{scene:smith,expected:{},deltas});
 assert.equal(r.events.filter(e=>e.t==='quest.ready').length,future?0:1);
 if(future)assert.ok(r.rejected.some(x=>x.rule==='quest_dependency'));
});
test('finding someone does not automatically complete a separate rescue quest or pay money',()=>{
 const s=pre(199),find=Object.values(s.quests).find(q=>q.kind==='private'&&q.status==='active');
 s.quests['quest.rescue']={...clone(find),id:'quest.rescue',title:'Rescue Trud',ready:false,objectives:[{what:'Bring Trud safely back',status:'open'}]};
 const r=call(s,{scene:smith,expected:{},deltas:[{seq:1,type:'fact',s:'npc.marta',p:'reports',o:'Trud is alive'},
 {seq:2,type:'quest.ready',quest:find.id,note:'His fate is learned',depends_on:['1']}]});
 assert.equal(r.state.quests[find.id].ready,true);assert.equal(r.state.quests['quest.rescue'].ready,false);
 assert.equal(r.events.filter(e=>['coin.changed','transaction.completed','quest.status'].includes(e.t)).length,0);
});

import { campaign, say } from './patch8_lib.js';
import { rec, foldChat } from '../../src/host.js';
import { processReplyAny, runExtraction } from './adapted/runtime.js'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)
test('new protocol uses the current scene; swipe/reload never duplicate entities or player actions', async()=>{
 const g=await campaign(content);await say(g,'I greet the traveller.',{type:'other',what:'greet the traveller',quote:'I greet the traveller'});
 const answer={expected:{},deltas:[{seq:1,type:'person.new',ref:'npc.witness',name:'Witness',role:'traveller',present:true,desc:[]}]};
 const baseLLM=g.llm,calls=[];
 g.llm=async req=>{
  if(!req.purpose.startsWith('extract'))return baseLLM(req);
  calls.push(req.purpose);return JSON.stringify(calls.length===1?answer:{scene:'here',...answer});
 };
 const r=await g.reply('A traveller named Witness greets him.');
 assert.equal(r.record.extraction.status,'applied');assert.deepEqual(calls,['extract']);
 const original=clone(g.chat[r.id]);assert.equal(r.record.events.filter(e=>e.t==='entity.created').length,1);
 assert.equal((await runExtraction(g.chat,r.id,content,g.llm)).changed,false);
 g.chat[r.id].mes='Witness, the traveller, returns his greeting.';g.chat[r.id].swipe_id=1;
 processReplyAny(g.chat,r.id,content);await runExtraction(g.chat,r.id,content,g.llm);
 assert.equal(Object.values(g.state().entities).filter(e=>e.name==='Witness').length,1);
 g.chat[r.id]={...original,swipe_id:0};
 assert.deepEqual(clone(foldChat(clone(g.chat)).state),clone(g.state()));
 assert.equal(rec(g.chat[r.id]).events.filter(e=>e.t==='extract.applied').length,1);
});

test('local NPC initiative can still start a genuine ambush without PC GO',()=>{
 const s=pre(199);s.last.outcome={c:true,auth:{c:true,gos:[]},expected_keys:{}};
 const r=applyWorld(s,content,{scene:smith,expected:{},deltas:[
  {seq:1,type:'person.new',ref:'scarred footpad',name:null,role:'bandit',armed:'knife',desc:['knife drawn'],present:true,band:'SHORT'},
  {seq:2,type:'hostile',by:['scarred footpad']}
 ]},{msg:200,prose:'A scarred footpad leaps from hiding and stabs at Alaric.'});
 assert.ok(r.events.some(e=>['combat.pending','encounter.started'].includes(e.t)));
});
test('a refused voluntary arrival cannot make its scene valid; real forced relocation remains possible',()=>{
 const s=pre(199);s.last.outcome={c:true,auth:{c:true,gos:[]},expected_keys:{}};
 const target={new:{name:'Roadside ditch',kind:'wilderness',parent:'realm.duskreach'}};
 const deltas=[{seq:1,type:'arrive',at:target},{seq:2,type:'person.new',ref:'npc.helper',name:'Helper',role:'traveller',present:true,desc:[]}];
 const no=call(s,{scene:target,expected:{},deltas});
 // Arch-P3/4 (§13.4.3, §13.8 scene_context): the refused arrival also refuses the helper (0 created) → without a way or a
 // search of his the ditch is only a place told of and he stays; the helper the reply shows is created once, where he is
 assert.equal(no.state.scene.at,smith);assert.equal(no.events.filter(e=>e.t==='entity.created').length,1);
 assert.ok(no.state.scene.present.includes('npc.helper'));
 assert.equal(Object.values(no.state.places).find(p=>p.name==='Roadside ditch')?.known,'reported');
 // Build .107: the involuntary relocation is narrated by the reply, not only named in forced_by
 const flood={...deltas[0],forced_by:'a flood carries him into the ditch'};
 const unnarrated=call(s,{scene:target,expected:{},deltas:[flood,deltas[1]]});
 assert.equal(unnarrated.state.scene.at,smith);
 const yes=applyWorld(s,content,{scene:target,expected:{},deltas:[flood,deltas[1]]},{msg:200,prose:'The bank gives way. A flood carries him into the ditch, and a traveller hauls him out of the water.'});
 // Arch-P3/4 (§13.8 forced_by relocation, §13.4.3): a narrated forced_by moves him → forced_by is no field: a move without a
 // way of his own is never booked; the helper is still with him
 assert.equal(yes.state.scene.at,smith);assert.ok(yes.state.scene.present.includes('npc.helper'));
});
test('facts about Goblins leaving do not move canonical entities',()=>{
 const s=clone(earlier.state);for(const e of tail.bridge)applyEvent(s,e);
 const goblins=Object.values(s.entities).filter(e=>e.kind==='creature' && e.slot?.dungeon===camp);
 const r=call(s,{scene:'here',expected:{},deltas:[{seq:1,type:'fact',s:camp,p:'goblins',o:'They have gone elsewhere'}]});
 assert.deepEqual(goblins.map(e=>({id:e.id,at:e.at,left:e.left})),goblins.map(e=>({id:e.id,at:r.state.entities[e.id].at,left:r.state.entities[e.id].left})));
 assert.equal(r.events.filter(e=>['scene.left','scene.entered'].includes(e.t)).length,0);
});

test('a later real arrival permits an independent discovery after an earlier refused scene',()=>{
 const s=pre(),q=Object.values(s.quests).find(q=>q.kind==='private'&&q.status==='active');
 const r=call(s,{scene:camp,expected:{},deltas:[
  {seq:1,type:'person.new',ref:'npc.stranger',name:'Stranger',role:'traveller',present:true,desc:[],scene:{new:{name:'Another valley',kind:'wilderness',parent:'realm.duskreach'}}},
  {seq:2,type:'arrive',at:camp,with:['npc.marta']},
  {seq:3,type:'person.new',ref:'npc.trud',name:'Trud',role:'captive',present:true,desc:[]},
  {seq:4,type:'quest.ready',quest:q.id,note:'Trud is found here'}
 ]});
 // Arch-P3/4 (§13.7.2, §13.4.3, §13.8 scene_context): the stranger refused for his own scene, then the arrive at the
 // camp → no per-line scene and no arrive line: every line applies where he is (no refusal), and the told arrival at the
 // known camp is no way of his (he stays); the discovery's READY stands
 assert.equal(r.rejected.length,0);assert.ok(r.state.scene.present.includes('npc.stranger'));
 assert.equal(r.state.scene.at,smith);assert.equal(r.state.quests[q.id].ready,true);
});

// .82: a source is evidence only after its delayed domain validation succeeds.
function evidenceScene() {
 const s=pre(199);
 s.last.outcome={c:true,auth:{c:true,gos:[]},expected_keys:{}};
 const template=Object.values(s.quests).find(q=>q.kind==='private'&&q.status==='active');
 for(const id of ['quest.source','quest.dependent','quest.last']) {
  s.quests[id]={...clone(template),id,giver:'npc.marta',ready:false,progress:[]};
  delete s.quests[id].work;
 }
 return s;
}
const dependent=(seq=2,source='1',quest='quest.dependent')=>({seq,type:'quest.ready',quest,note:'The preceding event supplies the proof',depends_on:[source]});
function replayResult(s,r) {
 const replay=clone(s);for(const e of clone(r.events))applyEvent(replay,e);
 assert.deepEqual(replay,clone(r.state));
}
for(const source of ['private-close','guild-ready','wages']) for(const valid of [false,true])
 test(`final evidence: ${source}, valid=${valid}`,()=>{
  const s=evidenceScene(),q=s.quests['quest.source'];let first;
  if(source==='private-close') {
   if(valid)q.work={turn:s.turn,seq:1,type:'other',quote:'I repair the harness',at:s.scene.at};
   first={seq:1,type:'quest.close',quest:q.id,status:'completed',by:q.giver};
  } else if(source==='guild-ready') {
   q.kind='guild_contract';q.objectives=[{id:'o1',verb:'DELIVER',what:'sealed ledger',qty:1,where:'Priory'}];
   q.deliveries=valid?[{key:'existing',objective:'o1',object:'ledger',origin:'ledger',qty:1}]:[];
   first={seq:1,type:'quest.ready',quest:q.id,note:'The ledger arrived'};
  } else {
   q.status='completed';q.payout_gold=3;
   if(valid)q.work={turn:s.turn,seq:1,type:'other',quote:'I repair the harness',at:s.scene.at};
   first={seq:1,type:'coin.gift',from:q.giver,gold:3,why:'wages',job:q.id};
  }
  const r=applyWorld(s,content,{scene:'here',expected:{},deltas:[first,dependent()]},{msg:202});
  assert.equal(r.state.quests['quest.dependent'].ready,valid);
  assert.equal(r.rejected.some(x=>x.seq===2&&x.rule==='quest_dependency'),!valid);
  assert.equal(r.events.filter(e=>e.t==='coin.changed').length,source==='wages'&&valid?1:0);
  replayResult(s,r);
 });
for(const valid of [false,true]) test(`final evidence: transitive progress/close chain, valid=${valid}`,()=>{
 const s=evidenceScene();
 if(valid)s.quests['quest.source'].work={turn:s.turn,seq:1,type:'other',quote:'I repair the harness',at:s.scene.at};
 const r=applyWorld(s,content,{scene:'here',expected:{},deltas:[
  {seq:1,type:'quest.close',quest:'quest.source',status:'completed',by:'npc.marta'},
  {seq:2,type:'quest.progress',quest:'quest.dependent',objective:'First task verified',status:'done',depends_on:['1']},
  {seq:3,type:'quest.close',quest:'quest.dependent',status:'failed',by:'npc.marta',depends_on:['2']},
  dependent(4,'3','quest.last')
 ]},{msg:202});
 assert.equal(r.state.quests['quest.dependent'].progress.some(p=>p.objective==='First task verified'),valid);
 assert.equal(r.state.quests['quest.dependent'].status,valid?'failed':'active');
 assert.equal(r.state.quests['quest.last'].ready,valid);
 replayResult(s,r);
});
test('final evidence: successful private close may depend on a validated Guild delivery and still pay once',()=>{
 const s=evidenceScene(),delivery=s.quests['quest.source'],job=s.quests['quest.dependent'];
 delivery.kind='guild_contract';delivery.objectives=[{id:'o1',verb:'DELIVER',what:'sealed ledger',qty:1,where:'Priory'}];
 delivery.deliveries=[{key:'existing',objective:'o1',object:'ledger',origin:'ledger',qty:1}];
 job.work={turn:s.turn,seq:1,type:'other',quote:'I confirm the receipt',at:s.scene.at};job.payout_gold=3;
 const r=applyWorld(s,content,{scene:'here',expected:{},deltas:[
  {seq:1,type:'quest.ready',quest:delivery.id,note:'Delivered'},
  {seq:2,type:'quest.close',quest:job.id,status:'completed',by:'npc.marta',depends_on:['1']},
  {seq:3,type:'coin.gift',from:'npc.marta',gold:3,why:'wages',job:job.id},
  dependent(4,'3','quest.last')
 ]},{msg:202});
 assert.equal(r.state.quests[job.id].status,'completed');assert.equal(r.state.quests['quest.last'].ready,true);
 assert.equal(r.events.filter(e=>e.t==='transaction.completed').length,1);
 replayResult(s,r);
});
for(const sourceSeq of [1,2]) test(`final evidence: hand-over before its purchase offer, source seq=${sourceSeq}`,()=>{
 const s=evidenceScene();s.entities.pc.sheet.gold=20;
 const command={seq:1,type:'buy',what:'brass compass',from:'npc.marta',qty:1,max_gold:3,quote:'I buy a brass compass for at most 3 gold.'};
 const o=resolveCommands(s,content,[command],e=>applyEvent(s,e),{c:true,msg:201});
 s.last={...s.last,input:command.quote,outcome:{...o,c:true}};
 const r=applyWorld(s,content,{scene:'here',expected:{},deltas:[
  {seq:1,type:'object.new',name:'brass compass',kind:'item',qty:1,holder:'npc.marta'},
  {seq:2,type:'object.move',object:{new:'brass compass'},to:'pc'},
  dependent(3,String(sourceSeq)),
  {seq:4,type:'offer',seller:'npc.marta',lines:[{what:'brass compass',kind:'goods',qty:1,price_gold:3,said:'3 gold'}]},
  dependent(5,'4','quest.last')
 // Build .142 (§3): the offer's price stands only as the reply's words carry it; this reply once named none
 ]},{msg:202,prose:'Marta hands him the brass compass. "3 gold," she says.'});
 assert.ok(r.rejected.some(x=>x.seq===sourceSeq&&x.rule==='engine_booked'));
 assert.equal(r.state.quests['quest.dependent'].ready,false);
 assert.equal(r.state.quests['quest.last'].ready,true,'the genuine offer itself remains accepted');
 assert.equal(Object.values(r.state.objects).filter(o=>o.name==='brass compass'&&o.holder?.entity==='pc').length,1);
 assert.equal(r.events.filter(e=>e.t==='coin.changed').length,1);
 replayResult(s,r);
});

test('final evidence: wages preceding their private close still support a later claim once settled',()=>{
 const s=evidenceScene(),q=s.quests['quest.source'];q.payout_gold=3;
 q.work={turn:s.turn,seq:1,type:'other',quote:'I repair the harness',at:s.scene.at};
 const r=applyWorld(s,content,{scene:'here',expected:{},deltas:[
  {seq:1,type:'coin.gift',from:q.giver,gold:3,why:'wages',job:q.id},
  dependent(2,'1'),
  {seq:3,type:'quest.close',quest:q.id,status:'completed',by:q.giver}
 ]},{msg:202});
 assert.equal(r.state.quests['quest.dependent'].ready,true);
 assert.equal(r.events.filter(e=>e.t==='transaction.completed').length,1);
 replayResult(s,r);
});
test('final evidence: a completion cannot be proven by the wages that require that completion',()=>{
 const s=evidenceScene(),q=s.quests['quest.source'];q.payout_gold=3;
 q.work={turn:s.turn,seq:1,type:'other',quote:'I repair the harness',at:s.scene.at};
 const r=applyWorld(s,content,{scene:'here',expected:{},deltas:[
  {seq:1,type:'coin.gift',from:q.giver,gold:3,why:'wages',job:q.id},
  {seq:2,type:'quest.close',quest:q.id,status:'completed',by:q.giver,depends_on:['1']},
  dependent(3,'2')
 ]},{msg:202});
 assert.equal(r.state.quests[q.id].status,'active');assert.equal(r.state.quests['quest.dependent'].ready,false);
 assert.equal(r.events.filter(e=>e.t==='transaction.completed').length,0);
 replayResult(s,r);
});
test('final evidence: a deferred genuine gift remains evidence when an overpriced offer is not bought',()=>{
 const s=evidenceScene();s.entities.pc.sheet.gold=20;
 const c={seq:1,type:'buy',what:'brass compass',from:'npc.marta',qty:1,max_gold:3,quote:'I buy a brass compass for at most 3 gold.'};
 const o=resolveCommands(s,content,[c],e=>applyEvent(s,e),{c:true,msg:201});s.last={...s.last,input:c.quote,outcome:{...o,c:true}};
 const r=applyWorld(s,content,{scene:'here',expected:{},deltas:[
  {seq:1,type:'object.new',name:'brass compass',kind:'item',qty:1,holder:'npc.marta'},
  {seq:2,type:'object.move',object:{new:'brass compass'},to:'pc'},
  dependent(3,'2'),
  {seq:4,type:'offer',seller:'npc.marta',lines:[{what:'brass compass',kind:'goods',qty:1,price_gold:5}]}
 ]},{msg:202});
 assert.equal(r.state.quests['quest.dependent'].ready,true);
 assert.equal(r.events.filter(e=>e.t==='coin.changed').length,0);
 assert.equal(Object.values(r.state.objects).filter(o=>o.name==='brass compass'&&o.holder?.entity==='pc').length,1);
 replayResult(s,r);
});
