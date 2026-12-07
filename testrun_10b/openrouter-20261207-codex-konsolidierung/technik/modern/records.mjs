import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';
const [base,exp,original,candidate,out]=process.argv.slice(2);
const source=join(base,'tests/replay/modern');
const gz=n=>JSON.parse(gunzipSync(fs.readFileSync(join(source,n+'.json.gz'))));
const data=gz('messages'), arms=Object.keys(JSON.parse(fs.readFileSync(join(source,'sources.json'))));
const paths=[original,candidate];
const rows=paths.map(path=>new Map(fs.readFileSync(path,'utf8').trim().split('\n').map(l=>{const r=JSON.parse(l);return [r.id,r];})));
const ids=[...rows[0]].filter(([k,a])=>JSON.stringify(a.entry)!==JSON.stringify(rows[1].get(k).entry)).map(a=>a[0]);
const hosts=await Promise.all([base,exp].map(dir=>import(pathToFileURL(join(dir,'src/host.js')))));
function diff(a,b,p=''){
 if(JSON.stringify(a)===JSON.stringify(b))return [];
 if(a==null || b==null || typeof a!=='object' || typeof b!=='object')return [[p,a??null,b??null]];
 if(Array.isArray(a)!==Array.isArray(b))return [[p,a,b]];
 const rows=[];
 for(const k of new Set([...Object.keys(a),...Object.keys(b)])) rows.push(...diff(a[k],b[k],p+'/'+k));
 return rows;
}
const results={};
for(const arm of arms){
 const run=gz(arm), chat=run.messages.map(k=>data[k]);
 for(const index of Object.keys(run.cases)){
  const i=Number(index),id=arm.split('20261127-')[1]+'#'+i;if(!ids.includes(id))continue;
  const states=hosts.map((host,k)=>{
   const copy=structuredClone(chat.slice(0,i+1)),msg=copy.at(-1),r=rows[k].get(id);
   if(msg.is_user && msg.extra.avereth.command)msg.is_system=false;
   msg.extra.avereth={events:r.events};
   const {state,errors}=host.foldChat(copy);
   assert.deepEqual(errors,[]);
   assert.equal(createHash('sha256').update(JSON.stringify(state)).digest('hex'),r.entry.world,id);
   return state;
  });
  const a=rows[0].get(id),b=rows[1].get(id);
  results[id]={player:chat[msgIndex(chat,i)].mes,reply:chat[i].is_user?null:chat[i].mes,
    fields:Object.keys(a.entry).filter(k=>JSON.stringify(a.entry[k])!==JSON.stringify(b.entry[k])),state:diff(...states),output:diff(a.output,b.output),before:a.entry,after:b.entry,priorHash:createHash('sha256').update(JSON.stringify(hosts[0].foldChat(chat,i).state)).digest('hex')};
 }
}
function msgIndex(chat,i){while(i>0 && !chat[i].is_user)i--;return i;}
fs.writeFileSync(out,JSON.stringify(results,null,1)+'\n');
console.log('world diffs independently replayed and hash checked:',Object.keys(results).length);

