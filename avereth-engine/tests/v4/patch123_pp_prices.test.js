import test from 'node:test';
import assert from 'node:assert/strict';
import { loadProductContent, Game } from '../helpers.js';
import { noteUse, fightProgress, fightQualifies } from '../../src/skills.js';
import { applyEvent, emptyState } from '../../src/state.js';
import { startCampaign } from '../../src/engine.js';
import { applyWorld } from './wire_d.js';
import { itemProfile, openEquipmentStock } from '../../src/v4/items.js';
import { bookPurchase, pickLines } from '../../src/v4/trade.js';
const c = await loadProductContent();
function combat() {
    const g = new Game(c); g.input('Mage'); g.input('Arcane Bolt + Arcane Ward');
    g.state.meta.f_balance = true;
    const pc = { id:'pc', fixed:{level:10, actions:{'mage.arcane_bolt':{}, 'mage.arcane_ward':{}}}, current:{} };
    const foe = (id, level) => ({id,side:'hostile',fixed:{level},current:{band:'MEDIUM',defeated:true}});
    return {state:g.state,content:c,enc:{id:'enc.pp123',combatants:{pc,strong:foe('strong',8),weak:foe('weak',1)},pp:{used:{},threatened:false},log:[]}};
}
const hit = (ctx, target='strong') => noteUse(ctx,{actor:'pc',kind:'attack',skill:'mage.arcane_bolt',target,strikes:[{target}]});
test('offensive PP: an appropriate immediate victory counts, without changing shared fight qualification',()=>{
    const x=combat();hit(x);assert.equal(fightQualifies(x.state,c,x.enc),false);
    assert.equal(fightProgress(x.state,c,x.enc)[0]?.d.gained,18);
});
test('offensive PP: a strong spectator cannot qualify a skill aimed only at trivial foes, even after retaliation',()=>{
    const x=combat();x.enc.pp.threatened=true;hit(x,'weak');assert.deepEqual(fightProgress(x.state,c,x.enc),[]);
});
test('offensive PP: one qualifying AoE target is enough; repeated use, truncated log and reload keep a single award',()=>{
    const x=combat();hit(x,'weak');hit(x);hit(x);x.enc.log=[];
    const y=JSON.parse(JSON.stringify(x.enc));const es=fightProgress(x.state,c,y);assert.equal(es.length,1);
    es.forEach(e=>applyEvent(x.state,e));assert.deepEqual(fightProgress(x.state,c,y),[]);
});
for(const condition of ['defeated','escaped'])test(`offensive PP: ${condition} gives none`,()=>{const x=combat();hit(x);x.enc.combatants.pc.current[condition]=true;assert.deepEqual(fightProgress(x.state,c,x.enc),[]);});
test('defensive PP still needs retaliation; old encounters and Rule1 keep their former qualification',()=>{
    const x=combat();x.enc.pp.used['mage.arcane_ward']='a defense under attack';assert.deepEqual(fightProgress(x.state,c,x.enc),[]);
    x.enc.pp.threatened=true;assert.equal(fightProgress(x.state,c,x.enc).length,1);
    x.state.meta.ruleset=1;hit(x);assert.deepEqual(fightProgress(x.state,c,x.enc),[]);
});
function shop(){const s=emptyState();for(const e of startCampaign(c,{runtime:'v4',ruleset:2,seed:11}))applyEvent(s,e);
    s.scene.at='loc.shop';s.places['loc.shop']={id:'loc.shop',name:'Alda smith workshop',kind:'interior'};
    s.entities['npc.alda']={id:'npc.alda',kind:'npc',name:'Alda',at:'loc.shop',status:'alive',descriptors:['smith']};
    s.scene.present=['npc.alda'];s.entities.pc.sheet.gold=2000;s.last.outcome={c:true};return s;}
function publish(s,what='superior F-Rank sword',price=60,qty=1){return applyWorld(s,c,{scene:s.scene.at,expected:{},deltas:[{seq:1,type:'offer',seller:'npc.alda',lines:[{what,kind:'goods',equipment:true,qty,price_gold:price,said:`I offer ${qty} ${what} for ${price} gold.`}]}]},{msg:20,prose:`I offer ${qty} ${what} for ${price} gold.`});}
const offered = r=>r.events.find(e=>e.t==='offer.created' && !e.d.offer.stock)?.d.offer;
for(const [quality,price] of [['fine',140],['superior',260],['exceptional',480]])test(`new ${quality} F weapon has the same retail price as specialist stock`,()=>{
    const s=shop(),r=publish(s,`${quality} F-Rank sword`);assert.equal(offered(r).lines[0].price_gold,price);
    const es=[];openEquipmentStock(s,c,e=>{es.push(e);applyEvent(s,e);});assert.equal(es.find(e=>e.d.offer.lines[0].profile.quality===quality).d.offer.lines[0].price_gold,price);
});
test('armor uses profile value; quantities use unit retail; E gear is not forced into F prices',()=>{
    assert.equal(offered(publish(shop(),'fine F-Rank plate armor')).lines[0].price_gold,itemProfile(c,{name:'fine F-Rank plate armor',balance:true}).value_gold);
    assert.equal(offered(publish(shop(),'superior F-Rank sword',60,2)).lines[0].price_gold,520);
    assert.equal(offered(publish(shop(),'superior E-Rank sword')).lines[0].price_gold,60);
});
test('repeated prose never reprices an already stored same-goods bargain',()=>{
    const s=shop();const old={id:'offer.old',seller:'npc.alda',at:s.scene.at,status:'open',canon:false,turn:s.turn,lines:[{id:'l1',what:'superior F-Rank sword',kind:'goods',equipment:true,qty:1,price_gold:60,profile:itemProfile(c,{name:'superior F-Rank sword',balance:true})}]};s.offers[old.id]=structuredClone(old);
    const r=publish(s);assert.deepEqual(r.state.offers[old.id],old);assert.ok(!offered(r));
    const sel=pickLines(old),es=[];assert.equal(bookPurchase(r.state,e=>{es.push(e);applyEvent(r.state,e);},{offer:old,picks:sel.picks,gold:60,content:c,objectId:()=> 'obj.old'}).error,undefined);assert.equal(r.state.entities.pc.sheet.gold,1940);
});
// B1 (.130): no campaign keeps the historical flexible price; a state without the old flag gets the current retail price
test('B1: a state without the old balance flag gets the current F retail price',()=>{const s=shop();delete s.meta.f_balance;assert.equal(offered(publish(s)).lines[0].price_gold,260);});
test('a mixed AoE records the worthy target independently of its primary target',()=>{
 const x=combat();noteUse(x,{actor:'pc',kind:'attack',skill:'mage.arcane_bolt',target:'weak',strikes:[{target:'weak'},{target:'strong'}]});assert.equal(fightProgress(x.state,c,x.enc).length,1);
});
test('illegal attacks and living opposition do not gain the new award (B1: no historical variant)',()=>{
 const x=combat();noteUse(x,{actor:'pc',kind:'attack',skill:'mage.arcane_bolt',illegal:'out of range',strikes:[{target:'strong'}]});assert.deepEqual(fightProgress(x.state,c,x.enc),[]);
 hit(x);x.enc.combatants.strong.current.defeated=false;assert.deepEqual(fightProgress(x.state,c,x.enc),[]);
 // B1 (.130): the award is the current rule; a state without the old flag gains it the same way
 x.enc.combatants.strong.current.defeated=true;const award=fightProgress(x.state,c,x.enc);assert.equal(award.length,1);
 delete x.state.meta.f_balance;assert.deepEqual(fightProgress(x.state,c,x.enc),award);
});
test('an already correct new price can fulfill explicit advance consent normally',()=>{
 const s=shop();s.decisions=[{id:'dec.buy',kind:'purchase',turn:s.turn,seq:1,at:s.scene.at,seller:'npc.alda',what:'superior F-Rank sword',qty:1,max_gold:260,any_price:false}];
 const r=publish(s,'superior F-Rank sword',260);assert.equal(r.events.filter(e=>e.t==='transaction.completed').length,1);assert.equal(r.state.entities.pc.sheet.gold,1740);
});
// Handel Stufe 1.2 (Fachplan Handel 11 §3.1 „Kein Zwischenzustand“, R3; HF1-A) ersetzt „non-gear goods and lodging retain
// their narrated prices“: Heilware hat ab Stufe 1 ihren Katalogwert als Engine-Preis; Unterkunft bleibt bis Stufe 2 erfasst
test('healing goods take their catalog price from stage 1 on; lodging keeps its narrated price until stage 2',()=>{
 const s=shop();const deltas=[{seq:1,type:'offer',seller:'npc.alda',lines:[{what:'healing potion',kind:'goods',qty:1,price_gold:7,said:'7 gold for the potion.'},{what:'a room',kind:'service',service:'lodging',qty:1,price_gold:9,said:'9 gold for the room.'}]}];
 const r=applyWorld(s,c,{scene:s.scene.at,expected:{},deltas},{msg:20,prose:'7 gold for the potion. 9 gold for the room.'});
 const potion=offered(r).lines[0].profile?.value_gold;assert.ok(Number.isInteger(potion)&&potion!==7,'the catalog value of the potion');
 assert.deepEqual(offered(r).lines.map(l=>[l.price_gold,l.src??null]),[[potion,'engine'],[9,null]]);
 assert.ok(r.system.some(x=>/^PREISSCHILD — .*healing potion · \d+ Gold \(erzählt: 7 Gold; es gilt der Engine-Preis\)$/.test(x)),JSON.stringify(r.system));
});
test('real victory books PP while LP retains the old gate and no unrecorded development pattern is invented',async()=>{
 const { initEncounter, runCombat, endEncounterEvents }=await import('../../src/combat.js');
 const { scaleCreature }=await import('../../src/npcgen.js');const { scriptedDice }=await import('../helpers.js');
 const g=new Game(c);g.input('Mage');g.input('Arcane Bolt + Arcane Ward');g.state.meta.f_balance=true;
 for(const e of [{t:'entity.created',d:{entity:{id:'mon.test',kind:'creature',name:'Wolf',descriptors:['wolf'],anchor:'wolf',species:'wolf',status:'alive',location:g.state.scene.location,profile:{...scaleCreature(c.anchors.get('wolf'),1,'normal',c),hp:1,max_hp:1}}}},{t:'scene.entered',d:{id:'mon.test',band:'MEDIUM',cover:'none'}},{t:'scene.awareness',d:{id:'mon.test',level:'aware'}}])applyEvent(g.state,e);
 const dice=scriptedDice({variance:[1,1,1]});const enc=initEncounter(g.state,c,dice,{actor:'pc',target:'mon.test',skill:'mage.arcane_bolt'},[{id:'mon.test',side:'hostile'}],'enc.actual123');
 runCombat({state:g.state,content:c,dice,enc,c:true},{kind:'attack',target:'mon.test',skill:'mage.arcane_bolt'});
 assert.equal(enc.combatants['mon.test'].current.defeated,true);assert.equal(enc.pp.threatened,false);
 const result=endEncounterEvents(g.state,c,enc);assert.equal(result.events.filter(e=>e.t==='skill.progress').length,1);
 assert.ok(!result.events.some(e=>e.t==='growth.noted'||e.t==='growth.progress'||e.t==='growth.evidence'));
});
test('D: a bounded package buys all corrected lines atomically',()=>{
 const s=shop();s.decisions=[{id:'dec.buy',kind:'purchase',turn:s.turn,seq:1,at:s.scene.at,seller:'npc.alda',what:'superior F-Rank sword and fine F-Rank plate armor',qty:null,max_gold:1000,any_price:true}];
 const r=applyWorld(s,c,{scene:s.scene.at,expected:{},deltas:[{seq:1,type:'offer',seller:'npc.alda',lines:[{what:'superior F-Rank sword',kind:'goods',equipment:true,qty:1,price_gold:60,said:'60 gold for the sword.'},{what:'fine F-Rank plate armor',kind:'goods',equipment:true,qty:1,price_gold:30,said:'30 gold for the armor.'}]}]},{msg:20,prose:'60 gold for the sword. 30 gold for the armor.'});
 assert.equal(r.state.entities.pc.sheet.gold,1668);assert.equal(r.events.filter(e=>e.t==='transaction.completed').length,1);assert.equal(r.events.filter(e=>e.t==='object.created').length,2);
 assert.deepEqual(offered(r).lines.map(l=>l.price_gold),[260,72]);
});
