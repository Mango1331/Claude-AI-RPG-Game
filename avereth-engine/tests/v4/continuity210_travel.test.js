import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {loadProductContent} from '../helpers.js';
import {foldChat, rec} from '../../src/host.js';
import {prepareGenerationAsync, processReplyAny, runExtraction} from './adapted/runtime.js'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)
import {toJsonLines} from '../../tools/extract_adapter.mjs';

const content = await loadProductContent();
const cases = JSON.parse(gunzipSync(fs.readFileSync(new URL('./fixtures/continuity210_travel_prefixes.json.gz', import.meta.url))));
const go = (seq, to, quote, needs) => ({seq, type:'go', to, quote, ...(needs ? {needs} : {})});
const cottage = {new:{name:'the chapel cottage', kind:'site', parent:'loc.old_crown_road_near_the_ruined_chapel'}};
const road = 'loc.the_water_meadows';
const arrival = (at, party) => ({seq:1, type:'arrive', at, with:party, forced_by:null});
const progress = (arrived, at, party) => ({arrived, at, with:party, met:null});

// The planner proposals and matching narrator/extractor replies below are controlled mocks.
// The three incoming messages, active preceding replies, and folded states come from the original chats.
async function play(c, commands, prose, report, input = c.input) {
    const chat = structuredClone(c.chat), origin = foldChat(chat).state.scene.at;
    chat.push({is_user:true, is_system:false, mes:input, extra:{}});
    const requests = [];
    const plan = await prepareGenerationAsync(chat, content, {type:'normal', llm:async request => {
        requests.push(request);
        assert.equal(request.purpose,'plan');
        return JSON.stringify({commands});
    }});
    assert.equal(plan.action, 'context');
    const planner = requests[0].messages;
    assert.match(planner[0].content,/Does Alaric choose to set out this turn\?/);
    assert.ok(planner.at(-1).content.endsWith(input));
    const player = rec(chat.at(-1));
    const outcome = player.events.find(e => e.t === 'outcome.recorded').d.outcome;
    const j = chat.length;
    chat.push({is_user:false, is_system:false, mes:prose, extra:{}});
    assert.ok(processReplyAny(chat,j,content).extract);
    await runExtraction(chat,j,content,async request => {
        requests.push(request);
        assert.equal(request.purpose,'extract');
        return typeof report === 'string' ? report : JSON.stringify(report); // a string: JSON Lines already (ADAPTED MOCK below)
    });
    assert.deepEqual(requests.map(x=>x.purpose), ['plan','extract']);
    const reply = rec(chat[j]);
    assert.equal(reply.extraction.status,'applied');
    const stored = foldChat(JSON.parse(JSON.stringify(chat)));
    assert.deepEqual(stored.failures,[]);
    return {origin, state:stored.state, player, reply, outcome, context:planner.at(-1).content};
}

test('Bren T9: explicit shared leg can end at the nearby cottage, without entering the dungeon',async()=>{
    const party = ['npc.bren','mon.crebren_dog'];
    const p = [go(1,{new:'the chapel cottage'},'lets go ill help you out for the part')];
    const x = {scene:cottage, expected:{1:progress(true,cottage,party)}, deltas:[arrival(cottage,party)]};
    // Arch-P3/4 (§13.4.2, §13.7.2): ADAPTED MOCK: the old arrive.with of the two who walk along has no line of the new contract
    // (a go answer's "with" only names who is with him at a halt); who comes along with him (not of his party) is shown at
    // the destination: person/creature here lines after the converted original
    const lines = [toJsonLines(x), JSON.stringify({type:'person', id:'npc.bren', here:true}), JSON.stringify({type:'creature', id:'mon.crebren_dog', species:'dog', here:true})].join('\n');
    const r = await play(cases.Bren,p,'Supporting Bren, Alaric walks with him to the chapel cottage. The dog follows them. They stop outside.',lines);
    assert.deepEqual(cases.Bren.historical_plan,[]);
    assert.match(r.context,/My girl.s at the chapel cottage/i);
    assert.equal(r.state.places[r.state.scene.at].name,'the chapel cottage');
    assert.ok(r.state.scene.present.includes('npc.bren'));
    assert.ok(!r.reply.rejected?.length);
    assert.ok(r.outcome.auth.go);
});

test('Tam B15: first wait and work, then start the agreed journey; the toll stop is not the town',async()=>{
    const p = [...cases.Tam.historical_plan,go(3,'loc.ashbridge','take my share of the hauling down to Ashbridge',2)];
    const expected = {1:{minutes:30,done:true},2:{minutes:60,done:false},3:progress(false,road,null)};
    const x = {scene:road, expected, deltas:[arrival(road,null)]};
    // Arch-P3/4 (§13.4.1, §13.7.1): ADAPTED MOCK: the stop short of the town is the halt line of the new contract (the adapter
    // emits none where the old report had an arrive); the converted original stays as it was
    const lines = [toJsonLines(x), JSON.stringify({type:'halt', step:3, reason:'a toll collector stops the cart at the water meadows'})].join('\n');
    const r = await play(cases.Tam,p,'After the loading bell Alaric carries his share toward Ashbridge with Tam. At the water meadows a toll collector stops the cart.',lines);
    assert.match(r.context,/sitting in the yard waiting/);
    assert.equal(r.outcome.auth.gos[0].to,'loc.ashbridge');
    // Arch-P3/4 (§13.4.1, §13.8): old: the reported arrive at the toll stop booked him there → new: the halt leaves him on his
    // way to Ashbridge (no endpoint of the story is booked); the toll stop is still not the town
    assert.notEqual(r.state.scene.at,'loc.ashbridge');
    assert.equal(r.state.scene.place,'On the way to Ashbridge');
    assert.ok(!r.reply.rejected?.some(d=>d.type==='arrive'));
});

test('Wren C9: agreeing to a later errand preserves present meals and the current scene',async()=>{
    const p = cases.Wren.historical_plan.filter(x=>x.type!=='go');
    const r = await play(cases.Wren,p,'Alaric finishes the bread. Marta explains the crossing from her seat across the table.',{scene:'here', expected:{}, deltas:[]});
    assert.deepEqual(p.map(x=>x.type),['use','use']);
    assert.ok(!r.outcome.auth.go);
    assert.equal(r.state.scene.at,r.origin);
    assert.ok(!r.reply.rejected?.length);
});

test('an invitation, a question, a deferral or a refusal supplies no travel permission', async()=>{
    for (const input of ['He can tell me about the cottage.', 'Where is the cottage?', "I will help tomorrow. For now I stay here.", 'I decline and stay with the cart.']) {
        const x = {scene:cottage, expected:{}, deltas:[arrival(cottage,['npc.bren'])]};
        const r = await play(cases.Bren,[],'Alaric and Bren arrive at the cottage.',x,input);
        // Arch-P3/4 (§13.4.3, §13.8): old: the arrive was refused (no_go) → new: the place line is kept as a place he knows
        // of; without a move or search of his he is not booked there
        assert.ok(Object.values(r.state.places).some(p=>p.name==='the chapel cottage' && p.known==='reported'));
        assert.equal(r.state.scene.at,r.origin);
    }
});

test('A4/5: the next physical planner request distinguishes an unbooked narrated destination from the current input',async()=>{
    const c=cases.A5, target='loc.ashbridge.mother_wrens_house', newInput=c.input;
    const next = async edit => {
        const chat=structuredClone(c.chat), prev=chat.at(-1);
        if (edit) edit(prev,rec(prev));
        chat.push({is_user:true,mes:newInput,extra:{}});
        let request;
        await prepareGenerationAsync(chat,content,{type:'normal',llm:async q=>{
            assert.equal(q.purpose,'plan');request=q.messages[1].content;return '{"commands":[]}';
        }});
        assert.ok(!rec(chat.at(-1)).events.find(e=>e.t==='outcome.recorded').d.outcome.auth.go);
        return request;
    };
    const marker='PREVIOUS ARRIVAL (engine):';
    const actual=await next();
    assert.match(actual,/HERE: .*Ashbridge \(loc\.ashbridge\)/);
    assert.ok(actual.includes(marker));
    assert.ok(actual.slice(actual.indexOf(marker),actual.indexOf('PLAYER MESSAGE:')).includes(target));
    assert.ok(actual.endsWith(newInput));
    const z = await play(c,[go(1,target,'I make my way to the weathered green door and knock')],
        'Alaric walks from the Ashbridge gate to the green door of Mother Wren’s house and knocks.',
        {scene:target,expected:{1:progress(true,target,null)},deltas:[arrival(target,null)]});
    assert.equal(z.state.scene.at,target);
    assert.ok(!z.reply.rejected?.some(d=>d.type==='arrive'));
    for (const edit of [
        prev=>{prev.mes='This is a different active swipe.';},
        (_p,r)=>{r.extraction.status='pending';},
        (_p,r)=>{r.events=r.events.filter(e=>e.t!=='delta.rejected');},
        (_p,r)=>{r.events.push({t:'scene.moved',d:{at:'loc.ashbridge',location:'realm.duskreach',place:'Ashbridge'}});},
    ]) assert.ok(!(await next(edit)).includes(marker));
});
