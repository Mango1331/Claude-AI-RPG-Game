import test from 'node:test';
import assert from 'node:assert/strict';
import {loadProductContent} from '../helpers.js';
import {emptyState,applyEvent} from '../../src/state.js';
import {startCampaign} from '../../src/engine.js';
import { applyWorldLegacy as applyWorld } from './finance_legacy.js'; // Build .142: pre-delta-1.13 scripted answers
import {pickLines,bookPurchase} from '../../src/v4/trade.js';
const c=await loadProductContent();
function shop(){const s=emptyState();startCampaign(c,{runtime:'v4',ruleset:2,seed:11}).forEach(e=>applyEvent(s,e));s.scene.at='loc.shop';s.places['loc.shop']={id:'loc.shop',name:'Alda workshop',kind:'interior'};s.entities['npc.alda']={id:'npc.alda',kind:'npc',name:'Alda',at:'loc.shop',status:'alive',descriptors:['smith']};s.scene.present=['npc.alda'];s.entities.pc.sheet.gold=2000;s.last.outcome={c:true};return s;}
const line=(base='sword',quality='superior',what='finer blade')=>({what,kind:'goods',equipment:true,base,quality,qty:1,price_gold:60,said:'60 gold'});
function publish(s,lines,prose='Alda offers the goods.'){return applyWorld(s,c,{scene:s.scene.at,expected:{},deltas:[{seq:1,type:'offer',seller:'npc.alda',lines}]},{msg:20,prose});}
const offer=r=>r.events.find(e=>e.t==='offer.created'&&!e.d.offer.stock)?.d.offer;
function consent(s,what,max_gold,any_price=false){s.decisions=[{id:'dec.buy',kind:'purchase',turn:s.turn,seq:1,at:s.scene.at,seller:'npc.alda',what,qty:1,max_gold,any_price}];}
test('explicit base and quality determine profile and canonical visible item without price prose',()=>{const r=publish(shop(),[line()]);const l=offer(r)?.lines[0];assert.ok(l);assert.equal(l.profile.quality,'superior');assert.equal(l.price_gold,260);assert.match(l.what,/sword/i);assert.doesNotMatch(l.what,/finer/);});
for(const base of ['unknown',null])test(`invalid/missing base ${base} never falls back to name`,()=>{const r=publish(shop(),[line(base,'fine','fine sword')],'Alda offers a fine sword for 60 gold.');assert.equal(offer(r),undefined);});
for(const max of [259,260,500])test(`same turn corrected gear price obeys explicit total limit ${max}`,()=>{const s=shop();consent(s,'sword',max);const r=publish(s,[line()]);assert.equal(r.state.entities.pc.sheet.gold,max<260?2000:1740);});
test('any_price cannot bypass an explicit limit',()=>{const s=shop();consent(s,'sword',100,true);assert.equal(publish(s,[line()]).state.entities.pc.sheet.gold,2000);});
test('any_price alone does not authorize an unknown engine price',()=>{const s=shop();consent(s,'sword',null,true);assert.equal(publish(s,[line()]).state.entities.pc.sheet.gold,2000);});
test('complete package buys two profiles atomically, then replay and duplicate purchase stay safe',()=>{const s=shop();consent(s,'sword and plate armor',500);s.decisions[0].qty=null;const before=structuredClone(s);const r=publish(s,[line('sword','fine'),line('plate_armor','fine')]);assert.equal(r.events.filter(e=>e.t==='object.created').length,2);const o=offer(r);assert.ok(o);assert.equal(r.state.entities.pc.sheet.gold,2000-o.lines.reduce((n,l)=>n+l.price_gold,0));r.events.forEach(e=>applyEvent(before,JSON.parse(JSON.stringify(e))));assert.deepEqual(before,r.state);const p=pickLines(o);assert.ok(bookPurchase(r.state,()=>assert.fail('duplicate emitted'),{offer:r.state.offers[o.id],picks:p.picks,gold:p.gold,content:c}).error);});
test('a package name on one armor line cannot authorize buying a missing sword',()=>{const s=shop();consent(s,'sword and plate armor',500);const r=publish(s,[line('plate_armor','fine','fine longsword and fine plate armor, the pair')],'Alda offers the pair for 60 gold.');assert.equal(r.state.entities.pc.sheet.gold,2000);assert.match(offer(r).lines[0].what,/plate armor/i);assert.doesNotMatch(offer(r).lines[0].what,/sword/);});
test('no seller present means no offer or purchase',()=>{const s=shop();s.scene.present=[];assert.equal(offer(publish(s,[line()])),undefined);});
test('bad quality and unknown base never create goods, including a valid name',()=>{for(const l of [line('sword','mythic','fine sword'),line('made_up','fine','fine sword')])assert.equal(offer(publish(shop(),[l],'Fine sword for 60 gold.')),undefined);});
test('insufficient package total produces no partial transaction or equipment',()=>{const s=shop();consent(s,'sword and plate armor',200);s.decisions[0].qty=null;const r=publish(s,[line('sword','superior'),line('plate_armor','fine')]);assert.equal(r.state.entities.pc.sheet.gold,2000);assert.equal(r.events.filter(e=>e.t==='object.created'||e.t==='transaction.completed').length,0);});
test('quantity scales the unit retail price and bounded purchase',()=>{const s=shop();consent(s,'sword',520);s.decisions[0].qty=2;const l={...line(),qty:2};const r=publish(s,[l]);assert.equal(r.state.entities.pc.sheet.gold,1480);assert.equal(r.events.find(e=>e.t==='object.created').d.object.qty,2);});
test('ordinary unproven goods keep the existing evidence requirement',()=>{const r=publish(shop(),[{what:'rope',kind:'goods',equipment:false,qty:1,price_gold:60,said:null}], 'Alda offers rope for 8 gold.');assert.equal(offer(r),undefined);});
test('unchanged proven engine price allows a previously authorized any-price purchase',()=>{const s=shop();consent(s,'sword',null,true);const l={...line(),price_gold:260,said:'260 gold'};const r=publish(s,[l],'Alda offers the sword for 260 gold.');assert.equal(r.state.entities.pc.sheet.gold,1740);});
test('no money cannot buy even with a sufficient explicit limit',()=>{const s=shop();s.entities.pc.sheet.gold=10;consent(s,'sword',500);assert.equal(publish(s,[line()]).state.entities.pc.sheet.gold,10);});
test('repeated offer keeps one offer and no duplicate goods',()=>{const r=publish(shop(),[line()]);const again=publish(r.state,[line()]);assert.equal(again.events.filter(e=>e.t==='offer.created'||e.t==='object.created').length,0);});
test('a stored bargain keeps its profile and price when re-mentioned',()=>{const s=shop();const p={kind:'gear',base:'martial_weapon',quality:'superior',rank:'F',slot:'weapon',atk:20,matk:0,def:0,mdef:0};s.offers.old={id:'old',seller:'npc.alda',at:s.scene.at,status:'open',canon:false,lines:[{id:'l1',what:'superior sword',kind:'goods',equipment:true,profile:p,qty:1,price_gold:60}]};const r=publish(s,[line('sword','superior','superior sword')],'Alda offers the superior sword for 60 gold.');assert.deepEqual(r.state.offers.old,s.offers.old);assert.equal(r.events.filter(e=>(e.t==='offer.created'&&!e.d.offer.stock)||e.t==='offer.closed').length,0);});
test('final purchase boundary never lets any_price override an explicit limit',()=>{const r=publish(shop(),[line()]);const o=offer(r),p=pickLines(o),events=[];const out=bookPurchase(r.state,e=>events.push(e),{offer:o,picks:p.picks,gold:p.gold,content:c,consent:{max_gold:1,any_price:true}});assert.ok(out.error);assert.deepEqual(events,[]);});
test('same base with different qualities is distinct stock, not mutual repricing',()=>{const r=publish(shop(),[line('sword','fine','blue blade')]);const second=publish(r.state,[line('sword','superior','red blade')]);const fine=Object.values(second.state.offers).find(o=>o.lines.some(l=>l.profile?.quality==='fine'));assert.equal(fine.status,'open');});

// Handel Stufe 1.2 (Fachplan Handel 11 HF2-A, §3.1 Regel 2; GPT-Korrektur 4) ersetzt den Test „291 · witnessed
// counteroffer supersedes an ordinary list price“: erzähltes Feilschen ändert den Engine-Preis nicht, es entsteht keine
// zweite Zeile, der erzählte Betrag ist nur told
test('Handel 1.2 · a narrated discount on ordinary F gear keeps the engine price and its one line; the told amount is recorded',()=>{
    const article=line('sword','superior','superior F-Rank sword');
    const before=publish(shop(),[article]);
    assert.equal(offer(before).lines[0].price_gold,260);
    const latest=publish(before.state,[article],'Alda offers the superior F-Rank sword for 60 gold.');
    assert.equal(latest.state.offers[offer(before).id].status,'open');
    assert.deepEqual(Object.values(latest.state.offers).filter(o=>o.status==='open').flatMap(o=>o.lines).filter(l=>l.key==='gear:martial_weapon.melee:f:superior').map(l=>l.price_gold),[260],'one line for the ware, the shelf adds none');
    assert.ok(latest.system.some(x=>/^PREISSCHILD — .*superior F-Rank sword · 260 Gold \(erzählt: 60 Gold/.test(x)),JSON.stringify(latest.system));
});
test('291 · an explicitly offered high-rank item keeps its own terms and its engine profile',()=>{
    const r=publish(shop(),[line('sword','fine','fine S-Rank sword')],'Alda offers the fine S-Rank sword for 60 gold.');
    assert.equal(offer(r)?.lines[0].price_gold,60);
    assert.equal(offer(r).lines[0].profile.rank,'S');
});
