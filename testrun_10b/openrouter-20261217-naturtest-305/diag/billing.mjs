// Free lookup of OpenRouter generation records for ledger entries (no model call).
import fs from 'node:fs';
const acc=fs.readFileSync('/home/user/run305/account.jsonl','utf8').trim().split('\n').map(JSON.parse);
const role=Object.fromEntries(acc.filter(r=>r.reserve!==undefined).map(r=>[r.id,r.role]));
const want=process.argv[2]||'extract';
for (const r of acc.filter(r=>r.generation && (want==='all'||role[r.id]===want))) {
  const f='/home/user/run305/diag/billing/'+r.generation+'.json';
  if (fs.existsSync(f)) continue;
  const res=await fetch('https://openrouter.ai/api/v1/generation?id='+encodeURIComponent(r.generation),{headers:{authorization:'Bearer proxy-dummy-7f3c9a1e5b2d4c6e8a0b'}});
  if(!res.ok){console.log('status',res.status,r.generation);continue}
  const {data:d}=await res.json();
  fs.writeFileSync(f,JSON.stringify({role:role[r.id],ledger:r.id,...Object.fromEntries(['id','model','provider_name','total_cost','native_tokens_prompt','native_tokens_completion','native_tokens_reasoning','native_tokens_cached','finish_reason','native_finish_reason','latency','generation_time','router','api_type'].map(k=>[k,d[k]]))}));
}
