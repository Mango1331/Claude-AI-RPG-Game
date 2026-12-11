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
const MAX_ATTEMPTS = 40;
// 10.12.2026 14:35 UTC (Mechanik-Naturtest Phase 1, a long Wafer shared-pool overload, ~75 % pre-generation refusals; four
// runs lost at a preflight or a player call after 10 refusals): retried by time instead of a count, below the caller's own
// timeout so that the caller never times out on a request still queued here (a timeout is a "remote completion unknown"):
// the test player 180 s -> 165 s, the runner's preflight 60 s -> 50 s, a product call (index.js LLM_TIMEOUT_MS 120 s)
// -> 105 s; waits 5..7 s (OpenRouter: "retry shortly"). Every attempt is still its own guard reservation; a refusal is free.
const isPlayer = (b) => /You are a (?:human )?test player of "Avereth"/.test(String(b?.messages?.[0]?.content || ''));
const isPreflight = (b) => /single word OK/.test(String(b?.messages?.[0]?.content || '')) && (b?.messages?.length || 0) <= 2;
// 10.12.2026 15:05 UTC (M1-D-31009-T1 lost a board generation after 17 refusals in 105 s): a product call is never timed
// out by the product on the modern host (index.js v4Llm: after LLM_TIMEOUT_MS it only shows "Provider antwortet noch",
// modernHost()), nor by SillyTavern's backend (node-fetch, timeout 0), nor by the runner before its 15-minute turn
// limit; its window is therefore 270 s. The player (players.mjs, 180 s, a tool of the fixed checkout) keeps 165 s.
// 11.12.2026 07:05 UTC (Nutzertest Phase 3 on N8, P3-R-43002-N8 #32, -T1 #68, P3-M-43003-N8-T1 #66 lost): the shared pool also
// refuses before generation with provider_error_code concurrency_limit_exceeded (Retry-After 1 s, no id/choices/usage);
// the same admission refusal as server_overloaded, retried the same way (free, each attempt its own guard reservation).
const windowMs = (b) => isPlayer(b) ? 165000 : isPreflight(b) ? 50000 : Number(process.env.PRODUCT_WINDOW_MS || 270000);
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
    let parsed=null; if (post) { try { parsed=JSON.parse(raw.toString('utf8')); } catch {} }
    const t0=Date.now(), until=t0+windowMs(parsed);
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
            const explicit=post && j?.error?.code===429 && !j.id && !j.choices && !j.usage &&
                m?.provider_name==='Wafer' && m?.limit_source==='upstream_provider_shared_pool' && ['server_overloaded','concurrency_limit_exceeded'].includes(m?.provider_error_code);
            const waitMs=explicit ? Math.max(1000*(m.retry_after_seconds || 0),5000+Math.floor(Math.random()*2000)) : 0;
            const canRetry=explicit && attempt < MAX_ATTEMPTS && Date.now()+waitMs < until;
            if(post) record({group,run:path,attempt,status:response.status,waitMs,queueWait});
            if(!canRetry) {res.writeHead(response.status,{'content-type':response.headers.get('content-type')||'application/json'}); res.end(body); return;}
            await delay(waitMs);
        }
    } catch(e) { if(!res.headersSent)res.writeHead(502,{'content-type':'application/json'});res.end(JSON.stringify({error:{message:String(e.message)}})); }
});
server.listen(Number(process.env.QUEUE_PORT || 8792),'127.0.0.1');
