import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {load} from '../combat.mjs';
import {claimsGiven} from '../../../src/v4/trade.js';
import {travelPlan,passageAt} from '../../../src/v4/routes.js';
import {roadWindows} from '../../../src/v4/road_exposure.js';
import {create,fixtureState} from './atlas.mjs';
import {resolve,factor} from './profiles.mjs';
import {simulate} from './lab.mjs';

const c = await load();
const config = JSON.parse(readFileSync(new URL('samples.json',import.meta.url)));
const sample = id => simulate({...config.defaults,...config.cases.find(x=>x.id===id)});
const {from,to} = config.defaults;

test('neutral land profiles match untouched Atlas including arcs and time per edge',()=>{
    for (const id of ['foot','ordinary','coach','shelter','pass','forest','town','wild']) {
        const {scenario:q,trip} = sample(id);
        const plan = travelPlan(fixtureState(q.from,q.to),c,q.from,q.to,q);
        assert.equal(trip.minutes,plan.minutes);
        assert.deepEqual(trip.legs.map(l=>[l.index,l.minutes]),plan.legs.map(l=>[l.index,l.minutes]));
    }
    assert.equal(sample('foot').trip.minutes,255);
    assert.equal(sample('ordinary').trip.minutes,160);
    assert.equal(sample('shelter').savedMinutes,-10);
    assert.equal(sample('town').trip.legs[0].minutes,10);
});

test('fixed anchor preserves bounded growth without a second rank multiplier',t=>{
    assert.ok(factor(.001,5)>.6 && factor(1e8,5)<1.4);
    let previous = 0;
    for (const {min:level,rank} of c.rules.ranks.bands) {
        const p = resolve(c,{pc:{level,rank},mode:'horse',animals:[{level}]});
        assert.equal(p.team[0].rank,rank);
        assert.equal(p.team[0].reference,12);
        assert.ok(p.multiplier>previous && p.multiplier<1.4);
        previous = p.multiplier;
        const sameInit = resolve(c,{mode:'horse',animals:[{level,init:18}]});
        assert.equal(sameInit.multiplier,factor(18,12));
    }
    const senior = simulate({from,to,mode:'horse',animals:[{level:90}]});
    assert.equal(senior.profile.team[0].init,65);
    assert.ok(senior.trip.minutes < sample('ordinary').trip.minutes);
    const deer = sample('deer');
    assert.deepEqual(deer.profile.team.map(a=>[a.init,a.reference]),[[21,14]]);
    t.diagnostic(JSON.stringify({horseL90:senior.trip,deerL8:deer.trip}));
});

test('rider AGI, team limit and additional mount profiles',()=>{
    assert.equal(simulate({from,to,mode:'horse',pc:{agi:300}}).trip.minutes,160);
    assert.ok(sample('swift').savedMinutes>0);
    assert.ok(sample('high').trip.minutes>sample('ordinary').trip.minutes);
    assert.ok(sample('fast').trip.minutes<160);
    assert.equal(sample('team').profile.multiplier,factor(9,12));
    assert.equal(sample('beast').profile.team[0].anchor,'armored_beast');
    assert.equal(sample('magic').profile.team[0].anchor,'spirit');
});

test('no forbidden shortcuts, urban-only vehicles, implicit lanes or charge on refusal',()=>{
    for (const id of ['blocked','trail','missing']) {
        const r = sample(id);
        assert.equal(r.reachable,false);
        assert.equal(r.economy,null);
        assert.equal(r.savedMinutes,null);
    }
    assert.equal(simulate({from,to,known:[],mode:'horse'}).reachable,false);
    assert.equal(simulate({from,to,known:[]}).trip.legs[0].type,'overland');
    assert.equal(simulate({from,to:from+'.at1',mode:'coach'}).reachable,false);
    const q = sample('ship').scenario;
    assert.equal(simulate({...q,from:q.to,to:q.from}).reachable,false);
    assert.equal(simulate({...q,mode:'ferry'}).reachable,false);
});

test('directed fixtures are labelled proxies and do not invent terrain, service or encounters',()=>{
    for (const id of ['ferry','ship','flight']) {
        const {trip} = sample(id);
        assert.equal(trip.legs[0].type,id);
        assert.equal(trip.pulse.proxy,true);
        assert.equal(trip.pulse.checks,null);
    }
    const r = sample('ferry');
    assert.equal(r.economy.goldDelta,-2);
    assert.equal(r.stop.resumeMinutes,29);
    assert.equal(r.stop.returnMinutes,null);
    assert.equal(r.progression.slackMinutes,180);
    assert.equal(sample('ordinary').economy.fareGold,null);
});

test('real roadPulse stops before later candidates, paid prefix plus remainder match',()=>{
    const r = sample('pulse');
    assert.deepEqual(r.trip.pulse.checks,[[12,'meeting'],[75,'danger']]);
    assert.equal(r.trip.pulse.haltMinute,75);
    assert.equal(r.stop.resumeMinutes,100);
    assert.equal(r.stop.returnMinutes,75);
    const remaining = [...roadWindows(667,540+75,100)].map(w=>75+w.after);
    assert.deepEqual([12,75,...remaining],r.trip.pulse.candidates);
    assert.equal(sample('wild').stop.returnMinutes,17);
});

test('A0 refuses interrupted horse mode. Lab keeps the original arc through two turns',()=>{
    const engine = create({...resolve(c,{mode:'horse'}),links:[]});
    const s = fixtureState(from,to);
    const initial = travelPlan(s,c,from,to,{mode:'horse'});
    function stop(plan,paid,at) {
        s.places[at]={id:at,kind:'site',known:'visited'};
        s.scene={at,passage:JSON.parse(JSON.stringify(passageAt(plan,at,paid)))};
    }
    stop(initial,42,'halt1');
    assert.equal(travelPlan(s,c,'halt1',to,{mode:'horse'}),null);
    const back = engine.travelPlan(s,c,'halt1',from);
    assert.equal(back.minutes,42);
    assert.equal(engine.travelPlan(s,c,'halt1',to).minutes,118);
    stop(back,5,'halt2');
    assert.equal(engine.travelPlan(s,c,'halt2',to).minutes,123);
});

// Minimal data from .307k A4-ersatz S108. This records the existing bug,
// not an acceptance criterion for a future transport implementation.
test('N3: resolving an unrelated loading request can discharge service other',()=>{
    const line={id:'l1',what:"crossing on Hodge's boat with a crate to sit on and a dry crossing"};
    const s={services:[{offer:'offer.t54.5',line:'l1',service:'other',by:'npc.wilkin'}],
        offers:{'offer.t54.5':{settled:[line]}}};
    const thread={kind:'request',who:['npc.wilkin'],status:'resolved',
        text:'Wilkin offers one gold for helping load the last of the cargo now — twenty crates yet and four of them to load before the boat leaves',
        resolution:'the other two crewmen carried the last of the loading; Alaric did not help'};
    const given = t => claimsGiven(s,s,[{t:'thread.set',d:{thread:t}}]);
    assert.equal(given(thread)[0].how,'kept as promised');
    assert.deepEqual(given({...thread,text:thread.text.replace('boat','vessel')}),[]);
});

test('invalid inputs do not turn into zero-minute travel or free fares',()=>{
    for (const options of [{mode:'unknown'},{pc:{rank:'S',level:2}},{fareGold:-1},
        {baseKph:0},{mode:'coach',animals:[]},{interruptAt:255},{to:'missing'}])
        assert.throws(()=>simulate({from,to,...options}));
});
