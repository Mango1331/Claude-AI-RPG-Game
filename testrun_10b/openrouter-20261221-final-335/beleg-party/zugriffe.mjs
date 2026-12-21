import {execFileSync} from 'node:child_process';
import {resolve,dirname} from 'node:path';
import {pathToFileURL} from 'node:url';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import assert from 'node:assert/strict';
const load=p=>import(resolve(p));
const {foldChat}=await load('src/host.js');
const {loadProductContent}=await load('tests/helpers.js');
const {peopleOf}=await load('src/v4/catalog.js');
const src=(file,dependencies={})=>{
 const text=execFileSync('git',['show','1e330921:avereth-engine/'+file],{encoding:'utf8'})
   .replace(/from (['"])(\.[^'"]+)\1/g,(m,q,p)=>'from "'+(dependencies[p]||pathToFileURL(resolve(dirname(file),p)).href)+'"');
 return 'data:text/javascript;base64,'+Buffer.from(text).toString('base64');
};
const original=await import(src('src/v4/catalog.js',{'../knowledge.js':src('src/knowledge.js')}));
const c=await loadProductContent();
const chat=gunzipSync(readFileSync('tests/v4/fixtures/user22_277.jsonl.gz')).toString().trim().split('\n').slice(1).map(l=>JSON.parse(l));
for(const n of [1,8,24]) {
 const s=foldChat(chat,44).state,at=s.scene.at;
 for(let i=0;i<n;i++) {
   const id='npc.probe.'+i;
   s.entities[id]={id,kind:'npc',status:'alive',at,name:'Anna '+i};
   if(i%4===0)for(const j of [3,0,1,2]) {
     const key='t.'+i+'.'+j;
     s.threads[key]={id:key,kind:'promise',who:['pc',id],text:'Tomorrow '+j,status:'open',updated:{turn:j===0?2:j}};
   }
 }
 const count=240;
 const memories=Array.from({length:count},(_,i)=>({id:'m.'+i,kind:'narrated',turn:i,minute:i,who:['pc','npc.probe.'+(i%n)],witnesses:['pc'],importance:6,text:'A promise '+i}));
 let reads=0;
 s.memories=new Proxy(memories,{get(t,k,r){ if(typeof k==='string' && /^\d+$/.test(k))reads++; return Reflect.get(t,k,r); }});
 const old=original.peopleOf(s,c,at),prev=reads;
 reads=0;
 const current=peopleOf(s,c,at);
 assert.ok(current.length);
 assert.deepEqual(current,old);
 assert.equal(reads,count);
 console.log(JSON.stringify({n,count,cards:current.length,sameResult:true,readsBefore:prev,readsAfter:reads}));
}
