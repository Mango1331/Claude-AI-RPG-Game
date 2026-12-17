import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {loadProductContent} from '../helpers.js';
import {emptyState,applyEvent} from '../../src/state.js';
import { resolveCommandsLegacy as resolveCommands } from './finance_legacy.js'; // Build .142: pre-cmd-1.8 scripted commands
import { applyWorldLegacy as applyWorld } from './finance_legacy.js'; // Build .142: pre-delta-1.13 scripted answers
import {parsePlan,planContext,withContentSkills} from '../../src/v4/planner.js';
import {buildCatalog} from '../../src/v4/catalog.js';
import {buildContext} from '../../src/context.js';
import {payAllCards} from './pay_card.js'; // Build .144 (S1): an ordinary payment is a card his #pay pays
const content=await loadProductContent();
const chat=JSON.parse(fs.readFileSync(new URL('./fixtures/batch6_guild_start.json',import.meta.url)));
function before(turn) {const s=emptyState();let t=0;for(const m of chat){if(m.is_user)t++;if(t===turn)return s;for(const e of m.events)applyEvent(s,e);}throw Error('turn');}
function run(s,cs,text){const events=[],emit=e=>{events.push(e);applyEvent(s,e);};const ctx=resolveCommands(s,content,cs,emit,{c:true,text});return {ctx,events};}
const fee={seq:1,type:'pay',to:'npc.npcglassmere_clerk',amount_gold:20,for:'registration',quote:'hand the clerk 20 gold to finish my registration'};
const reg={seq:2,type:'guild.register',quote:'register me'};
for(const cs of [[fee,reg],[reg,{...fee,seq:3}],[fee]])test('111 registration fee outside hall preserves coin '+cs.map(c=>c.type).join('/'),()=>{const s=before(14);run(s,cs);assert.equal(s.entities.pc.sheet.gold,50);assert.equal(s.guild.membership,null);});
test('111 registration in hall books once; repeated fee cannot become an ordinary payment',()=>{const s=before(14),prior=structuredClone(s);s.scene.at='loc.glassmere.guild_hall';const initial=structuredClone(s);const r=run(s,[fee,reg,{...fee,seq:3}]);assert.equal(s.entities.pc.sheet.gold,30);assert.ok(s.guild.membership);assert.equal(r.events.filter(e=>e.t==='guild.registered').length,1);const reload=structuredClone(initial);for(const e of JSON.parse(JSON.stringify(r.events)))applyEvent(reload,e);assert.deepEqual(reload,s);assert.equal(prior.entities.pc.sheet.gold,50);});
for(const purpose of ['tip','repairs'])test('111 ordinary payment remains possible: '+purpose,()=>{const s=before(14);run(s,[{...fee,for:purpose,quote:'I pay the clerk 20 gold for '+purpose},reg]);assert.equal(s.entities.pc.sheet.gold,50);payAllCards(s,content);assert.equal(s.entities.pc.sheet.gold,30);});
test('111 original Turn 5 creation interface is rejected but normal training history stays',()=>{const s=before(5);const m=chat.find(m=>m.raw?.deltas?.some(d=>d.p==='interface'));const r=applyWorld(s,content,m.raw,{prose:m.mes,msg:10});assert.ok(r.rejected.some(x=>x.rule==='engine_owned_fact'));assert.ok(!r.events.some(e=>e.t==='fact.asserted'&&e.d.fact.p==='interface'));const ok=applyWorld(before(14),content,{scene:'here',expected:{},deltas:[{seq:1,type:'fact',s:'npc.npcglassmere_clerk',p:'history',o:'She trained as a Warrior and remembers learning Guard.'}]},{prose:'The clerk remembered her training.'});assert.ok(ok.events.some(e=>e.t==='fact.asserted'));});
test('111 creation complete remains explicit beyond the first story turn',()=>{const s=before(14);assert.match(buildContext(s,content,{input:'Warrior.'}).text,/CHARACTER CREATION is complete/);});
const question='I approach the front counter and ask the clerk how I can register with the Guild';
const parse=(s,cs,msg)=>parsePlan(JSON.stringify({commands:cs}),content.commandVocab,withContentSkills(planContext(s,content,buildCatalog(s,content,{known:true,c:true})),content,s),msg);
// Nutzertest D1 (ENT-428): the question how to register is no planner repair any more (before D1: commands null, an
// "information question" error); guild.register itself commits nothing – outside the hall it is refused, at the hall it only
// names the fee – so neither coin nor membership change
test('111 original T4 information question commits no registration (D1: no repair; the handler books nothing)',()=>{const s=before(4);const r=parse(s,[{seq:1,type:'guild.register',quote:question}],question);assert.ok(r.commands,r.errors.join(' '));run(s,r.commands,question);assert.equal(s.entities.pc.sheet.gold,50);assert.equal(s.guild.membership,null);const h=before(14);h.scene.at='loc.glassmere.guild_hall';run(h,r.commands,question);assert.equal(h.entities.pc.sheet.gold,50);assert.equal(h.guild.membership,null);});
test('111 corrected approach is GO only, confirmed arrival reaches hall without registration',()=>{const s=before(4);const cs=[{seq:1,type:'go',to:'loc.glassmere.guild_hall',quote:'I approach the front counter'}];assert.ok(parse(s,cs,question).commands);const move=run(s,cs);s.last.outcome={auth:move.ctx.auth};const r=applyWorld(s,content,{scene:'here',expected:{},deltas:[{seq:1,type:'arrive',at:'loc.glassmere.guild_hall',with:null,forced_by:null}]},{prose:'Alaric entered the hall.'});assert.equal(r.state.scene.at,'loc.glassmere.guild_hall');assert.equal(r.state.guild.membership,null);assert.equal(r.state.entities.pc.sheet.gold,50);});
test('111 mere sign mention authorizes no arrival',()=>{const s=before(4);s.last.outcome={auth:{c:true}};const r=applyWorld(s,content,{scene:'here',expected:{},deltas:[{seq:1,type:'arrive',at:'loc.glassmere.guild_hall',with:null,forced_by:null}]},{prose:'Alaric saw the Guild sign.'});assert.equal(r.state.scene.at,'loc.glassmere');});
test('111 original T3–14 bad-story chain keeps creation and money authoritative',()=>{
 const s=emptyState();let t=0;let blocked=false;
 for(const m of chat){
  if(m.is_user)t++;if(t>14)break;
  if(m.is_user&&t===14){
   applyEvent(s,m.events.find(e=>e.t==='turn.begun'));
   const r=run(s,JSON.parse(m.plan[0]).commands),old=m.events.find(e=>e.t==='outcome.recorded').d.outcome;
   applyEvent(s,{t:'outcome.recorded',d:{outcome:{...old,actions:r.ctx.actions,resolutions:r.ctx.resolutions,auth:r.ctx.auth,booked:r.ctx.booked}}});
  }else if(m.raw){
   const r=applyWorld(s,content,m.raw,{prose:m.mes,msg:t*2});
   if(t===5)blocked=r.rejected.some(e=>e.rule==='engine_owned_fact');
   for(const e of JSON.parse(JSON.stringify(r.events)))applyEvent(s,e);
  }else for(const e of m.events)applyEvent(s,e);
 }
 assert.ok(blocked);assert.equal(s.entities.pc.sheet.gold,50);assert.equal(s.guild.membership,null);
 assert.equal(s.mode,'story');assert.equal(s.creation.step,3);assert.deepEqual(s.creation.skills,['warrior.heavy_slash','warrior.guard']);
 assert.ok(!Object.values(s.facts).some(f=>f.p==='interface'&&String(f.o).startsWith('CHARACTER CREATION')));
 assert.doesNotMatch(buildContext(s,content,{input:'Warrior.'}).text,/blocks everything/);
});
// Handel Stufe 3 (cmd-2.0): das Trinkgeld ist pay ohne Zweck (HF4-A: sofort gegeben), die Gebühr der trade auf der
// Registrierungszeile. Ein Trinkgeld genau in Höhe der Gebühr während offener Eintragung nimmt die Engine als Gebühr
// (registrationFee; dokumentierte Einschränkung), daher hier 5 Gold
const CLERK='npc.npcglassmere_clerk';
const REG_LINE={seq:2,type:'trade',line:'offer.registration/l1',with:CLERK,what:'registration',side:'buy',qty:null,alt:[],limit:null,quote:'hand the clerk 20 gold to finish my registration'};
test('111 tip at the hall remains independent of registration, which charges its own fee',()=>{
 const s=before(14);s.scene.at='loc.glassmere.guild_hall';
 run(s,[reg]);const r=run(s,[{seq:1,type:'pay',to:CLERK,gold:5,for:null,quote:'I give the clerk 5 gold as a tip'},REG_LINE]);
 assert.equal(s.entities.pc.sheet.gold,25);assert.ok(s.guild.membership);assert.equal(r.events.filter(e=>e.t==='guild.registered').length,1);
});
test('111 explicit commitment remains valid and ordinary interface fiction stays',()=>{
 const s=before(14);assert.ok(parse(s,[{seq:1,type:'guild.register',quote:'Register me now'}],'Register me now').commands);
 const r=applyWorld(s,content,{scene:'here',expected:{},deltas:[{seq:1,type:'fact',s:'npc.npcglassmere_clerk',p:'interface',o:'She described the training college interface.'}]},{prose:'The clerk described a college.'});
 assert.ok(r.events.some(e=>e.t==='fact.asserted'&&e.d.fact.p==='interface'));
});
// Handel Stufe 3: der Planer trägt den Zweck seiner Worte in for; außerhalb der Halle wird daraus eine Karte, keine Gabe
test('112 missing for cannot turn an explicit registration fee into free cash',()=>{
 const s=before(14),text='I pay the clerk 20 gold for my registration.';
 const r=run(s,[{seq:1,type:'pay',to:CLERK,gold:20,for:'my registration',quote:text}],text);
 assert.equal(s.entities.pc.sheet.gold,50);assert.equal(s.guild.membership,null);
 assert.ok(!r.events.some(e=>e.t==='transaction.completed'||e.t==='coin.changed'));
});
test('112 missing purpose at an actual hall uses the canonical service once',()=>{
 const s=before(14);s.scene.at='loc.glassmere.guild_hall';
 const text='I pay the clerk 20 gold to finish my registration.';
 // Handel Stufe 3: ohne offene Zeile bittet er um die Eintragung und zahlt die Gebühr (guild.register + pay)
 const r=run(s,[{seq:1,type:'guild.register',quote:'to finish my registration'},{seq:2,type:'pay',to:CLERK,gold:20,for:'registration',quote:'I pay the clerk 20 gold'}],text);
 assert.equal(s.entities.pc.sheet.gold,30);assert.ok(s.guild.membership);
 assert.equal(r.events.filter(e=>e.t==='guild.registered').length,1);
});
test('112 a separate registration question does not change an ordinary payment',()=>{
 const s=before(14),text='I pay the clerk 20 gold for bread, then ask about registration.';
 run(s,[{...fee,for:null,quote:'I pay the clerk 20 gold for bread'}],text);payAllCards(s,content);
 assert.equal(s.entities.pc.sheet.gold,30);assert.equal(s.guild.membership,null);
});
test('112 an explicit independent gift remains independent even when registration is mentioned',()=>{
 const s=before(14),text='I give the clerk 20 gold as a gift for helping with my registration.';
 run(s,[{...fee,for:null,quote:text}],text);payAllCards(s,content);
 assert.equal(s.entities.pc.sheet.gold,30);assert.equal(s.guild.membership,null);
});
test('112 a full quote with a later how-to-register question does not repurpose bread money',()=>{
 const s=before(14),text='I pay the clerk 20 gold for bread, then ask how to register.';
 run(s,[{...fee,for:null,quote:text}],text);payAllCards(s,content);
 assert.equal(s.entities.pc.sheet.gold,30);assert.equal(s.guild.membership,null);
});
