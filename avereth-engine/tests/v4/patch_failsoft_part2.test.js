import test from 'node:test';
import assert from 'node:assert/strict';
import { amountErrors,catalogText } from '../../src/v4/interpret.js';
import { playerPrice } from '../../src/v4/finance_evidence.js';
import { extractorRequest } from '../../src/v4/extract.js';
import { loadProductContent } from '../helpers.js';
import { campaign } from './patch8_lib.js';
import { prepareGenerationAsync } from '../../src/v4/runtime.js';
import { rec } from '../../src/host.js';
const content=await loadProductContent();
// Build .142 (finance consolidation §3.3, §4.1): his limit is checked against the words the planner assigns to it
// (price_evidence: basis and quote); the engine no longer reads its own number into the quote. A contradiction goes
// to the repair; without evidence the number is not an error here but stays unproven (no limit, see below).
const sell=(quote,qty,min_gold,basis='unit')=>({seq:1,type:'sell',object:'obj.pelts',quote,qty,min_gold,price_evidence:{basis,quote}});
// Build .144 (S2): his limit is only a TOTAL; a price per unit for several units is a wish, no limit and no repair (the
// handler leaves the number unproven), the engine never multiplies it. One unit: the unit price is the total.
for(const [quote,qty,gold] of [['2 gold',4,8],['1 gold',9,9],['20 gold',3,60],['18 gold',2,36]])
 test(`price (.144): ${quote} each for ${qty} is no limit of ${gold} (no repair either); the total in his words is`,()=>{
  assert.deepEqual(amountErrors([sell(quote,qty,gold)]),[]);
  assert.equal(playerPrice(quote,{basis:'unit',quote},{units:qty}).reason,'total_required');
  assert.deepEqual(amountErrors([sell(quote,1,gold/qty)]),[]);
  assert.deepEqual(amountErrors([sell(quote,qty,amountTotal(quote),'total')]),[]);
 });
function amountTotal(quote){return {'2 gold':2,'1 gold':1,'20 gold':20,'18 gold':18}[quote];}
// .144: a unit price for several units is no limit whatever number the model gives (no underprice can bind either)
for(const c of [sell('2 gold',4,2),sell('1 gold',9,1),sell('2 gold a pelt, 1 gold',4,3)])
 test(`price (.144): a unit price for several units binds no limit, also no underprice: ${c.price_evidence.quote}`,()=>{
  assert.deepEqual(amountErrors([c]),[]);
  assert.notEqual(playerPrice(c.quote,c.price_evidence,{units:c.qty}).state,'verified');
 });
test('price (.144): missing qty uses the whole held stack: a unit price for it is no limit and no error',()=>{
 assert.deepEqual(amountErrors([sell('2 gold',null,8)],{objects:[{id:'obj.pelts',qty:4}]}),[]);
 assert.deepEqual(amountErrors([sell('2 gold',null,2)],{objects:[{id:'obj.pelts',qty:4}]}),[]);
 assert.ok(amountErrors([sell('2 gold',null,3,'total')],{objects:[{id:'obj.pelts',qty:1}]}).length,'a total is still checked');
});
test('price: a number without its words is no error here; the handler leaves it unproven',()=>{
 assert.deepEqual(amountErrors([{seq:1,type:'sell',object:'obj.pelts',quote:'2 gold a pelt',qty:4,min_gold:2,price_evidence:null}]),[]);
});
// Build .144 (S2): tradePrice is removed; a rate per piece is no binding price any more (finance_evidence total_required)
test('repair: place-ref diagnostic states full shape and preserves valid scene',()=>{
 const r=extractorRequest(content.deltaVocab,{catalog:'',actions:'',expectedKeys:{},reply:'A traveller waits.',startScene:'loc.glassmere'}, {previous:'{"scene":"here","expected":{},"deltas":[]}',errors:['$.deltas[1] (person.new): .at: matches none of anyOf']});
 assert.match(r.messages.at(-1).content,/parent/);assert.match(r.messages.at(-1).content,/Preserve.*valid.*scene/i);
});
test('catalog: offer line id is distinct from item name',()=>{
 const text=catalogText({offers:[{id:'offer.primer',seller:'Guild',lines:[{id:'guard',what:'Primer of Guard',price_gold:120}]}]});
 assert.match(text,/line_id="guard"/);assert.match(text,/item="Primer of Guard"/);
});
test('review: unknown coded exception is not eligible for model continuation',async()=>{
 const g=await campaign(content);g.chat.push({mes:'I wait.',is_user:true,extra:{}});
 const r=await prepareGenerationAsync(g.chat,content,{settings:{planner:true},llm:async()=>{throw Object.assign(Error('invalid argument'),{code:'ERR_INVALID_ARG_TYPE'});}});
 assert.equal(r.action,'abort');assert.equal(rec(g.chat.at(-1)).continuation,undefined);
});

import fs from 'node:fs';
import {parseExtraction,worldVocab,placeRef} from '../../src/v4/extract.js';
import {validate} from '../../src/v4/schema.js';
const original=JSON.parse(fs.readFileSync(new URL('./fixtures/batch4_place_repair.json',import.meta.url)));
for(const x of original.answers)test(`Batch4 original C${x.call}: reject malformed refs with precise repair, preserve original`,()=>{
 const value=JSON.parse(x.text), snapshot=structuredClone(value);
 const p=parseExtraction(x.text,worldVocab(content.deltaVocab,{meta:{ruleset:2,private_quests:false}}),original.ids,original.expectedKeys,{sceneRequired:true,startScene:original.startScene});
 assert.ok(!p.valid || p.rejected.length);assert.match(p.errors.join(';'),/scene|arrive|place|at/i);
 assert.deepEqual(value,snapshot);
 if(x.call===130){assert.deepEqual(validate(value.scene,placeRef(original.ids.places)),[]);assert.ok(!p.errors.some(e=>/^\$\.scene:/.test(e)));}
});
// .144: totals are checked; unit prices for several units are no limit (no error, no binding number)
for(const [quote,qty,gold,basis] of [['8 gold',4,8,'total'],['18 gold',2,18,'total'],['two gold, three',4,null,'unit'],['2 gold a pelt, 3 gold',4,null,'unit'],['8 gold',4,null,'total-wrong']])
 test(`price control: ${quote} ${basis}`,()=>{
 const r=amountErrors([sell(quote,qty,basis==='total-wrong'?9:(gold??8),basis==='total-wrong'?'total':basis)]);
 if(basis==='total-wrong') assert.ok(r.length);else assert.deepEqual(r,[]);
 });
test('price control: pay and buy limits keep currency and total semantics',()=>{
 assert.deepEqual(amountErrors([{type:'pay',seq:1,amount_gold:20,quote:'I pay 20 gold.',money:{quote:'20 gold'}}]),[]);
 assert.ok(amountErrors([{type:'pay',seq:1,amount_gold:200,quote:'I pay 20 gold.',money:{quote:'20 gold'}}]).length);
 assert.deepEqual(amountErrors([{type:'buy',seq:1,qty:4,max_gold:8,quote:'2 gold apiece',price_evidence:{basis:'unit',quote:'2 gold'}}]),[], '.144: a unit price for four is no limit, no repair');
 assert.deepEqual(amountErrors([{type:'buy',seq:1,qty:4,max_gold:8,quote:'8 gold for all four',price_evidence:{basis:'total',quote:'8 gold'}}]),[]);
});

import {parsePlan} from '../../src/v4/planner.js';
import {playerTurnV4} from '../../src/v4/turn.js';
import {applyEvent} from '../../src/state.js';
import {resolveCommands} from '../../src/v4/commands.js';
const campaignState=async()=>structuredClone((await campaign(content)).state());
const sale=JSON.parse(fs.readFileSync(new URL('./fixtures/batch4_sale_scope.json',import.meta.url)));
// Build .142: the malformed original still never books; the engine no longer suggests a sum of its own reading
for(const x of sale.plans)test(`Batch4 original C${x.n}: malformed sale stays unbookable, no guessed 3 gold sum`,async()=>{
 const p=parsePlan(JSON.stringify(x.plan),content.commandVocab,sale.ctx,sale.message);
 assert.doesNotMatch(p.errors.join(';'),/\b3 gold\b/);
 if(p.commands===null){assert.match(p.errors.join(';'),/not in the message|price words/);return;}
 // the minima 2 and 1 carry no words of his (no price_evidence): unproven, so no sale in advance is authorised
 assert.ok(p.commands.every(c=>c.type!=='sell'||c.price_evidence==null));
 const s=await campaignState();const ev=[];
 for(const c of p.commands)s.objects[c.object]={id:c.object,name:c.object,kind:'resource',stack:true,qty:c.qty,unit:null,holder:{entity:'pc'}};
 s.scene.present.push(p.commands[0].to);s.entities[p.commands[0].to]={id:p.commands[0].to,kind:'npc',name:'Gorse',status:'alive',location:s.scene.at};
 resolveCommands(s,content,p.commands,e=>{ev.push(e);applyEvent(s,e);},{c:true,text:sale.message});
 assert.ok(s.decisions.filter(d=>d.kind==='sale').every(d=>d.min_gold===null));assert.ok(!ev.some(e=>e.t==='coin.changed'));
});
test('Batch4 corrected control: original exact clauses produce total minima eight and nine',()=>{
 const p=parsePlan(JSON.stringify(sale.corrected),content.commandVocab,sale.ctx,sale.message);
 assert.deepEqual(p.commands.map(c=>c.min_gold),[8,9]);
});
test('offer control: malformed id names valid choices; exact id books once and replays',()=>{
 const f=JSON.parse(fs.readFileSync(new URL('./fixtures/batch2_trade_people.json',import.meta.url))),s=structuredClone(f['005_121'].state);
 s.decisions=[];s.entities.pc.sheet.gold=1000;
 s.offers['offer.test']={id:'offer.test',seller:'npc.corr',at:s.scene.at,status:'open',lines:[{id:'guard',what:'Primer of Guard',kind:'goods',qty:1,price_gold:120}]};
 const command={seq:1,type:'offer.accept',offer:'offer.test',lines:['guard Primer of Guard'],quote:'I buy the Primer of Guard.'};
 const refused=playerTurnV4(s,content,command.quote,{c:true,commands:[command]});
 assert.equal(refused.state.entities.pc.sheet.gold,1000);assert.match(refused.outcome.actions.join(';'),/Available positions: guard: Primer of Guard/);
 const bought=playerTurnV4(s,content,command.quote,{c:true,commands:[{...command,lines:['guard']}]});
 assert.equal(bought.state.entities.pc.sheet.gold,880);
 const twice=playerTurnV4(bought.state,content,command.quote,{c:true,commands:[{...command,lines:['guard']}]});
 assert.equal(twice.state.entities.pc.sheet.gold,880);
 const replay=structuredClone(s);for(const e of JSON.parse(JSON.stringify(bought.events)))applyEvent(replay,e);assert.deepEqual(replay,bought.state);
});
