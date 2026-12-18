// Dumps step facts of recordings (partial allowed) for the timing analysis.
import {read} from '/home/user/a2/avereth-engine/tools/st_live/live/campaign_trace.mjs';
import fs from 'node:fs';
const out={};
for (const n of process.argv.slice(2)) {
  const r=read('/home/user/run307/rec/'+n+'.gz');
  out[n]=r.steps.map(s=>({id:s.id,kind:s.action?.kind,label:(s.action?.label||'').split('\n')[0].slice(0,60),text:s.decision?.text?1:0,local:!!s.local,inputs:s.inputs.length,ms:s.ms,
    calls:(s.calls||[]).map(c=>({role:c.role,model:c.response?.model,tokens:c.response?.tokens,usd:c.response?.usd,finish:c.response?.finish}))}));
}
fs.writeFileSync('/home/user/run307/analysis/steps.json',JSON.stringify(out));
console.log(Object.entries(out).map(([k,v])=>k+':'+v.length).join(' '));
