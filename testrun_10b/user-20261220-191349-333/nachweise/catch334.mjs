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
await page.setViewportSize({width:980,height:720});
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
}finally{for(const f of after)await f()}
