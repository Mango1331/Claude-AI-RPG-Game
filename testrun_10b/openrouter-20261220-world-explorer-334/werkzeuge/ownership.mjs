// Compare the one failed check with the browser default in a separate Node process.
// This script never runs in SillyTavern. No application code or input is changed.
import {pathToFileURL} from 'node:url';
import path from 'node:path';
import fs from 'node:fs';
import {gunzipSync} from 'node:zlib';
const get=f=>import(pathToFileURL(path.resolve(process.env.ENGINE||'/workspace/continuation/avereth-engine',f)));
const {read,project,compare}=await get('tools/st_live/live/campaign_trace.mjs');
const {engine}=await get('tools/st_live/live/campaign_engine.mjs');
const {assertOwnership}=await get('src/v4/world.js');
const {head,steps}=read('kampagnen/Mara/b.jsonl.gz');
const disk=gunzipSync(fs.readFileSync('kampagnen/Mara/b.chat.jsonl.gz')).toString().trim().split('\n').slice(1).map(l=>JSON.parse(l));
const s=steps[191];
const before=disk.slice(0,s.patch.from);
let chat=[...head.opening];
for (const p of steps.slice(0,191)) chat.splice(p.patch.from,Infinity,...p.patch.tail);
compare('prefix',chat,project(before));
for(const flag of [true,false]){
 assertOwnership(flag);
 try{
  const result=await engine({head:{...head,opening:before},steps:[s]});
  compare('state',s.state,result.state);
  console.log({assertOwnership:flag,result});
 }catch(e){console.log({assertOwnership:flag,error:e.message})}
}
