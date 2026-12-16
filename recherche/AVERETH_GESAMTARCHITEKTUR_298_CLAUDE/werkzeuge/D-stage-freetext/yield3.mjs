import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
const E='/home/user/a0/avereth-engine';
const { rec } = await import(E+'/src/host.js');
const read=(f)=>{let b=fs.readFileSync(f);if(f.endsWith('.gz'))b=gunzipSync(b);const t=b.toString();
  if(f.includes('.jsonl'))return t.trim().split('\n').map(l=>JSON.parse(l)).filter(x=>x.mes!==undefined);
  const j=JSON.parse(t);return Array.isArray(j)?j:j.chat;};
const files=['user20_270.json.gz','user21_276_full.jsonl.gz','user22_277.jsonl.gz','user24_originals.json.gz','user26_286_originals.json.gz','user28_287_trade.json.gz','user29_287.json.gz','user30_288.json.gz'];
const NOISE=new Set(['delta.rejected','extract.applied','outcome.recorded']);
const agg={};const rejWhy={};
for(const f of files){const chat=read(E+'/tests/v4/fixtures/'+f);
  for(let i=0;i<chat.length;i++){const u=chat[i];if(!u.is_user||u.avereth_inactive)continue;const ur=rec(u);if(!ur)continue;
    const ai=u.extra?.avereth_action_input; if(!ai||!['attack','phase','move','flee'].includes(ai.selection?.kind))continue;
    const r=chat[i+1]; const rr=r&&!r.is_user&&!r.is_system?rec(r):null; if(!rr?.text_hash)continue;
    const ended=(ur.events||[]).some(e=>e.t==='encounter.ended');
    const k=ended?'combat_end':'combat_mid';
    const ev=rr.events||[];const useful=ev.filter(e=>!NOISE.has(e.t));
    const a=agg[k]??={turns:0,zero:0,types:{}};a.turns++;if(!useful.length)a.zero++;for(const e of useful)a.types[e.t]=(a.types[e.t]||0)+1;
    for(const e of ev.filter(e=>e.t==='delta.rejected')){const w=e.d?.rule||e.d?.reason||e.d?.why||'?';rejWhy[w]=(rejWhy[w]||0)+1;}
  }}
console.log(JSON.stringify(agg,null,0));console.log(JSON.stringify(rejWhy));
