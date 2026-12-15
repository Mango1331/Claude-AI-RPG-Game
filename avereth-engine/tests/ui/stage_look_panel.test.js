import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {fileURLToPath} from 'node:url';
import {loadPlaywright} from '../../tools/st_live/live/driver.mjs';

const pw=loadPlaywright();
const executablePath=[process.env.AVERETH_CHROMIUM_EXECUTABLE,pw?.chromium.executablePath(),'/usr/bin/chromium']
    .find(file=>file&&fs.existsSync(file));

test('Look | preview, focus, defaults and class drafts stay local until the existing confirm', {
    skip: !pw||!executablePath ? 'Playwright/Chromium unavailable' : false
},async t=>{
    const browser=await pw.chromium.launch({executablePath});
    t.after(()=>browser.close());
    const page=await browser.newPage();
    await page.route('**/*',route=>{
        const file=new URL(route.request().url()).pathname;
        if(file==='/')return route.fulfill({contentType:'text/html',body:
            '<!doctype html><link rel="stylesheet" href="/stage/frame.css"><body class="avs-active">'+
            '<div id="avs-stage"><section id="avs-field" style="inset:0"><div id="avs-scene"></div></section></div>'});
        if(!/^\/(stage\/(rig|look|cast)[a-z-]*\.js|view\/components\.js|stage\/frame\.css|stage\/fonts\/[\w.-]+\.woff2)$/.test(file))return route.abort();
        return route.fulfill({path:fileURLToPath(new URL('../../src/ui'+file,import.meta.url))});
    });
    await page.goto('https://stage.test/');
    await page.evaluate(async()=>{
        const {chooseHero}=await import('/stage/look-panel.js');
        window.calls=[];
        const roles=['warrior','rogue','mage'].map(id=>({id,name:id[0].toUpperCase()+id.slice(1)}));
        window.show=(motion,blocked=false)=>chooseHero(document.getElementById('avs-scene'),
            {motion,blocked,begin:(...args)=>calls.push(structuredClone(args))},roles,()=> 'Basic Attack');
        window.stopPreview=show('full');
    });
    const pc=page.locator('.av-model svg');
    const active=()=>pc.evaluate(el=>el.getAnimations({subtree:true}).length);
    assert.ok(await active()>0);
    for(const width of [320,390,438,576,680,694,1024]){
        await page.setViewportSize({width,height:760});
        const fits=await page.locator('#avs-scene').evaluate(node=>node.scrollWidth<=node.clientWidth &&
            [...node.querySelectorAll('button')].every(b=>b.getBoundingClientRect().right<=innerWidth));
        assert.ok(fits,'Panel width '+width);
    }
    const before=await pc.innerHTML();
    const click=key=>page.locator(key).click();
    await click('.av-mirror');
    assert.equal(await page.locator('.av-mirror').getAttribute('aria-pressed'),'true');
    const look={hair:'braid',hairColor:'silver',eyes:'violet',cloth:'pine',armor:'jade'};
    for(const [field,value] of Object.entries(look)){
        const prior=await pc.innerHTML();
        const key='[data-look="'+field+'"][data-value="'+value+'"]';
        await click(key);
        assert.notEqual(await pc.innerHTML(),prior);
        assert.equal(await page.locator(key).getAttribute('aria-pressed'),'true');
        assert.equal(await page.locator(key).evaluate(b=>b===document.activeElement),true);
    }
    assert.equal(await page.locator('[data-look="hair"] svg').count(),7);
    for(const style of ['bun','waves','braid']){
        await click('[data-look="hair"][data-value="'+style+'"]');
        assert.equal(await page.locator('[data-label="hair"]').textContent(),
            await page.locator('[data-look="hair"][aria-pressed="true"]').getAttribute('title'));
    }
    const dressed=await pc.innerHTML();
    for(const [id,role] of [[1,'rogue'],[2,'mage']]){
        await click('[data-start="'+id+'"]');
        assert.equal(await pc.getAttribute('data-rig'),role);
        await click('[data-value="curls"]');
    }
    await click('[data-start="0"]');
    assert.equal(await pc.innerHTML(),dressed);
    assert.equal(await page.evaluate(()=>calls.length),0);
    await click('[data-begin]');
    assert.deepEqual(await page.evaluate(()=>calls),[['Warrior','warrior',look]]);
    await click('[data-default]');
    assert.equal(await pc.innerHTML(),before);
    await page.evaluate(()=>stopPreview());
    assert.equal(await active(),0);
    for(const mode of ['reduced','off']){
        await page.evaluate(m=>{show(m,true);},mode);
        assert.ok(await page.locator('[data-begin]').isDisabled());
        assert.equal(await active(),0);
    }
});
