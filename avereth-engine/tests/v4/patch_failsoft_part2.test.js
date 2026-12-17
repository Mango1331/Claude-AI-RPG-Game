import test from 'node:test';
import assert from 'node:assert/strict';
import { catalogText } from '../../src/v4/interpret.js';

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
function amountTotal(quote){return {'2 gold':2,'1 gold':1,'20 gold':20,'18 gold':18}[quote];}
// .144: a unit price for several units is no limit whatever number the model gives (no underprice can bind either)
// Build .144 (S2): tradePrice is removed; a rate per piece is no binding price any more (finance_evidence total_required)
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
import { parseExtraction, worldVocab } from './adapted/extract.js'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)
import { validate } from '../../src/v4/schema.js';
const original=JSON.parse(fs.readFileSync(new URL('./fixtures/batch4_place_repair.json',import.meta.url)));
// .144: totals are checked; unit prices for several units are no limit (no error, no binding number)

import { parsePlan } from '../../src/v4/planner.js';
import { playerTurnV4 } from './adapted/turn.js';
import { applyEvent } from '../../src/state.js';
import { resolveCommands } from './adapted/commands.js';
const campaignState=async()=>structuredClone((await campaign(content)).state());
const sale=JSON.parse(fs.readFileSync(new URL('./fixtures/batch4_sale_scope.json',import.meta.url)));
// Build .142: the malformed original still never books; the engine no longer suggests a sum of its own reading
for(const x of sale.plans)test(`Batch4 original C${x.n}: malformed sale stays unbookable, no guessed 3 gold sum`,async()=>{
 const p=parsePlan(JSON.stringify(x.plan),content.commandVocab,sale.ctx,sale.message);
 assert.doesNotMatch(p.errors.join(';'),/\b3 gold\b/);
 // Handel Stufe 3 (cmd-2.0): sell ist kein Befehl mehr – der aufgezeichnete Plan wird vor jeder Buchung abgewiesen
 if(p.commands===null){assert.match(p.errors.join(';'),/not in the message|price words|must be a story command/);return;}
 // the minima 2 and 1 carry no words of his (no price_evidence): unproven, so no sale in advance is authorised
 assert.ok(p.commands.every(c=>c.type!=='sell'||c.price_evidence==null));
 const s=await campaignState();const ev=[];
 for(const c of p.commands)s.objects[c.object]={id:c.object,name:c.object,kind:'resource',stack:true,qty:c.qty,unit:null,holder:{entity:'pc'}};
 s.scene.present.push(p.commands[0].to);s.entities[p.commands[0].to]={id:p.commands[0].to,kind:'npc',name:'Gorse',status:'alive',location:s.scene.at};
 resolveCommands(s,content,p.commands,e=>{ev.push(e);applyEvent(s,e);},{c:true,text:sale.message});
 assert.ok(s.decisions.filter(d=>d.kind==='sale').every(d=>d.min_gold===null));assert.ok(!ev.some(e=>e.t==='coin.changed'));
});
// Handel Stufe 3: Test "Batch4 corrected control: original exact clauses produce total minima eight and nine" entfernt – cmd-1.x sell.min_gold gibt es nicht mehr; cmd-2.0 trade trägt keinen Preis (limit nur als Bedingung)
// Handel Stufe 3 (cmd-2.0): eine falsche Zeilen-ID weist schon der Planer ab ("is no BOOK line id", planner.js); hier die
// genaue Zeile: einmal gekauft, das zweite Mal ist die Zeile leer (Z1 Bestand), die Ereignisse spielen nach
test('offer control: exact line books once and replays',()=>{
 const f=JSON.parse(fs.readFileSync(new URL('./fixtures/batch2_trade_people.json',import.meta.url))),s=structuredClone(f['005_121'].state);
 s.decisions=[];s.entities.pc.sheet.gold=1000;
 s.offers['offer.test']={id:'offer.test',seller:'npc.corr',at:s.scene.at,status:'open',lines:[{id:'guard',what:'Primer of Guard',kind:'goods',qty:1,price_gold:120}]};
 const command={seq:1,type:'trade',line:'offer.test/guard',with:null,what:'Primer of Guard',side:'buy',qty:null,alt:[],limit:null,quote:'I buy the Primer of Guard for 120 gold.'};
 const bought=playerTurnV4(s,content,command.quote,{c:true,commands:[command]});
 assert.equal(bought.state.entities.pc.sheet.gold,880);
 const twice=playerTurnV4(bought.state,content,command.quote,{c:true,commands:[command]});
 assert.equal(twice.state.entities.pc.sheet.gold,880);
 const replay=structuredClone(s);for(const e of JSON.parse(JSON.stringify(bought.events)))applyEvent(replay,e);assert.deepEqual(replay,bought.state);
});
