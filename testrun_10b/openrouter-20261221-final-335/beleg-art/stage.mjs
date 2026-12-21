import path from 'node:path';
import {load,read,content} from './read.mjs';
import assert from 'node:assert/strict';
const {stage}=await import(path.resolve('tests/helpers/stage_browser.js'));
const samples={};
for(const [run,m] of [['WrenRR',54],['Pike',6],['Cairn',28],['IrisR',40]]){
 const {s,chat}=read(run,m);
 samples[run]={state:s,chat};
}
const after=[];
const lab=await stage({after(fn){after.push(fn)}},samples);
const page=lab.page;await page.setViewportSize({width:1400,height:1000});
const compare=process.argv.includes('--compare');
try {
for(const run of ['Pike','IrisR','WrenRR','Cairn']){
 await lab.open(run);
 let result=await page.evaluate(()=>{
 const pool=document.querySelector('#avs-pools'),rect=pool.getBoundingClientRect();
 const kit=[...pool.querySelectorAll('.avr-kit button')].map(b=>[b.dataset.avsFocus,Math.round(b.getBoundingClientRect().bottom-rect.bottom),b.offsetHeight]);
 const cast=[...document.querySelectorAll('.avs-troupe .avs-rig')].map(a=>[a.dataset.rig,a.dataset.grade||'-',a.dataset.weapon||'-']);
 return {scene:document.querySelector('#avs-land').dataset.scene,cast,kit,pool:[pool.clientWidth,pool.clientHeight,pool.scrollHeight]};
 });
 console.log(run,JSON.stringify(result));
 if(compare && run==='Pike')assert.ok(result.kit.length===3&&result.kit.every(([,bottom])=>bottom<=0));
 if(compare && run==='IrisR')assert.equal(result.scene,'crypt');
 if(compare && run==='WrenRR')assert.ok(result.cast.some(([rig,grade,weap])=>rig==='chief' && grade==='elite'&&weap==='spear'));
 if(compare && run==='Cairn')assert.ok(result.cast.some(([rig,grade])=>rig==='crab'&&grade==='boss'));
 if(run==='WrenRR'||run==='IrisR'){
 await page.locator('nav [data-avs-open="fight"]').click();
 await page.locator('.ac-actions').waitFor();
 console.log('Actions',await page.locator('.ac-actions button').evaluateAll(bs=>bs.map(b=>b.dataset.avsAction)));
 const pick=async(sel)=>{await page.locator(sel).click();await page.waitForTimeout(70)};
 const target=run==='IrisR'?'npc.robber_shaft':'mon.camp.cael_09c_3';
 await pick('[data-avs-action*="'+(run==='IrisR'?'flame_lance':'fan_of_blades')+'"]');
 await pick('[data-avs-figure="'+target+'"]');
 if(await page.locator('[data-avs-approach]').count())await pick('[data-avs-approach]');
 const label=await page.locator('.ac-plan').innerText();
 console.log('Draft',label);
 if(compare)assert.match(label,run==='IrisR'?/twice/:/3 enemies/);
 }
}
}finally{for(const fn of after)await fn();}
