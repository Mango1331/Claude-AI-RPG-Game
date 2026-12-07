// Release a temporary upper bound only for a documented admission denial (no generation ID, choices or usage).
// The authoritative key balance must already include all billed calls as old as the denial.
// The original failed dispatch, full request, full denial and its original reservation remain in the archive.
import fs from 'node:fs';
import readline from 'node:readline';
import path from 'node:path';
const dir=path.resolve(process.argv[2]||'meter'), age=120000;
const ledger=path.join(dir,'ledger.jsonl'), read=()=>fs.readFileSync(ledger,'utf8').trim().split('\n').filter(Boolean).map(JSON.parse);
const start=JSON.parse(fs.readFileSync(path.join(dir,'experiment_start.json'))).usage;
const rows=read(),now=Date.now(),previous=new Set(rows.filter(r=>r.releases).map(r=>r.releases));
const candidates=new Map(rows.filter(r=>r.status===429 && !r.id && r.cost===null && r.hold>0 && Date.parse(r.at)<now-age && !previous.has(r.attempt)).map(r=>[r.attempt,r]));
if(!candidates.size)process.exit(0);
const k=await fetch('https://openrouter.ai/api/v1/key',{headers:{authorization:'Bearer '+process.env.OPENROUTER_API_KEY}});
const usage=(await k.json()).data?.usage;
if(!k.ok || typeof usage!=='number')process.exit(0);
const delta=usage-start;
const billed=read().reduce((s,r)=>s+(r.cost??0),0);
const reserved=JSON.parse(fs.readFileSync(path.join(dir,'inflight.json'))).reduce((s,[id,x])=>s+x.est,0);
if(delta>billed+reserved+0.000002)process.exit(0);
const eligible=new Set();
for(const run of new Set([...candidates.values()].map(r=>r.run))){
    for await(const line of readline.createInterface({input:fs.createReadStream(path.join(dir,'bodies-'+run+'.jsonl')),crlfDelay:Infinity})){
        if (!line.includes('upstream_provider_shared_pool') || !line.includes('"response"'))continue;
        let item;try{item=JSON.parse(line);}catch{continue;}
        const r=item.response,m=r?.error?.metadata;
        if(candidates.has(item.attempt) && !r?.choices && !r?.usage && !r?.id && r?.error?.code===429 &&
            m?.provider_name==='Wafer' && m?.provider_error_code==='server_overloaded' && m?.limit_source==='upstream_provider_shared_pool')eligible.add(item.attempt);
    }
}
let settled=0,amount=0;
for(const id of eligible){
    const row=candidates.get(id);
    const billedThrough=rows.filter(r=>r.at<=row.at).reduce((s,r)=>s+(r.cost??0),0);
    if(delta+0.000002<billedThrough)continue;
    fs.appendFileSync(ledger,JSON.stringify({at:new Date().toISOString(),run:row.run,releases:id,role:row.role,cost:null,hold:-row.hold,accountDelta:delta,reason:'explicit Wafer 429 before generation; key cumulative billing cross-check'})+'\n');
    settled++;amount+=row.hold;
}
console.log(JSON.stringify({at:new Date().toISOString(),settled,amount,delta}));
