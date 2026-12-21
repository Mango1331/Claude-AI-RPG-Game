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
 run.calls.push({role,ms:Date.now(),size:data.length,status:role==='X'?524:200});
 if(role==='X')return send(524,{error:{message:'A timeout occurred'}});
 const text=role==='N'?orig[65].mes:'{}';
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
 await click(/^Stealth|^Arrive quietly/);
 await click(/^Continue/);
 await info('draft');
 await click(/^Send action$/);await page.waitForFunction(()=>SillyTavern.getContext().chat[65]?.extra?.avereth?.extraction?.status==='failed',null,{timeout:35000});
 await wait(3500);
 const first=await info('failure');
 assert.equal(sha(JSON.stringify(state(first))),sha(JSON.stringify(state(orig))));
 assert.equal(run.calls.length,2);
 const button=page.locator('#avereth-action-retry');
 console.log('button visible?',await button.isVisible(),await button.boundingBox());
 page.on('dialog',dialog=>dialog.accept());
 await button.click({timeout:3800});await wait(1300);
 await info('recover');
 if(out.startsWith('old')){
   await button.click({timeout:3800});await wait(5300);
   await info('second');
   await button.click({timeout:3800});await wait(1100);await info('loop');
 }
},orig.slice(0,64))}finally{save('run',run);server.close()}
