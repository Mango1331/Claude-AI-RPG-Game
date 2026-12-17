import {read} from '/home/user/a0/avereth-engine/tools/st_live/live/campaign_trace.mjs';
const r=read(process.argv[2]); const from=+(process.argv[3]||1);
for (const [i,s] of r.steps.entries()) { if (i+1<from) continue;
  const a=s.action; const roles=s.calls.map(c=>c.role[0]).join('');
  const lat=(s.visible.latest||'').replace(/\s+/g,' ').slice(0,+(process.argv[4]||160));
  console.log(i+1, roles, a.kind==='text'?'TEXT '+JSON.stringify(a.text).slice(0,140):(a.label||'').split('\n')[0].slice(0,50)+(a.value!==undefined?' ='+a.value:''), s.inputs.length?'IN':'', '|', (s.decision.note||'').slice(0,90), '||', lat);
}
console.log(r.end? 'END '+JSON.stringify(r.end.totals):'no end');
