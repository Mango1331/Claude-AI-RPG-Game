import fs from 'node:fs';
import assert from 'node:assert/strict';
import path from 'node:path';
import {project,fold,read,compare} from '/workspace/dx/live/avereth-engine/tools/st_live/live/campaign_trace.mjs';
import {hash} from '/workspace/dx/live/avereth-engine/tools/st_live/live/campaign_calls.mjs';
const [name,next]=process.argv.slice(2);
const file=name+'/tape.jsonl.gz',rawFile=path.resolve(file+'.raw.jsonl');
const {head,steps,end}=read(file);
const raw=fs.readFileSync(rawFile,'utf8').trim().split('\n').slice(1).map(l=>JSON.parse(l));
const final=project(raw);
let chat=[...head.opening],usd=0;
for(const s of steps){
 chat.splice(s.patch.from,Infinity,...s.patch.tail);
 compare('revision',hash(chat),s.revision);
 for(const c of s.calls)usd+=c.response.usd;
}
compare('prefix',chat,final);
const cfg=JSON.parse(fs.readFileSync(name+'/config.json'));
assert.ok(!end && fs.existsSync(name+'/done') && !fs.existsSync(file+'.pending') && cfg.maxUsd<=.45 && cfg.localPlayer && !cfg.approved);
const receipts=fs.readFileSync(rawFile+'.receipts','utf8').trim().split('\n').map(l=>JSON.parse(l));
assert.ok(Math.abs(usd-receipts.reduce((s,x)=>s+x.response.usd,0))<1e-8);
const maxUsd=Math.floor((cfg.maxUsd-usd)*1000)/1000;
const maxInputs=cfg.maxInputs-steps.flatMap(s=>s.inputs).length;
const newcfg={...cfg,approved:false,rawFile,rawHash:hash(final),rawFold:fold(raw),maxUsd,maxInputs,steps:cfg.steps-steps.length};
fs.mkdirSync(next);
fs.writeFileSync(next+'/config.json',JSON.stringify(newcfg,null,2),{flag:'wx'});
for(const f of ["sandbox","port","runner"])fs.copyFileSync(name+'/'+f,next+'/'+f);
console.log(JSON.stringify({name,next,usd,maxUsd,maxInputs,previous:chat.length,raw:raw.length,rawFold:fold(raw)}));
