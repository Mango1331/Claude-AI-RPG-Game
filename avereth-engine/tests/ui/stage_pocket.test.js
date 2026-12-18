import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {foldChat} from '../../src/host.js';
import {loadProductContent} from '../helpers.js';
import {travelPlan} from '../../src/v4/routes.js';
import {printedRoad,vignette,travelCamera} from '../../src/ui/stage/world/navigator.js';
import {pocketModel} from '../../src/ui/stage/world/pocket.js';
import {indexSheets,projectAtlas,bordering} from '../../src/ui/stage/world/projection.js';

const content=await loadProductContent();
const {scenarios}=JSON.parse(gunzipSync(readFileSync(new URL('./fixtures/scenarios.json.gz',import.meta.url))));
const sheet=id=>JSON.parse(readFileSync(new URL('../../src/ui/stage/world/plates/'+id+'.json',import.meta.url)));
const world=sheet('world'),index=indexSheets(world,world.filter(o=>o.realm).map(o=>sheet(o.id)));
const state=id=>foldChat(scenarios[id].chat).state;
const visible=id=>projectAtlas(state(id),content,index);
test('Loose east gate has no marker on the town sheet. Both known cities, no road trace, on the trip',()=>{
    const m=visible('s09_party');
    assert.equal(pocketModel(m).pins.length,0);
    const trip=pocketModel(m,{to:'loc.crownheart'});
    assert.equal(trip.coarse,true);
    assert.deepEqual(trip.pins.map(o=>o.name),['Alderwatch','Crownheart']);
    assert.ok(trip.pins[1].destination);
    assert.equal(trip.key,'vale-geo');
    assert.deepEqual(pocketModel(m,{to:'secret',destination:'Forbidden'}),pocketModel(m));
    assert.equal(pocketModel({...m,here:null}),null);
});
test('Dungeon and quest share one opening. Coarse road locations stay unpinned.',()=>{
    const m=visible('s06_dungeon'),map=pocketModel(m);
    assert.equal(map.pins.length,1);
    assert.ok(map.pins[0].here && map.pins[0].quest);
    assert.equal(pocketModel(visible('s05_pulse_halt')).pins.some(p=>p.here),false);
});
test('III and IV share a real edge, symmetrically and only among visible peers',()=>{
    for(const id of ['vale-09','vale-09c','town.alderwatch.1']){
        const m=visible('s02_gildenbrett'),links=bordering(m,id);
        assert.ok(links.length);
        for(const other of links)assert.ok(bordering(m,other).includes(id));
        delete m.db[links[0]];
        assert.ok(!bordering(m,id).includes(links[0]));
    }
    const a={d:'M0,0 1,0 1,1Z',t:'ward',up:'x'},b={...a,d:'M1,1 2,1 2,2Z'};
    assert.deepEqual(bordering({db:{a,b},children:{x:['a','b']}},'a'),[]);
});

test('The ride uses a visible direct road in either direction, never exposes hidden stops or invents an atlas link',()=>{
    const m=visible('s09_party'),plan={from:m.here,to:'loc.crownheart'};
    const s=state('s09_party');
    plan.route=travelPlan(s,content,plan.from,plan.to);
    const road=printedRoad(index,m,plan);
    assert.equal(road.name,'Crown Road');
    assert.deepEqual(road.points,[[890,596],[957,630]]);
    assert.equal(printedRoad(index,m,{...plan,to:'secret'}),null);
    assert.equal(printedRoad(index,{...m,coarse:true},plan),null);
    const reverse=printedRoad(index,{...m,at:m.links.get(plan.to),here:plan.to},{from:plan.to,to:plan.from,route:travelPlan(s,content,plan.to,plan.from)});
    assert.deepEqual(reverse.points,[...road.points].reverse());
    const middle={land:'vale',name:'Test',stops:['Alderwatch','Secret','Crownheart'],points:[[890,596],[930,612],[957,630]]};
    assert.equal(printedRoad({roads:[middle]},m,plan),null);
    assert.equal(vignette().land,undefined);
    assert.equal(vignette('corridor').outdoors,false);
});
test('Zoom, blue arrow and camera pan are cosmetic. Even a very long narration cannot signal arrival.',()=>{
    for(const points of [[[890,596],[957,630]],[[957,630],[890,596]],vignette().points]){
        const before=structuredClone(points),shot=travelCamera(points);
        assert.ok(shot(2).scale>shot(0).scale*5);
        assert.notEqual(shot(8).dx,shot(3).dx);
        assert.notEqual(shot(3).x,shot(10).x);
        let last=0;
        for(const seconds of [0,.3,1,1.7,2,6,9,16,30,45,75,120,3600]){
            const {x,y,t}=shot(seconds);
            assert.ok(x>0 && x<240 && y>0 && y<148);
            assert.ok(t>=last && t<1);
            last=t;
        }
        assert.deepEqual(points,before);
    }
});

import {startCampaign} from '../../src/engine.js';
import {fold,applyEvent} from '../../src/state.js';
import {arrivalEvents} from '../../src/v4/arrival.js';
import {cityDirectory} from '../../src/v4/city_directory.js';
test('Atlas II · outside start, public directory on first entry, single stable hall, no discovery or service transaction',()=>{
    const s=fold(startCampaign(content,{runtime:'v4',planner:true,seed:1,firstMessage:'Location: outside Alderwatch, Valedorn Crown'}));
    const town='loc.alderwatch',hall=town+'.guild_hall';
    assert.equal(s.scene.at,town+'.verge');
    const start=projectAtlas(s,content,index);
    assert.equal(start.at,'vale-09c');
    assert.equal(pocketModel(start).pins.find(p=>p.here).key,'town.alderwatch');
    assert.equal(pocketModel(start).here,'Outside Alderwatch');
    assert.ok(!start.db['town.alderwatch.at12']);
    assert.deepEqual(cityDirectory(s,s.scene.at),[]);
    s.mode='play';
    s.places.secret={id:'secret',kind:'site',parent:town,name:'Vault',known:'unknown'};
    const events=arrivalEvents(s,content,{to:town});
    assert.ok(events.every(e=>['place.updated','place.created','scene.moved'].includes(e.t)));
    events.forEach(e=>applyEvent(s,e));
    const m=projectAtlas(s,content,index);
    const directory=Object.values(s.places).filter(p=>p.directoryEntry);
    assert.equal(directory.filter(p=>p.kind==='district').length,5);
    assert.equal(directory.filter(p=>p.tags.includes('guild_hall')).length,1);
    assert.equal(m.links.get(hall),'town.alderwatch.at5');
    for(const n of [3,4,5,10,11,12]){
        const sheet='town.alderwatch.at'+n,id=m.reverse.get(sheet);
        assert.equal(m.links.get(id),sheet);
        assert.ok(!m.entries.get(id).visited && m.entries.get(id).travel.some(o=>!o.disabled),sheet);
    }
    assert.ok(!m.entries.has('secret') && !m.db['town.alderwatch.at1']);
    assert.deepEqual(cityDirectory(s,town),[]);
    const id=m.reverse.get('town.alderwatch.at12');
    arrivalEvents(s,content,{to:id}).forEach(e=>applyEvent(s,e));
    assert.equal(s.places[id].known,'visited');
    assert.equal(s.places[hall].known,'reported');
});
test('Atlas II · real common borders across two regions and two countries, never through an unseen sheet',()=>{
    for(const [a,b] of [['vale-01a','vale-02a'],['vale-04','cael-03']]){
        const db={[a]:index.db[a],[b]:index.db[b]};
        assert.deepEqual(bordering({db},a),[b]);
        assert.deepEqual(bordering({db},b),[a]);
        delete db[b];
        assert.deepEqual(bordering({db},a),[]);
    }
});

test('Atlas IV · every city is connected through visible borders or its printed bridges',()=>{
    for(const town of index.all.filter(o=>o.t==='city')){
        const wards=index.all.filter(o=>o.up===town.id && o.t==='ward').map(o=>o.id);
        const reached=new Set([wards[0]]);
        for(const ward of reached)for(const next of bordering(index,ward)){
            assert.ok(bordering(index,next).includes(ward));
            reached.add(next);
        }
        assert.deepEqual(reached,new Set(wards),town.n);
    }
    const west='town.stadt_bild.2',east='town.stadt_bild.4';
    assert.ok(bordering(index,west).includes(east));
    assert.deepEqual(bordering({db:{[west]:index.db[west]}},west),[]);
});

test('U36 · the approach scales with prior waits, independent of a confirmed halt',()=>{
    const points=[[0,0],[80,0]];
    const fast=travelCamera(points,0,false,false,10);
    const slow=travelCamera(points,0,false,false,40);
    assert.ok(fast(10).t>.85 && fast(10).t<1);
    assert.ok(slow(10).t<fast(10).t);
    assert.equal(travelCamera(points,.32,true,false,10)(3600).t,.32);
});
