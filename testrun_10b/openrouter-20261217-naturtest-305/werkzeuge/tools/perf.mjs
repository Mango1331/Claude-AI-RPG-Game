// Per-role call statistics and engine wait per input (offline, from recordings).
import {read} from '/home/user/a0/avereth-engine/tools/st_live/live/campaign_trace.mjs';
const q=(a,p)=>{if(!a.length)return null;const b=[...a].sort((x,y)=>x-y);return b[Math.min(b.length-1,Math.floor(p*b.length))];};
const all={}, waits={text:[],hud:[],local:[]}, out={};
for (const f of process.argv.slice(2)) {
  const r=read(f), name=f.split('/').pop().replace('.gz',''); const roles={};
  for (const s of r.steps) {
    const non=s.calls.filter(c=>c.role!=='player'), play=s.calls.filter(c=>c.role==='player');
    for (const c of s.calls) { const x=(roles[c.role]??={calls:0,input:0,output:0,usd:0,ms:[],finish:{},empty:0});
      const R=c.response; x.calls++; x.input+=R.input||0; x.output+=R.output||0; x.usd+=R.usd||0; x.ms.push(R.ms||0);
      x.finish[R.finish]=(x.finish[R.finish]||0)+1; if(!String(R.text||'').trim()) x.empty++; }
    if (s.inputs.length) { const w=s.ms-play.reduce((a,c)=>a+(c.response.ms||0),0);
      const k=s.action.kind==='text'?'text':non.length?'hud':'local'; waits[k].push(w); }
  }
  out[name]=Object.fromEntries(Object.entries(roles).map(([k,x])=>[k,{calls:x.calls,inTok:x.input,outTok:x.output,usd:+x.usd.toFixed(5),msMed:q(x.ms,.5),msP90:q(x.ms,.9),finish:x.finish,empty:x.empty}]));
  for (const [k,x] of Object.entries(roles)) { const a=(all[k]??={calls:0,inTok:0,outTok:0,usd:0,ms:[],empty:0,length:0}); a.calls+=x.calls;a.inTok+=x.input;a.outTok+=x.output;a.usd+=x.usd;a.ms.push(...x.ms);a.empty+=x.empty;a.length+=x.finish.length||0; }
}
const total=Object.fromEntries(Object.entries(all).map(([k,a])=>[k,{calls:a.calls,inTok:a.inTok,outTok:a.outTok,usd:+a.usd.toFixed(4),msMed:q(a.ms,.5),msP90:q(a.ms,.9),empty:a.empty,length:a.length}]));
const w=Object.fromEntries(Object.entries(waits).map(([k,a])=>[k,{n:a.length,med:q(a,.5),p90:q(a,.9)}]));
console.log(JSON.stringify({perCampaign:out,total,engineWaitMsPerInput:w},null,1));
