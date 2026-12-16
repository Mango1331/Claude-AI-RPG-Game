// Capture hook for campaign_engine.mjs: records the engine block (prepareGenerationAsync) and every
// structured LLM request at its call, compares them with the recorded provider requests, and stores
// per-turn snapshots of the chat for later offline variant building. Read-only with respect to product code.
import {registerHooks} from 'node:module';
import assert from 'node:assert/strict';
import fs from 'node:fs'; import zlib from 'node:zlib';
const OUT=process.env.CAP_OUT; assert(OUT,'CAP_OUT');
fs.mkdirSync(OUT,{recursive:true});
const stats={ctx:0,ctxSame:0,ctxDiff:[],llm:{}};
const rows=[];
globalThis.__llmCap=(step,purpose,arg,entry)=>{
  const role=entry?.role; const same=entry && JSON.stringify(arg.messages)===JSON.stringify(entry.request.messages);
  const k=purpose; stats.llm[k]=stats.llm[k]||{n:0,same:0}; stats.llm[k].n++; if(same) stats.llm[k].same++;
  else if(entry){ const a=arg.messages, b=entry.request.messages; let i=0; for(;i<Math.min(a.length,b.length)&&a[i].content===b[i].content;i++); 
    let d=''; if(a[i]&&b[i]){let j=0; const x=a[i].content,y=b[i].content; for(;j<Math.min(x.length,y.length)&&x[j]===y[j];j++); d=JSON.stringify([x.slice(Math.max(0,j-80),j+120),y.slice(Math.max(0,j-80),j+120)]);}
    (stats.llm[k].diffs=stats.llm[k].diffs||[]).push({step:step.id,msg:i,d}); }
  rows.push({step:step.id,kind:'llm',purpose,same,messages:arg.messages,maxTokens:arg.maxTokens,temperature:arg.temperature});
};
globalThis.__ctxCap=(r,chat,i,step)=>{
  const narr=step.calls.find(c=>c.role==='narrator');
  if(r?.action!=='context') { rows.push({step:step.id,kind:'prep',action:r?.action,i}); return; }
  stats.ctx++;
  const engineMsg=narr?.request.messages.find(m=>typeof m.content==='string'&&m.content.startsWith('[AVERETH ENGINE'));
  const same=!!engineMsg && engineMsg.content===r.context.text;
  if(same) stats.ctxSame++; else stats.ctxDiff.push({step:step.id,hasNarr:!!narr});
  const snap=JSON.stringify(chat);
  fs.writeFileSync(`${OUT}/chat_${step.id.split('/').pop()}_${i}.json.gz`,zlib.gzipSync(snap));
  rows.push({step:step.id,kind:'ctx',i,same,text:r.context.text,sections:r.context.sections,diag:r.context.diagnostics,loreKeys:r.loreKeys,narr:narr?{request:narr.request,response:narr.response}:null});
};
process.on('exit',()=>{fs.writeFileSync(`${OUT}/rows.json.gz`,zlib.gzipSync(JSON.stringify(rows)));fs.writeFileSync(`${OUT}/stats.json`,JSON.stringify(stats,null,1));console.error('CAPTURE',JSON.stringify({ctx:stats.ctx,ctxSame:stats.ctxSame,llm:Object.fromEntries(Object.entries(stats.llm).map(([k,v])=>[k,v.n+'/'+v.same]))}));});
registerHooks({load(url,ctx,next){
  const result=next(url,ctx);
  if(!url.endsWith('/tools/st_live/live/campaign_engine.mjs')) return result;
  let s=result.source.toString();
  const a='const llm=async ({purpose})=>{'; assert.equal(s.split(a).length,2);
  s=s.replace(a,'const llm=async (__a)=>{const {purpose}=__a;');
  const b='const entry=queue.shift();'; assert.equal(s.split(b).length,2);
  s=s.replace(b,b+'globalThis.__llmCap(step,purpose,__a,entry);');
  const c="await prepareGenerationAsync(chat,content,{settings:{runtime:'v4',planner:true,historyTurns:4},llm});"; assert.equal(s.split(c).length,2);
  s=s.replace(c,'globalThis.__ctxCap('+c.replace(/;$/,'').replace('historyTurns:4}','historyTurns:4,engineLore:false,contextBudget:2400,budget:1400,rulesBudget:800,recentTurns:4,hintSlot:true}')+',chat,i,step);');
  return {...result,source:s};
}});
