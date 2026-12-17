import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {fileURLToPath} from 'node:url';
import { testBrowser, skip } from '../helpers/browser.js';
import {loadProductContent} from '../helpers.js';
import {foldChat} from '../../src/host.js';
import {atlasModel} from '../../src/ui/stage/atlas-model.js';

const content=await loadProductContent();
const archive=JSON.parse(gunzipSync(fs.readFileSync(new URL('./fixtures/scenarios.json.gz',import.meta.url)))).scenarios;
function sample(key){
    const chat=archive[key].chat;
    return {state:structuredClone(foldChat(chat).state),chat};
}

test('Dungeon · only self-dropped, uncovered stacks in known visited rooms',()=>{
    const {state:s}=sample('s06_dungeon');
    const id=s.scene.at;
    const ground=()=>atlasModel(s,content).entries.get(id).room.dropped;
    const before=ground();
    const piece={id:'obj.test',name:'Stein',holder:{loc:id},qty:2,laid_by_pc:true};
    for(const delta of [{hidden:true},{laid_by_pc:false},{in:'test'},{holder:{loc:id,entity:'npc.guest'}},
        {qty:0},{holder:{loc:'unknown'}},{id:'mismatch'}]){
        s.objects[piece.id]={...piece,...delta};
        assert.deepEqual(ground(),before);
    }
    s.objects[piece.id]=piece;
    assert.deepEqual(ground(),[...before,{name:'Stein',qty:2}]);
    piece.holder={entity:'pc'};
    assert.deepEqual(ground(),before);
});

const root=new URL('../../',import.meta.url);
test('Bühne · Bücher, Teilstapel, Kartenkamera und Spielende im Browser',{
    skip
},async t=>{
    const browser=await testBrowser();
    t.after(()=>browser.close());
    const page=await browser.newPage({viewport:{width:1280,height:800}});
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    page.setDefaultTimeout(5000);
    await page.route('**/*',route=>{
        const file=new URL(route.request().url()).pathname;
        if(file==='/')return route.fulfill({contentType:'text/html',body:
            '<!doctype html><meta charset="utf-8">'+['frame','books','atlas'].map(f=>'<link rel="stylesheet" href="/src/ui/stage/'+f+'.css">').join('')+
            '<body class="avs-active"><main id="avs-stage"><section id="avs-field" style="inset:0"><div id="avs-book" style="height:100%;width:100%"></div></section></main>'});
        if(!/^\/(src|content)\//.test(file))return route.abort();
        return route.fulfill({path:fileURLToPath(new URL(file.slice(1),root))});
    });
    await page.goto('http://avereth.test/');
    await page.evaluate(async ({city,vault})=>{
        const {mountBook}=await import('/src/ui/stage/books.js');
        const {mountWorldBook}=await import('/src/ui/stage/atlas.js');
        const {tableau}=await import('/src/ui/stage/surface.js');
        const {loadContentPack}=await import('/src/content.js');
        const content=await loadContentPack(name=>fetch('/content/'+name).then(r=>r.json()));
        const host=document.getElementById('avs-book');
        let close;
        window.log=[];
        const stack={id:'obj.test',name:'Mondglas',kind:'item',qty:8,holder:{loc:vault.state.scene.at},laid_by_pc:true};
        vault.state.objects[stack.id]=stack;
        city.state.objects[stack.id]={...stack,holder:{loc:city.state.scene.at}};
        window.show=(book,profile='demo')=>{
            close?.();host.replaceChildren();
            const api={...(['inventory','ground'].includes(book)?city:vault),book,profile,content,motion:'off',
                action:(...args)=>{window.log.push(args);return false;},
                returnToChat:()=>window.log.push(['chat']),
                open:(_,target)=>window.show(target.target,profile)};
            if(book==='end'){
                const state=structuredClone(city.state);
                state.entities.pc.status='dead';
                const fallen={...api,state,chat:city.chat,art:()=>''};
                tableau(host,fallen,{dead:true,name:'Alaric',cls:'Warrior'});
                for(const button of host.querySelectorAll('[data-avs-open]'))button.onclick=()=>{
                    close=mountBook(host,{...fallen,book:button.dataset.avsOpen,focus:button.dataset.avsFocus});
                };
                return;
            }
            if(book==='world'||book==='rooms'){
                if(book==='rooms')api.placeId=vault.state.scene.at;
                close=mountWorldBook(host,api);
            }else close=mountBook(host,api);
        };
        window.show('inventory');
    },{city:sample('s01_stadt'),vault:sample('s06_dungeon')});
    const show=(book,profile)=>page.evaluate(args=>window.show(...args),[book,profile]);
    const log=()=>page.evaluate(()=>window.log);
    const actor=await page.locator('.actor').first().elementHandle();
    await page.locator('[data-search=bag]').fill('Pelt');
    assert.ok(await actor.evaluate(e=>e.isConnected),'filter keeps current figure');
    await page.locator('[data-a=itemActions]').click();
    const qty=page.locator('.bb-quantity input');
    const tops=await page.locator('.bb-quantity > *').evaluateAll(nodes=>nodes.map(el=>el.offsetTop));
    assert.ok(Math.max(...tops)-Math.min(...tops)<5,'stack controls share one line on desktop');
    await qty.fill('0');
    await page.locator('.bb-quantity .bb-warn').click();
    assert.equal(await page.locator('.bb-shade').count(),0);
    await qty.fill('5');
    await page.locator('.bb-quantity .bb-warn').click();
    assert.match(await page.locator('.bb-shade').innerText(),/5 × .*Pelt/);
    await page.locator('.bb-shade .bb-highlight').click();
    assert.deepEqual(await log(),[['drop','obj.loot.reedflat_wolf.pelt.f',5]]);
    await show('ground');
    await page.getByText('Mondglas',{exact:true}).first().click();
    await page.locator('.bb-quantity button').nth(1).click();
    await page.locator('.bb-quantity .bb-highlight').click();
    assert.deepEqual((await log()).at(-1),['take','obj.test',2]);
    await show('rooms');await page.waitForSelector('#vault:not([hidden])');
    assert.match(await page.locator('#book').innerText(),/bekannten Räumen besucht/);
    assert.match(await page.locator('#book').innerText(),/8 × Mondglas/);
    await page.locator('#star').click();
    await page.getByText('Ortsbaum',{exact:true}).click();
    assert.match(await page.locator('#book').innerText(),/Favoriten/i);
    const ready=()=>page.waitForSelector('#board[data-ready]');
    await show('world');await ready();
    assert.equal(await page.locator('[data-favorite]').count(),1);
    await page.locator('#plus').click();
    const box=()=>page.locator('#map').getAttribute('viewBox');
    const a=await box();
    await page.locator('#board').press('ArrowDown');
    await page.waitForFunction(old=>document.querySelector('.avs-world').shadowRoot.querySelector('#map').getAttribute('viewBox')!==old,a);
    const b=await box();
    await show('world');await ready();
    assert.equal(await box(),b);
    await show('world','other');await ready();
    assert.equal(await page.locator('[data-favorite]').count(),0);
    assert.equal(await page.locator('#scale').innerText(),'100 %');
    await show('end');
    assert.equal(await page.locator('[data-avs-rest]').count(),0);
    await page.locator('[data-avs-history]').click();
    assert.deepEqual((await log()).slice(2),[['chat']]);
    await page.getByRole('button',{name:'Chronik lesen'}).click();
    assert.deepEqual(await page.locator('.sagaPage .sections button[aria-pressed=true]').allTextContents(),['Chronik']);
    const illustration=await page.locator('.sagaStage .actor').elementHandle();
    await page.locator('[data-search=history]').fill('Mage');
    assert.ok(await illustration.evaluate(el=>el.isConnected),'filter keeps current illustration');
    assert.deepEqual((await log()).slice(2),[['chat']]);
    await show('chronicle');
    assert.deepEqual(await page.locator('.bb-tabs button').allTextContents(),['Erzählungen','Wissen']);
    assert.deepEqual(errors,[]);
});
