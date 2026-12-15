import test from 'node:test';
import assert from 'node:assert/strict';
import { foldChat, rec, inputRecordError } from '../../src/host.js';
import { actionPrefix, validateActionSelection } from '../../src/action_input.js';
import { tradeDraft, counterOffers, saleStock, localOffers } from '../../src/trade_input.js';
import { prepareGenerationAsync, processReplyAny, runExtraction } from '../../src/v4/runtime.js';
import { previewCommand } from '../../src/v4/commands.js';
import { fitting } from '../../src/ui/stage/counter-fit.js';
import { shopChat, party } from './counter_fixture.js';
import { loadProductContent } from '../helpers.js';

const content = await loadProductContent();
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
    rules.rules.pulse.force = {open,kind:'life'};
    chat.push({is_user:true, mes:action.text,extra:{avereth_action_input:action}});
    const result = await prepareGenerationAsync(chat,rules,{llm:noModel});
    const events = rec(chat.at(-1)).events;
    return {result, events, state:fold(chat), rules};
}
const bookings = events => events.filter(e=>e.t==='transaction.completed').length;
test('Counter · a single paid basket survives reload. Rest and stock persist across repeats', async()=>{
    const chat = shopChat(content);
    const before = fold(chat);
    const a = input(chat,[2,3]);
    const {result,events,state} = await run(chat,a);
    assert.equal(result.action,'panels');
    assert.match(result.panels[0],/HANDEL.*\nGekauft.*2 × Healing Potion.*3 × Mana Potion.*\n−108 Gold/);
    assert.equal(bookings(events),1);
    assert.equal(events.filter(e=>e.t==='turn.begun').length,1);
    assert.equal(events.filter(e=>e.t==='pulse.rolled').length,1);
    assert.equal(coin(state),272);
    assert.equal(coin(before),380);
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
    assert.equal(offers(second.state).filter(o=>!o.bid).length,0);
    assert.equal(coin(second.state),85);
});
test('Counter · 120 fangs and part of a second stack in a single bid, no implicit sale of other goods',async()=>{
    const chat=shopChat(content,'hide buyer');
    const order=input(chat,[120,5]);
    const {result,state,events}=await run(chat,order);
    assert.equal(result.action,'panels');
    assert.equal(bookings(events),1);
    assert.equal(coin(state),655);
    assert.equal(state.objects['obj.test.fang'].holder.entity,party);
    assert.equal(state.objects['obj.test.pelt'].qty,3);
    assert.equal(state.objects['obj.test.claw'].qty,22);
    assert.equal(Object.values(state.objects).find(o=>o.material==='pelt' && o.holder.entity===party).qty,5);
    assert.equal(state.offers[order.selection.offer].status,'accepted');
    assert.equal(state.offers[order.selection.offer].lines.length,2);
    assert.equal(offers(state)[0].price_gold,65);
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
        s=>s.party={members:{[party]:{mode:'active'}}},s=>s.facts['f.counter'].visibility='secret',s=>s.places[s.scene.at].name='Desert']) {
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
    assert.match(order(poor,offers(poor)[0],[{id:'hp',units:1}]).reason,/Guthaben/);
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
    assert.equal(coin(fold(chat)),240);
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
    assert.equal(coin(second.state),332);
    const m=chat.at(-1);
    m.mes+=' edit';
    assert.equal(inputRecordError(m,chat.length-1).type,'action.input_changed');
    assert.equal((await prepareGenerationAsync(chat,content,{llm:noModel})).action,'abort');
    assert.equal(bookings(rec(m).events),1);
});

test('Counter · original seller buys back only witnessed loose stock at half the paid price',async()=>{
    for (const [role,paid] of [['staffmaker',140],['armorer',72],['blacksmith',140],['alchemist',24]]) {
        const chat=shopChat(content,role);
        const first=await run(chat,input(chat,[1]));
        chat.at(-1).is_system=true;
        const s=first.state;
        const bid=offers(s).find(o=>o.bid);
        assert.equal(bid.price_gold,paid/2);
        const obj=s.objects[bid.lines[0].object];
        assert.equal(obj.source.paid_each,paid);
        const alt=structuredClone(s);
        if (obj.profile.kind==='gear') alt.entities.pc.sheet.equipment[obj.profile.slot]={object:obj.id,id:'worn'};
        else delete alt.objects[obj.id].source.paid_each;
        assert.equal(offers(alt).some(o=>o.bid),false);
        const second=await run(chat,input(chat,[1],bid));
        assert.equal(second.result.action,'panels');
        assert.equal(coin(second.state),380-paid/2);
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
