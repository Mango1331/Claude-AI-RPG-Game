// Prototype: before-states for all compacted replies in one ascending pass (continued folds), compared to per-row before().
import fs from 'node:fs'; import { gunzipSync } from 'node:zlib';
const E='/home/user/a0/avereth-engine';
const host = await import(E+'/src/host.js');
const { createProjection } = await import(E+'/src/ui/projection.js');
const { persistView } = await import(E+'/src/v4/persist_view.js');
const read=(f)=>{let b=gunzipSync(fs.readFileSync(f));const j=JSON.parse(b.toString());return Array.isArray(j)?j:j.chat;};
const med=a=>{a=[...a].sort((x,y)=>x-y);return a[Math.floor(a.length/2)];};
for (const f of ['user30_288.json.gz','user29_287.json.gz']) {
 const orig=read(E+'/tests/v4/fixtures/'+f);
 const chat=structuredClone([orig[0],...persistView(orig.slice(1))]);
 const ids=chat.map((m,i)=>i).filter(i=>host.rec(chat[i])?.reply_view && !host.rec(chat[i]).panel && !host.rec(chat[i]).hud);
 const a=[],b=[];let same=true;
 for(let k=0;k<5;k++){
  const p=createProjection();p.current(chat);
  let t=performance.now();const per=ids.map(id=>[p.before(chat,id).state,p.before(chat,id+1).state]);a.push(performance.now()-t);
  t=performance.now();const asc=[];let at={state:host.foldChat(chat,0).state,index:0};
  for(const id of ids){const pre=host.foldChat(chat,id,at);const post=host.foldChat(chat,id+1,{state:pre.state,index:id});asc.push([pre.state,post.state]);at={state:post.state,index:id+1};}
  b.push(performance.now()-t);
  if(k===0)same=per.every((x,i)=>JSON.stringify(x[0])===JSON.stringify(asc[i][0])&&JSON.stringify(x[1])===JSON.stringify(asc[i][1]));
 }
 console.log(JSON.stringify({f,replies:ids.length,per_row_before_ms:+med(a).toFixed(1),ascending_pass_ms:+med(b).toFixed(1),identical_states:same}));
}
