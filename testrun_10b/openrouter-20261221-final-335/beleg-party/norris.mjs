import {resolve} from 'node:path';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import assert from 'node:assert/strict';
const load=p=>import(resolve(p));
const {foldChat}=await load('src/host.js');
const {loadProductContent}=await load('tests/helpers.js');
const {applyEvent}=await load('src/state.js');
const {applyWorld,assertOwnership}=await load('src/v4/world.js');
const {ownershipViolation}=await load('src/v4/ownership.js');
const {validateState}=await load('src/validate.js');
const chat=gunzipSync(readFileSync('/workspace/explorer/testrun_10b/openrouter-20261220-world-explorer-334/kampagnen/Mara/b.chat.jsonl.gz')).toString().trim().split('\n').slice(1).map(l=>JSON.parse(l));
const s=foldChat(chat.slice(0,236)).state;
const c=await loadProductContent(),m=chat[236],who='npc.norris';
const raw=m.extra.avereth.extraction.raw;
console.log(JSON.stringify({msg:236,at:s.scene.at,present:s.scene.present,gos:s.last.outcome.auth.gos,expected:raw.expected,place:raw.deltas[0]}));
const clone=x=>JSON.parse(JSON.stringify(x));
const replay=(strict=true,deltas=raw.deltas,expected=raw.expected)=>{
 assertOwnership(strict);
 const r=applyWorld(s,c,{expected,deltas},{msg:236,prose:m.mes});
 const after=clone(s);
 for (const e of clone(r.events))applyEvent(after,e);
 assert.deepEqual(after,clone(r.state));
 const beforeIssues=validateState(s,c);
 assert.deepEqual(validateState(after,c),beforeIssues);
 console.log(JSON.stringify({strict,initialIssues:beforeIssues.length,refoldOK:true,entered:r.events.filter(e=>e.t==='scene.entered'),at:after.scene.at,present:after.scene.present,snaps:r.snaps}));
 return r;
};
const observed=replay(false);
const result=replay(true);
assert.deepEqual(result.events,observed.events);
assert.equal(result.events.filter(e=>e.t==='scene.entered'&&e.d.id===who).length,1);
const [place]=raw.deltas;
const noMeeting=replay(true,[place],{});
assert.ok(!noMeeting.state.scene.present.includes(who));
assert.match(ownershipViolation({kind:'delta',type:'place.reported'}, {t:'scene.entered',d:{id:who}},s),/place.reported wrote scene/);
console.log('Strict and non-strict events identical. Location alone admits no one. Unauthorized scene write still rejected.');
let examined=0;
const failed=[];
for(const [msg,m] of chat.entries()) {
 const raw=m.extra?.avereth?.extraction?.raw;
 if(!raw?.deltas)continue;
 examined++;
 try{
   const pre=foldChat(chat.slice(0,msg)).state;
   const r=applyWorld(pre,c,raw,{msg,prose:m.mes});
   const after=clone(pre);
   for(const e of clone(r.events))applyEvent(after,e);
   assert.deepEqual(after,clone(r.state));
 }catch(e){failed.push([msg,e.message.slice(0,200)]);}
}
console.log(JSON.stringify({Mara:'independent archived pre-turn states',examined,failed}));
assert.deepEqual(failed,[]);
