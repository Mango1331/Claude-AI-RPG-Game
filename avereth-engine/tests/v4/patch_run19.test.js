import { financeHints } from '../../src/v4/interpret.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { loadProductContent } from '../helpers.js';
import { fold, applyEvent } from '../../src/state.js';
import { setRec, rec, foldChat } from '../../src/host.js';
import { prepareGenerationAsync } from '../../src/v4/runtime.js';
import { buildCatalog } from '../../src/v4/catalog.js';
import { planContext, withContentSkills, parsePlan } from '../../src/v4/planner.js';
import { acceptanceWhy } from '../../src/v4/trade.js';
import { resolveCommands } from '../../src/v4/commands.js';
import { applyWorld } from './adapted/world.js'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)
import { hallOf } from '../../src/v4/domain.js';
const content = await loadProductContent();
const f = JSON.parse(fs.readFileSync(new URL('./fixtures/run19.json', import.meta.url)));
const before = i => fold(f.records.filter(r=>r.i<i).flatMap(r=>r.events));
const ctx = s => withContentSkills(planContext(s,content,buildCatalog(s,content,{c:true})),content,s);
function run(s,commands) { s=structuredClone(s);const events=[];const result=resolveCommands(s,content,structuredClone(commands),e=>{events.push(e);applyEvent(s,e);},{c:true,msg:177});return {state:s,events,...result}; }
async function act(plans,input=f.cases[89].input) {
 const chat=Array.from({length:178},()=>({mes:'',extra:{},is_user:false}));
 for(const r of f.records) {if(r.i<177)setRec(chat[r.i],{events:structuredClone(r.events)});}
 chat[177]={mes:input,is_user:true,extra:{}};let calls=0;
 const result=await prepareGenerationAsync(chat,content,{settings:{planner:true},llm:async()=>{const p=plans[Math.min(calls++,plans.length-1)];if(p instanceof Error)throw p;return JSON.stringify(p);}});
 return {result,record:rec(chat[177]),state:foldChat(chat).state,chat,calls};
}

test('Run19 T82: current bed and soup have separate explicit prices',()=>{
 const s=before(163), p=f.cases[82].plans[0];assert.deepEqual(parsePlan(JSON.stringify(p),content.commandVocab,ctx(s),f.cases[82].input).errors,[]);
 const r=run(s,p.commands);assert.deepEqual(r.events.filter(e=>e.t==='coin.changed').map(e=>e.d.delta),[-3]);
});
// Build .144 (S2): the engine reads no second price out of his words; a price he names is agreed_gold (his explicit
// limit, planner-checked against his words) and stops a different stored total. A discount stays no acceptance.
test('Run19 (.144) a different agreed total or a discount is no acceptance; item prices in his words are no second price reader',()=>{
 const o=before(163).offers['offer.t162.7'];
 for(const [quote,agreed_gold] of [['2 gold for the bed and 2 gold for the soup. I take both.',4],["I take both for 2 gold.",2]])
  assert.ok(acceptanceWhy({lines:['l1','l2'],quote,agreed_gold},o,'Widow Hale'),quote);
 assert.ok(acceptanceWhy({lines:['l1','l2'],quote:"I want a discount: 2 gold for the bed and 1 gold for the soup."},o,'Widow Hale'));
 assert.equal(acceptanceWhy({lines:['l1','l2'],quote:'2 gold for the soup and 1 gold for the bed. I take both.'},o,'Widow Hale'),null,'the stored total is accepted');
 assert.ok(financeHints([{seq:1,type:'offer.accept',offer:o.id,lines:['l1','l2'],agreed_gold:null,quote:"I take both for 2 gold."}]).length,'the planner is asked to carry his price as agreed_gold');
});
test('Run19 explicit total and mixed currency remain valid',()=>{
 const o=before(163).offers['offer.t162.7'];assert.equal(acceptanceWhy({lines:['l1','l2'],quote:'I take both for 3 gold.'},o,'Widow Hale'),null);
 const x={...o,lines:[{...o.lines[0],price_gold:15}]};assert.equal(acceptanceWhy({lines:['l1'],quote:'I take it for 15 gold.'},x,'Widow Hale'),null);
});
test('Run19 original T89 two invalid scopes become a safe panel, with no booking',async()=>{
 const r=await act(f.cases[89].plans);assert.equal(r.result.action,'panels');assert.equal(r.record.plan.failed,false);assert.equal(r.record.events.length,0);assert.equal(r.state.entities.pc.sheet.gold,289);assert.match(r.result.text||r.result.panel||r.record.command?.panels?.join('')||JSON.stringify(r.result),/CLARIFY/);
 assert.equal(r.calls,2);assert.deepEqual(foldChat(JSON.parse(JSON.stringify(r.chat))).state,r.state);
});
test('Run19 malformed plans still abort rather than becoming a success panel',async()=>{
 const r=await act([{commands:[{type:'made.up'}]}]);assert.equal(r.result.action,'not_executed');assert.equal(r.record.plan.failed,true);assert.equal(r.record.events.length,0);
});
test('Run19 bed only now: 2 gold, no prepaid breakfast, dependent sleep works',async()=>{
 const p=structuredClone(f.cases[89].plans[0]);p.commands[0].lines=['l1'];p.commands[0].agreed_gold=2;
 p.commands.splice(1,1);p.commands[1]={seq:2,type:'activity',kind:'sleep',until:'dawn',quote:'sleep until the sixth bell',needs:1};
 const r=await act([p]);assert.equal(r.record.plan.failed,false);assert.deepEqual(r.record.events.filter(e=>e.t==='coin.changed').map(e=>e.d.delta),[-2]);assert.equal(r.record.events.filter(e=>e.t==='service.granted'&&e.d.service==='meal').length,0);assert.equal(r.record.events.some(e=>e.t==='time.advanced'),true);
 assert.deepEqual(foldChat(JSON.parse(JSON.stringify(r.chat))).state,r.state);
 const saved=structuredClone(r.record.events);await prepareGenerationAsync(r.chat,content,{type:'regenerate',settings:{planner:true},llm:()=>{throw Error('must reuse')}});assert.deepEqual(rec(r.chat[177]).events,saved);
 r.chat[177].mes='I ask about the weather.';
 await prepareGenerationAsync(r.chat,content,{type:'regenerate',settings:{planner:true},llm:async()=>JSON.stringify({commands:[]})});
 assert.equal(foldChat(r.chat).state.entities.pc.sheet.gold,289);
});
test('Run19 T59 Guild landmark stays an inn, never a foreign Hall',()=>{
 for(const name of ['an inn near the Guild hall','a shop next to the Guild hall','lodging opposite the Guild office','an inn behind the Guild branch in Asterhall']){
  const r=run(before(117),[{seq:1,type:'go',to:{new:name},quote:'I find '+name}]);assert.equal(r.auth.gos[0].to,null,name);assert.equal(r.auth.gos[0].newName,name);
 }
});
test('Run19 explicit settlement cannot be replaced by contract branch',()=>{
 const r=run(before(117),[{seq:1,type:'go',to:{new:'Guild hall in Thornbury'},quote:'I enter the Guild hall in Thornbury'}]);assert.equal(r.auth.gos[0].to,null);assert.equal(r.auth.gos[0].guild_candidate,true);assert.equal(r.auth.gos[0].guild_settlement,'loc.thornbury');
 const a=run(before(117),[{seq:1,type:'go',to:{new:'Guild branch in Asterhall'},quote:'I go to the Guild branch in Asterhall'}]);assert.equal(a.auth.gos[0].to,'loc.asterhall.guild_hall');
});
test('Run19 T20 original Guild branch resolves to existing Hall without parallel place',()=>{
 const x=f.cases[20],s=before(x.i+1);const r=applyWorld(s,content,x.answer,{msg:x.i+1,prose:x.prose});assert.equal(r.state.scene.at,'loc.asterhall.guild_hall');assert.equal(r.events.some(e=>e.t==='place.created'&&/guild_branch/.test(e.d.place.id)),false);
 assert.deepEqual(fold(r.events,s),r.state);
});
test('Run19 Hall aliases preserve real interiors; an unstaffed new hall has no branch status',async()=>{
 const s=before(39);s.scene.at='loc.asterhall';
 for(const name of ['Guild branch','Guild reception','Guild counter','Asterhall Guild branch']){
  const r=applyWorld(s,content,{scene:'here',expected:{},deltas:[{seq:1,type:'arrive',at:{new:{name,kind:'site',parent:'loc.asterhall'}},forced_by:null,with:null}]},{msg:200});
  assert.equal(r.events.some(e=>e.t==='place.created'&&e.d.place.name===name),false,name);
 }
 assert.equal(hallOf(s,'loc.asterhall.guild_hall'),'loc.asterhall.guild_hall');assert.equal(hallOf(s,'loc.asterhall'),null);
 // Arch-P3/4 (§13.4.2, §13.4.3): the record of message 149 resolved his GO to Asterhall's hall with the turn-in conditional
 // on arrival (gone: coupled steps book at the command); replayed under the default arrival it moves him there and pays.
 // ADAPTED MOCK (Arch-P3/4): the recorded plan of case 75 (kept) is resolved anew by the engine: the GO is the search for
 // a new place of Marrowbridge, the turn-in waits for its Guild hall (conditional, see below)
 const x=f.cases[75],chat=Array.from({length:x.i+1},()=>({mes:'',extra:{},is_user:false}));
 for(const q of f.records)if(q.i<x.i)setRec(chat[q.i],{events:structuredClone(q.events)});
 chat[x.i]={mes:x.input,is_user:true,extra:{}};
 await prepareGenerationAsync(chat,content,{settings:{planner:true},llm:async()=>JSON.stringify(x.plans[0])});
 // Arch-P3/4 (§13.4.2, §13.4.3, A item F7): the turn-in waits for the Guild hall his nearby GO looks for (conditional
 // arrive_guild_hall, guild candidate) – no longer refused at the command ("not at a Guild hall")
 assert.deepEqual(rec(chat[x.i]).events.filter(e=>e.t==='cmd.resolved').map(e=>[e.d.type,e.d.status,e.d.reason]),[['go','resolved','place not known yet'],['quest.turn_in','conditional',undefined]]);
 assert.ok(!rec(chat[x.i]).events.some(e=>e.t==='coin.changed'));
 const r=applyWorld(foldChat(chat).state,content,x.answer,{msg:x.i+1,prose:x.prose});assert.equal(r.events.some(e=>e.t==='coin.changed'&&e.d.delta===90),false);assert.equal(hallOf(r.state,r.state.scene.at),null);
 // .190 (A2, scope is no destination): his step goes to Asterhall's hall; a "Marrowbridge Guild hall" told as reached is
 // not where it goes – until .285 he stayed in Marrowbridge, no such hall made. .286 (open movement authority): the building
 // the story has him enter ("I enter the Marrowbridge Guild hall") stands as a place of Marrowbridge, never a Guild branch
 // (no branch status above, no payout): the canon of the Guild is the engine's, the place only the story's
 assert.equal(r.state.places[r.state.scene.at].name,'Marrowbridge Guild hall');assert.equal(r.state.places[r.state.scene.at].parent,'loc.marrowbridge');
 // Arch-P3/4: the conditional turn-in finds no Guild branch where the reply has him: the contract stays active, nothing paid
 assert.equal(hallOf(r.state,r.state.scene.at),null);assert.equal(r.state.quests['quest.cull_the_bog_striders_at_the_reed_flats_eel_weirs'].status,'active');
 assert.equal(r.state.entities.pc.sheet.gold,foldChat(chat).state.entities.pc.sheet.gold);
});

test('Run19 pure trade conflict survives malformed repair as a side-effect-free clarification',async()=>{
 const r=await act([f.cases[89].plans[0],{commands:[{type:'made.up'}]}]);assert.equal(r.result.action,'panels');assert.equal(r.record.plan.failed,false);assert.equal(r.record.events.length,0);assert.match(r.result.panels.join('\n'),/CLARIFY/);assert.equal(r.calls,2);
});
test('Run19 a trade conflict cannot conceal another invalid command',async()=>{
 const p=structuredClone(f.cases[89].plans[0]);p.commands.push({seq:4,type:'made.up'});
 const r=await act([p]);assert.equal(r.result.action,'not_executed');assert.equal(r.record.plan.failed,true);
});
// Arch-Paket 2 (§13.3.3, §13.8 K2: the hall a place with its function): a room of the hall is the hall itself
test('Run19 a room of the Guild hall is the hall (Arch-Paket 2) and anonymous return still works',()=>{
 const s=before(177);const r=run(s,[{seq:1,type:'go',to:{new:'the Guild hall'},quote:'I go to the Guild hall'}]);assert.equal(r.auth.gos[0].to,'loc.asterhall.guild_hall');
 s.scene.at='loc.asterhall.guild_hall';
 const w=applyWorld(s,content,{scene:'here',expected:{},deltas:[{seq:1,type:'arrive',at:{new:{name:'clerk archive',kind:'interior',parent:s.scene.at}},forced_by:null,with:null}]},{msg:200});
 assert.ok(!Object.values(w.state.places).some(p=>p.name==='clerk archive'),'no room place');assert.equal(w.state.scene.at,'loc.asterhall.guild_hall');assert.equal(hallOf(w.state,w.state.scene.at),'loc.asterhall.guild_hall');
});
test('Run19 positional evidence respects quantities and counterparty',()=>{
 const o=before(163).offers['offer.t162.7'];
 assert.ok(acceptanceWhy({lines:['l1','l2'],quote:'2 gold for the bed and 1 gold for the soup.',party_words:'someone else'},o,'Widow Hale'));
 assert.ok(acceptanceWhy({lines:['l1','l2'],qty:2,quote:'2 gold for the bed and 1 gold for the soup.'},o,'Widow Hale'));
});

test('Run19 pure trade conflict survives a repair transport failure without executing the rejected plan',async()=>{
 const r=await act([f.cases[89].plans[0],new Error('provider unavailable')]);assert.equal(r.result.action,'panels');assert.equal(r.record.plan.failed,false);assert.equal(r.record.events.length,0);assert.match(r.result.panels.join('\n'),/CLARIFY/);assert.equal(r.calls,2);
});
