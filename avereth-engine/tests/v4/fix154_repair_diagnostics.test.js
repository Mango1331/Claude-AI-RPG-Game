import test from 'node:test';
import { withoutRule } from './handel_ohne_regel.js';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import zlib from 'node:zlib';
import {loadProductContent} from '../helpers.js';
import {foldChat,rec} from '../../src/host.js';
import {processReplyAny,runExtraction,extractionRequest,prepareGenerationAsync} from '../../src/v4/runtime.js';
import {parseExtraction,worldVocab} from './adapted/extract.js'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)
// ADAPTED (Arch-P3, area model): the recordings' hunts predate areas (no migration of old saves); exactly they are excepted
import { validateRecorded as validateState } from '../helpers/area_model.js';
import { tradeText } from '../../tools/replay/contract_s3.mjs'; // Handel Stufe 3: scripted old trade plan translated into cmd-2.0
import { toJsonLines } from '../../tools/extract_adapter.mjs'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)
const content=await loadProductContent();
const f=JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('./fixtures/batch27_repair.json.gz',import.meta.url))));
// Handel Stufe 1.5: die Gebotsmechanik dieses Laufs auf Beute ohne Engine-Wert (tests/v4/handel_ohne_regel.js)
withoutRule(f.rogue);
const short='obj.loot.wolf.fang.f',full=short+'.enc_t51';
function pending(kind,i){const chat=structuredClone(f[kind].slice(0,i+1));delete chat[i].extra.avereth;processReplyAny(chat,i,content);return chat;}
function valid(chat){const x=foldChat(chat);assert.deepEqual(x.errors,[]);assert.deepEqual(validateState(x.state,content),[]);return x.state;}
function parse(value,ids){return parseExtraction(JSON.stringify({...value,expected:{}}),worldVocab(content.deltaVocab,valid(f.rogue)),ids,{});}
for(const [i,n]of [[172,251],[174,256],[176,260]])test(`154 original Rogue I${i}: invalid sale ID is audited once; a separately supplied correct offer can be accepted`,async()=>{
 const attempt=pending('rogue',i),requests=[],gold=valid(attempt).entities.pc.sheet.gold;
 await runExtraction(attempt,i,content,async req=>{requests.push(req);return toJsonLines(f.answers[n]);});
 // Handel Stufe 3 (R5): the recorded sell answers are no longer asked; where the invalid bid is all that is left, the one emergency retry follows
 assert.ok(requests.length===1||requests.length===2);
 const denied=rec(attempt[i]).rejected.find(r=>r.rule==='schema');
 assert.ok(denied?.why.includes('.object'));
 assert.equal(valid(attempt).entities.pc.sheet.gold,gold);
 const chat=pending('rogue',i);
 await runExtraction(chat,i,content,async()=>toJsonLines(f.answers[n].replaceAll(short+'"',full+'"')));
 const s=valid(chat);
 const bid=Object.values(s.offers).findLast(o=>o.bid&&o.status==='open');assert.ok(bid);
 const text=`I accept the ${bid.price_gold} gold for these goods.`,plan=JSON.stringify({commands:[{seq:1,type:'offer.accept',offer:bid.id,lines:null,qty:null,quote:text}]});
 const before=valid(chat);chat.push({mes:text,is_user:true,extra:{}});await prepareGenerationAsync(chat,content,{settings:{planner:true},llm:async()=>tradeText(plan,before,content)});
 assert.equal(valid(chat).entities.pc.sheet.gold,gold+bid.price_gold);
 assert.equal(rec(chat.at(-1)).events.filter(e=>e.t==='transaction.completed').length,1);
 assert.equal(valid(JSON.parse(JSON.stringify(chat))).entities.pc.sheet.gold,gold+bid.price_gold);
});
// Arch-Paket 4 (§13.7.4, §13.8): adapted expectation – the repair round that carried the field hint is gone: the first
// answer is applied as far as it is usable (its broken line dropped, the record partial), with one call and no debit
test('154 original Mage: unknown pricing line dropped without a repair call; independent totals stay 10/20 and no debit',async()=>{
 const chat=pending('mage',72),requests=[],gold=valid(chat).entities.pc.sheet.gold;
 await runExtraction(chat,72,content,async req=>{requests.push(req);if(requests.length===1)return toJsonLines(f.answers[98]);const v=JSON.parse(f.answers[99]);v.deltas[1].lines[2].pricing={basis:'unknown'};return toJsonLines(JSON.stringify(v));});
 // Arch-P4 (§13.7.1): the broken offer line is dropped with its line-numbered hint; the other lines stand, so no repair
 // round is asked for it (until Arch-P4 the hint went into the repair request)
 const broken=JSON.parse(f.answers[99]);broken.deltas[1].lines[2].pricing={basis:'unknown',quote:'two silver'};
 const hint=parse(broken,{objects:Object.keys(valid(chat).objects)}).errors.join(' ');assert.ok(hint.includes('.lines[2].pricing')&&hint.includes('unknown')&&hint.includes('quote')&&hint.includes('only basis'),hint);
 assert.equal(requests.length,1,'no repair call');
 assert.equal(rec(chat[72]).extraction.status,'applied');const s=valid(chat);assert.equal(s.entities.pc.sheet.gold,gold);
 // Arch P1C (gold only): the report's 100/200 were a coin-scale slip against "one/two silver" that the old adjacent-coin
 // reading forgave; as gold they contradict the named "10 gold"/"20 gold" and are not recorded. A report with the named
 // totals keeps both independent lines at 10/20.
 assert.equal(Object.values(s.offers).some(o=>o.id==='offer.t72.5'),false);
 const named=pending('mage',72);
 await runExtraction(named,72,content,async()=>{const v=JSON.parse(f.answers[99]);v.deltas[1].lines[0].price_gold=10;v.deltas[1].lines[1].price_gold=20;v.deltas[1].lines[2].pricing={basis:'unknown'};return toJsonLines(JSON.stringify(v));});
 const t=valid(named);assert.equal(t.entities.pc.sheet.gold,gold);
 const offer=Object.values(t.offers).find(o=>o.id==='offer.t72.5');assert.deepEqual(offer.lines.map(l=>l.price_gold),[10,20]);
});
test('154 invalid sale ID is rejected once without changing assets or offers',async()=>{
 const chat=pending('rogue',176),before=valid(chat),requests=[];
 await runExtraction(chat,176,content,async req=>{requests.push(req);return toJsonLines(f.answers[260]);});
 // Handel Stufe 3 (R5): the recorded sell answers are no longer asked; the invalid bid is all that is left (failed, one emergency retry)
 assert.equal(requests.length,2);assert.equal(rec(chat[176]).extraction.status,'failed');
 const s=valid(chat);assert.equal(s.entities.pc.sheet.gold,before.entities.pc.sheet.gold);assert.deepEqual(s.objects,before.objects);assert.deepEqual(s.offers,before.offers);
});
test('154 diagnostics preserve ambiguity, bound candidate count and never admit absent IDs',()=>{
 const v=JSON.parse(f.answers[260]),ids={objects:[...Array.from({length:30},(_,i)=>short+'.enc_t'+i),full]};
 const p=parse(v,ids);assert.ok(p.rejected.length);const hint=p.errors.find(why=>why.includes('.lines[1].object'));
 assert.ok(hint.includes('multiple')&&hint.includes('Do not guess'));assert.ok(hint.length<2300);assert.ok(hint.includes('omitted'));
});
test('154 exact IDs and valid total/unknown structures produce no new diagnostic',()=>{
 const v=JSON.parse(f.answers[260]);v.deltas[0].lines[1].object=full;
 assert.equal(parse(v,{objects:[full,'obj.loot.wolf.pelt.f.enc_t51']}).valid,true);
 v.deltas[0].pricing={basis:'unknown'};assert.equal(parse(v,{objects:[full,'obj.loot.wolf.pelt.f.enc_t51']}).valid,true);
});
test('154 a missing optional catalog still returns an invalid report instead of throwing',()=>{
 const v=JSON.parse(f.answers[260]);v.expected={};
 assert.equal(parseExtraction(JSON.stringify(v),content.deltaVocab,undefined,{}).rejected.length,1);
});
test('154 foreign catalogued object still fails World holder check; absent ID is not aliased',async()=>{
 const chat=pending('rogue',176),v=JSON.parse(f.answers[260]);
 const foreign={...structuredClone(valid(chat).objects[full]),id:'obj.test.foreign',holder:{entity:'npc.npctanners_apprentice'}};
 rec(chat[175]).events.push({t:'object.created',d:{object:foreign}});
 const req=extractionRequest(chat,176,content);assert.ok(req.ids.objects.includes(foreign.id));
 v.deltas[0].lines=[{object:foreign.id,qty:1}];await runExtraction(chat,176,content,async()=>JSON.stringify(v));
 const s=valid(chat);assert.equal(s.entities.pc.sheet.gold,req.state.entities.pc.sheet.gold);
 assert.equal(rec(chat[176]).events.some(e=>e.t==='transaction.completed'),false);
 assert.equal(Object.values(s.offers).some(o=>o.bid&&o.status==='open'&&o.lines.some(l=>l.object===foreign.id)),false);
});
