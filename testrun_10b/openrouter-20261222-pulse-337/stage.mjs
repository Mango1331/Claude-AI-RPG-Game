import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
import {gunzipSync,gzipSync} from 'node:zlib';
import path from 'node:path';
import {randomUUID,createHash} from 'node:crypto';
import assert from 'node:assert/strict';
const E=process.env.ENGINE||'/workspace/ow/avereth-engine';
const load=name=>import(path.resolve(E,'tools/st_live/live/'+name+'.mjs'));
const {desktop}=await load('desktop');
const {gateway,safe}=await load('campaign_calls');
const {observe,perform}=await load('stage_player');
const {foldChat}=await import(path.resolve(E,'src/host.js'));
const {validateState}=await import(path.resolve(E,'src/validate.js'));
const {loadProductContent}=await import(path.resolve(E,'tests/helpers.js'));
const c=await loadProductContent();
const [name,n,k,...steps]=process.argv.slice(2);
const paid=process.env.PASS_PAID==='yes', root=process.env.DATA||'/workspace/explorer/testrun_10b/openrouter-20261221-d2-extractor/kampagnen';
const key=process.env.OPENROUTER_API_KEY;
delete process.env.OPENROUTER_API_KEY;
const out=(paid?'live/':'dry/')+name;
fs.mkdirSync(out,{recursive:true});
function save(f,v){fs.writeFileSync(out+'/'+f,JSON.stringify(v,null,1)+'\n');}
const follow=n.startsWith('+');
const file=follow ? path.join('live',n.slice(1),'chat.jsonl.gz') : process.env.O+'/originale/chat.original.jsonl.gz'; //  path.join('live',n.slice(1),'chat.jsonl.gz') : path.join(root,n,'tape.jsonl.gz.raw.jsonl.gz');
const raw=gunzipSync(fs.readFileSync(file));
const chat=raw.toString().trim().split('\n').slice(follow?0:1,+k+(follow?1:2)).map(l=>JSON.parse(l));
const sha=x=>createHash('sha256').update(x).digest('hex');
const digest=chat=>{const f=foldChat(chat);assert.deepEqual(f.errors,[]);assert.deepEqual(validateState(f.state,c),[]);return sha(JSON.stringify(f.state));};
const source=execFileSync('git',['rev-parse','HEAD'],{cwd:E,encoding:'utf8'}).trim();
const campaign={id:randomUUID()};
const run={source,n,k,origin:sha(raw),start:digest(chat),campaign,paid,steps:[]};
save('run.json',run);
const calls={totals:{calls:0},answer(body,role){
 if(calls.fault)throw calls.fault;
 const request=Object.fromEntries(['messages','max_tokens','temperature','top_p','top_k','min_p','frequency_penalty','presence_penalty','repetition_penalty','seed','stop','response_format','reasoning','reasoning_effort','thinking'].filter(k=>body[k]!==undefined).map(k=>[k,body[k]]));
 if(role==='other' && request.messages[0].content.startsWith('You write the short commentary of one fight round'))role='comment';
 console.log('Request',role,request.max_tokens,request.messages[0].content.slice(0,49));
 assert.ok(paid && key && !body.stream && ['narrator','extract','plan','party_decision','comment','forge'].includes(role));
 safe(request,key);
 const id=++calls.totals.calls;
 const answer=JSON.parse(execFileSync('python',['model.py',name,String(id),role],{env:{...process.env,OPENROUTER_API_KEY:key},input:JSON.stringify(request),encoding:'utf8',timeout:114000}));
 console.log(role,id,answer.finish,answer.tokens,answer.cost);
 return answer;
}};
const api=await gateway(calls);
try {
 await desktop(api.url,campaign,async(d,br)=>{
  const page=d.page;
  run.browser=br;
  await page.locator('#avs-enter').click({timeout:20000});
  await page.waitForTimeout(2300);
  assert.equal(digest(await d.chat()),run.start);
  let i=0;
  const shot=async label=>{await page.screenshot({path:out+'/'+label+'.png'});};
  async function screen(tag) {
    const view=await observe(page);
    save(tag+'.json',view.view);
    return view;
  }
  await shot('before');
  for(;;) {
   const cmd=out+'/next';
   const current=await d.chat(),initial=foldChat(current).state;
   fs.writeFileSync(out+'/chat.jsonl.gz',gzipSync(current.map(x=>JSON.stringify(x)).join('\n')+'\n'));
   await page.waitForTimeout(380);
   const v=await screen('visible');
   await v.handle.dispose();
   console.log('READY',i,initial.scene.at,initial.clock.minute,current.at(-1).mes?.slice(-290));
   while(!steps.length && !fs.existsSync(cmd))await page.waitForTimeout(800);
   if(!steps.length){steps.push(...JSON.parse(fs.readFileSync(cmd)));fs.unlinkSync(cmd);}
   const val=steps.shift();
   if(val==='STOP')break;
   const [label,value]=val.split('::');
   const view=await screen('S'+(++i));
   let decision;
   if(label==='TEXT')decision={text:value};
   else {
    const list=view.view.controls.filter(x=>!x.disabled && new RegExp(label,'i').test(x.label.replace(/\s+/g,' ')));
    if(list.length!==1)console.log('Choices',view.view.controls.filter(x=>!x.disabled).map(x=>x.label).join(' / ').slice(0,1650));
    if(list.length!==1){steps.length=0;await view.handle.dispose();continue;}
    decision={key:list[0].key,...(value!==undefined?{value:list[0].kind==='choose'?Number(value):value}:{})};
   }
   const before=await d.chat();
   const action=await perform(page,view,decision);
   await view.handle.dispose();
   run.steps.push({i,val,action});save('run.json',run);
   console.log(i,action.kind,action.label?.slice(0,75));
   await page.waitForTimeout(1170);
   if(/Send action|^TEXT$|Apply again/i.test(label)){
    const start=Date.now();
    let done=false;
    while(Date.now()-start<225000) {
     if(calls.fault)break;
     const after=await d.chat(),last=after.at(-1),meta=last.extra?.avereth;
     if(!last.is_user && (after.length>before.length || label.includes('Apply again') && calls.totals.calls>0) && ((meta && meta.extraction?.status!=='pending') || last.is_system)) {done=true;break;}
     await page.waitForTimeout(750);
    }
    await page.waitForTimeout(1600);
    run.steps.at(-1).done=done;
    await shot('S'+i);
    if(!done)break;
   }
  }
  const last=await screen('last');
  await last.handle.dispose();
  const after=await d.chat();
  await shot('after');
  const log=after.map(x=>JSON.stringify(x)).join('\n')+'\n';
  fs.writeFileSync(out+'/chat.jsonl.gz',gzipSync(log));
  run.calls=calls.totals.calls;
  run.messages=after.length;
  run.events=after.slice(chat.length).map(x=>x.extra?.avereth?.events||[]);
  run.end=digest(after);
  const state=foldChat(after).state;
  console.log('State',state.scene.at,state.scene.present,state.encounter?.order,state.entities.pc.sheet.hp);
  if(!after.at(-1).is_user) console.log('Last',after.at(-1).mes?.slice(-650));
  save('run.json',run);
  if(calls.fault)throw calls.fault;
  console.log('Events',run.events.flat().map(e=>e.t).join(' '));
  await d.save();
  await d.reload();
  const restored=await d.chat();
  assert.equal(restored.length,after.length);
  assert.equal(digest(restored),run.end);
  run.reload=true;
  save('run.json',run);
  console.log('Reload',run.end);
 },chat);
}finally{await api.close()}
