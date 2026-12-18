// Diagnostic only (tester tooling): on a click timeout, record what covers the control.
import {registerHooks} from 'node:module';
import assert from 'node:assert/strict';
registerHooks({load(url,ctx,next){
 const result=next(url,ctx);
 if(!url.endsWith('/tools/st_live/live/stage_player.mjs')) return result;
 const source=result.source.toString(),old='} else await el.click(opts);';
 assert.equal(source.split(old).length,2);
 const neu=`} else { try { await el.click(opts); } catch (e) {
   try { const d=await el.evaluate(n=>{const r=n.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,t=document.elementFromPoint(x,y);
     const path=t=>{const a=[];for(let n=t;n&&a.length<8;n=n.parentElement)a.push(n.tagName+(n.id?'#'+n.id:'')+(n.className&&typeof n.className==='string'?'.'+n.className.trim().split(/\\s+/).join('.'):''));return a;};
     return {rect:[r.left,r.top,r.width,r.height],vw:innerWidth,vh:innerHeight,self:n.outerHTML.slice(0,600),hit:t?t.outerHTML.slice(0,600):null,hitPath:t?path(t):null,selfPath:path(n),
       covered:t?!(n===t||n.contains(t)):null,pe:getComputedStyle(n).pointerEvents,busy:document.body.className};});
     (await import('node:fs')).appendFileSync('/home/user/run307/logs/diag.jsonl',JSON.stringify({at:new Date().toISOString(),label:item.label,d})+'\\n');
     await page.screenshot({path:'/home/user/run307/logs/diag-'+Date.now()+'.png'});
   } catch (x) { (await import('node:fs')).appendFileSync('/home/user/run307/logs/diag.jsonl',JSON.stringify({diagFailed:String(x)})+'\\n'); }
   throw e; } }`;
 return {...result,source:source.replace(old,neu)};
}});
