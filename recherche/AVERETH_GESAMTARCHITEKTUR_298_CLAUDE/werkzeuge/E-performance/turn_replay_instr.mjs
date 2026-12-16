// Offline turn replay with scripted (recorded) model answers. No provider calls.
// For each player message: prepareGenerationAsync on its prefix (record removed). For each reply: processReplyAny + runExtraction.
// Measures engine wall time (mock llm returns instantly), fold count/ms, request sizes per purpose, narrator engine block size.
import fs from 'node:fs';
const ROOT=process.env.ROOT||'/home/user/a0/avereth-engine/';
const host=await import(ROOT+'src/host.js');
const runtime=await import(ROOT+'src/v4/runtime.js');
const contentMod=await import(ROOT+'src/content.js');
const {toJsonLines}=await import(ROOT+'tools/extract_adapter.mjs');
const content=await contentMod.loadContentPack(async n=>JSON.parse(fs.readFileSync(ROOT+'content/'+n,'utf8')));
const file=process.argv[2]; const outFile=process.argv[3]; const only=process.argv[4]?new Set(process.argv[4].split(',').map(Number)):null;
const L=fs.readFileSync(file,'utf8').split('\n').filter(Boolean).map(JSON.parse); const chat=L.slice(1);
const rows=[];
const sizeOf=msgs=>({sys:msgs.filter(m=>m.role==='system').reduce((n,m)=>n+m.content.length,0),user:msgs.filter(m=>m.role!=='system').reduce((n,m)=>n+m.content.length,0)});
for(let i=1;i<chat.length;i++){
  if(only && !only.has(i)) continue;
  const orig=chat[i]; const r0=orig.extra?.avereth; if(!r0) continue;
  const copy=structuredClone(chat.slice(0,i+1)); const msg=copy[i];
  delete msg.extra.avereth; delete msg.extra.display_text;
  const reqs=[]; let llmMs=0;
  const plans=[...(r0.plan?.raw||[])]; 
  const llm=async req=>{
    const t=performance.now();
    reqs.push({purpose:req.purpose,...sizeOf(req.messages),messages:req.messages});
    let a='';
    if(/^plan/.test(req.purpose)) a=plans.length>1?plans.shift():(plans[0]??'{"commands":[]}');
    else if(/^extract/.test(req.purpose)) a=toJsonLines(JSON.stringify(r0.extraction?.raw||{deltas:[]}))||'{"type":"nothing"}';
    else if(/forge/.test(req.purpose)) a=(r0.forge?.raw||[])[0]||'{}';
    else throw Object.assign(new Error('unscripted '+req.purpose),{code:'LLM_CANCELLED'});
    llmMs+=performance.now()-t; return a;
  };
  globalThis.__prof={}; const f0=host.foldStats(); const t0=performance.now();
  let action=null, ctxText=null, ctxDiag=null, err=null, phase;
  try{
    if(orig.is_user){
      phase='prepare';
      if(r0.command) msg.is_system=false;
      const res=await runtime.prepareGenerationAsync(copy,content,{llm,settings:{contextPlan:true,contextBudget:2400,rulesBudget:800,catalogCaps:true,hintSlot:true}});
      action=res.action; ctxText=res.context?.text||null; ctxDiag=res.context?.diagnostics||null;
    } else {
      phase='reply';
      const p=runtime.processReplyAny(copy,i,content,{});
      if(p.extract) await runtime.runExtraction(copy,i,content,llm,{catalogCaps:true});
      action=p.extract?'extracted':'noextract';
    }
  }catch(e){err=String(e.message).slice(0,160);}
  const t1=performance.now(); const f1=host.foldStats();
  rows.push({i,phase,kind:orig.is_user?(r0.action_input?'hud':r0.plan?'free':r0.command?'command':'other'):'reply',action,err,
    engine_ms:+(t1-t0-llmMs).toFixed(2),folds:f1.calls-f0.calls,fold_ms:+(f1.ms-f0.ms).toFixed(2),
    reqs:reqs.map(({messages,...x})=>x),ctx_chars:ctxText?.length??null,ctx_tokens_diag:ctxDiag?.tokens??null,
    rec_perf:r0.perf||null,prof:structuredClone(globalThis.__prof||{})});
  if(process.env.DUMP && (i%40===0 || i===chat.length-1 || i===chat.length-2)) fs.writeFileSync(`${process.env.DUMP}/req_${i}.json`,JSON.stringify({ctxText,reqs},null,1));
}
fs.writeFileSync(outFile,JSON.stringify(rows));
const med=a=>{const s=a.filter(Number.isFinite).sort((x,y)=>x-y);return s.length?s[Math.floor(s.length/2)]:null;};
const by=k=>rows.filter(r=>r.phase===k);
for(const k of ['prepare','reply']){const R=by(k);console.log(k,'n',R.length,'engine_ms med',med(R.map(r=>r.engine_ms)),'max',Math.max(...R.map(r=>r.engine_ms)),'folds med',med(R.map(r=>r.folds)),'max',Math.max(...R.map(r=>r.folds)),'fold_ms med',med(R.map(r=>r.fold_ms)),'errors',R.filter(r=>r.err).length,'actions',JSON.stringify(R.reduce((n,r)=>({...n,[r.action]:(n[r.action]||0)+1}),{})));}
const errs=rows.filter(r=>r.err).slice(0,5); for(const e of errs) console.log('ERR',e.i,e.err);
