import fs from 'node:fs';
const all=fs.readFileSync('account.jsonl','utf8').trim().split('\n').map(s=>JSON.parse(s)).filter(r=>r.generation);
let cost=0;
for(const r of all){
 const file='billing/'+r.generation+'.json';
 if(!fs.existsSync(file)){
 const res=await fetch('https://openrouter.ai/api/v1/generation?id='+encodeURIComponent(r.generation),{headers:{authorization:'Bearer '+process.env.OPENROUTER_API_KEY},redirect:'error'});
 if(!res.ok){console.log('status',res.status);break}
 const {data:d}=await res.json();
 fs.writeFileSync(file,JSON.stringify(Object.fromEntries(['id','model','created_at','provider_name','total_cost','native_tokens_prompt','native_tokens_completion','native_tokens_reasoning','native_tokens_cached','latency','generation_time','finish_reason'].map(k=>[k,d[k]]))));
 }
 const d=JSON.parse(fs.readFileSync(file));if(d.total_cost!==r.usd||d.provider_name!==r.servedBy)console.log('diff',d.id,d.total_cost,r.usd);
 cost+=d.total_cost;
}
console.log(all.length,all.reduce((a,r)=>a+r.usd,0),cost)
