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
const paid=false, root=process.env.DATA||'/workspace/explorer/testrun_10b/openrouter-20261221-d2-extractor/kampagnen';
const key=process.env.OPENROUTER_API_KEY;
delete process.env.OPENROUTER_API_KEY;
const out='again/'+name;
fs.mkdirSync(out,{recursive:true});
function save(f,v){fs.writeFileSync(out+'/'+f,JSON.stringify(v,null,1)+'\n');}
const follow=n.startsWith('+');
const file=follow ? path.join('live',n.slice(1),'chat.jsonl.gz') : path.join(root,n,'tape.jsonl.gz.raw.jsonl.gz');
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
 const id=++calls.totals.calls;
 const receipt=JSON.parse(fs.readFileSync('live/'+(name==='pack'?'final':name)+'/'+id+'.json'));
 assert.equal(role,receipt.role);
 const src=receipt.response.choices[0];
 const answer={text:src.message.content,finish:src.finish_reason,input:0,output:0,tokens:0,cost:0};
 assert.ok(answer.text);
 if(name==='pack') {
   assert.ok(id<=2);
   if(role==='narrator') answer.text=answer.text.split('He came down into the hollow')[0]+'Three amber slimes pour over the trunks together. The slimes attack Alaric.';
   else if(role==='extract') answer.text=[
    {type:'answer',step:'1',with:null,met:null},
    {type:'creature',life:'alive',here:true,ref:'pack',species:'amber slime',anchor:'slime',count:3,desc:['amber slimes'],threat:true},
    {type:'hostile',by:['pack']}
   ].map(x=>JSON.stringify(x)).join('\n');
   save('control-'+role+'.json',answer);
 }
 if(role==='narrator') save('prompt.json',request);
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
  const shot=async label=>{await page.screenshot({timeout:75000,path:out+'/'+label+'.png'});};
  async function screen(tag) {
    const view=await observe(page);
    save(tag+'.json',view.view);
    return view;
  }
  await shot('before');
  for(const val of steps) {
   const [label,value]=val.split('::');
   const view=await screen('S'+(++i));
   let decision;
   if(label==='TEXT')decision={text:value};
   else {
    const list=view.view.controls.filter(x=>!x.disabled && new RegExp(label,'i').test(x.label.replace(/\s+/g,' ')));
    if(list.length!==1)console.log('Choices',view.view.controls.filter(x=>!x.disabled).map(x=>x.label).join(' / ').slice(0,1650));
    assert.equal(list.length,1,val);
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
     if(!last.is_user && (after.length>before.length || label.includes('Apply again') && calls.totals.calls>0) && meta && meta.extraction?.status!=='pending') {done=true;break;}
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
  run.events=after.slice(name==='iris'?chat.length-1:chat.length).map(x=>x.extra?.avereth?.events||[]);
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
