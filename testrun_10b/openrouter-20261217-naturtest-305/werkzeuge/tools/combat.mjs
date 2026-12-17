// Combat rounds by voice: model calls, tokens, engine wait (step time minus test-player time), comment latency (offline).
import {read} from '/home/user/a0/avereth-engine/tools/st_live/live/campaign_trace.mjs';
const q=(a,p)=>{if(!a.length)return null;const b=[...a].sort((x,y)=>x-y);return b[Math.min(b.length-1,Math.floor(p*b.length))];};
const V={}; let commentFail=0;
for (const f of process.argv.slice(2)) { const r=read(f);
 for (const s of r.steps) { if (!s.inputs.length) continue; const ev=s.patch.tail.flatMap(m=>m.extra?.avereth?.events||[]);
  const fight=ev.filter(e=>e.t==='outcome.recorded' && e.d.outcome?.kind==='combat' && (e.d.outcome.records||[]).length);
  if (!fight.length) continue; const roles=s.calls.map(c=>c.role); const non=s.calls.filter(c=>c.role!=='player');
  const v=roles.includes('narrator')?'C':roles.includes('comment')?'B':'A';
  const wait=s.ms-s.calls.filter(c=>c.role==='player').reduce((a,c)=>a+c.response.ms,0);
  const x=(V[v]??={n:0,calls:0,tokens:[],wait:[],commentMs:[],usd:0}); x.n++; x.calls+=non.length; x.tokens.push(non.reduce((a,c)=>a+c.response.tokens,0)); x.wait.push(wait); x.usd+=non.reduce((a,c)=>a+(c.response.usd||0),0);
  for (const c of s.calls.filter(c=>c.role==='comment')) { x.commentMs.push(c.response.ms); if (!String(c.response.text||'').trim()) commentFail++; } } }
console.log(JSON.stringify({voices:Object.fromEntries(Object.entries(V).map(([k,x])=>[k,{rounds:x.n,modelCalls:x.calls,tokensMed:q(x.tokens,.5),tokensSum:x.tokens.reduce((a,b)=>a+b,0),usd:+x.usd.toFixed(5),waitMsMed:q(x.wait,.5),waitMsP90:q(x.wait,.9),commentMsMed:q(x.commentMs,.5)}])),emptyComments:commentFail},null,1));
