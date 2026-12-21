import path from 'node:path';
import {load,read,content} from './read.mjs';
import assert from 'node:assert/strict';
const {stage}=await import(path.resolve('tests/helpers/stage_browser.js'));
const {s,chat}=read('Pike',6);
const after=[],lab=await stage({after(fn){after.push(fn)}},{Pike:{state:s,chat}});
const {page}=lab;
try{
 await lab.open('Pike');
 for(const width of [1440,1400,1280,1160,1040,900,760]){
   await page.setViewportSize({width,height:900});
   await page.waitForTimeout(100);
   const fit=await page.evaluate(()=>{
     const pool=document.querySelector('#avs-pools'),rect=pool.getBoundingClientRect();
     const gear=[...pool.querySelectorAll('.avr-kit button')].map(b=>[b.dataset.avsFocus,Math.round(b.getBoundingClientRect().bottom-rect.bottom)]);
     return {gear,pool:[pool.clientWidth,pool.clientHeight,pool.scrollHeight]};
   });
   console.log(width,JSON.stringify(fit));
 }
}finally{for(const fn of after)await fn();}
