// Aggregate recorded model-call telemetry and engine perf from personal chats (no model calls)
import fs from 'node:fs';
const files=process.argv.slice(2);
const med=a=>{if(!a.length)return null;const s=[...a].sort((x,y)=>x-y);return s[Math.floor(s.length/2)];};
const p90=a=>{if(!a.length)return null;const s=[...a].sort((x,y)=>x-y);return s[Math.min(s.length-1,Math.floor(s.length*0.9))];};
const sum=a=>a.reduce((x,y)=>x+y,0);
const all={roles:{},turns:[],perf:[],repairs:{},msgs:0};
for(const f of files){
  const L=fs.readFileSync(f,'utf8').split('\n').filter(Boolean).map(JSON.parse); const chat=L.slice(1);
  let cur=null;
  const push=(role,x)=>{(all.roles[role]??={ms:[],prompt:[],completion:[],cached:[],n:0,err:0}); const R=all.roles[role]; R.n++; if(x.error)R.err++; if(Number.isFinite(x.ms))R.ms.push(x.ms); if(Number.isFinite(x.prompt))R.prompt.push(x.prompt); if(Number.isFinite(x.completion))R.completion.push(x.completion); if(Number.isFinite(x.cached))R.cached.push(x.cached);};
  for(let i=0;i<chat.length;i++){
    const m=chat[i]; const r=m.extra?.avereth; if(!r) continue;
    if(m.is_user){
      cur={file:f,i,calls:[],kind:r.action_input?'hud':(r.plan?'free':(r.command?'command':'other'))}; all.turns.push(cur);
      if(r.perf) all.perf.push({...r.perf,file:f,i});
      for(const key of ['plan','interp','board','forge','party_call']){ const x=r[key]; if(x?.llm) for(const c of x.llm){push(c.purpose||key,c);cur.calls.push(c.purpose||key);} }
      for(const x of r.party_calls||[]) for(const c of x.llm||[]){push(c.purpose||'party',c);cur.calls.push(c.purpose||'party');}
    } else {
      if(r.narration && Number.isFinite(r.narration.ms)){ push('narrator',{ms:r.narration.ms}); cur?.calls.push('narrator'); }
      if(r.extraction?.llm) for(const c of r.extraction.llm){push(c.purpose,c); cur?.calls.push(c.purpose);}
      if(r.forge?.llm) for(const c of r.forge.llm){push(c.purpose||'forge',c); cur?.calls.push(c.purpose||'forge');}
    }
  }
}
const roles=Object.fromEntries(Object.entries(all.roles).map(([k,R])=>[k,{n:R.n,errors:R.err,ms_med:med(R.ms),ms_p90:p90(R.ms),prompt_med:med(R.prompt),prompt_max:R.prompt.length?Math.max(...R.prompt):null,completion_med:med(R.completion),completion_p90:p90(R.completion),cached_sum:sum(R.cached),ms_sum:sum(R.ms)}]));
const dist={}; const kinds={};
for(const t of all.turns){ const n=t.calls.length; dist[n]=(dist[n]||0)+1; (kinds[t.kind]??=[]).push(n); }
const perfE=all.perf.map(p=>p.engine_ms), perfF=all.perf.map(p=>p.folds), perfFm=all.perf.map(p=>p.fold_ms), waits=all.perf.filter(p=>p.wait_ms).map(p=>p.wait_ms);
console.log(JSON.stringify({files:files.length,turns:all.turns.length,calls_per_turn_dist:dist,
 calls_by_kind:Object.fromEntries(Object.entries(kinds).map(([k,a])=>[k,{turns:a.length,mean:+(sum(a)/a.length).toFixed(2)}])),
 roles,perf:{n:all.perf.length,engine_ms_med:med(perfE),engine_ms_p90:p90(perfE),engine_ms_max:Math.max(...perfE),folds_med:med(perfF),folds_max:Math.max(...perfF),fold_ms_med:med(perfFm),fold_ms_max:Math.max(...perfFm),wait_n:waits.length,wait_ms_med:med(waits),wait_ms_max:waits.length?Math.max(...waits):null},
 top_engine:all.perf.sort((a,b)=>b.engine_ms-a.engine_ms).slice(0,6)},null,1));
