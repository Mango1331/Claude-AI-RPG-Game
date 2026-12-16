import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
const E='/home/user/a0/avereth-engine';
const { rec } = await import(E+'/src/host.js');
const read=(f)=>{let b=fs.readFileSync(f);if(f.endsWith('.gz'))b=gunzipSync(b);const t=b.toString();
  if(f.includes('.jsonl'))return t.trim().split('\n').map(l=>JSON.parse(l)).filter(x=>x.mes!==undefined);
  const j=JSON.parse(t);return Array.isArray(j)?j:j.chat;};
const files=fs.readdirSync(E+"/tests/v4/fixtures").filter(f=>/^user(2[0-9]|30)/.test(f)&&/\.(json|jsonl)(\.gz)?$/.test(f));
const agg={};
const add=(k,ev,calls,ms,rej)=>{const a=agg[k]??={turns:0,withEvents:0,events:{},calls:0,ms:[],rejected:0};a.turns++;if(ev.length)a.withEvents++;for(const e of ev)a.events[e.t]=(a.events[e.t]||0)+1;a.calls+=calls;if(ms)a.ms.push(ms);a.rejected+=rej;};
const seen=new Set();
for(const f of files){const chat=read(E+"/tests/v4/fixtures/"+f);if(!Array.isArray(chat)){console.error("skip",f);continue;}
  for(let i=0;i<chat.length;i++){const u=chat[i];if(!u.is_user)continue;
    const key=u.mes+'|'+JSON.stringify(rec(u)?.events?.length);
    const ur=rec(u);if(!ur)continue;
    const ai=u.extra?.avereth_action_input;
    let kind;
    if(/^\s*#/.test(u.mes))kind='hash:'+u.mes.trim().split(/\s+/)[0];
    else if(ai)kind='hud:'+ai.mode+':'+(ai.selection?.kind||'?')+(ai.guildRoutine?':guildRoutine':'')+(ai.tradeRoutine?':tradeRoutine':'');
    else kind='free';
    const planner=(ur.plan?.llm||[]).length;
    // find reply
    const r=chat[i+1]; const rr=r&&!r.is_user?rec(r):null;
    const narrated=!!(rr && rr.text_hash && !r.extra?.avereth_panel && !r.is_system);
    const xev=narrated?(rr.events||[]).filter(e=>!['extract.applied','outcome.recorded'].includes(e.t)):[];
    const xcalls=narrated?(rr.extraction?.calls?.length ?? rr.extraction?.llm?.length ?? (rr.extraction?1:0)):0;
    const rej=narrated?(rr.rejected?.length||0):0;
    add(kind+(narrated?' [N+X]':' [lokal]')+(planner?' [P]':''),xev,xcalls,rr?.extraction?.ms,rej);
  }}
const out=Object.entries(agg).sort((a,b)=>b[1].turns-a[1].turns).map(([k,a])=>({k,turns:a.turns,replyWithEvents:a.withEvents,rejected:a.rejected,topEvents:Object.entries(a.events).sort((x,y)=>y[1]-x[1]).slice(0,6).map(([t,n])=>t+':'+n).join(', ')}));
for(const o of out)console.log(JSON.stringify(o));
