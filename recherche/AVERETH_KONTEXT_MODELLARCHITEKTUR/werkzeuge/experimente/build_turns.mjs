import {read} from '../ana/rec.mjs'; import fs from 'node:fs'; import zlib from 'node:zlib';
const R='/home/user/Claude-AI-RPG-Game/testrun_10b/openrouter-20261216-ui-naturtest/kampagnen/';
const turns=[]; const types={};
for (const k of ['ivo','linn','mara','pilot']) {
  const {steps}=read(R+k+'.gz');
  const rows=JSON.parse(zlib.gunzipSync(fs.readFileSync(`cap/${k}/rows.json.gz`)));
  const ctx=new Map(rows.filter(r=>r.kind==='ctx').map(r=>[r.step,r]));
  steps.forEach((s,idx)=>{
    const by=Object.fromEntries((s.calls||[]).map(c=>[c.role,c]));
    if(!by.narrator) return;
    const c=ctx.get(s.id);
    const pick=c=>c&&{request:c.request,response:{text:c.response.text,ms:c.response.ms,tokens:c.response.tokens,usd:c.response.usd,finish:c.response.finish}};
    for (const l of (by.extract?.response.text||'').split('\n')) { try { const j=JSON.parse(l); types[j.type]=(types[j.type]||0)+1; } catch {} }
    turns.push({key:`${k}:${idx}`,k,idx,step:s.id,profile:c?.diag?.profile||null,chatI:c?.i??null,plan:pick(by.plan),narr:pick(by.narrator),extract:pick(by.extract)});
  });
}
fs.writeFileSync('exp/turns.json.gz',zlib.gzipSync(JSON.stringify(turns)));
console.log(turns.length, JSON.stringify(types));
const prof={}; for (const t of turns) prof[t.profile]=(prof[t.profile]||0)+1; console.log(prof);
console.log(JSON.stringify(turns[5].narr.response.tokens), Object.keys(turns[5].narr.request));
