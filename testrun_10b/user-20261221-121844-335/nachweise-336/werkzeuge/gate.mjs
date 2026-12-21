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
 run.calls.push({role,ms:Date.now(),size:data.length,status:200});
 const index=out.startsWith('back')?2:0;
 const text=role==='aux'?'The wave broke over the three crystal shells.':[orig[42].mes,fs.readFileSync('ansX42','utf8'),'Outside, the watcher nodded to Alaric from her hut.','{"type":"answer","step":"1","with":null,"met":[{"who":"npc.glimmerdeep_watcher","evidence":"the watcher nodded to Alaric from her hut."}]}\n{"type":"person","id":"npc.glimmerdeep_watcher","here":true}'][index+run.calls.filter(x=>x.role!=='aux').length-1]||'{"type":"nothing"}';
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
   const snap={n,status,length:a.length,at:s.scene.at,present:s.scene.present,enc:s.encounter?.order,hp:s.entities.pc.sheet.hp,mp:s.entities.pc.sheet.mp,fold:sha(JSON.stringify(s)),last:rec(a.at(-1))?.extraction?.status};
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

 async function until(len){await page.waitForFunction(n=>SillyTavern.getContext().chat.length>=n,len,{timeout:22000});await wait(4300)}
 const watcher='npc.glimmerdeep_watcher',gate='loc.glimmerdeep_grotto';
 const validate=(chat,inRoom)=>{const s=state(chat);assert.equal(s.scene.present.filter(id=>id===watcher).length,inRoom?0:1);assert.equal(s.entities[watcher].at,gate);assert.equal(s.scene.at,inRoom?gate+'.l1_s1':gate)};
 if(!out.startsWith('back')){
  await click(/^Enter|^Continue/);await page.locator('#avereth-action-mode').selectOption('hud_roleplay');await page.locator('#send_textarea').fill(orig[41].mes);await info('enter');
  await click(/^Send action$/);await until(43);
  const a=await info('inside');validate(a,true);
  await click(/^Crystal Beetle A/);await click(/^Mark target/);await info('mark');await click(/Arcane Wave/);await click(/^Crystal Beetle A/);await info('wave');
  await click(/^Send action$/);await until(45);await info('wave2');
  const skip=async()=>{const btn=page.getByRole('button',{name:'Skip',exact:true});if(await btn.isVisible())await btn.click();await wait(1300)};
  await skip();
  await info('continue');if(!await page.locator('#avereth-action-send').isVisible()){await click(/^Crystal Beetle C/);await info('last');}
  if(!await page.locator('#avereth-action-send').isVisible())await click(/Basic Attack/);await click(/^Send action$/);await until(47);await skip();
  const b=await info('victory');validate(b,true);
  const fight=b.flatMap(m=>rec(m)?.events||[]).filter(e=>e.t==='memory.recorded'&&e.d.memory?.id?.startsWith('m.enc')).at(-1).d.memory;
  assert.ok(!fight.witnesses.includes(watcher));run.witnesses=fight.witnesses;
 }
 await click(/^To exit|^Exit |^Back/);await info('outbound');if(await page.locator('#avereth-action-narrate').isVisible())await page.locator('#avereth-action-narrate').check();await click(/^Send action$/);await page.waitForFunction(()=>SillyTavern.getContext().chat.at(-1)?.extra?.avereth?.extraction?.status==='applied',null,{timeout:30000});await wait(2500);
 const last=await info('return');validate(last,false);
 assert.deepEqual(run.calls.filter(x=>x.role!=='aux').map(x=>x.role),['N','X','N','X']);await d.save();await d.reload();const after=await d.chat();validate(after,false);
 assert.equal(sha(JSON.stringify(state(after))),sha(JSON.stringify(state(last))));run.reload=true;
 console.log('Reload OK',run.calls.map(x=>x.role));
},out.startsWith('back')?JSON.parse(fs.readFileSync('fix/fight.json')):orig.slice(0,41))}finally{save('run',run);server.close()}
