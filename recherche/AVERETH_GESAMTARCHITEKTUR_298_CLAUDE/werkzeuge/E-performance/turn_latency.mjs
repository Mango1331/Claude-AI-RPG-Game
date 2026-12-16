// Per player turn: sequential model time by role (recorded ms) and engine_ms (recorded perf). Board calls reported separately (removed in .296).
import fs from 'node:fs';
const files=process.argv.slice(2);
const turns=[];
for(const f of files){
  const chat=fs.readFileSync(f,'utf8').split('\n').filter(Boolean).slice(1).map(JSON.parse);
  let cur=null;
  for(const m of chat){ const r=m.extra?.avereth; if(!r) continue;
    if(m.is_user){ cur={f,kind:r.action_input?'hud':r.plan?'free':r.command?'command':'other',plan:0,board:0,narr:0,extract:0,forge:0,party:0,repair:0,engine:r.perf?.engine_ms??null,calls:0}; turns.push(cur);
      for(const c of r.plan?.llm||[]){cur.plan+=c.ms||0;cur.calls++; if(/repair|recovery/.test(c.purpose))cur.repair++;}
      for(const c of r.board?.llm||[]){cur.board+=c.ms||0;cur.calls++;}
      for(const c of [...(r.forge?.llm||[]),...(r.party_call?.llm||[])]){cur.forge+=c.ms||0;cur.calls++;}
    } else if(cur){
      if(Number.isFinite(r.narration?.ms)){cur.narr+=r.narration.ms;cur.calls++;}
      for(const c of r.extraction?.llm||[]){cur.extract+=c.ms||0;cur.calls++; if(/repair|recovery|emergency/.test(c.purpose))cur.repair++;}
    }
  }
}
const T=turns.filter(t=>t.narr>0);
const q=(a,p)=>{const s=[...a].sort((x,y)=>x-y);return s[Math.min(s.length-1,Math.floor(s.length*p))];};
const tot=t=>t.plan+t.narr+t.extract+t.forge;
for(const k of ['all','free','hud']){
  const R=k==='all'?T:T.filter(t=>t.kind===k); if(!R.length) continue;
  const S=R.map(tot);
  const sum=x=>R.reduce((n,t)=>n+t[x],0), all=R.reduce((n,t)=>n+tot(t),0);
  console.log(k,'turns',R.length,'model_s med',(q(S,.5)/1000).toFixed(1),'p90',(q(S,.9)/1000).toFixed(1),'max',(Math.max(...S)/1000).toFixed(1),
   '| share narr',(sum('narr')/all).toFixed(2),'extract',(sum('extract')/all).toFixed(2),'plan',(sum('plan')/all).toFixed(2),'forge/party',(sum('forge')/all).toFixed(3),
   '| engine_ms med',q(R.map(t=>t.engine??0),.5),'engine share',(R.reduce((n,t)=>n+(t.engine||0),0)/all*100).toFixed(3)+'%','| >60s',R.filter(t=>tot(t)>60000).length,'| board turns (excluded, removed .296)',R.filter(t=>t.board>0).length);
}
