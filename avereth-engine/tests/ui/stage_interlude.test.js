import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { foldChat } from '../../src/host.js';
import { applyEvent } from '../../src/state.js';
import { tradeScene } from '../../src/ui/stage/interlude-model.js';
import {counterLine} from '../../src/ui/stage/dialogue-model.js';
import { playInterlude } from '../../src/ui/stage/interlude.js';

const content = await loadProductContent();
const SC = JSON.parse(gunzipSync(fs.readFileSync(new URL('./fixtures/scenarios.json.gz', import.meta.url)))).scenarios;
function purchase(name='s08_handel', index=23) {
    const { chat } = SC[name];
    const before = foldChat(chat, index), after = foldChat(chat, index+1);
    assert.deepEqual(after.errors, []);
    return { before:before.state, state:after.state, events:structuredClone(chat[index].extra.avereth.events), content };
}

test('Counter shows the actual purchase only. Registration, services, stale bids and a hidden party stay out.', () => {
    const api = purchase(), snapshot = structuredClone(api.state);
    const m = tradeScene(api);
    assert.equal(m.change,-2);
    assert.deepEqual(m.goods,[{name:'trail ration',units:1}]);
    assert.deepEqual(snapshot,api.state);
    assert.equal(tradeScene({ ...api, events:[] }), null);
    assert.equal(tradeScene({ ...api, events:api.events.filter(e=>e.t!=='coin.changed') }), null);
    assert.equal(tradeScene({ ...api, selection:{ offer:'unknown' } }),null);
    const extra = api.events.find(e=>e.t==='transaction.completed');
    assert.equal(tradeScene({ ...api, events:[...api.events,extra] }),null);
    assert.equal(tradeScene(purchase('s01_stadt',9)),null);
    assert.equal(tradeScene(purchase('s01_stadt',73)),null);
    api.state.scene.concealed = [m.shop.id];
    assert.equal(tradeScene(api),null);
});

test('A fast completion ends the counter without a late sound or another player action', t => {
    t.mock.timers.enable({ apis:['setTimeout'] });
    const api = purchase(), cues = [];
    let done = 0;
    const host = { ownerDocument:{ createElement:()=>({
        style:{ setProperty(){} }, classList:{ add(){} },
        querySelector:s=>s==='.avi-client'?null:{},
        remove(){ this.parentNode=null; },
    }) }, replaceChildren(node){ node.parentNode=this; } };
    const show = () => playInterlude(host, { ...api, motion:'full', sfx:key=>cues.push(key), onDone:()=>done++ });
    const first = show();
    assert.ok(first.trade);
    t.mock.timers.tick(1250);
    first.finish();
    t.mock.timers.tick(2000);
    assert.deepEqual(cues,[]);
    assert.equal(done,1);
    const next = show();
    t.mock.timers.tick(1370);
    assert.deepEqual(cues,['trade']);
    next.cancel();
    t.mock.timers.tick(4500);
    assert.equal(done,1);
});

test('Sale uses transferred units, not the size or bid on the original stack', () => {
    const { state:before } = purchase();
    const buyer = 'npc.npcstallholder';
    const item = Object.values(before.objects).find(o=>o.name==='trail ration');
    item.qty = 7;
    const state = structuredClone(before);
    const events = [
        { t:'object.moved', d:{id:item.id, to:{entity:buyer}, qty:2, split:'obj.sale'} },
        { t:'coin.changed', d:{id:'pc',delta:3,value:before.entities.pc.sheet.gold+3} },
        { t:'transaction.completed', d:{to:'pc',from:buyer,gold:3,offer:'offer.sold'} },
    ];
    for (const e of events) applyEvent(state,e);
    const api = { before,state,content,events,selection:{party:buyer,offer:'offer.sold',total_gold:999} };
    const sale = tradeScene(api);
    assert.ok(sale.sale);
    assert.equal(sale.change,3);
    assert.deepEqual(sale.goods,[{name:'trail ration',units:2}]);
    assert.equal(counterLine(api).kind,'sell');
    assert.match(counterLine(api).text,/fair trade/i);
    state.objects['obj.sale'].hidden = true;
    assert.equal(counterLine(api),null);
    assert.equal(tradeScene(api),null);
});

test('Phase changes update one live caption. Cancellation cannot finish a replaced interlude.', t => {
    t.mock.timers.enable({ apis:['setTimeout'] });
    const text = {};
    let count = 0;
    const host = { ownerDocument:{ createElement:()=>({
        style:{setProperty(){}}, classList:{add(){}}, querySelector:()=>text,
        remove(){ this.parentNode=null; },
    }) }, replaceChildren(node){ node.parentNode=this; } };
    const wait = () => playInterlude(host, { phase:'Narration', motion:'reduced', onDone:()=>count++ });
    const first = wait();
    first.update('World update');
    assert.equal(text.textContent,'World update');
    first.finish();
    first.cancel();
    const next = wait();
    first.update('Veraltet');
    t.mock.timers.tick(1000);
    assert.equal(text.textContent,'Narration');
    assert.equal(count,0);
    next.finish();
    next.finish();
    t.mock.timers.tick(1000);
    assert.equal(count,1);
});

test('Dialogue | only a settled counter, a grant or an actual Guild receipt can speak',()=>{
    for(const [sample,index,kind] of [['s01_stadt',9,'join'],['s01_stadt',11,'board'],['s01_stadt',13,'accept'],['s01_stadt',67,'hand'],
        ['s08_handel',23,'buy'],['s01_stadt',73,'service']]){
        const view=purchase(sample,index);
        const first=counterLine(view,0),second=counterLine(view,1);
        assert.equal(first.kind,kind);
        assert.notEqual(first.text,second.text);
        assert.equal(counterLine({...view,events:[]}),null);
        if(['buy','service'].includes(kind)){
            assert.equal(counterLine({...view,events:view.events.filter(e=>e.t!=='coin.changed')}),null);
            view.state.scene.concealed=[first.speaker.id];
            assert.equal(counterLine(view),null);
        }
    }
});

test('Dialogue | English desk receipts distinguish a partial return, a booking and a board refresh',()=>{
    const desk=purchase('s01_stadt',9);
    assert.match(counterLine(desk).text,/Welcome to the Guild/);
    assert.equal(counterLine({...desk,before:desk.state}),null);
    const promotion={...desk,before:desk.state,state:structuredClone(desk.state),
        events:[{t:'guild.promoted',d:{from:desk.state.guild.membership.rank,rank:'Proven'}}]};
    assert.equal(counterLine(promotion),null);
    applyEvent(promotion.state,promotion.events[0]);
    assert.equal(counterLine(promotion).kind,'promote');
    const invoice=purchase('s01_stadt',67);
    const id=invoice.events.find(e=>e.t==='quest.status').d.id;
    invoice.state.quests[id].result='partial';
    assert.match(counterLine(invoice).text,/partial/);
    const view=purchase('s01_stadt',73);
    assert.match(counterLine(view).text,/inn/);
    const grant=view.events.find(e=>e.t==='service.granted');
    grant.d.service='healing';
    grant.d.patient='npc.someone_else';
    assert.match(counterLine(view).text,/booked the treatment/);
    for(const i of [0,1,2])assert.doesNotMatch(counterLine(view,i).text,/your (name|treatment|care)|healed/i);
    grant.d.by='npc.different';
    assert.equal(counterLine(view),null);
    const board=purchase('s01_stadt',11);
    assert.match(counterLine(board).text,/contract board/);
    board.events=board.events.filter(e=>e.t!=='cmd.resolved');
    assert.equal(counterLine(board),null);
    assert.equal(counterLine({...board,selection:{kind:'board.read'}}).kind,'board');
    assert.equal(counterLine({...desk,events:[],chat:[{mes:'Clerk: "You are registered!"'}]}),null);
});
