import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {pathToFileURL} from 'node:url';
const pairs=[['B1-19015',3],['B1-19015',11],['B1-19018',3],['B1-19018',10],['B1-19018',44],['B1-19018',61],['B1-19018',65],['B1-19018',73],['B0-19018',3],['B0-19013',75]];
const dest='analysis/extraktorpaare';fs.mkdirSync(dest,{recursive:true});
const hash=v=>createHash('sha256').update(JSON.stringify(v)).digest('hex');
const ms={};
async function engine(arm){
 if(ms[arm])return ms[arm];
 const mod=p=>import(pathToFileURL(path.resolve(arm,'avereth-engine',p)));
 const {loadProductContent}=await mod('tests/helpers.js');
 return ms[arm]={...await mod('tests/helpers/movement_chain.js'),...await mod('src/v4/runtime.js'),...await mod('src/host.js'),...await mod('src/action_input.js'),...await mod('src/v4/scene_effects.js'),content:await loadProductContent()};
}
function source(rid,n){
 const root=path.join('runs',rid,fs.readdirSync(path.join('runs',rid)).find(x=>x.startsWith('20')));
 const rows=p=>fs.readFileSync(path.join(root,p),'utf8').trim().split('\n').map(JSON.parse);
 const chat=rows('chat.jsonl').filter(m=>!m.chat_metadata);
 const x=chat.flatMap((m,i)=>m.is_user?[i]:[])[n-1]+1;
 const orig=rows('chat-completions.jsonl').find(v=>v.turn===n&&v.role==='extract');
 return {rid,n,chat,x,orig};
}
async function start(o,arm){
 const e=await engine(arm),c=structuredClone(o.chat.slice(0,o.x+1));c[o.x]=e.bare(c[o.x]);e.processReplyAny(c,o.x,e.content,{});
 const req=e.extractionRequest(c,o.x,e.content);if(!req)throw Error('missing source request '+o.rid+' '+o.n);
 return {c,e,req};
}
const fixed=pairs.map(([k,n])=>source(k,n));
const validation=[];
for(const o of fixed){
 const hist=await start(o,o.rid.slice(0,2)),a=await start(o,'B1'),b=await start(o,'B2');
 const old=hist.req.messages,real=o.orig.request.messages,match=hash(old)===hash(real);
 if(!match||hash(a.req.state)!==hash(b.req.state))throw Error('source/counterfactual input mismatch '+o.rid+'/'+o.n);
 validation.push({id:o.rid,turn:o.n,sourceRequest:hash(real),reconstructed:hash(old),sameState:hash(a.req.state),narration:hash(o.chat[o.x].mes),expected:a.req.expectedKeys});
}
fs.writeFileSync(dest+'/eingangspruefung.json',JSON.stringify(validation,null,2)+'\n');
if(!process.argv.includes('--paid')){console.log('Validated '+fixed.length+' fixed source requests');process.exit(0);}
for(const [i,o] of fixed.entries())for(const arm of i%2?['B2','B1']:['B1','B2']){
 const target=dest+'/'+o.rid+'-'+o.n+'-'+arm+'.json';if(fs.existsSync(target))continue;
 const {c,e,req}=await start(o,arm),calls=[];const key='X-'+arm;
 const llm=async spec=>{
  const body={...o.orig.request,messages:spec.messages,temperature:spec.temperature??o.orig.request.temperature,max_tokens:spec.max_tokens??spec.maxTokens??o.orig.request.max_tokens};
  const r=await fetch('http://127.0.0.1:8792/r/'+key+'/api/v1/chat/completions',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body)});
  const ans=await r.json();calls.push({purpose:spec.purpose,status:r.status,request:body,response:ans});
  if(!r.ok||!ans.choices?.length)throw Error('original route returned '+r.status);
  const x=ans.choices[0];return {content:x.message.content,finish_reason:x.finish_reason,usage:ans.usage};
 };
 const outcome=await e.runExtraction(c,o.x,e.content,llm);
 const rec=c[o.x].extra?.avereth,ev=rec?.events||[],s=e.foldChat(c).state;
 const effects=ev.filter(v=>v.t==='delta.rejected').map(v=>({seq:v.d.item?.seq,type:v.d.item?.type,stop:v.d.item?.stop??null,rule:v.d.rule,reason:v.d.reason}));
 const last=calls.at(-1)?.response?.choices?.[0]?.message?.content;let reported=null;
 try{reported=JSON.parse(last).deltas;}catch{}
 const result={rid:o.rid,turn:o.n,arm,commit:arm==='B1'?'9655e563c743f4185a2954562779dfbcb18b99fa':'92021bc4b313edcaba9fbe4de204bdaa53d262ca',sourceRequest:hash(o.orig.request.messages),inputState:hash(req.state),narration:hash(o.chat[o.x].mes),expected:req.expectedKeys,outcome,reported,extraction:rec?.extraction,events:ev,rejections:effects,after:{scene:s.scene.at,present:s.scene.present,targets:e.availableActions(s,e.content).targets.map(t=>t.id),coin:s.entities.pc.sheet.coin_cp},calls};
 fs.writeFileSync(target,JSON.stringify(result)+'\n',{flag:'wx'});
 console.log(o.rid,o.n,arm,calls.length);
}
