// UI II. Geographic hints are decorations. Neither an unreported place nor
// a late visit may reflow already printed sheets or change a travel choice.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { fileURLToPath } from 'node:url';
import { loadPlaywright } from '../../tools/st_live/live/driver.mjs';
import { loadProductContent } from '../helpers.js';
import { foldChat } from '../../src/host.js';
import { dungeonMapModel } from '../../src/ui/model/dungeon_map.js';
import { atlasModel, atlasShortcuts } from '../../src/ui/stage/atlas-model.js';
import { atlasLayout, atlasPage, mapGenre, markerArt } from '../../src/ui/stage/atlas-layout.js';

const content = await loadProductContent();
const chat = JSON.parse(gunzipSync(fs.readFileSync(new URL('../v4/fixtures/user30_288.json.gz',import.meta.url)))).chat;
const state = n => structuredClone(foldChat(chat,n).state);

test('Atlas II | the same anchors survive adding a seventh and thirteenth place', () => {
    const places = Array.from({length:13},(_,i)=>({id:String(i),art:i===4 ? 'guild' : 'house'}));
    for (const [w,h] of [[482,392],[740,448],[984,554],[1180,720]]) {
        for (const genre of ['world','land','region','city']) {
            const all = new Map(places.map(p => {
                const sheet = atlasPage(places,p.id);
                return [p.id,atlasLayout(places,genre,w,h,sheet).pos.get(p.id)];
            }));
            for (let n=1;n<=13;n++) {
                const slice = places.slice(0,n);
                const page = atlasPage(slice,slice.at(-1).id);
                const drawn = atlasLayout(slice,genre,w,h,page);
                assert.equal(drawn.pages,Math.ceil(n/6));
                for (const [id,point] of drawn.pos) assert.deepEqual(point,all.get(id));
                for (const [x,y] of drawn.pos.values()) {
                    assert.ok(x>0 && y>0 && x<drawn.width && y<drawn.height);
                    for (const [u,v] of drawn.pos.values()) {
                        if (x===u && y===v) continue;
                        assert.ok(Math.abs(x-u)>=(drawn.compact ? 132 : 186) ||
                            Math.abs(y-v)>=(drawn.compact ? 124 : 166),genre+' · pins overlap');
                    }
                }
            }
        }
    }
});

test('Atlas II | a return to the hall and the surrounding country uses visible locations only', () => {
    const s = state(199);
    const m = atlasModel(s,content);
    const links = atlasShortcuts(m);
    assert.equal(links.town,'loc.alderwatch');
    assert.equal(links.guild,'loc.alderwatch.guild_hall');
    assert.equal(links.region,'loc.alderwatch.umland');
    assert.equal(m.entries.get(links.region).umlandFor,links.town);
    assert.equal(mapGenre(m.entries.get(links.town)), 'city');
    assert.equal(mapGenre(m.entries.get(links.region)), 'region');
    assert.equal(mapGenre(m.entries.get(m.roots[0])), 'land');
    assert.equal(mapGenre(null), 'world');
    assert.equal(mapGenre(null,true),'vault');
    assert.equal(markerArt({name:'sheep pastures',art:'forest'}),'meadow');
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
    const layout = atlasLayout(rooms,'vault',850,430);
    assert.equal(layout.pos.size,rooms.length);
    assert.deepEqual(layout.bands.map(b=>b.level),[1,2]);
    assert.ok(layout.pos.get('3')[1] < layout.bands[1].y && layout.bands[1].y < layout.pos.get('4')[1]);
    assert.equal(layout.pages,1);
    const first = atlasLayout(rooms.slice(0,3),'vault',850,430);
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

const pw = loadPlaywright();
const executablePath = [process.env.AVERETH_CHROMIUM_EXECUTABLE,pw?.chromium.executablePath(),'/usr/bin/chromium']
    .find(file => file && fs.existsSync(file));
const root = new URL('../../',import.meta.url);
const html = '<!doctype html><link rel="stylesheet" href="/src/ui/stage/frame.css"><link rel="stylesheet" href="/src/ui/stage/atlas.css">'+
    '<style>body{margin:0}#app{width:calc(96vw - 2px);height:calc(100vh - 156px)}</style>'+
    '<body class="avs-active"><section id="avs-stage"><main id="app"></main></section>';
test('Atlas II | fractional scale, real scrollbars, remount, search and zoom', {
    skip: !pw || !executablePath ? 'Playwright/Chromium unavailable' : false,
}, async t => {
    // At 125 % display scaling the old port repeatedly gained/lost a vertical
    // scrollbar at 1355×755 and reset 120 % to fit after each resize.
    const browser = await pw.chromium.launch({executablePath,ignoreDefaultArgs:['--hide-scrollbars'],
        args:['--force-device-scale-factor=1.25']});
    t.after(()=>browser.close());
    const page = await browser.newPage({viewport:{width:1355,height:755}});
    const errors = [];
    page.on('pageerror',e=>errors.push(e.message));
    await page.route('**/*',route=>{
        const url = new URL(route.request().url());
        if (url.pathname==='/') return route.fulfill({contentType:'text/html',body:html});
        if (!/^\/(src|content)\//.test(url.pathname)) return route.abort();
        return route.fulfill({path:fileURLToPath(new URL(url.pathname.slice(1),root))});
    });
    await page.goto('http://avereth.test/');
    await page.evaluate(async state=>{
        const {mountAtlas} = await import('/src/ui/stage/atlas.js');
        const {loadContentPack} = await import('/src/content.js');
        const content = await loadContentPack(file => fetch('/content/'+file).then(r=>r.json()));
        const api = {state,content,memory:{},motion:'off'};
        let cleanup;
        window.reopen = (fresh=false)=>{
            cleanup?.();
            if (fresh) api.memory = {};
            cleanup = mountAtlas(document.getElementById('app'),api);
        };
        window.reopen();
    },state(199));
    const stable = async zoom=>{
        const report = await page.evaluate(async ()=>{
            const frame = () => new Promise(requestAnimationFrame);
            const port = document.querySelector('.at-port');
            await frame();
            await frame();
            const sizes = new Set();
            let draws = 0;
            const observer = new MutationObserver(()=>draws++);
            observer.observe(document.querySelector('.at-map'),{childList:true});
            for (let i=0;i<8;i++) {
                await frame();
                sizes.add([port.clientWidth,port.clientHeight,port.scrollWidth,port.scrollHeight].join(','));
            }
            observer.disconnect();
            return [sizes.size,draws,document.querySelector('.at-scale').textContent];
        });
        assert.deepEqual(report,[1,0,zoom+' %']);
    };
    await stable(100);
    const first = page.locator('.at-pin').first();
    await first.hover();
    assert.equal(await first.evaluate(el=>getComputedStyle(el).backgroundColor),'rgba(0, 0, 0, 0)');
    assert.equal(await page.inputValue('.at-edition'),'game');
    await page.selectOption('.at-edition','paint');
    await first.hover();
    assert.equal(await first.evaluate(el=>getComputedStyle(el).backgroundColor),'rgba(0, 0, 0, 0)');
    await page.click('[aria-label="Vergrößern"]');
    await stable(120);
    const anchors = () => page.locator('.at-pin').evaluateAll(nodes=>nodes.map(n=>[n.style.left,n.style.top]));
    const before = await anchors();
    await page.selectOption('.at-edition','sky');
    assert.deepEqual(await anchors(),before);
    await page.fill('.at-search','leat');
    await page.evaluate(()=>window.reopen());
    assert.equal(await page.inputValue('.at-search'),'leat');
    assert.ok(await page.locator('.at-search').evaluate(el=>document.activeElement===el));
    await page.press('.at-search','Enter');
    assert.match(await page.innerText('.at-title'),/leat/i);
    await page.setViewportSize({width:760,height:740});
    await stable(120);
    await page.evaluate(()=>window.reopen(true));
    assert.equal(await page.innerText('.at-title'),'Hart & Hide');
    assert.equal(await page.inputValue('.at-edition'),'sky');
    await stable(120);
    await page.fill('.at-search','Old Crown Catacombs');
    await page.press('.at-search','Enter');
    await page.click('.at-open');
    assert.equal(await page.locator('.at-pin').count(),5);
    assert.equal(await page.locator('.at-map > svg g').count(),4);
    assert.equal(await page.locator('.at-map .is-return,.at-map .is-here').count(),0);
    await page.click('.at-home');
    assert.equal(await page.innerText('.at-title'),'Hart & Hide');
    assert.deepEqual(errors,[]);
});
