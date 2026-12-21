// UI II. Geographic hints are decorations. Neither an unreported place nor
// a late visit may reflow already printed sheets or change a travel choice.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { fileURLToPath } from 'node:url';
import { testBrowser, skip } from '../helpers/browser.js';
import { loadProductContent } from '../helpers.js';
import { foldChat } from '../../src/host.js';
import { dungeonMapModel } from '../../src/ui/model/dungeon_map.js';
import { atlasModel, atlasShortcuts } from '../../src/ui/stage/atlas-model.js';
import { dungeonLayout } from '../../src/ui/stage/world/dungeon.js';
import { applyEvent } from '../../src/state.js';
import { arrivalEvents } from '../../src/v4/arrival.js';
import { atlasPlaces } from '../../src/v4/geography.js';
import { ALDERWATCH, campaign, say, inject } from '../v4/patch8_lib.js';

const content = await loadProductContent();
const chat = JSON.parse(gunzipSync(fs.readFileSync(new URL('../v4/fixtures/user30_288.json.gz',import.meta.url)))).chat;
const state = n => structuredClone(foldChat(chat,n).state);

test('Atlas II | a return to the hall and the surrounding country uses visible locations only', () => {
    const s = state(199);
    const m = atlasModel(s,content);
    const links = atlasShortcuts(m);
    assert.equal(links.town,'loc.alderwatch');
    assert.equal(links.guild,'loc.alderwatch.guild_hall');
    assert.equal(links.region,'loc.alderwatch.umland');
    assert.equal(m.entries.get(links.region).umlandFor,links.town);

    assert.deepEqual(atlasShortcuts(m,links.region),links);
    for (const id of [links.guild,links.region]) s.places[id].known='unknown';
    // An unreported hall is discoverable in a known city by design (knownPlace).
    assert.equal(atlasShortcuts(atlasModel(s,content)).guild,links.guild);
    s.places[links.town].known='unknown';
    const next = atlasShortcuts(atlasModel(s,content));
    assert.equal(next.guild,undefined);
    assert.equal(next.region,undefined);
});

test('Atlas II | chambers occupy their recorded floors and changing a sheet never creates a room', () => {
    const rooms = [{id:'gate',room:{gate:true}}];
    for (let i=0;i<8;i++) rooms.push({id:String(i),room:{level:1+Math.floor(i/4),section:1+i%4}});
    const layout = dungeonLayout(rooms,850,430,false);
    assert.equal(layout.pos.size,rooms.length);
    assert.deepEqual(layout.bands.map(b=>b.level),[1,2]);
    assert.ok(layout.pos.get('3')[1] < layout.bands[1].y && layout.bands[1].y < layout.pos.get('4')[1]);
    assert.equal(layout.pages,1);
    const first = dungeonLayout(rooms.slice(0,3),850,430,false);
    for (const [id,xy] of first.pos) assert.deepEqual(layout.pos.get(id),xy);
});

test('Atlas II | a contract points to the site, then to the hall when settlement is available', () => {
    const active = atlasModel(state(93),content);
    assert.deepEqual(atlasShortcuts(active).targets,['loc.old_crown_catacombs']);
    const complete = atlasModel(state(97),content);
    assert.deepEqual(atlasShortcuts(complete).targets,['loc.alderwatch.guild_hall']);
    assert.ok(complete.entries.get('loc.old_crown_catacombs').quests.length);
});

test('Atlas II | an old Dungeon has its remembered topology but no remote actions, occupants or hidden rooms', () => {
    const s = state(199);
    const id = 'loc.old_crown_catacombs';
    const model = atlasModel(s,content);
    const sketch = dungeonMapModel(s,content,id);
    assert.equal(model.dungeon,null);
    assert.deepEqual(model.charts.get(id).edges,sketch.edges);
    assert.equal(sketch.nodes.length,5);
    assert.equal(sketch.edges.length,4);
    assert.equal(sketch.here,null);
    assert.deepEqual(sketch.stubs,[]);
    assert.deepEqual(sketch.back,[]);
    for (const n of sketch.nodes) {
        assert.equal(model.entries.get(n.id).room.vault,id);
        assert.equal(n.travel,null);
        assert.equal(n.danger,0);
        assert.deepEqual(n.notes,[]);
    }
    const room = sketch.nodes[1].id;
    s.places.secret = {id:'secret',kind:'interior',name:'Closed chamber',parent:id,level:99,section:8};
    s.links.hidden = {id:'hidden',a:room,b:'secret',hidden:true,both:true};
    s.links.shortcut = {id:'shortcut',a:room,b:sketch.nodes.at(-1).id,hidden:true,both:true};
    s.features.secret = {id:'secret',name:'Secret',at:room,status:'active',hidden:true};
    s.links[sketch.edges[0].id].feature = 'secret';
    s.entities.last = {id:'last',name:'Unknown foe',kind:'creature',left:{at:room}};
    s.dungeons[id].floors[98] = {slots:[{},{}]};
    assert.deepEqual(dungeonMapModel(s,content,id),sketch);
    assert.deepEqual(atlasModel(s,content),model);
    s.places[id].known='unknown';
    assert.equal(dungeonMapModel(s,content,id),null);
    assert.ok(!atlasModel(s,content).charts.has(id));
});

const root = new URL('../../',import.meta.url);
const html = '<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="/src/ui/stage/atlas.css">'+
    '<style>body{margin:0}#avs-book{height:100vh}</style><main id="avs-book"></main>';
test('Atlas IV | city entry, spatial neighbors, unified search, travel drafts and remembered chambers', {skip},async t=>{
    const g=await campaign(content,{seed:2,greeting:ALDERWATCH.replace('Alderwatch, Valedorn Crown','Ashbridge, Duskreach')});
    const start=g.state();
    const town='loc.ashbridge';
    assert.equal(start.scene.at,town+'.verge');
    await say(g,'I enter Ashbridge.',{type:'go',to:town});
    await g.reply('You enter Ashbridge.',{expected:{1:{arrived:true,at:town,with:null}},deltas:[]});
    const city=g.state();
    assert.equal(city.scene.at,town);
    const browser=await testBrowser({ignoreDefaultArgs:['--hide-scrollbars']});
    t.after(()=>browser.close());
    const page=await browser.newPage({viewport:{width:1536,height:880},deviceScaleFactor:1.25});
    page.setDefaultTimeout(7500);
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    page.on('console',m=>{if(m.text().includes('[Avereth]'))errors.push(m.text())});
    await page.route('**/*',route=>{
        const url=new URL(route.request().url());
        if(url.pathname==='/')return route.fulfill({contentType:'text/html',body:html});
        if(!/^\/(src|content)\//.test(url.pathname))return route.abort();
        return route.fulfill({path:fileURLToPath(new URL(url.pathname.slice(1),root))});
    });
    const output=process.env.AVERETH_ATLAS_SHOTS;
    if(output)fs.mkdirSync(output,{recursive:true});
    const shot=async name=>{
        if(!output)return;
        await page.mouse.move(1,1);
        await page.waitForLoadState('networkidle');
        await page.screenshot({path:output+'/'+name+'.jpg',quality:92,scale:'css'});
    };
    t.after(async()=>{if(!t.passed && output)await shot('failure')});
    await page.goto('http://avereth.test/');
    await page.evaluate(async()=>{
        const {mountWorldBook}=await import('/src/ui/stage/atlas.js');
        const {loadContentPack}=await import('/src/content.js');
        const content=await loadContentPack(file=>fetch('/content/'+file).then(r=>r.json()));
        let cleanup;
        window.log=[];
        window.show=(s,focus)=>{
            cleanup?.();
            const api={state:s,content,memory:{},motion:'off',placeId:focus,go:(...a)=>window.log.push(a)};
            cleanup=mountWorldBook(document.querySelector('#avs-book'),api);
        };
    });
    const ready=async id=>page.waitForSelector('#board[data-ready'+(id?'="'+id+'"':'')+']');
    const show=async(s,focus)=>{await page.evaluate(([s,f])=>window.show(s,f),[s,focus]);await ready()};
    const click=sel=>page.locator(sel).first().click();
    const to=async(sel,id)=>{await click(sel+'[data-id="'+id+'"]');await ready(id)};
    const name=()=>page.getAttribute('#board','data-ready');
    const log=()=>page.evaluate(()=>window.log);
    const neighbor=async (from,other)=>{
        const id=other||await page.locator('#labels .edge').first().getAttribute('data-id');
        await to('#labels .edge',id);
        assert.equal(await name(),id);
        assert.ok(await page.locator('#map .neighbor[data-id="'+from+'"]').count());
    };
    await show(start);
    assert.equal(await name(),'dusk-04a');
    assert.equal(await page.locator('#journal,.avs-atlas').count(),0);
    assert.match(await page.innerText('#follow'),/Ashbridge/);
    await shot('01-tor');
    await neighbor('dusk-04a');
    await click('#locate');await ready('dusk-04a');
    await to('#crumbs button','dusk-04');
    assert.equal(await page.locator('#map .hit:not(.neighbor)').count(),4);
    await shot('02-region');
    await neighbor('dusk-04','dusk-05');
    await shot('03-region-wechsel');
    await click('#previous');await ready('dusk-04');
    await page.fill('#search','Magic Shop');
    assert.equal(await page.locator('#book [data-place]').count(),0);
    await page.fill('#search','Noble quarter');
    assert.equal(await page.locator('#book .row').count(),0);
    await show(city);
    const key='town.stadt_bild';
    assert.equal(await name(),key);
    assert.equal(await page.locator('#book .row[data-id^="town.stadt_bild."]').count(),7);
    await shot('04-stadt');
    await to('#labels button',key+'.2');
    assert.match(await page.innerText('#title'),/Market District/);
    for(const shop of ['Blacksmith','Game Store','Magic Shop','Alchemist','General Store']){
        assert.ok((await page.innerText('#book')).includes(shop),shop);
        assert.equal(await page.locator('#labels button[aria-label="'+shop+'"]').count(),1);
    }
    await shot('05-markt');
    await neighbor(key+'.2',key+'.4');
    assert.match(await page.innerText('#title'),/Guild District/);
    assert.match(await page.innerText('#book'),/Adventurers.*Guild/);
    await shot('06-viertel');
    await neighbor(key+'.4',key+'.5');
    assert.match(await page.innerText('#title'),/Noble District.*Kingsyard/s);
    assert.ok(await page.locator('#title [data-travel="go:loc.town.stadt_bild.5:"]').isVisible());
    await shot('10-kingsyard');
    await click('#previous');await ready(key+'.4');
    await page.fill('#search','Noble quarter');
    await page.press('#search','Enter');await ready(key+'.5');
    assert.deepEqual(await log(),[]);
    await page.fill('#search','Magic Shop');
    await page.press('#search','Enter');
    await ready(key+'.2');
    const magic='loc.'+key+'.public.arcane';
    const action='[data-travel="go:'+magic+':"]';
    await page.waitForSelector(action);
    await shot('07-weg');
    await click('#star');
    await click('#tree');
    assert.match(await page.innerText('#book'),/Favorites/i);
    await click('#routes');
    await page.fill('#search','Magic Shop');
    await click('#quiet');
    assert.deepEqual(await log(),[]);
    await click(action);
    assert.deepEqual(await log(),[['go:'+magic+':',true]]);
    await click('#history');
    assert.match(await page.innerText('#book'),/verge/i);
    const road=await campaign(content,{seed:2});
    const stops=['town.raft-end','town.matwick'].map(id=>{
        const {name,kind,realm}=atlasPlaces.get(id);
        return {t:'place.created',d:{place:{id,name,kind,parent:realm,realm,atlas:id,tags:[],known:'reported'}}};
    });
    inject(road,[{t:'place.updated',d:{id:'loc.crownheart',set:{known:'reported'}}},...stops]);
    for(const [town,seat,shotName] of [
        ['loc.crownheart','town.crownheart.0','11-crownheart'],
        ['loc.cinder_throne','town.cinder.1','12-cinder']
    ]){
        const s=structuredClone(road.state());
        arrivalEvents(s,content,{to:town}).forEach(e=>applyEvent(s,e));
        await show(s);
        await to('#labels button',seat);
        assert.match(await page.innerText('#title'),/Noble District/);
        assert.ok(await page.locator('#title [data-travel="go:loc.'+seat+':"]').isVisible());
        await shot(shotName);
    }
    await show(road.state());
    await to('#crumbs button','vale');
    await to('#book button','town.matwick');
    await click('#title .waylist summary');
    assert.match(await page.innerText('#title'),/175 Min/);
    await shot('08-route');
    await show(state(199));
    await page.setViewportSize({width:1100,height:620});
    await page.fill('#search','leat');
    await page.press('#search','Enter');
    assert.match(await page.innerText('#book'),/leat/i);
    await click('#locate');
    assert.match(await page.innerText('#book'),/Hart & Hide/);
    await page.fill('#search','Old Crown Catacombs');
    await page.press('#search','Enter');
    await page.waitForSelector('#vault:not([hidden])');
    assert.equal(await page.locator('#vault button').count(),5);
    assert.equal(await page.locator('#vault svg g').count(),4);
    assert.equal(await page.locator('#vault .is-return,#vault .here').count(),0);
    await click('#dismiss');
    await page.waitForSelector('#vault[hidden]',{state:'attached'});
    await click('#locate');
    await click('#plus');
    await page.waitForTimeout(140);
    assert.notEqual(await page.innerText('#scale'),'100 %');
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
    assert.deepEqual(await log(),[['go:'+magic+':',true]]);
    // An unvisited neighbour stays locked. Its border is a real travel
    // draft with a duration, and looking at it never starts the journey.
    await show(state(65));
    await to('#crumbs button','world');
    await click('#book button[data-id="dusk"]');
    const approach='#book button[data-travel="border:realm.duskreach"]';
    await page.waitForSelector(approach);
    assert.equal(await name(),'world');
    assert.match(await page.innerText(approach),/Duskreach.*[0-9]+ Min/s);
    assert.deepEqual(await log(),[['go:'+magic+':',true]]);
    await shot('13-border');
    await click(approach);
    assert.deepEqual((await log()).at(-1),['border:realm.duskreach',false]);
    assert.deepEqual(errors,[]);
});
