import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {fileURLToPath} from 'node:url';
import {loadPlaywright} from '../../tools/st_live/live/driver.mjs';
import {loadProductContent} from '../helpers.js';
import {foldChat} from '../../src/host.js';
import {voyagePlan,voyageResult} from '../../src/ui/stage/voyage.js';

const content=await loadProductContent();
const scenes=JSON.parse(gunzipSync(fs.readFileSync(new URL('./fixtures/scenarios.json.gz',import.meta.url)))).scenarios;
const state=name=>foldChat(scenes[name].chat).state;
const draft=(to,extra={})=>({kind:'go',move:'go',to,...extra});
const prepare=(state,selection,events=[])=>voyagePlan({state,content,events},selection);

test('Voyage | the current travel options decide a known destination, no other draft, stale route or concealed name',()=>{
    const s=state('s01_stadt');
    const before=structuredClone(s);
    const plan=prepare(s,draft('loc.ashbridge.guild_hall',{label:'not trusted'}));
    assert.equal(plan.mode,'entry');
    assert.match(plan.destination,/Guild hall/);
    assert.ok(!JSON.stringify(plan).includes('not trusted'));
    assert.equal(prepare(s,draft('loc.ashbridge')).mode,'city');
    assert.equal(prepare(s,draft('loc.mossback_warrens',{gate:true})).mode,'road');
    assert.equal(prepare(s,draft('loc.secret',{label:'Captain'})),null);
    assert.equal(prepare(s,draft('loc.mossback_warrens',{enter:true})),null);
    assert.equal(prepare(s,{kind:'talk',to:'loc.ashbridge'}),null);
    assert.equal(prepare(s,null),null);
    assert.deepEqual(s,before);
    assert.equal(prepare(state('s02_gildenbrett'),draft('loc.alderwatch')).mode,'leave');
    assert.equal(prepare(state('s05_pulse_halt'),draft('loc.alderwatch')).mode,'return');
});

test('Voyage | the gate is distinct from the journey to it, and from a quiet step within',()=>{
    const root='loc.old_crown_catacombs';
    const gate=state('s10_charakter');
    const plan=prepare(gate,draft(root,{enter:true}));
    assert.equal(plan.mode,'gate');
    const room=state('s06_dungeon');
    const after={state:room,events:[{t:'scene.moved',d:{at:room.scene.at}}]};
    assert.equal(voyageResult(plan,after).status,'moved');
    const corridor=prepare(room,draft({new:'on'},{stealth:true}));
    assert.equal(corridor.mode,'corridor');
    assert.equal(corridor.quiet,true);
    assert.equal(corridor.to,null);
    assert.equal(prepare(room,draft(root)).mode,'exit');
    assert.equal(prepare(room,draft({new:'down'})),null);
    assert.equal(prepare(state('s07_kampf'),draft(root)),null);
});

test('Voyage | a resolved free-form walk can animate, but the unknown target remains anonymous',()=>{
    const s=state('s02_gildenbrett');
    const command={seq:2,type:'go',to:{new:'Secret ritual site'},quote:'secret'};
    const interpreted={t:'cmd.interpreted',d:{commands:[command]}};
    const resolution=status=>({t:'cmd.resolved',d:{seq:2,type:'go',status}});
    assert.equal(prepare(s,null,[interpreted]),null);
    assert.equal(prepare(s,null,[interpreted,resolution('refused')]),null);
    const plan=prepare(s,null,[interpreted,resolution('resolved')]);
    assert.ok(plan);
    assert.equal(plan.destination,'');
    assert.ok(!JSON.stringify(plan).includes('secret'));
});

test('Voyage | M17/18 open PULSE with arrival, actual halt, different endpoint and missing booking',()=>{
    const plan={from:'start',to:'goal',mode:'return'};
    const answer=(at,halt,move=true)=>({
        state:{scene:{at},places:{[at]:{name:at}}},
        events:[{t:'pulse.outcome',d:{open:true,halt}},...(move?[{t:'scene.moved',d:{at}}]:[])],
    });
    assert.deepEqual(voyageResult(plan,answer('goal',false)),{status:'moved',location:'goal',pulse:true});
    assert.equal(voyageResult(plan,answer('start',true)).status,'halt');
    assert.equal(voyageResult(plan,answer('crossing',false)).status,'halt');
    assert.equal(voyageResult(plan,answer('start',false)).status,'still');
    assert.equal(voyageResult(plan,answer('goal',false,false)).status,'still');
});

test('Voyage | s05 booked roadside interrupt, free prose toward Alderwatch',()=>{
    const {chat}=scenes.s05_pulse_halt;
    const before=foldChat(chat.slice(0,-2)).state;
    const plan=prepare(before,null,chat.at(-2).extra.avereth.events);
    assert.equal(plan.to,'loc.alderwatch');
    const after=foldChat(chat).state;
    const result=voyageResult(plan,{state:after,events:chat.at(-1).extra.avereth.events});
    assert.deepEqual(result,{status:'halt',pulse:true,location:'roadside west of Alderwatch'});
});

const pw=loadPlaywright();
const executablePath=[process.env.AVERETH_CHROMIUM_EXECUTABLE,pw?.chromium.executablePath(),'/usr/bin/chromium']
    .find(file=>file && fs.existsSync(file));
const root=new URL('../../',import.meta.url);
test('Voyage | browser loops, phase, confirmed crossing, voluntary skip and disposal',{
    skip:!pw || !executablePath ? 'Playwright/Chromium unavailable' : false,
},async t=>{
    const browser=await pw.chromium.launch({executablePath});
    t.after(()=>browser.close());
    const page=await browser.newPage({viewport:{width:560,height:380}});
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    await page.route('**/*',r=>{
        const path=new URL(r.request().url()).pathname;
        if(path==='/')return r.fulfill({contentType:'text/html',body:
            '<!doctype html><link rel="stylesheet" href="/src/ui/stage/voyage.css"><div id="view"></div>'});
        if(!path.startsWith('/src/'))return r.abort();
        return r.fulfill({path:fileURLToPath(new URL(path.slice(1),root))});
    });
    await page.goto('http://avereth.test/');
    const s=state('s01_stadt');
    const plan=prepare(s,draft('loc.ashbridge.guild_hall'));
    const initial=await page.evaluate(async ({plan,state})=>{
        const {playVoyage}=await import('/src/ui/stage/voyage.js');
        window.cues=[]; window.count=0;
        window.play=(motion='full')=>{
            window.ctrl=playVoyage(document.getElementById('view'),{state,plan,motion,pace:3,
                phase:'Erzählung',sfx:name=>window.cues.push(name),onDone:()=>window.count++});
        };
        window.finish=()=>window.ctrl.finish({state:{scene:{at:plan.to},places:{[plan.to]:{name:'Gilde'}}},
            events:[{t:'scene.moved',d:{at:plan.to}}]});
        window.play();
        // Inspect synchronously, before the first requestAnimationFrame.
        const g=document.querySelector('.avv-world canvas').getContext('2d');
        return [document.querySelector('.avv-hero').style.left,g.getImageData(0,0,1,1).data[3]];
    },{plan,state:s});
    assert.deepEqual(initial,['40.5%',255]);
    await page.waitForSelector('.avv-hero[data-gait="walk"]');
    await page.evaluate(()=>window.ctrl.update('Weltabgleich'));
    assert.equal(await page.innerText('[role="status"]'),'Weltabgleich');
    assert.ok(await page.evaluate(()=>document.getAnimations().some(a=>a.effect.getTiming().iterations===Infinity)));
    assert.ok(!await page.locator('.avv-journey').getAttribute('data-result'));
    await page.evaluate(()=>{window.finish();window.ctrl.cancel();window.ctrl.update('stale');});
    assert.equal(await page.locator('.avv-journey').count(),0);
    assert.equal(await page.evaluate(()=>document.getAnimations().length),0);
    await page.evaluate(()=>{window.play();window.finish();window.finish();});
    await page.waitForFunction(()=>window.count===1);
    assert.equal(await page.evaluate(()=>window.cues.filter(name=>name==='door').length),1);
    await page.evaluate(()=>window.play('reduced'));
    assert.equal(await page.evaluate(()=>document.getAnimations().length),0);
    await page.click('.avv-skip');
    await page.evaluate(()=>{window.finish();window.play('off');});
    assert.equal(await page.evaluate(()=>window.count),3);
    assert.equal(await page.locator('.avv-journey').count(),0);
    assert.deepEqual(errors,[]);
});
