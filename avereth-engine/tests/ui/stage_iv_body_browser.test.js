import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { testBrowser, skip } from '../helpers/browser.js';


async function rigPage(t){
    const browser=await testBrowser();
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
    return page;
}

test('Body IV | idle clones retain independent targets, phase and timing',{skip},async t=>{
    const page=await rigPage(t);
    const result=await page.evaluate(async()=>{
        const {rig,playRig,rigStart}=await import('/rig.js');
        const host=document.querySelector('div');
        host.innerHTML=rig({archetype:'mage'}).repeat(2);
        const [left,right]=host.querySelectorAll('.avs-rig');
        const a=playRig(left,'idle',3450),b=playRig(right,'idle',4024,{},{phase:.25});
        for(const track of [...a,...b]){track.pause();track.currentTime=0;}
        const same=b.every((track,i)=>right.contains(track.effect.target) &&
            left.contains(a[i].effect.target) &&
            JSON.stringify(track.effect.getKeyframes())===JSON.stringify(a[i].effect.getKeyframes()));
        const timing=b[0].effect.getTiming();
        const phase=rigStart(b).phase;
        for(const track of a)track.cancel();
        const active=right.getAnimations({subtree:true}).length;
        for(const track of b)track.cancel();
        return {same,phase,duration:timing.duration,loop:timing.iterations===Infinity,
            independent:active===b.length && active>1,remaining:document.getAnimations().length};
    });
    assert.deepEqual(result,{same:true,phase:.25,duration:4024,loop:true,independent:true,remaining:0});
});

test('Body IV | the arrow nock lies on the painted string in both directions',{skip},async t=>{
    const page=await rigPage(t);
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
