import fs from 'node:fs';
import {gunzipSync} from 'node:zlib';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
const root=path.resolve(process.env.ENGINE||'/workspace/game/avereth-engine');
const get=p=>import(pathToFileURL(path.join(root,'tools/st_live/live',p)));
const {read,project,compare,fold}=await get('campaign_trace.mjs');
const {engine}=await get('campaign_engine.mjs');
let [file,raw,out]=process.argv.slice(2);
let {head,steps}=read(file),chat=[...head.opening],buf=fs.readFileSync(raw);
let disk=(raw.endsWith('.gz')?gunzipSync(buf):buf).toString().trim().split('\n').slice(1).map(l=>JSON.parse(l));
const results=[];
for(let [n,s] of steps.entries()){
 if (s.inputs.length){
  const before=disk.slice(0,s.patch.from);
  const rec={S:n+1,M:s.inputs,from:s.patch.from};
  try{
   compare('prefix',chat,project(before));
   compare('state',fold(chat),fold(before));
   rec.pre=true;
   const step={...s,patch:{from:s.patch.from,tail:disk.slice(s.patch.from,s.patch.from+s.patch.tail.length)}};
   compare('step projection',s.patch.tail,project(step.patch.tail));
   const replay=await engine({head:{...head,opening:before},steps:[s]});
   rec.inputs=replay.inputs;rec.replies=replay.replies;rec.ok=true;
  }catch(e){rec.issue=e.message;}
  results.push(rec);
 }
 chat.splice(s.patch.from,Infinity,...s.patch.tail);
}
fs.writeFileSync(out,JSON.stringify(results,null,1));
console.log(out,results.length,results.filter(x=>x.ok).length,results.filter(x=>!x.ok).slice(0,2));
