import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {loadPlaywright} from '../../tools/st_live/live/driver.mjs';

const pw=loadPlaywright();
const executablePath=[process.env.AVERETH_CHROMIUM_EXECUTABLE,pw?.chromium.executablePath(),'/usr/bin/chromium']
    .find(file=>file&&existsSync(file));

test('Return to selection fits a short list of defeats and respects a scrolled one', {
    skip: !pw||!executablePath ? 'Playwright/Chromium unavailable' : false
},async t=>{
    const browser=await pw.chromium.launch({executablePath});
    t.after(()=>browser.close());
    const page=await browser.newPage();
    await page.route('**/*',route=>{
        const file=new URL(route.request().url()).pathname;
        if(file==='/')return route.fulfill({contentType:'text/html',body:`<!doctype html>
        <link rel="stylesheet" href="combat.css"><style>*{box-sizing:border-box}</style>
        <div id="avs-scene" style="margin-left:240px;height:340px;width:840px">
        <div class="avs-combat"><div class="ac-board">
        <div class="ac-field" style="--ac-width:60%;--ac-cells:1">
        <div data-continuity="pc"><svg width="100" height="100"><rect width="100" height="100"/></svg></div>
        </div><div class="ac-past">Goblin A · Goblin B</div></div></div></div>`});
        if(!/^\/(combat\.css|(rig|look|cast|continuity)[a-z-]*\.js)$/.test(file))return route.abort();
        return route.fulfill({path:fileURLToPath(new URL('../../src/ui/stage'+file,import.meta.url))});
    });
    await page.goto('http://avereth.test/');
    const out=await page.evaluate(async()=>{
        const {bridge}=await import('/continuity.js');
        const board=document.querySelector('.ac-board'),pc=document.querySelector('svg');
        const prior=new Map([['pc',{x:145,y:290,height:164}]]);
        const rerender=()=>bridge(document,prior,{motion:'full'},600);
        rerender();
        const a=pc.getAnimations()[0];
        a.pause();a.currentTime=0;
        const seen=document.elementFromPoint(145,180)?.closest('svg')===pc;
        const flow=()=>getComputedStyle(board).overflow;
        const during=flow();
        a.finish();await a.finished;
        await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
        const after=flow();
        document.querySelector('.ac-past').textContent='Goblin Warrior A · Besiegt　'.repeat(300);
        board.scrollTop=51;
        rerender();
        return {seen,during,after,scroll:board.scrollTop,overflow:flow(),room:document.querySelector('.ac-field').clientHeight};
    });
    assert.deepEqual(out,{seen:true,during:'visible',after:'auto',scroll:51,overflow:'auto',room:145});
});
