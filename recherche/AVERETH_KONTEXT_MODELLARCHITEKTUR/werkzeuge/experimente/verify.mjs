import fs from 'node:fs';
const T='/home/user/cma/avereth-engine';
const { createGuard } = await import(`${T}/tools/cma/guard.mjs`);
const { readGeneration } = await import(`${T}/tools/cma/openrouter.mjs`);
const D=new URL('.', import.meta.url).pathname; const guard=createGuard({ledger:`${D}ledger.jsonl`});
const rows=fs.readFileSync(`${D}ledger.jsonl`,'utf8').split('\n').filter(Boolean).map(JSON.parse);
const verified=new Set(rows.filter(r=>r.kind==='verify').map(r=>r.id));
const todo=rows.filter(r=>r.kind==='settle' && r.generation && !verified.has(r.id));
let i=0, diff=0, fail=0, sumRep=0, sumVer=0;
async function w(){ while(i<todo.length){ const r=todo[i++]; let g=null;
  for (let a=0;a<4 && !g?.ok;a++){ g=await readGeneration(r.generation).catch(e=>({ok:false,status:String(e)})); if(!g.ok) await new Promise(s=>setTimeout(s,1500*(a+1))); }
  if(!g.ok || !Number.isFinite(g.total_cost)){ fail++; continue; }
  guard.verify(r.id, g.total_cost, {generation:r.generation, provider:g.provider, generation_time:g.generation_time, latency:g.latency});
  sumRep+=r.usd; sumVer+=g.total_cost; if(Math.abs(g.total_cost-r.usd)>1e-9) diff++; } }
await Promise.all(Array.from({length:4},w));
console.log(JSON.stringify({todo:todo.length, verifiedNow:todo.length-fail, failed:fail, mismatched:diff, reported:+sumRep.toFixed(8), verified:+sumVer.toFixed(8), guard:guard.summary()}));
