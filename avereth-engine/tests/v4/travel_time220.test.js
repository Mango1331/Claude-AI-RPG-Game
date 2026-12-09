import test from 'node:test';
import assert from 'node:assert/strict';
import { campaign, inject, say, outcomeOf } from './patch8_lib.js';
import { loadProductContent } from '../helpers.js';
import { foldChat } from '../../src/host.js';
import { prepareGenerationAsync, runExtraction } from './adapted/runtime.js'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)

const content = await loadProductContent();
const who = 'npc.ossen', bridge = 'loc.alderwatch.stone_bridge', ferry = 'loc.alderwatch.west_ferry';
const delay = 'The flooded road blocked the crossing for two hours.';
const wait = 'I will wait here.';
const follow = 'I will follow you.';
const road = minutes => ({ type:'time', during:'travel', minutes });
const arrive = (at, group = []) => ({ type:'arrive', at, with:group, forced_by:null });
const event = evidence => ({ type:'time', during:'event', minutes:120, evidence });

// .278 B1 (1A, U1, GPT-B-02): an open window that delays him and lets him arrive is a passable obstacle (cue footing: he
// gets through at a cost of time); a danger or a blocking obstacle is a halt that no arrival passes (cue crossing)
async function journey({ mode, open = false, two = false, rest = false, cue = 'footing' } = {}) {
    const rules = structuredClone(content);
    rules.rules.pulse.force = { open, kind:'obstacle', cue, when:'Stone Bridge' };
    const g = await campaign(rules);
    const start = g.state().scene.at;
    const sheet = structuredClone(g.state().entities.pc.sheet);
    Object.assign(sheet.stats,{INT:30,WIL:4}); sheet.mp = 0;
    const place = (id,name) => ({ t:'place.created', d:{ place:{ id,name,kind:'site',parent:'realm.valedorn_crown' } } });
    inject(g,[place(bridge,'Stone Bridge'),place(ferry,'West Ferry'),{t:'entity.updated',d:{id:'pc',set:{sheet}}}]);
    if (mode) {
        const npcSheet = structuredClone(sheet);
        Object.assign(npcSheet.stats,{INT:10,WIL:0});
        inject(g,[{t:'entity.created',d:{entity:{id:who,name:'Ossen',kind:'npc',status:'alive',at:mode === 'wait' ? bridge : start,sheet:npcSheet}}},
            ...(mode === 'wait' ? [] : [{t:'scene.entered',d:{id:who,band:'SHORT'}}]),
            {t:'party.member',d:{who,mode,at:mode === 'wait' ? bridge : start,previous:0}}]);
    }
    const first = 'I walk to Stone Bridge', second = 'then I go on to West Ferry';
    const go = (to,quote) => ({type:'go',to,quote});
    const pause = 'I rest for an hour';
    const commands = [go(bridge,first)];
    if (two) commands.push(go(ferry,second));
    if (rest) commands.unshift({type:'activity',kind:'rest',what:null,minutes:60,until:null,quote:pause});
    await say(g,[...(rest ? [pause] : []),first,...(two ? [second] : [])].join(', '),...commands);
    assert.equal(outcomeOf(g).auth.gos.length,two ? 2 : 1);
    assert.equal(outcomeOf(g).auth.pulse.open,open);
    return g;
}
async function finish(g,deltas,{ two = false, prose = '', reached = true, rest = false } = {}) {
    const expected = {1:{arrived:reached,at:reached ? bridge : null,with:null}};
    if (two) expected[2] = {arrived:true,at:ferry,with:null};
    if (rest) { expected[2] = expected[1]; expected[1] = {done:true, minutes:60}; }
    // ADAPTED MOCK (Arch-P3/4): arrive is no line (the adapter writes nothing for an arrival at a known place), and with it
    // the group it named; the answer line of that way carries who arrives with him (with), as the contract asks
    for (const d of deltas) if (d.type === 'arrive' && d.with?.length) { const k = Object.keys(expected).find((x) => expected[x]?.at === d.at); if (k) expected[k] = { ...expected[k], with: d.with }; }
    const answer = {scene:'here',expected,deltas:deltas.map((d,i)=>({...d,seq:i+1}))};
    const { record,id } = await g.reply(prose || 'Alaric crossed the bridge and reached the ferry.',answer);
    assert.equal(record.extraction.status,'applied');
    const original = g.state();
    assert.deepEqual(foldChat(JSON.parse(JSON.stringify(g.chat))).state,original);
    await runExtraction(g.chat,id,g.content,async()=>assert.fail('Applied extraction called twice'));
    assert.deepEqual(g.state(),original);
    return {clock:record.events.filter(e=>e.t==='time.advanced').map(e=>[e.d.minutes,e.d.why,e.d.travellers]),
        state:original,rejected:record.events.filter(e=>e.t==='delta.rejected').map(e=>e.d.rule)};
}

test('runtime: arrival, real PULSE delay and unsupported event time remain distinct', async () => {
    // Arch-P3/4 (§13.7.3, §13.8): the middle case's event words are not in the reply: old → no event time (narratedEvent
    // language check, time_authority); new → no language evidence check for D/V/S: the event of the open window is booked
    for (const [open,evidence,elapsed] of [[true,delay,120],[true,'The ferry stopped for hours.',120],[false,delay,0]]) {
        const g = await journey({open});
        const {clock,state,rejected} = await finish(g,[road(60),arrive(bridge),event(evidence)],{prose:'Alaric reached Stone Bridge. '+delay});
        assert.equal(state.scene.at,bridge);
        assert.deepEqual(clock,[[60,'travel',['pc']],...(elapsed ? [[120,'event',undefined]] : [])]);
        assert.equal(state.entities.pc.sheet.mp,12);
        assert.equal(rejected.includes('time_authority'),!elapsed);
    }
});

test('runtime: each reported leg recovers mana only for the companions who travelled it', async () => {
    // Arch-P3/4 (§13.7.1, §13.7.2, §13.8): who travels each leg is the way's own "with" (kept); a party decision the reply
    // tells at the stop between the legs is no longer bound to that stop (no place or order binding of D/V/S lines, the
    // per-delta scene is gone): it is read after both ways, when Ossen is no longer with him, and refused. Old → new:
    // follow+"wait" at the bridge: mode wait → stays follow (he is left at the bridge by the ways' with all the same);
    // wait+"follow" at the bridge: mode follow, second leg with him (MP 4) → stays wait at the bridge, no leg (MP 0)
    for (const [mode,act,firstGroup,secondGroup,npcMP,after] of [
        ['follow','wait',[who],[],4,'follow'], ['wait','follow',[],[],0,'wait'], ['follow',null,[who],[who],8,'follow'],
    ]) {
        const g = await journey({mode,two:true});
        const quote = act === 'wait' ? wait : follow;
        const change = act ? [{type:'party',scene:bridge,who,act,quote}] : [];
        const told = act === 'follow' ? [who] : secondGroup; // the story has him come along: the second way's with names him
        const {clock,state} = await finish(g,[road(60),arrive(bridge,firstGroup),...change,{...road(60),scene:bridge},arrive(ferry,told)],{
            two:true,prose:'Alaric reached Stone Bridge. Ossen says, "'+quote+'" Alaric then reached West Ferry.',
        });
        assert.equal(state.scene.at,ferry);
        assert.equal(state.party.members[who].mode,after);
        assert.deepEqual(clock,[[60,'travel',['pc',...firstGroup]],[60,'travel',['pc',...secondGroup]]]);
        assert.equal(state.entities.pc.sheet.mp,25);
        assert.equal(state.entities[who].sheet.mp,npcMP);
        assert.equal(state.scene.present.includes(who),secondGroup.includes(who));
    }
});

test('runtime: durations reported after both arrivals use each original travelling party', async () => {
    for (const time of [road(60),{type:'time',minutes:60}]) {
        const g = await journey({mode:'follow',two:true});
        const {clock,state} = await finish(g,[arrive(bridge,[who]),time,
            {type:'party',scene:bridge,who,act:'wait',quote:wait},arrive(ferry),time],{
            two:true,prose:'Alaric reached Stone Bridge. Ossen says, "'+wait+'" Alaric then reached West Ferry.',
        });
        assert.deepEqual(clock,[[60,'travel',['pc',who]],[60,'travel',['pc']]]);
        assert.equal(state.entities[who].sheet.mp,4);
    }
});

test('runtime: the travel floor covers just the unmeasured road, never the delay', async () => {
    for (const minutes of [0,30,60]) {
        const g = await journey({open:true});
        const {clock,state} = await finish(g,[...(minutes ? [road(minutes)] : []),arrive(bridge),event(delay)],{
            prose:'Alaric reached Stone Bridge. '+delay,
        });
        assert.equal(clock.filter(e=>e[1]==='travel').reduce((n,e)=>n+e[0],0),60);
        assert.equal(clock.filter(e=>e[1]==='event').reduce((n,e)=>n+e[0],0),120);
        assert.equal(state.entities.pc.sheet.mp,12);
    }
});

test('runtime: arrival cannot authorize another unexplained stay', async () => {
    for (const during of [null,'scene','event']) {
        const g = await journey();
        const {clock,rejected} = await finish(g,[road(60),arrive(bridge),{type:'time',minutes:120,during}]);
        assert.deepEqual(clock,[[60,'travel',['pc']]]);
        assert.ok(rejected.includes('time_authority'));
    }
});

test('runtime: PULSE stops the journey after the travelled portion', async () => {
    const g = await journey({open:true,mode:'follow',cue:'crossing'});
    const evidence = 'They walked along the road for half an hour';
    const {clock,state} = await finish(g,[{...road(30),evidence},event(delay)],{
        reached:false,prose:evidence+'. '+delay,
    });
    assert.notEqual(state.scene.at,bridge);
    assert.equal(state.entities.pc.sheet.mp,6);
    assert.equal(state.entities[who].sheet.mp,2);
    assert.deepEqual(clock,[[30,'travel',['pc',who]],[120,'event',undefined]]);
});

test('runtime: explicitly chosen rest and travel have separate clocks and recovery', async () => {
    const g = await journey({rest:true});
    const before = g.state();
    assert.equal(before.entities.pc.sheet.mp,38);
    const {clock,state} = await finish(g,[road(60),arrive(bridge),{type:'time',during:'scene',minutes:60}],{rest:true});
    assert.equal(state.clock.minute-before.clock.minute,60);
    assert.deepEqual(clock,[[60,'travel',['pc']]]);
    assert.equal(state.entities.pc.sheet.mp,50);
});

test('runtime: alternate replies and regeneration replace the elapsed road and event exactly once', async () => {
    const g = await journey({open:true,mode:'follow'});
    const origin = g.state();
    const prose = 'They reached Stone Bridge. '+delay;
    const run = async (minutes, blocked) => finish(g,[road(minutes),arrive(bridge,[who]),...(blocked ? [event(delay)] : [])],{prose});
    const first = await run(60,true);
    assert.equal(first.state.clock.minute-origin.clock.minute,180);
    for (const [type,minutes,blocked] of [['swipe',120,false],['regenerate',60,true]]) {
        g.chat.pop();
        await prepareGenerationAsync(g.chat,g.content,{type,settings:{planner:true},llm:async()=>assert.fail('Planner on a revised reply')});
        const {state} = await run(minutes,blocked);
        // Arch-P3/4 (§13.4.4): old → the swipe's told 120 minutes of road are the leg's travel (120 min, MP 25 / 8); new →
        // in a travel turn the engine's travel time replaces the told way time: the leg is its 60 minutes (MP 12 / 4), the
        // told rest is not booked again
        assert.equal(state.clock.minute-origin.clock.minute,blocked ? 180 : 60);
        assert.equal(state.entities.pc.sheet.mp,12);
        assert.equal(state.entities[who].sheet.mp,4);
    }
});
