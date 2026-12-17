import {read} from '/home/user/a0/avereth-engine/tools/st_live/live/campaign_trace.mjs';
for (const f of process.argv.slice(2)) { const r=read(f);
 for (const [i,s] of r.steps.entries()) for (const m of s.patch.tail) for (const e of m.extra?.avereth?.events||[])
  if (e.t==='outcome.recorded') for (const x of e.d.outcome?.records||[]) if (/flee|escape|retreat|withdraw|disengage/i.test(JSON.stringify(x).slice(0,400)) && x.actor==='pc')
   console.log(f.split('/').pop(), i+1, JSON.stringify(x).slice(0,300));
 }
