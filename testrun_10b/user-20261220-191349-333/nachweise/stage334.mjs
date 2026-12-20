import {gunzipSync} from 'node:zlib';
import {readFileSync} from 'node:fs';
import {foldChat,rec,messageEvents} from './src/host.js';
import {loadProductContent} from './tests/helpers.js';
const chat=gunzipSync(readFileSync(process.env.U+'/chat.original.jsonl.gz')).toString().trim().split('\n').slice(1).map(l=>JSON.parse(l));
const c=await loadProductContent(), state=i=>foldChat(chat.slice(0,i+1)).state;
import {applyEvent} from "./src/state.js";
import {stage} from './tests/helpers/stage_browser.js';
import {nativeAction} from './src/v4/native_actions.js';
import assert from 'node:assert/strict';
const after=[],samples={};
for(const i of [52,54,56,58,126])samples[i]={state:state(i),chat:chat.slice(0,i+1)};
const before=state(92);
for(let n=15;n<115;n++){
    before.rng.n=n;
    const r=nativeAction(before,c,chat[93].mes,93),check=r.events.find(e=>e.t==='check.recorded').d;
    if(n===15||!check.success){
        console.log('catch',n,check.roll,check.success);
        samples[check.success?'win':'miss']={chat:chat.slice(0,93),state:r.events.reduce((s,e)=>{applyEvent(s,e);return s},structuredClone(before)),receipt:{before:structuredClone(before),events:r.events,text:chat[93].mes}};
    }
    if(!check.success)break;
}
samples.danger=structuredClone(samples[58]); samples.danger.state.arrows_lying={...samples[56].state.arrows_lying,at:samples[58].state.scene.at}; for(const id of samples.danger.state.scene.present)if(samples.danger.state.entities[id]?.slot)samples.danger.state.entities[id].threat=true;
const {page,open,visible}=await stage({after:f=>after.push(f)},samples);
const wait=ms=>page.waitForTimeout(ms),click=sel=>visible(sel).click(),snap=async id=>{await wait(250);await page.screenshot({path:(process.env.SHOTS||'/tmp/u40shots')+'/'+id+'.png'})};
page.setDefaultTimeout(8000);
try{
const red=c.deltaVocab.version==='delta-2.4-trade';
console.log('baseline',red);
const gather='[data-avs-gather]';
for(const i of [52,54,56,58,'danger']){
    await open(i);
    const n=await page.locator(gather).count();
    console.log('gather',i,n);
    assert.equal(n,!red && [52,54,56].includes(i)?1:0);
    if(i!==56)continue;
    await snap('gather');
    if(!red){
        await click('[data-avs-open="inventory"]');
        await visible('.quiverBox').waitFor();await page.keyboard.press('Escape');await visible(gather).waitFor();
        await page.setViewportSize({width:980,height:720});
        await snap('gather-small');
        await click(gather);await wait(400);
        const sent=await page.evaluate(()=>window.__u38.sent);
        assert.equal(sent.filter(m=>m.events.includes('ammo.recovered')).length,1);
        assert.equal(await page.locator(gather).count(),0);
        console.log('inventory, close, gather',sent[0].events.join(','));
        await page.setViewportSize({width:1440,height:900});
    }
}
for(const id of ['win','miss',...(red?[]:['reduced'])]){
    const reduced=id==='reduced';
    await page.emulateMedia({reducedMotion:reduced?'reduce':'no-preference'});
    await open(reduced?'win':id);
    await page.evaluate(()=>window.__u38.play());
    const cue=page.locator('.avs-capture');
    if(!red){
        await cue.waitFor({state:'visible'});
        const frames=await cue.evaluate(el=>el.querySelector('span').getAnimations().length);
        assert.equal(frames,reduced?0:1);
        assert.match(await cue.innerText(),id==='miss'?/Capture failed/:/Caught alive/);
        console.log(id,await cue.innerText(),'net animations',frames);
    }
    await wait(610);
    if(!reduced)await snap(id);
    await cue.waitFor({state:'detached'});
}
await page.emulateMedia({reducedMotion:'no-preference'});
for(const [id,name] of [['cael-01','Quillpine'],['cael-01a','Inkblack Ridge'],['cael-05','Spring Hills'],['cael-05b','High Prism'],['cael-03a','Bleak Halo']]){
    if(id==='cael-03a')await page.setViewportSize({width:1024,height:740});
    await open(126);await click('#avs-place');await wait(300);
    await click('#crumbs [data-id="cael"]');
    await click('#book [data-id="'+id.slice(0,7)+'"]');
    if(id.length>7)await click('#book [data-id="'+id+'"]');
    await wait(400);
    const target='button[data-travel],button[data-terrain]';
    const guide=(await visible('#book').innerText()).includes('Recommended Lv');
    assert.equal(guide,!red);
    assert.equal((await page.evaluate(()=>window.__u38.sent)).length,0);
    console.log(id,'guide',guide,'action',await visible(target).innerText());
    await snap(id);
    await click(target);await wait(400);
    const label=await visible('#avereth-action-chip').innerText();
    console.log('draft',label.split('\n')[0]);
    assert.ok(label.includes(name));
    assert.equal((await page.evaluate(()=>window.__u38.sent)).length,0);
    if(id==='cael-01a')await snap('draft');
}
console.log('checks complete');
}finally{for(const f of after)await f()}
