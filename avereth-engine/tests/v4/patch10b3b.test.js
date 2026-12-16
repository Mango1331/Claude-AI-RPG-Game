import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { loadProductContent } from '../helpers.js';
import { campaign, inject, say } from './patch8_lib.js';
import { transferCargo, deliveryStatus, additionalContainerReturn } from '../../src/v4/delivery.js';
import { applyEvent } from '../../src/state.js';
import { applyWorldLegacy as applyWorld } from './finance_legacy.js'; // Build .142: pre-delta-1.13 scripted answers
import { resolveCommandsLegacy as resolveCommands } from './finance_legacy.js'; // Build .142: pre-cmd-1.8 scripted commands
import { boardFor } from '../../src/v4/runtime.js';
import { buildContext } from '../../src/context.js';
const content = await loadProductContent();
const base = (await campaign(content, { legacyPrivateQuests: true })).state();
const original = JSON.parse(fs.readFileSync(new URL('./fixtures/run7_delivery.json', import.meta.url)));
function delivery() {
    const s = structuredClone(base), f = structuredClone(original);
    Object.assign(s.places, f.places); s.scene = f.scene; s.entities[f.recipient.id] = f.recipient;
    s.quests = { [f.quest.id]: f.quest }; s.objects = { [f.object.id]: f.object };
    return s;
}
function give(s, mutate = () => {}) {
    const x = Object.values(s.objects)[0]; mutate(x, s); const events = [];
    transferCargo(s, content, e => { events.push(e); applyEvent(s, e); }, x, { entity: 'npc.garrett' }, 1, 2);
    return events.filter(e => e.t === 'quest.delivered');
}
test('3B Run 7 original cargo and actual present recipient produce one receipt despite wording', () => {
    const s = delivery(); assert.equal(give(s).length, 1);
    assert.equal(deliveryStatus(Object.values(s.quests)[0]), null);
    assert.equal(give(s).length, 0, 'same origin cannot count twice');
});
for (const [label, change] of [
    ['cloth bound to same quest', x => x.name = 'oiled cloth'],
    ['supporting document', x => { x.kind = 'document'; x.name = 'signed letter about the locked case'; }],
    ['foreign quest', x => x.for_quests = ['quest.other']],
    ['absent recipient', (x,s) => s.scene.present = ['pc']],
    ['wrong place', (x,s) => s.scene.at = 'loc.ashbridge'],
    ['contract slip', (x,s) => { delete s.objects[x.id]; x.id = 'obj.slip.some_contract'; s.objects[x.id] = x; }],
]) test(`3B delivery rejects ${label}`, () => assert.equal(give(delivery(), change).length, 0));
function stall() {
    const s = structuredClone(base); s.entities['npc.tam'] = { id: 'npc.tam', kind: 'npc', name: 'Tam', status: 'alive', descriptors: ['fishmonger'], location: s.scene.location, at: s.scene.at };
    s.scene.present.push('npc.tam'); s.last = { input: 'I ask about work.', outcome: { c: true, auth: { c: true } } }; return s;
}
const line = (what, service='other') => ({ what, kind: 'service', service, qty: 1, price_gold: 1, said: '1 gold' });
test('3B employer offer becomes private paid work, never a service purchase', () => {
    const s = stall(); const r = applyWorld(s, content, {expected:{},deltas:[{seq:1,type:'offer',seller:'npc.tam',lines:[line('keeping gulls off his stall for the morning')]}]}, {msg:200,prose:'1 gold for the morning, and you keep the gulls off my tables. You stand there and start now.'});
    assert.equal(Object.values(r.state.offers).filter(o=>o.seller==='npc.tam').length, 0);
    const q = Object.values(r.state.quests).find(q=>q.kind==='private'); assert.ok(q); assert.equal(q.payout_gold, 1);
    assert.equal(r.state.entities.pc.sheet.gold, s.entities.pc.sheet.gold);
});
test('3B buying legitimate lodging stays a purchase offer', () => {
    const s=stall();const r=applyWorld(s,content,{expected:{},deltas:[{seq:1,type:'offer',seller:'npc.tam',lines:[line('a bed for tonight','lodging')]}]},{msg:200,prose:'You can rent a bed for 1 gold.'});
    assert.ok(Object.values(r.state.offers).some(o=>o.seller==='npc.tam'));
});
test('3B old misclassified service cannot charge an explicit employee acceptance', () => {
    const s=stall(); s.offers.work={id:'work',seller:'npc.tam',status:'open',lines:[{id:'l1',...line('guarding the stall')}]};
    const before=s.entities.pc.sheet.gold, events=[];
    resolveCommands(s,content,[{seq:1,type:'offer.accept',offer:'work',quote:"I'll work the morning shift."}],e=>{events.push(e);applyEvent(s,e);},{c:true,msg:200});
    assert.equal(s.entities.pc.sheet.gold,before); assert.ok(!events.some(e=>e.t==='service.granted'));
});
function hall() {const s=stall();s.places.hall={id:'hall',name:'Guild hall',kind:'guild_hall',parent:s.scene.location,tags:['guild_hall']};s.scene.at='hall';return s;}
test('3B asking for jobs in a hall can generate the real board even if planner returned other', () => {
    assert.ok(boardFor(hall(),content,[{seq:1,type:'other',quote:'Are there any available jobs?'}],{c:true}));
});
test('3B ordinary conversation never generates a board',()=>assert.equal(boardFor(hall(),content,[{seq:1,type:'other',quote:'How is your family?'}],{c:true}),null));
test('3B narrator always has an authoritative board boundary, even before first board generation',()=>{
    const s=hall();
    const block=buildContext(s,content,{input:'Hello',outcome:{c:true},budget:4000}).text;
    assert.match(block,/OFFICIAL GUILD OFFERS/);
    assert.match(block,/\[listed\] contract stays available when an NPC takes the paper copy/);
});
test('3B additional container returns are clause-specific',()=>{
    const q={task:'Deliver the crate.',desired_end_state:'It reaches the healer.'};
    assert.equal(additionalContainerReturn(q,'You must bring back the empty crate to the shop'),true);
    assert.equal(additionalContainerReturn(q,'The crate must go back to the shop'),true);
    assert.equal(additionalContainerReturn(q,'The wagon must be back by noon'),false);
});
test('3B NPC providing guard service remains a normal sale, not employment',()=>{
    const s=stall();const r=applyWorld(s,content,{expected:{},deltas:[{seq:1,type:'offer',seller:'npc.tam',lines:[line('guarding your stall')]}]},{msg:200,prose:"For 1 gold I will guard your stall. You stand here while I protect it."});
    assert.ok(Object.values(r.state.offers).some(o=>o.seller==='npc.tam')); assert.equal(Object.values(r.state.quests).filter(q=>q.kind==='private').length,0);
});
test('3B private unpaid help is still possible',()=>{
    const s=stall();const r=applyWorld(s,content,{expected:{},deltas:[{seq:1,type:'quest.offer',giver:'npc.tam',title:'Help mend the net',reward_gold:0,objectives:['Mend the net'],proof:[]}]},{msg:200,prose:'Tam asks for voluntary help with his net.'});
    assert.ok(Object.values(r.state.quests).some(q=>q.kind==='private'&&q.payout_gold===0));
});
test('3B a phantom official notice cannot be persisted as a private quest',()=>{
    const s=hall();const r=applyWorld(s,content,{expected:{},deltas:[{seq:1,type:'quest.offer',giver:'npc.tam',title:'Lost Lamb',reward_gold:10,objectives:['Find lamb'],proof:[]}]},{msg:200,prose:'On the Guild board: Lost Lamb, a new official Guild contract.'});
    assert.ok(!Object.values(r.state.quests).some(q=>q.title==='Lost Lamb'));
    assert.ok(r.events.some(e=>e.t==='overreach.noted'&&e.d.kind==='guild_listing'));
});
test('3B old-day listings are not presented as selectable offers',()=>{
    const s=hall();s.clock.minute=3000;s.quests.old={id:'old',kind:'guild_contract',status:'listed',title:'Stale notice',source:{branch:s.scene.location,listed:{day:1}}};
    const block=buildContext(s,content,{input:'Hello',outcome:{c:true},budget:4000}).text;
    assert.ok(!block.includes('- old: Stale notice [listed]'));
});
test('3B accepted private work settles through actual employer payment, not a reversed purchase',()=>{
    const s=stall(), before=s.entities.pc.sheet.gold;
    const offered=applyWorld(s,content,{expected:{},deltas:[{seq:1,type:'quest.offer',giver:'npc.tam',title:'Morning watch',reward_gold:1,objectives:['Watch the stall until noon'],proof:[]}]},{msg:201,prose:'Tam offers 1 gold to watch his stall until noon.'});
    const q=Object.values(offered.state.quests).find(q=>q.title==='Morning watch');
    const out = resolveCommands(offered.state,content,[{seq:1,type:'quest.accept',quest:q.id,quote:'I accept the morning watch.'},
        {seq:2,type:'activity',kind:'work',what:'watching the stall',minutes:null,until:'noon',job:q.id,quote:'I watch the stall until noon.'}],e=>applyEvent(offered.state,e),{c:true,msg:202});
    offered.state.last = { ...offered.state.last, input: 'I accept the morning watch. I watch the stall until noon.', outcome: out };
    const paid=applyWorld(offered.state,content,{expected:{},deltas:[{seq:1,type:'quest.close',quest:q.id,status:'completed',by:'npc.tam'},{seq:2,type:'coin.gift',from:'npc.tam',gold:1,said:'1 gold',why:'wage for completed morning watch'}]},{msg:203,prose:'At noon Tam confirms the watch is finished and hands him 1 gold for his work.'});
    assert.equal(paid.state.quests[q.id].status,'completed');assert.equal(paid.state.entities.pc.sheet.gold,before+1);
    assert.equal(paid.events.filter(e=>e.t==='coin.changed').length,1);assert.ok(!paid.events.some(e=>e.t==='service.granted'));
});
test('3B separate unbound lookalike cannot replace original bound cargo',()=>{
    const s=delivery(), originalObject=Object.values(s.objects)[0];
    const fake={...structuredClone(originalObject),id:'obj.fake',name:'locked case of instruments and bandages',for_quests:[]};
    s.objects={ [fake.id]:fake,[originalObject.id]:originalObject };assert.equal(give(s).length,0);
});
test('3B partial original cargo preserves capacity and replayed receipts',()=>{
    const s=delivery(),x=Object.values(s.objects)[0],q=Object.values(s.quests)[0];x.qty=2;q.objectives[0].qty=2;
    assert.equal(give(s).length,1);assert.equal(deliveryStatus(q)?.ok,false);
    assert.equal(give(s).length,1);assert.equal(deliveryStatus(q),null);assert.equal(give(s).length,0);
    assert.equal(q.deliveries.reduce((n,r)=>n+r.qty,0),2);
    const replay=structuredClone(s);for(const receipt of q.deliveries)applyEvent(replay,{t:'quest.delivered',d:{id:q.id,receipt}});
    assert.deepEqual(replay.quests[q.id].deliveries,q.deliveries);
});
test('3B ambiguous agreement to old work offer asks rather than charging; explicit hiring still buys',()=>{
    for(const [quote,buy] of [["Deal, I'm in.",false],['I hire you to guard the stall for 1 gold.',true]]) {
        const s=stall();s.offers.work={id:'work',seller:'npc.tam',status:'open',lines:[{id:'l1',...line('guarding the stall')}]};
        const before=s.entities.pc.sheet.gold;
        resolveCommands(s,content,[{seq:1,type:'offer.accept',offer:'work',quote}],e=>applyEvent(s,e),{c:true,msg:200});
        assert.equal(s.entities.pc.sheet.gold,before-(buy?1:0));
    }
});
test('3B natural job inquiry books real listings once through the product planner path',async()=>{
    const g=await campaign(content); inject(g,[{t:'place.created',d:{place:{id:'loc.alderwatch.test_hall',name:'Guild hall',kind:'interior',parent:g.state().scene.location,tags:['guild_hall']}}},{t:'scene.moved',d:{at:'loc.alderwatch.test_hall',place:'Guild hall'}}]);
    g.listings=Array.from({length:5},(_,i)=>({title:`Cull the wolves at Farm ${i}`,client:`Farmer ${i}`,rank:'Novice',level:1,qtype:'minor',payout_gold:50,task:`Cull one wolf at Farm ${i}.`,desired_end_state:`The wolf at Farm ${i} is defeated.`,objectives:[{verb:'DEFEAT',what:'wolf',qty:1,where:`Farm ${i}`}],proof:[]}));
    // B1 (.130): the current Novice board profile (world progression): each farm hunt with its habitat in an F window
    for(const [i,[min,max,level]] of [[1,1,1],[4,7,4],[8,11,8],[1,3,2]].entries())Object.assign(g.listings[i],{level,qtype:level>1?'standard':'minor',habitat:{species:'wolf',anchor:'wolf',min_level:min,max_level:max}});
    g.listings[4] = { ...g.listings[4], title: 'Clear Old Crown Catacombs', task: 'Clear level 1. Danger: a group may overwhelm a solo beginner.', objectives: [{ verb: 'DEFEAT', what: 'restless skeletons', qty: null, unit: null, where: 'Old Crown Catacombs, level 1' }] };
    await say(g,'Are there any available jobs?');
    // ADAPTED (Questarchitektur): the five notices and the engine's start fight of a first F board; no generator call
    const listedNow=Object.values(g.state().quests).filter(q=>q.kind==='guild_contract'&&q.status==='listed').map(q=>q.id);
    assert.equal(listedNow.length,6);
    const calls=g.calls.filter(c=>c.purpose==='board').length;assert.equal(calls,0);
    await g.reply('The clerk describes the five listed contracts.');
    await say(g,'What jobs are available?',{type:'other',what:'Ask about available jobs'});
    assert.equal(g.calls.filter(c=>c.purpose==='board').length,calls,'same-day list is reused');
    assert.deepEqual(Object.values(g.state().quests).filter(q=>q.kind==='guild_contract'&&q.status==='listed').map(q=>q.id),listedNow,'booked once');
});
