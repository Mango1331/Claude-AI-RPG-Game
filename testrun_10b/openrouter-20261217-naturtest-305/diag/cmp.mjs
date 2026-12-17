import fs from 'node:fs';
import {read} from '/home/user/a0/avereth-engine/tools/st_live/live/campaign_trace.mjs';
const files={old:'/home/user/Claude-AI-RPG-Game/testrun_10b/openrouter-20261216-ui-naturtest/kampagnen/ivo.gz'};
for (const f of fs.readdirSync('/home/user/run305/technisch/vorlauf4').filter(f=>f.endsWith('.gz'))) files['v4-'+f]='/home/user/run305/technisch/vorlauf4/'+f;
const out={};
for (const [k,f] of Object.entries(files)) {
  const r=read(f); const sys=new Map(); const rows=[];
  for (const s of r.steps) for (const c of s.calls) {
    const p={...c.request}; delete p.messages;
    const m=c.request.messages;
    rows.push({role:c.role,params:JSON.stringify(p),sysLen:m[0].content.length,userLen:m.slice(1).reduce((a,x)=>a+x.content.length,0),nmsg:m.length,
      finish:c.response.finish,out:c.response.output,inp:c.response.input,served:c.response.servedBy,model:c.response.model});
    if (c.role==='extract') sys.set(m[0].content,(sys.get(m[0].content)||0)+1);
  }
  out[k]={rows,extractSystems:[...sys.keys()]};
}
const st=a=>{a=[...a].sort((x,y)=>x-y);return a.length?{n:a.length,med:a[a.length>>1],max:a.at(-1)}:null};
for (const [k,v] of Object.entries(out)) {
  console.log('==',k);
  for (const role of ['extract','narrator','plan']) {
    const r=v.rows.filter(x=>x.role===role); if(!r.length) continue;
    console.log(role,'params',[...new Set(r.map(x=>x.params))].join(' | '),'served',[...new Set(r.map(x=>x.served))],'model',[...new Set(r.map(x=>x.model))]);
    console.log('  sysLen',st(r.map(x=>x.sysLen)),'userLen',st(r.map(x=>x.userLen)),'inputTok',st(r.map(x=>x.inp)),'out',st(r.map(x=>x.out)),'length',r.filter(x=>x.finish==='length').length,'msgs',[...new Set(r.map(x=>x.nmsg))]);
  }
}
fs.writeFileSync('/home/user/run305/diag/extract_system_old.txt',out.old.extractSystems[0]);
fs.writeFileSync('/home/user/run305/diag/extract_system_305.txt',out['v4-ivo-a.gz'].extractSystems[0]);
console.log('distinct extract systems old',out.old.extractSystems.length,'305',out['v4-ivo-a.gz'].extractSystems.length);
