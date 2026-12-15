import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { loadPlaywright } from '../../tools/st_live/live/driver.mjs';

const pw=loadPlaywright();
const executablePath=[process.env.AVERETH_CHROMIUM_EXECUTABLE,pw?.chromium.executablePath(),'/usr/bin/chromium']
    .find(file=>file&&fs.existsSync(file));

test('Body IV | the arrow nock lies on the painted string in both directions', {
    skip: !pw||!executablePath ? 'Playwright/Chromium unavailable' : false
},async t=>{
    const browser=await pw.chromium.launch({executablePath});
    t.after(()=>browser.close());
    const page=await browser.newPage();
    await page.route('**/*',route=>{
        const file=new URL(route.request().url()).pathname;
        if(file==='/')return route.fulfill({contentType:'text/html',body:
            '<!doctype html><div style="width:160px;height:200px"></div>'});
        if(!/^\/(rig|look|cast)[a-z-]*\.js$/.test(file))return route.abort();
        return route.fulfill({path:fileURLToPath(new URL('../../src/ui/stage'+file,import.meta.url))});
    });
    await page.goto('http://avereth.test/');
    const out=await page.evaluate(async()=>{
        const {rig,playRig}=await import('/rig.js');
        const host=document.querySelector('div');
        const xy=(name,x=0)=>new DOMPoint(x,0).matrixTransform(
            host.querySelector('[data-joint="'+name+'"]').getScreenCTM());
        const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
        let arrow=0,hand=0;
        for(const [role,variant,facing] of [['mage','',1],['mage','highBow',-1],['scout','',-1]]) {
            host.innerHTML=rig({archetype:role,weapon:'bow'});
            host.style.transform='scaleX('+facing+')';
            const animations=playRig(host,'bow',3290,{peak:1040/3290,variant});
            for(const a of animations)a.pause();
            for(let ms=250;ms<1040;ms+=10) {
                for(const a of animations)a.currentTime=ms;
                const end=xy('bowstring',-72);
                arrow=Math.max(arrow,distance(end,xy('arrow')));
                if(ms<995)hand=Math.max(hand,distance(end,xy('hand')));
            }
            for(const a of animations)a.cancel();
        }
        return {arrow,hand,active:document.getAnimations().length};
    });
    assert.ok(out.arrow<.01,'arrow offset '+out.arrow);
    assert.ok(out.hand<1.6,'hand offset '+out.hand);
    assert.equal(out.active,0);
});
