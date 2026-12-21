import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';
const src = (file) => import(pathToFileURL(resolve('src', file + '.js')).href);
const {loadContentPack}=await src('content');
const {prepareGenerationAsync}=await src('v4/runtime');
const {rec,foldChat}=await src('host');
const {validateState}=await src('validate');
const git = (...args) => execFileSync('git',args,{encoding:'utf8'}).trim();
const content=await loadContentPack(async name=>JSON.parse(readFileSync(resolve('content',name),'utf8')));
const rows=gunzipSync(readFileSync(resolve(process.argv[2],'auswertung/Linn/chat.original.jsonl.gz'))).toString('utf8').trim().split(/\r?\n/).map(s=>JSON.parse(s)).slice(1,131);
const raw=rec(rows[129]).plan.raw[0];
const original=JSON.parse(raw).commands[0];
const state=chat=>{
 const f=foldChat(chat);assert.deepEqual(f.errors||[],[]);assert.deepEqual(validateState(f.state,content),[]);return f.state;
};
const brief=s=>({hp:s.entities.pc.sheet.hp,feature:s.features['feat.2'].status,turn:s.turn});
console.log(JSON.stringify({commit:git('rev-parse','HEAD'),status:git('status','--short'),original,before:brief(state(rows.slice(0,-1))),archived:brief(state(rows))}));
const cross={...original,quote:'I cross the sunken flags on the line.',approach:'on the line',crossing:'cross the sunken flags'};
for(const [mode,c] of Object.entries({original,limit:{...original,aim:'approach'},cross})){
 const chat=structuredClone(rows); chat[129].extra={};chat[129].is_system=false;chat[129].mes=c.quote;
 const calls=[];const llm=async q=>{calls.push(q.purpose);return mode==='original'?raw:JSON.stringify({commands:[c]})};
 const result=await prepareGenerationAsync(chat,content,{llm});
 const s=state(chat);assert.deepEqual(JSON.parse(JSON.stringify(s)),JSON.parse(JSON.stringify(state(JSON.parse(JSON.stringify(chat))))));
 const r=rec(chat[129]);
 console.log(JSON.stringify({mode,calls,action:result.action,status:brief(s),check:r.events.find(e=>e.t==='check.recorded')?.d,events:r.events.map(e=>e.t),error:r.plan?.error,reload:true}));
}
