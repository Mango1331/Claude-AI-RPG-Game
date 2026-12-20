import test from 'node:test';
import assert from 'node:assert/strict';
import {skip} from '../helpers/browser.js';
import {stage} from '../helpers/stage_browser.js';
import {lastDose,hud} from '../v4/k_last_dose_lib.js';
import {secureChoice} from '../../src/v4/monster_patterns.js';

test('Bell Vale in Chromium · visible warning, player draft, then committed rope playback',{skip},async t=>{
    const {g,foe}=await lastDose();
    await hud(g,{kind:'attack',target:foe,skill:'weapon.bow_shot'});
    const before=g.state(), chat=structuredClone(g.chat), rope=secureChoice(before);
    assert.ok(rope);
    const {record}=await hud(g,rope);
    const {page,open}=await stage(t,{raid:{chat,state:before},rope:{chat,state:g.state(),receipt:{before,events:record.events,text:record.action_input.text}}});
    for(const width of [1440,760]){
        await page.setViewportSize({width,height:900});
        await open('raid');
        const secure=page.locator('[data-avs-action^="secure:"]');
        assert.match(await page.locator('.ac-signal').innerText(),/2 at risk.*24 HP.*contact/);
        const field=page.locator('.avs-combat:not(.ac-results)');
        assert.ok(await secure.evaluate(el=>el.getBoundingClientRect().right<=el.parentElement.getBoundingClientRect().right+1));
        assert.match(await field.innerText(),/Wagon · 2 of 3/);
        await secure.click();
        await page.locator('.ac-plan').filter({hasText:'Rope secured'}).waitFor();
        const draft=await page.locator('.ac-plan').innerText();
        assert.doesNotMatch(draft,/announced strike|heals 24 HP/);
        assert.match(draft,/Crossing hits still cost cargo/);
        assert.equal(await page.evaluate(()=>window.__u38.sent.length),0);
        assert.equal(await page.evaluate(()=>window.__u38.state().encounter.field.stock),2);
        if(process.env.AVERETH_K_SCREENSHOTS)await page.screenshot({path:'/tmp/k-raid-'+width+'.png'});
    }
    await open('rope');
    await page.evaluate(()=>window.__u38.play());
    const receipt=page.locator('.ac-cover-play');
    await receipt.filter({hasText:'Secured'}).waitFor();
    assert.match(await receipt.innerText(),/Secured · 2 of 3/);
    const bounds=await page.locator('.ac-arena').boundingBox(), marker=await receipt.boundingBox();
    assert.ok(marker.x>=bounds.x && marker.x+marker.width<=bounds.x+bounds.width);
    assert.ok(marker.y+marker.height<=bounds.y);
    assert.match(await page.locator('.ac-report').innerText(),/Rope secured/);
    if(process.env.AVERETH_K_SCREENSHOTS)await page.screenshot({path:'/tmp/k-rope.png'});
    await page.locator('[data-ac-skip]').click();
    await receipt.waitFor({state:'detached'});
    assert.equal(await page.evaluate(()=>window.__u38.state().encounter.field.stock),2);
    assert.equal(await page.locator('.ac-signal').count(),0);
    for(const width of [760,1280,1440]){
        await page.setViewportSize({width,height:900});
        const summary=page.locator('.ac-results details');
        const pin=page.locator('#avs-pin .avs-questpin');
        await pin.waitFor({timeout:2000});
        const a=await summary.boundingBox(), b=await pin.boundingBox();
        if(process.env.AVERETH_K_SCREENSHOTS)await page.screenshot({path:'/tmp/k-after-'+width+'.png'});
        assert.ok(a.y+a.height<=b.y || a.x+a.width<=b.x, 'collapsed turn summary must leave the quest readable at '+width);
        await summary.locator('summary').click();
        assert.equal(await summary.evaluate(el=>el.open),true);
        await summary.locator('summary').click();
    }
});

test('Combat sprint in ring mail · the button and the draft each quote the price once',{skip},async t=>{
    const {g,foe}=await lastDose({style:'guard',seed:3});
    for(let i=0;i<2;i++)await hud(g,{kind:'attack',target:foe,skill:'warrior.heavy_slash',approach:true});
    const {page,open}=await stage(t,{bearer:{chat:g.chat,state:g.state()}});
    await open('bearer');
    await page.getByRole('button',{name:'Move',exact:true}).click({timeout:3000});
    const sprint=page.getByRole('button',{name:/Sprint away.*2 STA/});
    await sprint.click({timeout:3000});
    const plan=page.locator('.ac-plan');
    await plan.filter({hasText:'Sprint away'}).waitFor({timeout:3000});
    assert.equal(((await plan.innerText()).match(/2 STA/g)||[]).length,1);
    assert.equal(await page.evaluate(()=>window.__u38.sent.length),0);
    if(process.env.AVERETH_K_SCREENSHOTS)await page.screenshot({path:'/tmp/k-sprint.png'});
    const before=g.state().entities.pc.sheet.sta;
    await hud(g,{kind:'sprint',dir:'away',target:foe});
    assert.equal(before-g.state().entities.pc.sheet.sta,2);
});
