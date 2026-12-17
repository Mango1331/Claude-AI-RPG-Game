// Print events of given steps: node ev.mjs FILE step[,step] [types-regex]
import {read} from '/home/user/a0/avereth-engine/tools/st_live/live/campaign_trace.mjs';
const [file,steps,re]=process.argv.slice(2); const want=new Set(steps.split(',').map(Number)); const rx=re?new RegExp(re):null;
const r=read(file);
for (const [i,s] of r.steps.entries()) if (want.has(i+1)) {
  console.log('##',i+1,s.action.kind,(s.action.text||s.action.label||'').slice(0,100).replace(/\n/g,' '));
  for (const m of s.patch.tail) for (const e of m.extra?.avereth?.events||[]) if (!rx||rx.test(e.t)) console.log('  ',e.t,JSON.stringify(e.d).slice(0,600));
}
