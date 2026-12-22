import test from 'node:test';
import assert from 'node:assert/strict';
import { foldChat, rec, inputRecordError } from '../../src/host.js';
import { actionPrefix, validateActionSelection } from '../../src/action_input.js';
import { tradeDraft, counterOffers, saleStock, localOffers } from '../../src/trade_input.js';
import { prepareGenerationAsync, processReplyAny, runExtraction, onSwipedV4, refreshRevisionDisplay, campaignStart } from '../../src/v4/runtime.js';
import { previewCommand, previewOnCopy } from '../../src/v4/commands.js';
import { fitting } from '../../src/ui/stage/counter-fit.js';
import { gearOfferProfile, gearRetailPrice, itemProfile, valueOf } from '../../src/v4/items.js';
import { heldAmmo } from '../../src/v4/trade.js';
import { shopChat, exampleChat, party, expectedCounterPrices } from './counter_fixture.js';
import { loadProductContent } from '../helpers.js';
import { ENGINE_VERSION } from '../../src/util.js';

const content = await loadProductContent();
const {armor,potions:[hp,mp,sta],F:[,,fine]}=expectedCounterPrices(content);
// Keep the original balances after a complete basket even when retail prices change.
const armorPurse=armor.reduce((s,n)=>s+n,116), potionPurse=5*(hp+mp+sta)+85;
const reload = chat => JSON.parse(JSON.stringify(chat));
function fold(chat) {
    const {state,errors} = foldChat(reload(chat));
    assert.deepEqual(errors,[]);
    return state;
}
const coin = s => s.entities.pc.sheet.gold;
const offers = s => counterOffers(s,content,party);
const order = (s, o, rows) => tradeDraft(s,content,{kind:'trade.accept',party,offer:o.id,rows});
function input(chat, counts, o) {
    const state = fold(chat);
    o ||= offers(state)[0];
    const draft = order(state,o,counts.map((units,i)=>({id:o.lines[i].id,units})));
    assert.ok(draft.routine,draft.reason);
    return {v:1, id:'input', revision:1, selection:{id:'select', ...draft.selection},
        mode:'hud_roleplay', base_revision:actionPrefix(chat), text:draft.label, label:draft.label, tradeRoutine:true};
}
const noModel = async () => { throw Error('unexpected model request'); };
async function run(chat, action, open=false) {
    const rules = structuredClone(content);
    if (open) rules.rules.pulse.force = {open,kind:'life'};
    chat.push({is_user:true, mes:action.text,extra:{avereth_action_input:action}});
    const result = await prepareGenerationAsync(chat,rules,{llm:noModel});
    const events = rec(chat.at(-1)).events;
    return {result, events, state:fold(chat), rules};
}
const bookings = events => events.filter(e=>e.t==='transaction.completed').length;
test('Counter · a single paid basket survives reload. Rest and stock persist across repeats', async()=>{
    const chat = shopChat(content,'alchemist',potionPurse);
    const before = fold(chat);
    const a = input(chat,[2,3]);
    const {result,events,state} = await run(chat,a);
    assert.equal(result.action,'panels');
    const firstCost=2*hp+3*mp;
    assert.match(result.panels[0],new RegExp('TRADE.*\nPurchased.*2 × Healing Potion.*3 × Mana Potion.*\n−'+firstCost+' Gold'));
    assert.equal(bookings(events),1);
    assert.equal(events.filter(e=>e.t==='turn.begun').length,1);
    assert.equal(events.filter(e=>e.t==='pulse.rolled').length,0);
    assert.equal(coin(state),potionPurse-firstCost);
    assert.equal(coin(before),potionPurse);
    assert.deepEqual(Object.values(state.objects).filter(o=>o.source?.how==='bought').map(o=>o.qty),[2,3]);
    assert.deepEqual(offers(state)[0].lines.map(l=>l.sold || 0),[2,3,0]);
    assert.equal(order(state,offers(state)[0],[{id:'hp',units:4}]).ok,false);
    chat.at(-1).is_system = true;
    const saved=reload(chat);
    for(const type of ['normal','swipe','regenerate']) {
        await prepareGenerationAsync(saved,content,{type,llm:noModel});
        assert.deepEqual(saved,reload(chat));
    }
    const replay = await run(reload(saved),a);
    assert.equal(replay.result.action,'not_executed');
    assert.equal(bookings(replay.events),0);
    const second = await run(saved,input(saved,[3,2,5]));
    assert.equal(second.result.action,'panels');
    // Handel Stufe 1.2 (Fachplan Handel 11 §7.2; ENT-438): das Regal hat Bestand ample, ein neues Los steht sofort da
    const fresh = offers(second.state).filter(o=>!o.bid);
    assert.deepEqual(fresh.map(o=>o.lines.map(l=>[l.what,l.qty,l.sold||0,l.stock])),[[['Healing Potion',5,0,'ample'],['Mana Potion',5,0,'ample'],['Stamina Tonic',5,0,'ample']]]);
    assert.notEqual(fresh[0].id,a.selection.offer);
    assert.equal(coin(second.state),85);
});
test('Counter · 120 fangs and part of a second stack in a single bid, no implicit sale of other goods',async()=>{
    const chat=shopChat(content,'hide buyer');
    const order=input(chat,[120,5]);
    const {result,state,events}=await run(chat,order);
    assert.equal(result.action,'panels');
    assert.equal(bookings(events),1);
    assert.equal(coin(state),915);
    assert.equal(state.objects['obj.test.fang'].holder.entity,party);
    assert.equal(state.objects['obj.test.pelt'].qty,3);
    assert.equal(state.objects['obj.test.claw'].qty,22);
    assert.equal(Object.values(state.objects).find(o=>o.material==='pelt' && o.holder.entity===party).qty,5);
    assert.equal(state.offers[order.selection.offer].status,'accepted');
    assert.equal(state.offers[order.selection.offer].lines.length,2);
    assert.equal(offers(state)[0].price_gold,99);
    assert.equal(validateActionSelection(order.selection,state,content).ok,false);
});
test('Counter · the copy used by fittings and previews cannot spend coin, equip or roll dice',()=>{
    for (const role of ['staffmaker','armorer','blacksmith']) {
        const s=fold(shopChat(content,role)), before=structuredClone(s);
        const o=offers(s)[0], l=o.lines[0], fit=fitting(s,content,l);
        assert.equal(o.stock,'f_gear');
        assert.ok(fit.stats.length);
        if (role==='staffmaker') {
            assert.deepEqual(fit.stats,[['MATK',10,14]]);
            assert.deepEqual(fit.skills.find(r=>r[0]==='Flame Lance'),['Flame Lance',40.25,44.25]);
            delete fit.preview.entities.pc.sheet.equipment.weapon;
        }
        const draft=order(s,o,[{id:l.id,units:1}]);
        const valid=validateActionSelection({id:'s',...draft.selection},s,content);
        assert.equal(previewCommand(s,content,valid.mapped.commands[0]).status,'resolved');
        assert.deepEqual(s,before);
    }
});
test('Counter · no phantom stock or disclosures. No pledged, equipped or missing items',()=>{
    for (const [role,count] of [['staffmaker',3],['provisioner',1],['retired alchemist',0],['guard',0],['hide buyer',1],['alchemist',1]]) {
        const s=fold(shopChat(content,role));
        assert.equal(offers(s).length,count);
    }
    for (const change of [s=>s.scene.present=[],s=>s.scene.concealed=[party],s=>s.entities[party].status='dead',
        s=>s.entities[party].at='remote',s=>s.pending_combat=['pending'],s=>s.scene.awareness[party]='unaware',s=>s.scene.threats=[party],
        s=>s.party={members:{[party]:{mode:'active'}}},s=>s.facts['f.counter'].visibility='secret',s=>s.places[s.scene.at]={kind:'wilderness',name:'Desert'}]) {
        const s=fold(shopChat(content)); change(s); assert.deepEqual(offers(s),[]);
    }
    const s=fold(shopChat(content,'hide buyer'));
    s.objects['obj.test.fang'].for_quests=['q'];
    s.objects['obj.test.pelt'].source.proceeds='agreement';
    s.entities.pc.sheet.equipment.weapon={object:'obj.test.claw',id:'worn'};
    assert.equal(saleStock(s,content).some(o=>o.id==='obj.test.claw'),false);
    assert.deepEqual(offers(s),[]);
});
test('Counter · stale prices, wrong owner, bad amounts and changed input cannot issue a quote',async()=>{
    const chat=shopChat(content,'hide buyer'), a=input(chat,[2]);
    for (const change of [v=>v.selection.total_gold++,v=>v.selection.terms[0].gold++,v=>v.selection.rows[0].units=0,
        v=>v.selection.rows.push(v.selection.rows[0]),v=>v.selection.party='pc',v=>v.text+=' unless it rains.',
        v=>v.mode='hud_free',v=>v.tradeRoutine=false,v=>v.base_revision='old']) {
        const v=structuredClone(a);change(v);
        const {result,events,state}=await run(reload(chat),v);
        assert.equal(result.action,'not_executed');
        assert.equal(events.some(e=>['offer.created','coin.changed','object.moved'].includes(e.t)),false);
        assert.equal(coin(state),380);
    }
    const poor=fold(shopChat(content,'alchemist',23));
    assert.match(order(poor,offers(poor)[0],[{id:'hp',units:1}]).reason,/balance/i);
    const s=fold(chat);
    s.objects['obj.test.fang'].holder={entity:party};
    assert.equal(validateActionSelection(a.selection,s,content).ok,false);
});
test('Counter · an actual counteroffer takes precedence. Conditions stay in the dialogue',async()=>{
    const chat=shopChat(content,'hide buyer'), old=input(chat,[1]);
    const o={id:'offer.story',at:fold(chat).scene.at,seller:party,bid:true,status:'open',terms:'firm',price_gold:24,
        lines:[{id:'l1',object:'obj.test.fang',what:'Wolf Fang',kind:'goods',qty:3,price_gold:24}]};
    rec(chat.at(-1)).events.push({t:'offer.created',d:{offer:o}});
    const state=fold(chat);
    assert.equal(validateActionSelection(old.selection,state,content).ok,false);
    assert.equal(offers(state)[0].id,o.id);
    const a=input(chat,[3]);
    const accepted=await run(reload(chat),a);
    assert.equal(coin(accepted.state),404);
    assert.equal(accepted.state.offers[o.id].price_gold,24);
    o.lines[0].price_gold=o.price_gold=21;
    assert.equal(validateActionSelection(a.selection,fold(chat),content).ok,false);
    o.terms='conditional';
    assert.deepEqual(offers(fold(chat)),[]);
    assert.equal(localOffers(fold(chat),party)[0].terms,'conditional');
});
test('Counter · open PULSE retains one booking through narrated answer and extraction, classic text stays narrated',async()=>{
    const chat=shopChat(content,'staffmaker');
    const {result,events,rules}=await run(chat,input(chat,[1]),true);
    assert.equal(result.action,'context');
    assert.equal(bookings(events),1);
    assert.ok(events.some(e=>e.t==='pulse.rolled' && e.d.open));
    const i=chat.push({is_user:false,mes:'Maren nods and glances at the door.',extra:{}})-1;
    processReplyAny(chat,i,rules);
    await runExtraction(chat,i,rules,async()=>'{"type":"nothing"}');
    assert.equal(rec(chat[i]).extraction.status,'applied');
    assert.equal(coin(fold(chat)),380-fine);
    const classic=shopChat(content,'staffmaker'),a=input(classic,[1]);
    delete a.tradeRoutine;
    a.text+=' Thank you.';
    assert.equal((await run(classic,a)).result.action,'context');
});
test('Counter · identical new intent respects the PULSE repeat guard. Post-booking edits stop replay',async()=>{
    const chat=shopChat(content);
    await run(chat,input(chat,[1]));
    chat.at(-1).is_system=true;
    const second=await run(chat,input(chat,[1]));
    assert.equal(second.result.action,'panels');
    assert.equal(coin(second.state),380-2*hp);
    const m=chat.at(-1);
    m.mes+=' edit';
    assert.equal(inputRecordError(m,chat.length-1).type,'action.input_changed');
    assert.equal((await prepareGenerationAsync(chat,content,{llm:noModel})).action,'abort');
    assert.equal(bookings(rec(m).events),1);
});

test('Counter · ordinary buyback of loose stock at half the lower of paid price and guide',async()=>{
    for (const [role,paid,guide] of [['staffmaker',fine,140],['armorer',armor[0],72],['blacksmith',fine,140],['alchemist',hp,24]]) {
        const bidGold=Math.floor(Math.min(paid,guide)/2);
        const chat=shopChat(content,role);
        const first=await run(chat,input(chat,[1]));
        chat.at(-1).is_system=true;
        const s=first.state;
        const bid=offers(s).find(o=>o.bid);
        assert.equal(bid.price_gold,bidGold);
        const obj=s.objects[bid.lines[0].object];
        assert.equal(obj.source.paid_each,paid);
        const alt=structuredClone(s);
        if (obj.profile.kind==='gear') alt.entities.pc.sheet.equipment[obj.profile.slot]={object:obj.id,id:'worn'};
        else delete alt.objects[obj.id].source.paid_each;
        assert.equal(offers(alt).some(o=>o.bid),false);
        const second=await run(chat,input(chat,[1],bid));
        assert.equal(second.result.action,'panels');
        assert.equal(coin(second.state),380-paid+bidGold);
        assert.equal(second.state.objects[obj.id].holder.entity,party);
        assert.equal(offers(second.state).some(o=>o.bid),false);
    }
});
test('Counter · role and presence can recover unissued specialist stock without duplicating a settled article',()=>{
    const s=fold(shopChat(content,'staffmaker'));
    const original=offers(s).map(o=>o.id);
    delete s.entities[party].at;
    s.offers={};
    const projected=offers(s);
    assert.deepEqual(projected.map(o=>o.id),original);
    assert.deepEqual(s.offers,{});
    s.offers[original[0]]={...projected[0],status:'accepted'};
    assert.deepEqual(offers(s).map(o=>o.id),original.slice(1));
});

function multiple(chat, list=offers(fold(chat))) {
    const rows = list.map(o=>({offer:o.id,id:o.lines[0].id,units:1}));
    const d = tradeDraft(fold(chat),content,{kind:'trade.accept',party,rows});
    assert.ok(d.routine,d.reason);
    return {...input(chat,[1],list[0]),selection:{id:'select',...d.selection},text:d.label,label:d.label};
}
test('Counter II · all ranks share a basket. One turn, no pulse, all original receipts and no replay',async()=>{
    const chat=exampleChat(content,'ranks');
    const chosen=offers(fold(chat)).filter(o=>o.lines[0].profile?.quality==='fine');
    const a=multiple(chat,chosen);
    assert.deepEqual(a.selection.terms.map(t=>t.gold),[fine,350,420,702,1056,1482,1980]);
    const {state,result,events}=await run(chat,a);
    assert.equal(result.action,'panels');
    assert.equal(coin(state),10000-a.selection.total_gold);
    assert.equal(bookings(events),7);
    assert.equal(events.filter(e=>e.t==='turn.begun').length,1);
    assert.ok(!events.some(e=>e.t==='pulse.rolled'));
    assert.deepEqual(Object.values(state.objects).filter(o=>o.source?.how==='bought').map(o=>o.profile.rank),content.rules.ranks.order);
    chat.at(-1).is_system=true;
    assert.equal(coin(fold(reload(chat))),coin(state));
    assert.equal((await run(chat,a)).result.action,'not_executed');
});
test('Counter II · lists, scaled fallback, rank extension and a negotiated bargain at another shop',async()=>{
    const c=structuredClone(content);
    c.rules.ranks.order.push('SS');
    const weapon=rank=>gearOfferProfile(c,{rank,quality:'fine',base:'sword'});
    const p=weapon('SS');
    assert.equal(p.rank,'SS');
    assert.equal(gearOfferProfile(c,{what:'SS-Rank sword',base:'sword',quality:'fine'}).rank,'SS');
    assert.equal(gearRetailPrice(c,p),valueOf(c,p));
    assert.ok(p.value_gold>weapon('S').value_gold);
    c.gear.instances.weapon_prices.SS={fine:3456};
    assert.equal(gearRetailPrice(c,p),3456);
    assert.equal(gearRetailPrice(c,weapon('unknown')),null);
    const stone=rank=>itemProfile(c,{name:rank+'-Rank Skill Stone',teaches:{source:'stone',fn:'bolt'}});
    assert.equal(stone('E').value_gold,800);
    assert.ok(stone('S').value_gold>stone('D').value_gold);
    const chat=exampleChat(content,'ranks');
    rec(chat.at(-1)).events.find(e=>e.d?.offer?.id==='offer.test.S').d.offer.lines[0].price_gold=7;
    // .317: the smith's arrow lot stands beside his pieces; the last piece is still offer.test.S
    const {state}=await run(chat,input(chat,[1],offers(fold(chat)).filter(o=>o.lines[0].profile).at(-1)));
    assert.equal(coin(state),9993);
    const bought=Object.values(state.objects).find(o=>o.source?.how==='bought');
    bought.source.from='npc.other';
    assert.equal(offers(state).find(o=>o.bid).price_gold,3);
    bought.source.paid_each=0;
    assert.ok(!offers(state).some(o=>o.bid));
});
test('Counter II · found items, enemy gear and public trader words work. Wrong occupation and ties block resale',async()=>{
    const chat=exampleChat(content,'finds'),state=fold(chat);
    const bid=offers(state).find(o=>o.bid);
    assert.equal(bid.price_gold,218);
    state.facts['f.counter'].o='herbalist';
    assert.ok(!offers(state).some(o=>o.bid));
    state.facts['f.counter'].o='shopkeeper';
    state.places[state.scene.at].tags=['trade:smith'];
    state.objects['obj.test.found'].marks=['bound'];
    assert.equal(offers(state).find(o=>o.bid).price_gold,8);
    const sold=await run(chat,input(chat,[1,1],bid));
    assert.equal(coin(sold.state),1418);
    assert.equal(sold.state.objects['obj.test.enemy'].holder.entity,party);
});
test('Counter II · 7 stacks of ranked loot, rounding at 1/2/5 gold and large lots',async()=>{
    const chat=shopChat(content,'hide buyer');
    for (const [i,rank] of content.rules.ranks.order.entries()) {
        const object={id:'obj.loot.'+rank,name:rank+' Scale',qty:900,rank,kind:'resource',material:'scale',
            source:{how:'loot'},holder:{entity:'pc'},value_gold:[1,2,5,9,13,17,21][i]};
        rec(chat.at(-1)).events.push({t:'object.created',d:{object}});
    }
    const bid=offers(fold(chat))[0];
    assert.deepEqual(bid.lines.slice(3).map(l=>l.price_gold/900),[1,2,4,7,10,13,16]);
    const {state,events}=await run(chat,input(chat,bid.lines.map(l=>l.qty)));
    assert.equal(bookings(events),1);
    assert.equal(coin(state),380+bid.price_gold);
    assert.ok(!offers(state).length);
});
// Handel Stufe 1.2 (Fachplan Handel 11 §7.2; ENT-438, HF1 d) ersetzt „supply replenishes from a proven lot only after a
// full day“: der 24-h-Nachschub entfällt. Das Regal (Engine-Ware) steht mit ample sofort wieder da, zum Engine-Preis;
// ein erfasstes Erzähllos (Pfeile, Rationen, Fackeln: bis Stufe 2 ohne Preisregel) liefert nie nach, auch nicht nach einem Tag
test('Counter II · ample: a sold-out shelf lot stands again at once; a captured lot never restocks, not after a day either', async()=>{
    for (const key of ['road','alchemist']) {
        const chat=key==='alchemist'?shopChat(content,key,potionPurse):exampleChat(content,key);
        const first=offers(fold(chat))[0];
        const {state}=await run(chat,input(chat,first.lines.map(l=>l.qty)));
        const left=offers(state).filter(o=>!o.bid);
        if (key==='road') {
            assert.equal(heldAmmo(state,content,'pc').standard_arrow,10);
            assert.ok(!left.some(o=>o.id===first.id || o.lines.some(l=>l.what==='Standard Arrow')),JSON.stringify(left));
        } else {
            assert.equal(left.length,1);
            assert.notEqual(left[0].id,first.id);
            assert.deepEqual(left[0].lines.map(l=>[l.what,l.qty,l.price_gold]),first.lines.map(l=>[l.what,l.qty,l.price_gold]));
        }
        chat.at(-1).is_system=true;
        rec(chat.at(-1)).events.push({t:'time.advanced',d:{minutes:1441,why:'fixture'}});
        assert.deepEqual(offers(fold(chat)).filter(o=>!o.bid).map(o=>o.id),left.map(o=>o.id),'a day changes nothing');
        assert.deepEqual(offers(fold(reload(chat))).filter(o=>!o.bid),offers(fold(chat)).filter(o=>!o.bid));
    }
});
test('Counter II · city master, village, site tags and organic merchant. Stable prices across rank access',()=>{
    const state=fold(shopChat(content,'master smith'));
    const place=state.places[state.scene.at];
    place.parent='town';
    const town=state.places.town={id:'town',kind:'settlement',sub:'village'};
    const ranks=()=>offers(state).filter(o=>o.lines[0].profile).map(o=>o.lines[0].profile.rank);
    state.entities.pc.sheet.level=99;
    assert.deepEqual(ranks(),['F','F','F']);
    town.sub='city';
    const e=content.rules.fe?.economy, patterns=e?.market && content.rules.fe?.combat;
    const expected=rank=>patterns?['F','F','F',rank,'F','F']:['F','F','F',rank];
    const expanded=e?.market?['F','F','F','E','E','F','F','E','E','E','E']:expected('E');
    assert.deepEqual(ranks(),e?.keepE?expanded:expected('E'));
    state.entities.pc.sheet.level=15;
    assert.deepEqual(ranks(),expanded);
    const cityStock=offers(state);
    state.entities.pc.sheet.level=1;
    assert.deepEqual(ranks(),expected('E'));
    // .317: the arrow lot (no rank) stands at every rank access
    assert.deepEqual(offers(state),cityStock.filter(o=>!o.lines[0].profile||o.lines[0].profile.rank==='F'||o.id.includes('.special.')));
    place.tags=['trade-rank:D'];
    assert.deepEqual(ranks(),expected('D'));
    const buyer=fold(shopChat(content,'merchant dealing in monster parts'));
    buyer.places[buyer.scene.at].name="Hunter's Exchange";
    assert.equal(offers(buyer)[0].bid,true);
});
test('Counter II · services, treatment, qualified lesson and stone purchase have different effects',async()=>{
    for (const key of ['stay','care','study']) {
        const chat=exampleChat(content,key), before=fold(chat);
        // Handel Stufe 1.2: der Stabbestand des Händlers steht jetzt neben seinen erzählten Angeboten (keine Verdrängung);
        // gekauft werden wie bisher die erzählten
        const {events,state,result}=await run(chat,key==='study'?multiple(chat,offers(fold(chat)).filter(o=>!o.stock)):input(chat,key==='stay'?[1,1]:[1]));
        assert.equal(result.action,'panels',key);
        assert.deepEqual(state.entities.pc.sheet.skills,before.entities.pc.sheet.skills);
        assert.equal(events.filter(e=>e.t==='service.granted').length,key==='stay'?2:1);
        if (key==='stay') assert.equal(state.lodging.at,state.scene.at);
        if (key==='care') {
            assert.equal(state.entities.pc.sheet.hp,49);
            assert.equal(events.filter(e=>e.t==='service.fulfilled').length,1);
        }
        if (key==='study') assert.equal(Object.values(state.objects).filter(o=>o.profile?.kind==='skill_source').length,1);
    }
    const s=fold(exampleChat(content,'study'));
    delete s.entities[party].sheet;
    assert.equal(offers(s).filter(o=>!o.stock).length,1);
});
test('Counter II · stale second price, injected terms, insufficient funds and open PULSE',async()=>{
    const chat=shopChat(content,'armorer',armorPurse),a=multiple(chat);
    const s=fold(chat);
    s.entities.pc.sheet.gold=a.selection.total_gold-1;
    assert.equal(validateActionSelection(a.selection,s,content).ok,false);
    const tampered=reload(a);
    tampered.selection.basket[1].total_gold=1;
    assert.equal(bookings((await run(reload(chat),tampered)).events),0);
    const changed=reload(chat);
    rec(changed.at(-1)).events.find(e=>e.d?.offer?.id===a.selection.basket[1].offer).d.offer.lines[0].price_gold++;
    assert.equal(validateActionSelection(a.selection,fold(changed),content).ok,false);
    const open=await run(chat,a,true);
    assert.equal(open.result.action,'context');
    assert.equal(bookings(open.events),3);
    assert.equal(coin(open.state),116);
});

test('Counter II · two real bids sell together. Expiry of the second rolls back even the first receipt',async()=>{
    for (const overlap of [false,true]) {
        const chat=shopChat(content,'hide buyer');
        const line=(id,what,qty,price_gold)=>({id,object:'obj.test.'+id,what,qty,price_gold,kind:'goods'});
        const fang=line('fang','Wolf Fang',120,360);
        for (const [index,lines] of [[fang],[line('pelt','Wolf Pelt',2,28),...(overlap?[fang]:[])]].entries()) {
            const offer={id:'offer.bid.'+index,status:'open',seller:party,at:fold(chat).scene.at,bid:true,
                price_gold:lines.reduce((n,l)=>n+l.price_gold,0),lines};
            rec(chat.at(-1)).events.push({t:'offer.created',d:{offer}});
        }
        const {state,events}=await run(chat,multiple(chat));
        assert.equal(bookings(events),overlap?0:2);
        assert.equal(coin(state),overlap?380:397);
        if (overlap) assert.ok(!events.some(e=>['coin.changed','object.moved','offer.closed'].includes(e.t)));
    }
});
test('Counter II · re-generation and prior reply swipe restore exactly one combined booking', async()=>{
    const chat=shopChat(content,'armorer',armorPurse), i=chat.length-1, m=chat[i];
    // GK305-01: the revision hooks leave a pre-.305 campaign untouched; the shop fixture (start build .218, otherwise the
    // current protocol) plays here as a campaign of this build, like the history fixture in history_storage.test.js
    campaignStart(chat).engine_version=ENGINE_VERSION;
    m.swipes=[m.mes]; m.swipe_id=0; m.swipe_info=[{extra:reload(m.extra)}];
    refreshRevisionDisplay(chat);
    await run(chat,multiple(chat));
    const baseline=JSON.stringify(rec(chat.at(-1)).events);
    await prepareGenerationAsync(chat,content,{type:'regenerate',llm:noModel});
    assert.equal(JSON.stringify(rec(chat.at(-1)).events),baseline);
    assert.equal(coin(fold(chat)),116);
    const original={mes:m.mes,extra:reload(m.extra)};
    m.swipes.push('Another reply.');m.swipe_info.push({extra:reload(m.extra)});
    m.swipe_id=1; m.mes=m.swipes[1];
    onSwipedV4(chat,i);
    assert.ok(chat.at(-1).avereth_inactive);
    const loaded=reload(chat);
    Object.assign(loaded[i],original,{swipe_id:0});
    onSwipedV4(loaded,i);
    assert.equal(coin(fold(loaded)),116);
    assert.equal(bookings(rec(loaded.at(-1)).events),3);
});

test('Counter II · organic traders disclose the specialty at the place. Whole firm bids keep their own price',async()=>{
    for (const [kind,name] of [['interior',"general trader dealing in furs, tallow and beasts' parts"],
        ['site',"broad low shop with a smith's sign and a painted tusk-and-pelt board"]]) {
        const chat=shopChat(content,'trader');
        const events=rec(chat.at(-1)).events;
        const place=events.find(e=>e.d?.place?.id==='loc.ashbridge.test').d.place;
        Object.assign(place,{kind,name});
        const s=fold(chat);
        const initial=offers(s);
        assert.equal(initial.length,1);
        assert.equal(initial[0].bid,true);
        const lines=initial[0].lines.slice(0,2).map(l=>({...l,qty:1,price_gold:null}));
        const offer={id:'offer.story.lot',at:s.scene.at,seller:party,bid:true,status:'open',terms:'firm',price_gold:18,lines};
        events.push({t:'offer.created',d:{offer}});
        assert.equal(order(fold(chat),offer,[{id:lines[0].id,units:1}]).ok,false);
        const a=input(chat,[1,1]);
        assert.equal(a.selection.total_gold,18);
        const {state,events:booked,result}=await run(reload(chat),a);
        assert.equal(result.action,'panels');
        assert.equal(bookings(booked),1);
        assert.equal(coin(state),398);
        offer.terms='conditional';
        assert.deepEqual(offers(fold(chat)),[]);
    }
});
test('Counter II · E admission preserves the same settled stock across master and regular quotes',()=>{
    for (const firstMaster of [true,false]) {
        const s=fold(shopChat(content,firstMaster?'master smith':'blacksmith',5000));
        s.places[s.scene.at].parent='town';
        s.places.town={id:'town',kind:'settlement',sub:'city'};
        s.entities.pc.sheet.level=firstMaster?14:15;
        const fine=()=>offers(s).filter(o=>!o.bid && o.lines[0].profile?.rank==='E' && o.lines[0].profile?.quality==='fine');
        if (!content.rules.fe?.economy?.market && !firstMaster) {
            assert.deepEqual(fine(),[]);
            continue;
        }
        const [o]=fine();
        assert.equal(fine().length,1);
        assert.equal(o.id.includes('.special.'),firstMaster);
        const line=o.lines[0];
        const d=order(s,o,[{id:line.id,units:1}]);
        assert(d.ok,d.reason);
        const v=validateActionSelection({id:'s',...d.selection},s,content);
        assert(v.ok,v.reason);
        const trade=previewOnCopy(s,content,v.mapped.commands[0]);
        assert.equal(trade.status,'resolved');
        assert.equal(bookings(trade.events),1);
        assert.equal(coin(s),5000-line.price_gold);
        if (content.rules.fe?.economy?.keepE) {
            s.entities.pc.sheet.level=15;
            assert.deepEqual(fine(),[],'no second listing at the same merchant after rank admission');
            s.entities.pc.sheet.level=30;
            s.facts['f.counter'].o=firstMaster?'blacksmith':'master smith';
            const loaded=reload(s);
            assert.deepEqual(fine(),[],'no second listing under a different counter id');
            assert.deepEqual(offers(loaded),offers(s));
            assert(offers(s).some(x=>x.lines[0].profile?.rank==='E'&&x.lines[0].profile?.quality==='superior'));
            assert.equal(coin(loaded),5000-line.price_gold);
        }
    }
});
