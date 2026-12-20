import fs from 'node:fs';
import assert from 'node:assert/strict';
import path from 'node:path';
import {project,fold,read,compare} from '/workspace/continuation/avereth-engine/tools/st_live/live/campaign_trace.mjs';
import {hash} from '/workspace/continuation/avereth-engine/tools/st_live/live/campaign_calls.mjs';
import {foldChat} from '/workspace/continuation/avereth-engine/src/host.js';
import {loadContentPack} from '/workspace/continuation/avereth-engine/src/content.js';
import {validateState} from '/workspace/continuation/avereth-engine/src/validate.js';
const [name,old,next]=process.argv.slice(2);
const file=name+'/'+old+'.jsonl.gz', rawFile=path.resolve(file+'.raw.jsonl');
const {head,steps}=read(file);
const raw=fs.readFileSync(rawFile,'utf8').trim().split('\n').slice(1).map(l=>JSON.parse(l));
const final=project(raw),content=await loadContentPack(async f=>JSON.parse(fs.readFileSync('/workspace/continuation/avereth-engine/content/'+f)));
let chat=[...head.opening],usd=0;
for(const s of steps){
 chat.splice(s.patch.from,Infinity,...s.patch.tail);
 compare('revision',hash(chat),s.revision);
 for(const c of s.calls)usd+=c.response.usd;
}
const tail=raw.slice(chat.length);
compare('prefix',chat,final.slice(0,chat.length));
for(let i=1;i<=raw.length;i++){
 const f=foldChat(raw,i);
 assert.deepEqual([...f.errors,...f.failures,...validateState(f.state,content)],[])
}
let unpaidReserve=0;
if(fs.existsSync(file+'.pending')){
 const p=JSON.parse(fs.readFileSync(file+'.pending'));
 assert.ok(p.pending && p.pending.reserved.usdPerCall===.034 && p.totals.usd>=usd);
 usd=p.totals.usd;unpaidReserve=.034;
}
const cfg=JSON.parse(fs.readFileSync(name+'/'+old+'.json'));
assert.ok(cfg.maxUsd<=.66 && cfg.localPlayer && name===head.campaign.person.split('-')[0]);
const maxUsd=Math.floor((cfg.maxUsd-usd-unpaidReserve)*1e6)/1e6;
const maxInputs=180-raw.filter(m=>m.is_user).length;
const newcfg={...cfg,approved:false,rawFile,rawHash:hash(final),rawFold:fold(raw),maxUsd,maxInputs,steps:cfg.steps-steps.length-(tail.length?1:0)};
delete newcfg.prefix;
fs.writeFileSync(name+'/'+next+'.pre.json',JSON.stringify(newcfg,null,2),{flag:'wx'});
console.log(JSON.stringify({name,old,next,usd,unpaidReserve,maxUsd,maxInputs,previous:chat.length,raw:raw.length,rawFold:fold(raw),tail:tail.map(m=>[m.is_user,m.mes.slice(0,140)])}));
