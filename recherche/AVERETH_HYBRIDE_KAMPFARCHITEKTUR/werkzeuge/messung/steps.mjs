const {read}=await import('/home/user/a0/avereth-engine/tools/st_live/live/campaign_trace.mjs');
for(const f of process.argv.slice(2)){
 const r=read(f); let chatLen=r.head.opening.length; let maxIdx=chatLen-1;
 let callsNoInput=0, multiInputCalls=0, rewrites=0; const odd=[];
 for(const [k,s] of r.steps.entries()){
   const paid=s.calls.filter(c=>c.role!=='player');
   if(paid.length && !s.inputs.length){callsNoInput++; odd.push(['noinput',k+1,s.patch.from,s.patch.tail.length,paid.map(c=>c.role).join('+'),s.action.kind,s.action.label]);}
   if(paid.length && s.inputs.length>1){multiInputCalls++; odd.push(['multi',k+1,s.inputs.join(','),paid.map(c=>c.role).join('+')]);}
   if(s.patch.from<chatLen && s.patch.tail.length){ // rewrite of existing messages
     const firstNewUser = s.inputs[0];
     if(s.patch.from < chatLen) {rewrites++; if(rewrites<6) odd.push(['rewrite',k+1,'from',s.patch.from,'len',chatLen,'tail',s.patch.tail.length, s.inputs.join(','), paid.map(c=>c.role).join('+'), s.action.kind, (s.action.label||'').slice(0,40)]);}
   }
   chatLen=s.patch.from+s.patch.tail.length;
 }
 console.log(f.split('/').pop(), {callsNoInput,multiInputCalls,rewrites}); for(const o of odd.slice(0,15)) console.log('  ',JSON.stringify(o));
}
