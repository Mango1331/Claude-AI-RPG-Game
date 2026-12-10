// Naturtest 10.12.2026: the K1 lab's transport queue (concurrency from QUEUE_CONCURRENCY, default 3), queue wait passed
// to the guard. Forward only through the single budget meter. Retry only an explicit pre-generation Wafer admission refusal.
import http from 'node:http';
import fs from 'node:fs';
import {randomUUID} from 'node:crypto';
const delay = ms => new Promise(resolve => setTimeout(resolve, ms));
const waiting = [];
let active = 0;
const LIMIT = Math.max(1, Math.min(3, Number(process.env.QUEUE_CONCURRENCY || 3)));
// 10.12.2026 03:39 UTC (Phase 2, after a Wafer shared-pool overload): an explicit pre-generation 429 (server_overloaded,
// no id/choices/usage) may be retried up to 9 times on the same route, each attempt with its own guard reservation;
// waits 4..20 s (at most ~160 s in all, below the test player's 180 s request timeout). Before: 5 retries, 2..10 s.
const MAX_ATTEMPTS = 10;
async function enter() {
    if (active < LIMIT) { active++; return; }
    await new Promise(resolve => waiting.push(resolve));
}
function leave() {
    if (waiting.length) waiting.shift()();
    else active--;
}
function record(row) {
    fs.appendFileSync('meter/transport.jsonl', JSON.stringify({at:new Date().toISOString(), ...row})+'\n');
}
const server=http.createServer(async (req,res)=>{
    const chunks=[];
    for await (const chunk of req) chunks.push(chunk);
    const raw=Buffer.concat(chunks);
    const url=req.url;
    if (!/^\/r\/[A-Za-z0-9_.-]+\/api\/v1\/(models|chat\/completions)$/.test(url)) {
        res.writeHead(404); res.end(); return;
    }
    const group=randomUUID(), path=url.split('/')[2], post=req.method==='POST';
    try {
        for (let attempt=1; ; attempt++) {
            if (res.destroyed) return;
            const q0 = Date.now();
            if (post) await enter();
            const queueWait = Date.now() - q0;
            let response, body;
            try {
                if (res.destroyed) return;
                response=await fetch('http://127.0.0.1:8791'+url,{method:req.method,
                    headers:{'content-type':'application/json','x-queue-wait-ms':String(queueWait)},body:post?raw:undefined});
                body=await response.text();
            } finally { if(post) leave(); }
            let j;
            if (response.status===429) { try{j=JSON.parse(body);}catch{} }
            const m=j?.error?.metadata;
            const canRetry=post && attempt < MAX_ATTEMPTS && j?.error?.code===429 && !j.id && !j.choices && !j.usage &&
                m?.provider_name==='Wafer' && m?.limit_source==='upstream_provider_shared_pool' && m?.provider_error_code==='server_overloaded';
            const waitMs=canRetry ? Math.max(1000*(m.retry_after_seconds || 2),Math.min(4000*attempt,20000)) : 0;
            if(post) record({group,run:path,attempt,status:response.status,waitMs,queueWait});
            if(!canRetry) {res.writeHead(response.status,{'content-type':response.headers.get('content-type')||'application/json'}); res.end(body); return;}
            await delay(waitMs);
        }
    } catch(e) { if(!res.headersSent)res.writeHead(502,{'content-type':'application/json'});res.end(JSON.stringify({error:{message:String(e.message)}})); }
});
server.listen(8792,'127.0.0.1');
