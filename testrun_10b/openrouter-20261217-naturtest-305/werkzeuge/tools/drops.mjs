import {read} from '/home/user/a0/avereth-engine/tools/st_live/live/campaign_trace.mjs';
for (const f of process.argv.slice(2)) { const r=read(f); const out={}; let n=0;
 for (const [i,s] of r.steps.entries()) for (const m of s.patch.tail) for (const e of m.extra?.avereth?.events||[]) if (e.t==='cmd.interpreted') { n++;
  for (const d of e.d.dropped||[]) { const k=d.type+':'+d.rule; (out[k]??=[]).push(i+1); } }
 console.log(f.split('/').pop(), 'interpreted',n, JSON.stringify(Object.fromEntries(Object.entries(out).map(([k,v])=>[k,v.length+' @'+v.slice(0,8).join(',')])))); }
