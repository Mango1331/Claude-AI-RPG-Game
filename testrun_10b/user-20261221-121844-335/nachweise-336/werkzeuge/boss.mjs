import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
import {gunzipSync} from 'node:zlib';
import path from 'node:path';
import http from 'node:http';
import {randomUUID,createHash} from 'node:crypto';
import assert from 'node:assert/strict';
const E=process.env.E,O=process.env.O;
const {desktop}=await import(E+'/tools/st_live/live/desktop.mjs');
const {observe,perform}=await import(E+'/tools/st_live/live/stage_player.mjs');
const {foldChat,rec}=await import(E+'/src/host.js');
const {validateState}=await import(E+'/src/validate.js');
const c=await (await import(E+'/tests/helpers.js')).loadProductContent();
const raw=gunzipSync(fs.readFileSync(O+'/originale/chat.original.jsonl.gz'));
const orig=raw.toString().trim().split('\n').slice(1).map(l=>JSON.parse(l));
const sha=x=>createHash('sha256').update(x).digest('hex');
const state=chat=>{const f=foldChat(chat);assert.deepEqual(f.errors,[]);assert.deepEqual(validateState(f.state,c),[]);return f.state};
const out=process.argv[2];fs.mkdirSync(out,{recursive:true});
const save=(n,x)=>fs.writeFileSync(out+'/'+n+'.json',JSON.stringify(x,null,1)+'\n');
const run={source:execFileSync('git',['rev-parse','HEAD'],{cwd:E,encoding:'utf8'}).trim(),origin:sha(raw),calls:[],steps:[],pageErrors:[]};
const endpoint='/'+randomUUID()+'/v1';
const server=http.createServer(async(req,res)=>{
 const send=(n,b)=>{res.writeHead(n,{'content-type':'application/json'});res.end(JSON.stringify(b))};
 if(req.url===endpoint+'/models')return send(200,{object:'list',data:[{id:'stub-model',object:'model'}]});
 if(req.url!==endpoint+'/chat/completions')return send(404,{});
 let data='';for await(const s of req)data+=s;
 const q=JSON.parse(data),t=q.messages[0].content;
 const role=t.startsWith('You read one reply')?'X':t.includes('AVERETH NARRATOR')?'N':'aux';
 const call=run.calls.length+1;
 console.log(call,role,t.slice(0,49));
 if(call===1)run.roster=q.messages.flatMap(m=>m.content.split('\n')).filter(v=>v.includes('solitary boss'));
 run.calls.push({role,ms:Date.now(),size:data.length,status:role==='X' && call<=3?524:200});
 if(role==='X' && call<=3)return send(524,{error:{message:'A timeout occurred'}});
 const text=role==='N'?(call===1?orig[65].mes:call===6?'The Glimmer Queen scraped the crystal floor with one leg.':'The Glimmer Queen turns toward Alaric. Her legs scrape over the crystal floor.'):'{"type":"nothing"}';
 return send(200,{id:'u41-'+call,object:'chat.completion',model:'stub-model',choices:[{index:0,message:{role:'assistant',content:text},finish_reason:'stop'}],usage:{prompt_tokens:120,completion_tokens:10,total_tokens:130}});
});
await new Promise(ok=>server.listen(0,'127.0.0.1',ok));
try{await desktop('http://127.0.0.1:'+server.address().port+endpoint,{id:randomUUID()},async(d,browser)=>{
 run.browser=browser;
 const page=d.page;
 page.on('pageerror',e=>{run.pageErrors.push(e.message);console.log('PageERR',e.message)});
 const wait=ms=>page.waitForTimeout(ms);
 async function info(n){
   await wait(480);
   const v=await observe(page);
   const controls=v.view.controls.map(x=>(x.disabled?'!':'')+x.label);
   const a=await d.chat(),s=state(a);
   const status=await page.evaluate(()=>({msg:document.querySelector('#avereth-action-status')?.textContent,btn:document.querySelector('#avereth-action-retry')?.innerText,leases:Object.keys(localStorage).filter(k=>k.startsWith('avereth.requests')).map(k=>JSON.parse(localStorage[k]).leases.map(x=>x.status))}));
   const snap={n,status,queen:s.encounter?.combatants?.['mon.glimmerdeep_grotto_c1_l1_e3']?.current.hp,length:a.length,at:s.scene.at,present:s.scene.present,enc:s.encounter?.order,hp:s.entities.pc.sheet.hp,mp:s.entities.pc.sheet.mp,fold:sha(JSON.stringify(s)),last:rec(a.at(-1))?.extraction?.status};
   run.steps.push(snap);save(n,{...snap,controls});
   console.log(n,JSON.stringify(status),a.length,snap.last,controls.join(' / ').slice(-740));
   await page.screenshot({path:out+'/'+n+'.png'});await v.handle.dispose();
   return a
 }
 async function click(re){
  const v=await observe(page),list=v.view.controls.filter(x=>!x.disabled && re.test(x.label));
  if(list.length!==1)console.log('controls',v.view.controls.map(x=>x.label).join('/').slice(-940));
  assert.equal(list.length,1,String(re));await perform(page,v,{key:list[0].key});await v.handle.dispose();await wait(400);
 }
 await page.locator('#avs-enter').click({timeout:18000});await wait(1350);
 await info('before');
 await click(/^Stealth|^Arrive quietly/);
 await click(/^Continue/);
 await info('draft');
 await click(/^Send action$/);await page.waitForFunction(()=>SillyTavern.getContext().chat[65]?.extra?.avereth?.extraction?.status==='failed',null,{timeout:35000});
 await wait(3500);
 const first=await info('failure');
 const source=state(orig),got=state(first);
 run.diff=Object.keys(source).filter(k=>JSON.stringify(source[k])!==JSON.stringify(got[k]));
 console.log('historical diff',run.diff);
 if(run.diff.length)save('diagnose',Object.fromEntries(run.diff.map(k=>[k,[source[k],got[k]]])));
 assert.deepEqual(run.diff.filter(k=>k!=='last'),[]);
 if(run.diff.length){assert.ok(got.last.outcome.extra.at(-1).includes('solitary boss') || got.last.outcome.extra.some(l=>l.includes('solitary boss')));const cmp=structuredClone(got);cmp.last.outcome.extra=source.last.outcome.extra;assert.deepEqual(cmp,source)}
 assert.equal(run.calls.length,2);
 const button=page.locator('#avereth-action-retry');
 console.log('button visible?',await button.isVisible(),await button.boundingBox());
 page.on('dialog',dialog=>dialog.accept());
 if(!out.startsWith('local'))await button.click({timeout:3800});await wait(1300);
 await info('recover');
 if(out.startsWith('local')){await wait(700);}else if(!out.startsWith('old')){
   await button.click({timeout:3800});await page.waitForFunction(()=>document.querySelector('#avereth-action-retry')?.innerText.includes('Allow one'),null,{timeout:26000});await wait(1900);await info('second');
   await button.click({timeout:3800});await wait(1500);await info('allow');
 }else{
   await button.click({timeout:3800});await wait(5300);
   await info('second');
   await button.click({timeout:3800});await wait(1100);await info('loop');
 }
 if(out.startsWith('old'))return;
 assert.equal(run.calls.length,out.startsWith('local')?2:3);
 for(const a of run.steps.slice(2))assert.equal(a.fold,run.steps[2].fold);
 await click(/^Glimmer Queen/);await info('target');
 await click(/^Mark target/);await info('mark');
 const v=await observe(page);
 const basic=v.view.controls.find(x=>!x.disabled && /Basic Attack/.test(x.label));await v.handle.dispose();
 if(basic)await click(/Basic Attack/);
 await info('draft2');
 if(!out.startsWith('local') && await page.locator('#avereth-action-narrate').isVisible())await page.locator('#avereth-action-narrate').check();
 await click(/^Send action$/);await page.waitForFunction(local=>{const a=SillyTavern.getContext().chat;return a.length===68 && (local||a[67]?.extra?.avereth?.extraction?.status==='applied')},out.startsWith('local'),{timeout:32000});await wait(3200);
 const played=await info('round');
 assert.equal(played.length,68);
 const attack=rec(played[66]);save('attack',attack.events);
 assert.equal(attack.events.filter(x=>x.t==='turn.begun').length,1);
 assert.equal(attack.events.filter(x=>x.t==='encounter.started').length,1);
 const mechanics=chat=>chat.slice(64,66).flatMap(m=>rec(m).events).filter(e=>e.t!=='extract.failed');
 assert.deepEqual(mechanics(played),mechanics(first));
 console.log('extraction',rec(played.at(-1))?.extraction?.status,rec(played.at(-1))?.extraction?.error);
 const skip=page.getByRole('button',{name:'Skip',exact:true});if(await skip.isVisible())await skip.click().catch(()=>{});
 await wait(1400);
 if(out.startsWith('local'))assert.equal(run.calls.length,2);
 else{
   console.log('exit',await page.locator('#avs-exit').isVisible());
   if(!await page.locator('#avs-exit').isVisible())await page.locator('#avs-tools').click({timeout:3500});
   await page.locator('#avs-exit').click({timeout:4000});
   await wait(900);await page.locator('#chat .last_mes .swipe_right').click({timeout:4700});
   await page.waitForFunction(()=>{const a=SillyTavern.getContext().chat;return a[67]?.swipe_id===1&&a[67]?.mes.includes('with one leg')&&a[67]?.extra?.avereth?.extraction?.status==='applied'},null,{timeout:32000});await wait(2800);await page.locator('#avs-enter').click({timeout:5000});await wait(1200);
   const swipe=await info('swipe');
   assert.equal(swipe.length,68);assert.equal(swipe.at(-1).swipe_id,1);
   assert.deepEqual(rec(swipe[66]).events,attack.events);
   assert.notEqual(swipe[67].mes,played[67].mes);
   assert.deepEqual(state(swipe).encounter,state(played).encounter);
   assert.deepEqual(run.calls.map(x=>x.role),['N','X','X','N','X','N','X']);
 }
 const fin=await d.chat();await d.save();await d.reload();const after=await d.chat();
 assert.equal(sha(JSON.stringify(state(after))),sha(JSON.stringify(state(fin))));
 assert.deepEqual(rec(after[66]).events,attack.events);run.reload=true;
 assert.equal(state(after).entities.pc.sheet.hp,52);assert.equal(run.steps.at(-1).queen,104);assert.equal(run.roster.length,1);
 console.log('Reload OK',run.calls.map(x=>x.role));
},orig.slice(0,64))}finally{save('run',run);server.close()}
