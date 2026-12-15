import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { foldChat, rec } from '../../src/host.js';
import { voyagePlan, voyageResult, pulseStop } from '../../src/ui/stage/voyage-plan.js';
import { goldPile, pileFor } from '../../src/ui/stage/interlude-gold.js';
import { wares } from '../../src/ui/stage/interlude.js';
import { counterSamples } from '../../tools/stage_gallery/counters.mjs';

const content = await loadProductContent();
const scenes = JSON.parse(gunzipSync(fs.readFileSync(new URL('./fixtures/scenarios.json.gz', import.meta.url)))).scenarios;
function route(name,index) {
    const {chat} = scenes[name], start = rec(chat[index]);
    const state = foldChat(chat,index).state;
    const plan = voyagePlan({state, content, events:start.events},start.action_input?.selection);
    const after = {state:foldChat(chat,index+2).state, events:rec(chat[index+1]).events};
    return {plan,after};
}

test('Old road record s05 has no halt flag. A declared journey actually stops short of its goal.', () => {
    const {plan,after} = route('s05_pulse_halt',23);
    assert.equal(after.events.find(e=>e.t==='pulse.outcome').d.halt,undefined);
    assert.equal(plan.to,'loc.alderwatch');
    assert.equal(after.state.scene.at,'loc.roadside_west_of_alderwatch');
    assert.equal(pulseStop(plan,after),true);
    assert.equal(pulseStop({...plan,legacyLeg:false},after),false);
    assert.equal(pulseStop(plan,{...after,events:after.events.filter(e=>e.t!=='scene.moved')}),false);
    const onward = route('s06_dungeon',21);
    assert.equal(onward.after.events.find(e=>e.t==='pulse.outcome').d.open,true);
    assert.equal(voyageResult(onward.plan,onward.after).status,'moved');
    assert.equal(pulseStop(onward.plan,onward.after),false);
});

test('Passing PULSE, pause, closed event, unverified departure or a detour alone cannot raise a road alarm', () => {
    const plan={from:'start',to:'goal',mode:'road'};
    const reply=(at,halt,open=true)=>({
        state:{scene:{at}},events:[{t:'scene.moved',d:{at}},{t:'pulse.outcome',d:{open,halt}}],
    });
    const answer=reply('crossing',true);
    assert.equal(pulseStop(plan,answer),true);
    assert.equal(pulseStop(plan,reply('start',true)),true);
    assert.equal(pulseStop(plan,reply('crossing',true,false)),false);
    assert.equal(pulseStop(plan,reply('crossing',false)),false);
    assert.equal(pulseStop(plan,reply('crossing',undefined)),false);
    assert.equal(pulseStop(plan,reply('goal',false)),false);
    assert.equal(pulseStop({...plan,otherExposure:true},answer),false);
    const reached=reply('goal',false);
    reached.events.unshift({t:'pulse.rolled',d:{open:true,halt:true}});
    assert.equal(voyageResult(plan,reached).status,'moved');
    assert.equal(pulseStop(plan,reached),false);
    assert.equal(pulseStop(plan,{...answer,events:reached.events.slice(0,1)}),false);
    assert.equal(pulseStop(plan,{}),false);
});

test('Coin silhouettes depend on magnitude only. No variable-sized rendering for giant payments.', () => {
    for(const [key,low,high] of [['loose',1,9],['stack',10,49],['heaps',50,99],['hoard',100,Number.MAX_SAFE_INTEGER]]) {
        assert.equal(pileFor(-low),key);
        assert.equal(pileFor(high),key);
        assert.equal(goldPile(low),goldPile(high));
        assert.match(goldPile(low),new RegExp('data-pile="'+key+'"'));
        assert.match(goldPile(-low),/scale\(-1 1\)/);
        assert.ok((goldPile(low).match(/class="avi-token"/g)||[]).length<=5);
    }
    for(const n of [0,null,NaN,Infinity,1.3]) assert.equal(goldPile(n),'');
});

test('Representative goods use disclosed silhouettes, preserve a lone item and omit literal counts.', () => {
    const items=['pelt','hide','tooth','trophy','ration'].map(name=>({name,units:1}));
    const count=rows=>wares(rows).match(/<svg/g)?.length||0;
    assert.equal(count([]),0);
    assert.equal(count(items.slice(0,1)),1);
    assert.equal(count([{name:'ration',units:3000}]),2);
    assert.equal(count(items),3);
    assert.doesNotMatch(wares([{name:'<img onerror=alert()>',units:3000}]),/×|3000|onerror/);
});

test('Four explicit laboratory samples are independent of each other and of the source sale.', () => {
    const sample={scene:'shop',counter:{sale:true,change:49,goods:[{name:'fur'}]},plate:{gold:49},events:['private']};
    const rows=counterSamples(sample);
    assert.deepEqual(rows.map(e=>e.plate.gold),[5,25,75,125]);
    for(const e of rows) {
        assert.match(e.source,/Labor/);
        assert.match(e.name,/Labor/);
        assert.equal(e.counter.change,e.plate.gold);
        assert.equal(e.events,undefined);
    }
    rows[0].counter.goods.length=0;
    assert.equal(rows[1].counter.goods.length,1);
    assert.equal(sample.counter.goods.length,1);
    assert.equal(sample.plate.gold,49);
});
