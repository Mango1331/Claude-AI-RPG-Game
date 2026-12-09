import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import zlib from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { foldChat, rec } from '../../src/host.js';
import { playerTurnV4, replyTurnV4 } from './adapted/turn.js'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)
import { buildContext } from '../../src/context.js';
import { sealRefusal } from '../../src/v4/living.js';
const content = await loadProductContent();
const chat = zlib.gunzipSync(fs.readFileSync(new URL('./fixtures/user02_157.jsonl.gz', import.meta.url))).toString().trim().split('\n').map(JSON.parse).slice(1);
const before = i => foldChat(structuredClone(chat), i).state;
const root = 'loc.glimmerdeep_grotto';
test('158 I28 rejects phantom floor before creating room or link',()=>{
 const s=before(28), raw=structuredClone(rec(chat[28]).extraction.raw);
 const r=replyTurnV4(s,content,raw,{msg:28,prose:chat[28].mes});
 assert.ok(!Object.values(r.state.places).some(p=>p.parent===root&&p.level===2));
 assert.ok(!r.events.some(e=>e.t==='place.created'&&e.d.place.level===2));
});
test('158 preexisting invalid floor cannot be visited; root remains a valid exit',()=>{
 const s=before(49), to='loc.glimmerdeep_grotto.glimmerdeep_grotto_level_1_sloping_left_passage';
 assert.match(sealRefusal(s,to),/exist|canonical|conflict/i);
 const r=playerTurnV4(s,content,'I take the sloping passage',{c:true,commands:[{seq:1,type:'go',to,quote:'I take the sloping passage'}]});
 assert.equal(r.outcome.resolutions[0].status,'refused');
 s.scene.at=to;assert.equal(sealRefusal(s,root),null);
});
test('158 I46 does not save a room explicitly on level 2 as level 1',()=>{
 const r=replyTurnV4(before(46),content,rec(chat[46]).extraction.raw,{msg:46,prose:chat[46].mes});
 assert.ok(!Object.values(r.state.places).some(p=>/level 2/i.test(p.name)&&p.parent===root));
});
test('158 I43 area loot search rolls; real corpse search stays looted already',()=>{
 const s=before(43), c=rec(chat[43]).events.find(e=>e.t==='cmd.interpreted').d.commands[0];
 const r=playerTurnV4(s,content,chat[43].mes,{msg:43,c:true,commands:[c]});
 assert.ok(r.events.some(e=>e.t==='check.recorded'));
 const corpse=playerTurnV4(s,content,'I loot the Queen remains',{c:true,commands:[{...c,what:'the Queen remains',quote:'I loot the Queen remains'}]});
 assert.equal(corpse.outcome.resolutions[0].reason,'looted already');
});
test('158 free fact beginning with Tam is text through both adapters, not a rename',()=>{
 const s=before(56), id=Object.values(s.entities).find(e=>e.name==='Tam Ostler').id;
 s.entities[id].name='Brenna';
 const sentence='Brenna promised useful tips after a drink';
 const r=replyTurnV4(s,content,{scene:'here',expected:{},deltas:[{seq:1,type:'fact',s:id,p:'conversation',o:sentence}]},{msg:56,prose:sentence});
 assert.ok(Object.values(r.state.facts).some(f=>f.o===sentence));
 assert.equal(r.state.entities[id].name,'Brenna');
});
test('158 E0 diagnostics and E1 interlocutor survive severe budget pressure',()=>{
 const s=before(58), id=Object.values(s.entities).find(e=>e.name==='Tam Ostler').id;
 const r=buildContext(s,content,{input:'Tam, tell me about that drink.',budget:500,lastReply:chat[56].mes});
 assert.ok(r.diagnostics);assert.ok(r.diagnostics.delivered.some(x=>x.npcIds.includes(id)));
 assert.match(r.text,/knows him by name|has seen him/);
 assert.ok(r.diagnostics.focusNpcIds.length<=2);
});
// Arch-Paket 2 (Fachplan §13.3.3, §13.8): the unchosen Guild back rooms of I56/I68 are the hall itself (place_refs.js
// narratedInside, world.js insideHere): the scene stays, no room is made, and there is no move left to refuse as no_go
test('158 original unaccepted I56/I68 back-room scene switches move nothing (Arch-Paket 2: the back room is the hall)',()=>{
 for(const i of [56,68]){const s=before(i),r=replyTurnV4(s,content,rec(chat[i]).extraction.raw,{msg:i,prose:chat[i].mes});assert.equal(r.state.scene.at,s.scene.at);
  assert.deepEqual(Object.keys(r.state.places).filter(id=>!s.places[id]),[]);assert.ok(!r.events.some(e=>e.t==='scene.moved'));}
});

import { runExtraction, processReplyAny } from './adapted/runtime.js'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)
import { floorRefusal, levelVia } from '../../src/v4/dungeon.js';
import { makeResolver } from '../../src/delta.js';
// ADAPTED (Arch-P3, area model): the recordings' hunts predate areas (no migration of old saves); exactly they are excepted
import { validateRecorded as validateState } from '../helpers/area_model.js';
import { assertOwnership } from '../../src/v4/world.js';
// Arch-P3/4 (§13.4.1, §13.7.4, §13.8): the movement recheck (a third call when the recovered answer's "no arrival" contradicts
// the scene) is gone → one emergency retry, its answer taken as it is: the recorded arrived:false is a halt (he stays where it
// met him); a retry that answers his arrival books it once; when both fail, the default arrival of his GO stays
test('158 I50 empty recovery rechecks contradictory scene once and books only confirmed arrival',async()=>{
 const run=async(answers)=>{const c=structuredClone(chat.slice(0,50));c.push({mes:chat[50].mes,is_user:false,extra:{}});
  processReplyAny(c,50,content);const calls=[];
  await runExtraction(c,50,content,async req=>{calls.push(req.purpose);return answers.shift();});return {c,calls};};
 const good={scene:root,expected:{1:{arrived:true,at:root,with:null}},deltas:[{seq:1,type:'arrive',at:root,with:null,forced_by:null,scene:root}]};
 const halted=await run([null,JSON.stringify(rec(chat[50]).extraction.raw),JSON.stringify(good)]);
 assert.deepEqual(halted.calls,['extract','extract_emergency']);assert.equal(foldChat(halted.c).state.scene.at,before(50).scene.at);
 assert.ok(!rec(halted.c[50]).events.some(e=>e.t==='scene.moved'));
 const confirmed=await run([null,JSON.stringify(good)]);
 assert.deepEqual(confirmed.calls,['extract','extract_emergency']);assert.equal(foldChat(confirmed.c).state.scene.at,root);
 assert.equal(rec(confirmed.c[50]).events.filter(e=>e.t==='scene.moved'&&e.d.at===root).length,1);
 const failed=await run([null,null]);
 assert.deepEqual(failed.calls,['extract','extract_emergency']);assert.equal(rec(failed.c[50]).extraction.status,'failed');
 assert.equal(foldChat(failed.c).state.scene.at,root);assert.equal(rec(failed.c[50]).events.filter(e=>e.t==='scene.moved'&&e.d.at===root).length,1);
});
test('158 false arrival without narrative/scene contradiction does not spend another recovery call',async()=>{
 const c=structuredClone(chat.slice(0,50));c.push({mes:'He waited by the pool.',is_user:false,extra:{}});processReplyAny(c,50,content);
 const raw=structuredClone(rec(chat[50]).extraction.raw);raw.scene=before(50).scene.at;
 let n=0;await runExtraction(c,50,content,async()=>++n===1?null:JSON.stringify(raw));assert.equal(n,2);assert.equal(foldChat(c).state.scene.at,before(50).scene.at);
});
test('158 E0 belongs to received assistant and survives extraction/save without engine facts',async()=>{
 const c=structuredClone(chat.slice(0,56));c.push({mes:'Tam nodded.',is_user:false,extra:{}});
 const context=buildContext(before(56),content,{input:'Tam?',budget:800}).diagnostics;
 processReplyAny(c,56,content,{narratorContext:context});assert.deepEqual(rec(c[56]).narration.context,context);
 await runExtraction(c,56,content,async()=>JSON.stringify({scene:'here',expected:{},deltas:[]}));
 assert.deepEqual(JSON.parse(JSON.stringify(rec(c[56]))).narration.context,context);
 assert.ok(!rec(c[56]).events.some(e=>e.t==='fact.asserted'));
});
// Arch-Paket 2 (§13.3.3): the Guild's back room is the hall itself; following Tam keeps him with Tam at the hall
test('158 actual accepted following uses existing arrival+companion path, without buying drink (Arch-Paket 2: the back room is the hall)',()=>{
 const s=before(56),text='I follow Tam into the back room';
 const go=playerTurnV4(s,content,text,{c:true,commands:[{seq:1,type:'go',to:{new:'Guild back room'},quote:text}]});
 const r=replyTurnV4(go.state,content,rec(chat[56]).extraction.raw,{msg:56,prose:chat[56].mes});
 assert.equal(r.state.scene.at,s.scene.at);assert.ok(!Object.keys(r.state.places).some(id=>/guild_back_room$/.test(id)));assert.ok(r.state.scene.present.some(id=>r.state.entities[id]?.name==='Tam Ostler'));
 assert.equal(r.state.entities.pc.sheet.gold,s.entities.pc.sheet.gold);assert.deepEqual(validateState(r.state,content),[]);
});
test('158 real multifloor, canonical root, seals and ordinary caves retain their separate rules',()=>{
 const s=before(49),room=Object.values(s.places).find(p=>p.parent===root&&p.level===1),id='loc.testfloor2';
 s.dungeons[root].floors[2]=structuredClone(s.dungeons[root].floors[1]);s.dungeons[root].run.floors[2]=structuredClone(s.dungeons[root].run.floors[1]);
 s.places[id]={id,name:'Second landing',kind:'interior',parent:root,level:2};
 assert.equal(floorRefusal(s,root,2),null);s.dungeons[root].floors[1].sealed=true;delete s.dungeons[root].run.floors[1].cleared;
 assert.match(sealRefusal(s,id),/sealed/);s.dungeons[root].run.floors[1].cleared={credit:'pc'};assert.equal(sealRefusal(s,id),null);
 assert.equal(levelVia(s,root,{a:root,dir:'down'}),1);assert.equal(levelVia(s,room.id,{a:room.id,dir:'down'}),2);
 assert.equal(floorRefusal(s,'ordinary.cave',0),null);
});
test('158 exact fact resolver preserves IDs/new refs/full names but never expands prose',()=>{
 const s=before(56),id=Object.values(s.entities).find(e=>e.name==='Tam Ostler').id,resolve=makeResolver(s,new Map([['clerk_ref',id]]),content);
 for(const ref of [id,'clerk_ref','Tam Ostler'])assert.equal(resolve(ref,{exact:true}),id);
 s.entities[id].name='Brenna';assert.equal(resolve('Brenna delayed dinner until tomorrow',{exact:true}),null);assert.equal(resolve.fullNames.size,0);
 assert.equal(resolve('Brenna Corren'),id);assert.equal(resolve.fullNames.get(id),'Brenna Corren');
});
test('158 compact selection is stable under reordered present list and excludes absent/dead NPCs',()=>{
 const s=before(58),id=Object.values(s.entities).find(e=>e.name==='Tam Ostler').id;
 for(let i=0;i<4;i++){const n=`npc.extra${i}`;s.entities[n]={...structuredClone(s.entities[id]),id:n,name:`Visitor ${i}`};s.scene.present.push(n);}
 const a=buildContext(s,content,{input:'Tam Ostler, that drink?',budget:400});s.scene.present.reverse();const b=buildContext(s,content,{input:'Tam Ostler, that drink?',budget:400});
 assert.deepEqual(a.diagnostics.focusNpcIds,b.diagnostics.focusNpcIds);assert.equal(a.diagnostics.focusNpcIds[0],id);assert.ok(a.diagnostics.focusNpcIds.length<=2);
 s.scene.present=s.scene.present.filter(x=>x!==id);assert.ok(!buildContext(s,content,{input:'Tam Ostler?',budget:400}).diagnostics.focusNpcIds.includes(id));
});
test('A sole present clerk learns the completed turn-in on this visit',()=>{
 const s=before(51),hall='loc.glassmere.guild_hall',qid='quest.clear_glimmerdeep_grotto_level_1',id=Object.values(s.entities).find(e=>e.name==='Tam Ostler').id;
 const text='I go to the Guild and turn in the quest';
 const go=playerTurnV4(s,content,text,{c:true,commands:[{seq:1,type:'go',to:hall,quote:text},{seq:2,type:'quest.turn_in',quest:qid,quote:text}]});
 const raw={scene:hall,expected:{1:{arrived:true,at:hall,with:null}},deltas:[{seq:1,type:'arrive',at:hall,with:null,forced_by:null,scene:hall},{seq:2,type:'enter',who:id,evidence:'Tam counted 90 gold onto the counter.',scene:hall}]};
 for(const participates of [true,false]){
  const prose=participates?'He entered the Guild hall. Tam counted 90 gold onto the counter.':'He entered the Guild hall. Tam stood behind the counter.';
  const r=replyTurnV4(go.state,content,raw,{prose});assert.equal(r.state.quests[qid].status,'completed');
  assert.equal(r.events.some(e=>e.t==='knowledge.gained'&&e.d.who===id&&e.d.about===`f.pc.completed.${qid}`),true);
 }
});

test('158 unlabeled downward arrival cannot leave a phantom room before passage rejection',()=>{
 const s=before(49),name='Uncharted lower landing',at={new:{name,kind:'interior',parent:root}};
 const text='I go down';const go=playerTurnV4(s,content,text,{c:true,commands:[{seq:1,type:'go',to:{new:name},quote:text}]});
 const raw={scene:at,expected:{1:{arrived:true,at,with:null}},deltas:[{seq:1,type:'arrive',at,with:null,forced_by:null,scene:at},{seq:2,type:'passage',from:null,to:at,dir:'down',name:'Stair',hidden:false,one_way:false,feature:null,scene:s.scene.at}]};
 const r=replyTurnV4(go.state,content,raw,{prose:'He walked down the stair to the lower landing.'});
 // .190 B1 (R-B6): Glimmerdeep has one level: the way down is a slope of level 1, his GO into a part not seen yet
 // reaches it; never a level 2, never a room left behind that he does not stand in
 assert.ok(!Object.values(r.state.places).some(p=>p.level===2&&!s.places[p.id]),'no new level-2 room');
 const made=Object.values(r.state.places).filter(p=>p.name===name);
 assert.ok(made.every(p=>p.level===1&&p.id===r.state.scene.at),'no phantom room');
});
test('158 compact NPC and critical Dungeon information both survive a constrained budget',()=>{
 const s=before(43);s.scene.present.push('npc.test');s.entities['npc.test']={id:'npc.test',kind:'npc',name:'Brenna',status:'alive',descriptors:['clerk'],at:s.scene.at};
 const r=buildContext(s,content,{input:'Brenna, what is this place?',budget:300,contextPlan:false});
 assert.ok(r.diagnostics.delivered.some(x=>x.name==='dungeon'));assert.ok(r.diagnostics.delivered.some(x=>x.name==='npc_compact'));assert.ok(r.diagnostics.overflow>0);
 // .281 F5a (Kontextplan v2, ENT-352): the Dungeon block is a mandatory field outside the flexible budget and the card of
 // the person he speaks to is the scene's core: both stay with a budget this small, the first counted as mandatory
 const v2=buildContext(s,content,{input:'Brenna, what is this place?',budget:300});
 assert.ok(v2.diagnostics.delivered.some(x=>x.name==='dungeon'&&x.klasse==='P'));assert.ok(v2.diagnostics.delivered.some(x=>x.name==='npc_compact'));
 assert.ok(v2.diagnostics.mandatory.tokens>0&&!v2.dropped.includes('dungeon')&&!v2.dropped.includes('npc_compact'));
});

// Arch-P3/4 (§13.4.1, §13.7.4, §13.7.5): recheck of a negative arrival + its correction line → one emergency retry; the halt it
// answers keeps him where he was; no movement review and no arrival correction (the correction block is P only now)
test('158 a rechecked negative arrival stays put and records the limit',async()=>{
 const c=structuredClone(chat.slice(0,50));c.push({mes:chat[50].mes,is_user:false,extra:{}});processReplyAny(c,50,content);
 const raw=JSON.stringify(rec(chat[50]).extraction.raw);let n=0;
 await runExtraction(c,50,content,async()=>++n===1?null:raw);
 assert.equal(n,2);assert.equal(foldChat(c).state.scene.at,before(50).scene.at);
 assert.equal(rec(c[50]).extraction.movement_reviewed,undefined);assert.ok(!(rec(c[50]).corrections||[]).some(x=>x.includes('no arrival was confirmed')));
});
test('158 I48 retains canonical population and rejects the invented lower passage before mutation',()=>{
 const s=before(48),r=replyTurnV4(s,content,rec(chat[48]).extraction.raw,{msg:48,prose:chat[48].mes});
 assert.ok(!r.events.some(e=>e.t==='place.created'&&e.d.place.level===2));assert.deepEqual(Object.keys(r.state.dungeons[root].floors),['1']);
 assert.ok(r.rejected.some(x=>x.rule==='dungeon_foe'));
});

test('158 identical regenerated prose refreshes actual context without repeating committed events',async()=>{
 const c=structuredClone(chat.slice(0,56));c.push({mes:'Tam nodded.',is_user:false,extra:{}});
 processReplyAny(c,56,content,{narratorContext:{budget:400}});await runExtraction(c,56,content,async()=>JSON.stringify({scene:'here',expected:{},deltas:[]}));
 const events=structuredClone(rec(c[56]).events);const next={budget:900};
 assert.equal(processReplyAny(c,56,content,{narratorContext:next}).changed,true);
 assert.deepEqual(rec(c[56]).narration.context,next);assert.deepEqual(rec(c[56]).events,events);assert.equal(rec(c[56]).extraction.status,'applied');
});
