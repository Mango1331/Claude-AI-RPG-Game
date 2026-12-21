import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {fileURLToPath} from 'node:url';
import {testBrowser, skip} from '../helpers/browser.js';
import {loadProductContent} from '../helpers.js';
import {foldChat} from '../../src/host.js';
import {chartedTrip} from '../../src/v4/atlas_access.js';
import {travelOptions} from '../../src/v4/travel_options.js';
import {discoverDungeon,ruinDesign} from '../../src/v4/wild_dungeons.js';
import {arrivalEvents} from '../../src/v4/arrival.js';
import {applyEvent} from '../../src/state.js';
import {knownHandle} from '../../src/ui/model/visibility.js';
import {portrait} from '../../src/ui/stage/portraits.js';
import {rig,rigType} from '../../src/ui/stage/rig.js';
import {atlasPlaces} from '../../src/v4/geography.js';
import {wildEncounter} from '../../src/v4/wild_encounters.js';
import {rangeAt,rangePreview} from '../../src/v4/ranges.js';
import {rangeRumour, searchDraft} from '../../src/ui/stage/wild.js';
import {indexSheets,projectAtlas} from '../../src/ui/stage/world/projection.js';
import {huntingGrounds} from '../../src/ui/stage/world/grounds.js';
import {atlasModel} from '../../src/ui/stage/atlas-model.js';
import {shortcuts} from '../../src/ui/stage/ways.js';

const content=await loadProductContent();
const city=foldChat(JSON.parse(gunzipSync(readFileSync(new URL('../v4/fixtures/user30_288.json.gz',import.meta.url)))).chat,10).state;
const atlas='vale-05c';
function excursion(atlas) {
    const trip=chartedTrip(city,content,rangePreview(atlas).name);
    const field=structuredClone(city);
    for(const event of trip.events){
        const p=event.d.place;
        field.places[p.id]=p;
    }
    field.scene={...field.scene,at:trip.id,present:[],threats:[],location:field.places[trip.id].realm,history:[city.scene.at]};
    field.places[trip.id].known='visited';
    return field;
}
const field=excursion(atlas);
const at=field.scene.at;

test('All generated ruin formations have a body from their public species, independent of title or anchor',()=>{
    for(const [type,body] of Object.entries({aqueduct:'crab',kiln:'shaman',press:'armadillo',vault:'ghoul',belfry:'wisp'})){
        const design=ruinDesign({ruin:{type,extra:true},dungeon:{levels:{1:{},2:{}},rank:{min:'F'}}});
        for(const floor of Object.values(design.floors))for(const slot of floor.slots)
            for(const {species} of slot.formations.flat()){
                const actor={kind:'monster',species,label:slot.name,anchor:'wolf'};
                assert.notEqual(rigType(actor),'unknown',species);
                if(slot.role==='boss'){
                    assert.equal(rigType(actor),body);
                    assert.match(rig({...actor,grade:'boss'}),/data-grade="boss".*data-joint="crest"/s);
                }
            }
    }
});

test('Camp guards use individual figures only after arrival, including on reload',()=>{
    for(const [area,expected] of [['vale-05c','traveller'],['vale-04e','chief'],['vale-03a','ogre']]){
        const s=excursion(area),found=wildEncounter(s,content,'camp',rangeAt(s,content));
        for(const event of found.events)applyEvent(s,event);
        const leader=found.events.find(ev=>ev.t==='entity.created').d.entity;
        const f={id:leader.id,kind:leader.kind,label:leader.name};
        assert.deepEqual(portrait(s,[],f),f);
        for(const event of arrivalEvents(s,content,{to:found.at}))applyEvent(s,event);
        const load=JSON.parse(JSON.stringify(s));
        assert.equal(rigType(portrait(load,[],f)),expected);
        for(const id of load.scene.present.filter(id=>id!=='pc')){
            const actor=portrait(load,[],{id,kind:load.entities[id].kind,label:knownHandle(load,content,id)});
            assert.notEqual(rigType(actor),'unknown');
            if(id!==f.id)assert.equal(actor.grade,undefined);
        }
        load.scene.concealed=[f.id];
        assert.deepEqual(portrait(load,[],f),f);
    }
});

test('Hunting grounds · public, ranked, filtered, restricted to visited countries and read only',()=>{
    const read=k=>JSON.parse(readFileSync(new URL('../../src/ui/stage/world/plates/'+k+'.json',import.meta.url)));
    const world=read('world');
    const stock=indexSheets(world,world.filter(o=>o.realm).map(o=>read(o.id)));
    const model=projectAtlas(city,content,stock);
    const list=filter=>huntingGrounds(model,content,'vale',filter);
    assert.deepEqual(huntingGrounds(model,content,'dusk'),[]);
    for (const rank of ['F','E']) {
        const choices=list({rank});
        assert.ok(choices.length);
        assert.ok(choices.every(r=>r.rank.includes(rank) && model.chain(r.id)[1]==='vale'));
    }
    assert.ok(list({rank:'start'}).length);
    assert.ok(list({rank:'start'}).every(r=>r.high<=3 && r.risk<=2));
    for (const sign of ['smoke','stone','pack','hunters']) assert.ok(list({sign}).length);
    const reports=list({sign:'smoke'}), camp=rangePreview(atlas).camp;
    assert.ok(reports.some(r=>r.id===atlas));
    for(const hidden of [camp.leader,camp.name,camp.sign]) assert.ok(!JSON.stringify(reports).includes(hidden));
});

test('Hunting grounds · one population must support the requested rank and pack size',()=>{
    // Blind Facets has a lone E and F packs. Twilight Downs supports both ranks in groups.
    const db=Object.fromEntries(['cael-02a','cael-10d'].map(id=>[id,{id,n:rangePreview(id).name,guide:true}]));
    const model={db,visited:new Set(['cael']),chain:()=>['world','cael']};
    const list=filter=>huntingGrounds(model,content,'cael',filter).map(row=>row.id).sort();
    assert.deepEqual(list({rank:'E'}),Object.keys(db));
    assert.deepEqual(list({sign:'pack'}),Object.keys(db));
    assert.deepEqual(list({rank:'F',sign:'pack'}),Object.keys(db));
    assert.deepEqual(list({rank:'E',sign:'pack'}),['cael-10d']);
});

test('Field guide · no camp contents in public directions, no remote or busy drafts',()=>{
    const before=structuredClone(field), region=rangeAt(field,content);
    const rumour=rangeRumour(atlas);
    assert.ok(rumour.includes('smoke'));
    for(const secret of [region.camp.name,region.camp.leader,region.camp.sign,...region.populations.map(o=>o.species)])
        assert.ok(!rumour.includes(secret));
    assert.equal(rangeRumour('unknown'),'');
    const book=atlasModel(field,content);
    const choices=book.entries.get(at).searches;
    assert.ok(choices.some(o=>o.key.startsWith('hunt')));
    assert.ok(choices.some(o=>o.key.startsWith('camp')));
    assert.ok([...book.entries.values()].every(p=>p.here || !p.searches.length));
    assert.deepEqual(field,before);
    const sent=[];
    const api={state:field,typed:(...args)=>sent.push(args)};
    const {key,label}=choices[0];
    searchDraft(api,city.scene.at,choices[0]);
    searchDraft({...api,blocked:true},at,choices[0]);
    searchDraft(api,at,choices[0]);
    assert.deepEqual(sent,[[{kind:'wild.search',at,key,label},label]]);
});

test('Stage · a discovered camp is a normal travel draft with the established route key',()=>{
    const state=structuredClone(field);
    const found=wildEncounter(state,content,'camp',rangeAt(state,content));
    const place=found.events[0].d.place;
    state.places[place.id]=place;
    const report=atlasModel(state,content).entries.get(place.id);
    assert.equal(report.type,'Camp');
    assert.ok(report.hints.some(t=>t.includes(place.wildCamp.leader)));
    const travel=travelOptions(state,content);
    const link=shortcuts(state,travel).find(o=>o.route==='discovery');
    assert.ok(link?.detail.includes(place.name));
    assert.equal(travel.options.find(o=>o.key===link.key).to,place.id);
    assert.equal(shortcuts(state,{...travel,blocked:'Combat'}).length,0);
});

test('Stage · a newfound Dungeon has a route to its gate, no shortcut to its interior',()=>{
    const district=[...atlasPlaces.keys()].find(id=>id.startsWith('vale-') && rangePreview(id)?.ruin);
    const state=excursion(district);
    const found=discoverDungeon(state,content,rangeAt(state,content));
    state.places[found.id]=found.events[0].d.place;
    const travel=travelOptions(state,content);
    const link=shortcuts(state,travel).find(o=>o.route==='discovery');
    assert.ok(link?.detail.includes(found.name));
    assert.ok(link.label.includes(found.rank));
    const option=travel.options.find(o=>o.key===link.key);
    assert.equal(option.to,found.id);
    assert.ok(!option.enter);
});

test('Hunt & scout · dismiss without sending, then choose the same draft from stage and atlas',{skip},async t=>{
    const browser=await testBrowser();
    t.after(()=>browser.close());
    const page=await browser.newPage({viewport:{width:840,height:600}});
    const root=new URL('../../',import.meta.url);
    page.setDefaultTimeout(7500);
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    await page.route('**/*',route=>{
        const file=new URL(route.request().url()).pathname;
        if(file==='/')return route.fulfill({contentType:'text/html',body:
          '<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="/src/ui/stage/frame.css"><body class="avs-active"><main id="avs-stage"><section id="avs-field" style="inset:0"><div id="avs-scene"><div class="avs-interact" hidden></div><div class="avs-doors"></div></div><div id="map" style="height:100%" hidden></div></section></main>'});
        if(!/^\/(src|content)\//.test(file))return route.abort();
        return route.fulfill({path:fileURLToPath(new URL(file.slice(1),root))});
    });
    await page.goto('http://avereth.test/');
    await page.evaluate(async state=>{
        const {localActions,bindPeople}=await import('/src/ui/stage/encounters.js');
        const {mountWorldBook}=await import('/src/ui/stage/atlas.js');
        const {loadContentPack}=await import('/src/content.js');
        const content=await loadContentPack(name=>fetch('/content/'+name).then(r=>r.json()));
        const host=document.getElementById('avs-scene');
        window.drafts=[];
        const api={state,content,motion:'off',typed:(...args)=>window.drafts.push(args)};
        const dispose=bindPeople(host,api,[],localActions(host,api,[]));
        window.atlas=()=>{
            dispose();
            host.hidden=true;
            const map=document.getElementById('map');
            map.hidden=false;
            mountWorldBook(map,api);
        };
    },field);
    const trigger=page.getByRole('button',{name:'Hunt & scout'});
    await trigger.click();
    await page.keyboard.press('Escape');
    assert.equal(await trigger.getAttribute('aria-expanded'),'false');
    assert.deepEqual(await page.evaluate(()=>window.drafts),[]);
    await trigger.click();
    await page.locator('.avs-scout button').first().click();
    await page.evaluate(()=>window.atlas());
    await page.locator('[data-scout="0"]').click();
    const [stage,atlas]=await page.evaluate(()=>window.drafts);
    assert.equal(stage[0].kind,'wild.search');
    assert.deepEqual(stage,atlas);
    await page.getByRole('button',{name:'Hunting grounds'}).click();
    await page.locator('[data-rank="E"]').click();
    assert.match(await page.locator('.ground .badge').first().innerText(),/E/);
    await page.getByRole('button',{name:'Beginner'}).click();
    assert.match(await page.locator('.ground').first().innerText(),/Lv 1/);
    await page.getByRole('button',{name:'Rank F'}).click();
    await page.getByRole('button',{name:'Old stone'}).click();
    const target=page.locator('.ground').first();
    assert.match(await target.innerText(),/old stonework/);
    const estimate=(await target.innerText()).match(/(\d+) min/);
    assert.ok(estimate);
    await target.click();
    assert.ok((await page.locator('[data-terrain]').innerText()).endsWith(estimate[0]));
    assert.equal((await page.evaluate(()=>window.drafts)).length,2);
    await page.locator('#quiet').check();
    await page.locator('[data-terrain]').click();
    const [go]=await page.evaluate(()=>window.drafts.at(-1));
    assert.equal(go.kind,'go');
    assert.equal(go.stealth,true);
    assert.deepEqual(errors,[]);
});
