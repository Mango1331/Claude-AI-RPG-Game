import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';
const base=resolve(process.argv[2] || '/workspace/explorer/testrun_10b/openrouter-20261221-d2-extractor','kampagnen');
const src = (file) => import(pathToFileURL(resolve('src', file + '.js')).href);
const {loadContentPack}=await src('content');
const {prepareGenerationAsync}=await src('v4/runtime');
const {plannerSystem,PLANNER_VERSION}=await src('v4/planner');
const {rec,foldChat}=await src('host');
const {validateState}=await src('validate');
const git = (...args) => execFileSync('git',args,{encoding:'utf8'}).trim();
const content=await loadContentPack(async name=>JSON.parse(readFileSync(resolve('content',name),'utf8')));
const read=(campaign,suffix='')=>gunzipSync(readFileSync(resolve(base,campaign,'tape.jsonl.gz.raw.jsonl'+suffix+'.gz'))).toString('utf8').trim().split(/\r?\n/).map(s=>JSON.parse(s));
const journal=readdirSync(base).flatMap(name=>read(name,'.receipts'));
const receipts=journal.filter(x=>x.role==='plan');
const same=(a,b)=>{try {assert.deepEqual(a,b);return true;}catch{return false;}};
const norm=x=>JSON.parse(JSON.stringify(x,(k,v)=>k==='ms'||k==='version' ? undefined:v));
const state=chat=>{
 const f=foldChat(chat);
 assert.deepEqual(f.errors||[],[]);
 assert.deepEqual(validateState(f.state,content),[]);
 return norm(f.state);
};
const median=x=>x.slice().sort((a,b)=>a-b)[Math.floor(x.length/2)];
const size=messages=>messages.reduce((n,m)=>n+m.content.length,0);
const log=x=>console.log(JSON.stringify(x));
log({commit:git('rev-parse','HEAD'),status:git('status','--short'),PLANNER_VERSION,story:plannerSystem(content.commandVocab).length,fight:plannerSystem(content.commandVocab,{fight:true}).length});
const totals={hudSame:0,inputs:0,hud:0,hudWithPlanner:0,planned:0,calls:0,firstRequestUserSame:0,firstRequestSame:0,commandsSame:0,eventsSame:0,localReload:0};
const before=[],after=[];
for (const name of ['PikeR','IrisR','WrenRRR','Cairn','Pike']) {
 const rows=read(name).slice(1);
 for(const [i,r] of rows.entries()){
   if(!r.is_user || (name==='Pike' && i!==27)) continue;
   const hud=r.extra?.avereth_action_input, archived=rec(r);
   const id=name+' M'+i;
   totals.inputs++;
   if(hud){totals.hud++; if(archived?.plan)totals.hudWithPlanner++;}
   const source=receipts.filter(x=>x.request.messages.some(m=>m.role==='user' && m.content.endsWith('PLAYER MESSAGE:\n'+r.mes)));
   if(!source.length && !hud) continue;
   if(process.argv.includes('--iris') && id!=='IrisR M39')continue;
   const chat=structuredClone(rows.slice(0,i+1));
   delete chat[i].extra.avereth; chat[i].is_system=false;
   const settings={combatNarration:'adaptive',combatStage:true};
   const calls=[];
   const llm=async q=>{
     calls.push(q);
     const resp=q.purpose==='forge' ? journal.find(x=>x.role==='forge' && same(x.request.messages,q.messages))?.response : source[calls.length-1]?.response;
     if(process.argv.includes('--iris') && q.purpose==='plan_repair'){
       const fixed=JSON.parse(source[0].response.text);
       Object.assign(fixed.commands[0],{crossing:'slip past the arch',approach:null});
       log({simulatedRepair:fixed});
       return {content:JSON.stringify(fixed),finish_reason:'stop'};
     }
     if(!resp)throw Object.assign(new Error('No further recorded answer.'),{code:'LLM_CANCELLED'});
     return {content:resp.text,finish_reason:resp.finish};
   };
   const result=await prepareGenerationAsync(chat,content,{settings,llm});
   const record=rec(chat[i]);
   const actual=state(chat);
   const reload=state(JSON.parse(JSON.stringify(chat)));
   assert.deepEqual(actual,reload);
   if(hud) {
     assert(!calls.some(q=>/^plan/.test(q.purpose)),id);
     assert(!record.plan && !record.action_error,id+' '+record.action_error);
     totals.localReload++;
     const unchanged=same(norm(archived.events),norm(record.events));
     if(unchanged)totals.hudSame++;
     log({id,hud:hud.selection.kind,unchanged,otherCalls:calls.map(q=>q.purpose),action:result.action});
     continue;
   }
   totals.planned++;
   totals.calls+=calls.length;
   const original=source[0].request.messages;
   const now=calls[0].messages;
   before.push(size(original));after.push(size(now));
   if(same(original[1],now[1]))totals.firstRequestUserSame++;
   if(same(original,now))totals.firstRequestSame++;
   if(archived){
     if(same(norm(archived.interp.commands),norm(record.interp.commands)))totals.commandsSame++;
     if(same(norm(archived.events),norm(record.events)))totals.eventsSame++;
   } else assert.deepEqual(actual,state(chat.slice(0,-1)));
   if(process.argv.includes('--iris')) {
     const mechanics = events => norm(events.filter(e=>e.t!=='cmd.interpreted'));
     const old = mechanics(archived.events), fresh=mechanics(record.events);
     const diffs=(a,b,path="")=>same(a,b)?[]:a&&b&&typeof a==="object"&&typeof b==="object"?[...new Set([...Object.keys(a),...Object.keys(b)])].flatMap(k=>diffs(a[k],b[k],path+"."+k)):[{path,a,b}]; log({oldCheck:old.find(e=>e.t==="check.recorded"),newCheck:fresh.find(e=>e.t==="check.recorded"),differences:diffs(old,fresh)});
     log({old:old.map(e=>e.t),fresh:fresh.map(e=>e.t),changedEvents:fresh.filter((e,i)=>!same(e,old[i])).map(e=>e.t),sameState:same(actual,state(rows.slice(0,i+1)))});
   }
   log({id,response:source.map(x=>[x.id.slice(-4),x.response.finish]),action:result.action,calls:calls.map(q=>[q.purpose,q.maxTokens]),size:[size(original),size(now)],userSame:same(original[1],now[1]),events:record.events.length,unchanged:archived?same(norm(archived.events),norm(record.events)):null});
 }
}
log({totals,archived:receipts.length,medianOld:median(before),medianNew:median(after),totalOld:before.reduce((a,b)=>a+b),totalNew:after.reduce((a,b)=>a+b)});
