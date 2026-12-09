import { providerResponseError } from '../../src/v4/narrator_recovery.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { loadProductContent, loadContent } from '../helpers.js';
import { applyEvent } from '../../src/state.js';
import { resolveCommandsLegacy as resolveCommands } from './finance_legacy.js'; // Build .142: pre-cmd-1.8 scripted commands
import { validateState } from '../../src/validate.js';
import { parseExtraction, extractorRequest } from './adapted/extract.js'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)
import { runExtraction, processReplyAny } from '../../src/v4/runtime.js';
import { Chat4 } from './harness.js';
import { rec } from '../../src/host.js';
import { applyWorldLegacy as applyWorld } from './finance_legacy.js'; // Build .142: pre-delta-1.13 scripted answers
const c=await loadProductContent(),f=JSON.parse(fs.readFileSync(new URL('./fixtures/run20_technical.json',import.meta.url)));
const run=(commands,state=f.state203)=>{const s=structuredClone(state),events=[];const result=resolveCommands(s,c,structuredClone(commands),e=>{events.push(e);applyEvent(s,e);},{c:true,msg:406});return {s,events,...result};};
test('Run20 T203: explicit preceding Wethervord GO cannot authorize Alderwatch or a payout',()=>{
 const r=run(f.commands203);assert.equal(r.auth.gos.some(g=>g.to==='loc.alderwatch.guild_hall'),false);
 assert.equal(r.events.some(e=>e.t==='coin.changed'),false);assert.ok(r.resolutions.some(x=>x.status==='refused'));
});
test('Run20 local entry without town repetition remains local, while an unqualified wilderness return works',()=>{
 const r=run([{seq:1,type:'go',to:{new:'the Guild hall'},quote:'I enter the Guild hall.'}]);assert.equal(r.auth.gos[0].guild_candidate,true);assert.equal(r.auth.gos[0].guild_settlement,'loc.wethervord');assert.equal(r.auth.gos[0].to,null);
 const s=structuredClone(f.state203);s.scene.at=Object.values(s.places).find(p=>p.kind==='wilderness').id;
 const back=run([{seq:1,type:'go',to:{new:'the Guild hall'},quote:'I go back to the Guild hall.'}],s);assert.equal(back.auth.gos[0].to,'loc.alderwatch.guild_hall');
});
test('Run20 planned city chooses its own hall but does not book arrival',()=>{
 const r=run([{seq:1,type:'go',to:'loc.alderwatch',quote:'I travel to Alderwatch.'},{seq:2,type:'go',to:{new:'the Guild hall'},quote:'I enter the Guild hall.'}]);
 assert.equal(r.auth.gos.at(-1).to,'loc.alderwatch.guild_hall');assert.equal(r.events.some(e=>e.t==='scene.moved'),false);
});
test('Run20 repriced is terminal and replay-valid, unknown statuses still fail',()=>{
 const s=structuredClone(f.state203),base=structuredClone(s),events=[{t:'offer.created',d:{offer:{id:'offer.test',status:'open',seller:'npc.test',lines:[]}}},{t:'offer.closed',d:{id:'offer.test',status:'repriced'}}];
 for(const e of events)applyEvent(s,e);assert.equal(validateState(s,c).some(x=>/status repriced$/.test(x)),false);
 for(const e of JSON.parse(JSON.stringify(events)))applyEvent(base,e);assert.deepEqual(base.offers,s.offers);
 assert.equal(run([{seq:1,type:'offer.accept',offer:'offer.test',lines:null,quote:'I accept.'}],s).events.some(e=>e.t==='transaction.completed'),false);
 s.offers['offer.test'].status='repriced_again';assert.ok(validateState(s,c).some(x=>/repriced_again/.test(x)));
});
test('Run20 original five-delta response keeps the thread in the ordered scene before arrival',()=>{
 const q=f.extraction,p=parseExtraction(JSON.stringify(f.answer726),q.vocab,q.ids,q.expectedKeys,q);
 assert.equal(p.valid,true);assert.deepEqual(p.issues,[]);
 const applied=applyWorld(structuredClone(f.state252),c,p.value,{msg:505,prose:f.prose252});
 assert.ok(!applied.rejected.some(x=>x.type==='thread'&&x.rule==='scene_context'));
 const fixed=structuredClone(f.answer726);fixed.deltas[1].scene=q.startScene;
 assert.equal(parseExtraction(JSON.stringify(fixed),q.vocab,q.ids,q.expectedKeys,q).valid,true);
});
// Arch-Paket 4 (§13.7.4): adapted expectation – the timeout hits the one emergency retry, and the read stops after two calls
// with a typed failure; no extractor delta is committed, only the turn's standard results (failed + incomplete)
test('Run20 schema error followed by an emergency-retry timeout stops after two calls, with typed failure and no extractor delta',async()=>{
 const legacy=await loadContent(),g=new Chat4(legacy);await g.player('Mage');await g.player('Flame Lance and Arcane Ward');await g.player('I walk to the Guild hall.', [{seq:1,type:'go',to:{new:'Guild hall'},quote:'I walk to the Guild hall.'}]);
 const id=g.chat.push({mes:'The innkeeper nods.',is_user:false,is_system:false,extra:{}})-1;processReplyAny(g.chat,id,legacy);
 let calls=0;await runExtraction(g.chat,id,legacy,async()=>{if(++calls===1)return 'invalid JSON';throw Object.assign(new Error('LLM request timed out after 120000 ms'),{code:'LLM_TIMEOUT'});});
 const r=rec(g.chat[id]);assert.equal(calls,2);assert.equal(r.extraction.status,'failed');assert.equal(r.extraction.incomplete,true);assert.equal(r.extraction.llm[1].purpose,'extract_emergency');assert.equal(r.extraction.llm[1].error_kind,'timeout');assert.equal(r.events.some(e=>e.t==='extract.applied'),false);
});
test('Run20 T252 corrected annotation permits arrival but still refuses the invented fourth kill',()=>{
 const a=structuredClone(f.answer726);a.deltas[1].scene=f.extraction.startScene;
 const r=applyWorld(structuredClone(f.state252),c,a,{msg:505,prose:f.prose252});
 assert.equal(r.state.scene.at,a.scene);assert.notEqual(r.state.quests[a.deltas[4].quest].ready,true);
 assert.equal(r.events.some(e=>e.t==='coin.changed'||e.t==='xp.changed'),false);
 assert.ok(r.rejected.some(x=>x.rule==='quest_count'));
});
test('Run20 actual repricing closes the old offer; accepting the new price pays only once',()=>{
 let s=structuredClone(f.state203);s.last.outcome={c:true,auth:{c:true,gos:[]},expected_keys:{}};
 s.entities['npc.vendor']={id:'npc.vendor',kind:'npc',name:'Alda',descriptors:['merchant'],status:'alive',location:s.scene.location};s.scene.present.push('npc.vendor');
 const initial=structuredClone(s),events=[];
 const offer=price=>({scene:'here',expected:{},deltas:[{seq:1,type:'offer',seller:'npc.vendor',lines:[{what:'rope',kind:'goods',qty:1,price_gold:price,said:`${price} gold`,equipment:false}]}]});
 // .282 K6 (S13, ENT-376): a raised price in the same encounter is not booked; a lower one replaces it (until .281 10 → 12)
 for(const price of [10,8,8]){const r=applyWorld(s,c,offer(price),{msg:600+price,prose:`Alda says, "Rope, ${price} gold."`});events.push(...r.events);s=r.state;}
 assert.equal(applyWorld(s,c,offer(12),{msg:699,prose:'Alda says, "Rope, 12 gold."'}).state.offers[Object.values(s.offers).find(o=>o.status==='open'&&o.seller==='npc.vendor').id].lines[0].price_gold,8,'the raise in the same encounter is not booked');
 const old=Object.values(s.offers).find(o=>o.seller==='npc.vendor'&&o.status==='repriced'),fresh=Object.values(s.offers).find(o=>o.seller==='npc.vendor'&&o.status==='open');assert.ok(old&&fresh);
 assert.equal(events.filter(e=>e.t==='offer.created').length,2);assert.deepEqual(validateState(s,c),[]);
 const gold=s.entities.pc.sheet.gold;
 let r=run([{seq:1,type:'offer.accept',offer:fresh.id,lines:null,quote:'I buy the rope for 8 gold.'}],s);events.push(...r.events);assert.equal(r.s.entities.pc.sheet.gold,gold-8);
 const again=run([{seq:1,type:'offer.accept',offer:fresh.id,lines:null,quote:'I buy it again.'}],r.s);assert.equal(again.events.some(e=>e.t==='transaction.completed'),false);
 for(const e of JSON.parse(JSON.stringify(events)))applyEvent(initial,e);assert.deepEqual(initial.offers,r.s.offers);assert.deepEqual(initial.entities.pc.sheet,r.s.entities.pc.sheet);
});
function hostLlm(fetch,fireTimeout=()=>{}) {
 const index=fs.readFileSync(new URL('../../index.js',import.meta.url),'utf8'),start=index.indexOf('async function v4Llm('),end=index.indexOf('\n}',start)+2;
 const make=new Function('ctx','fetch','setTimeout','clearTimeout','LLM_TIMEOUT_MS','providerResponseError',`const modernHost=()=>false;let llmPath;${index.slice(start,end)};return v4Llm;`);
 return make(()=>({mainApi:'openai',chatCompletionSettings:{chat_completion_source:'custom'},getRequestHeaders:()=>({})}),fetch,(fn,ms)=>{fireTimeout(fn,ms);return 1;},()=>{},120000,providerResponseError);
}
test('Run20 legacy host without Action-HUD transport keeps 120s limit and identifies its own abort',async()=>{
 let timeout;const llm=hostLlm(async()=>{timeout();throw new DOMException('aborted','AbortError');},(fn,ms)=>{timeout=fn;assert.equal(ms,120000);});
 await assert.rejects(llm({messages:[]}),e=>e.code==='LLM_TIMEOUT');
});
test('Run20 host distinguishes caller cancellation and HTTP provider failure from timeout',async()=>{
 const ctl=new AbortController();ctl.abort();
 await assert.rejects(hostLlm(async()=>{throw new DOMException('aborted','AbortError');})({messages:[],signal:ctl.signal}),e=>e.code==='LLM_CANCELLED');
 await assert.rejects(hostLlm(async()=>({ok:false,status:503,json:async()=>({error:{message:'unavailable'}})}))({messages:[]}),e=>e.code==='LLM_PROVIDER');
});
