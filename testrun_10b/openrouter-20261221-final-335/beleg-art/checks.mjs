import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {load,read,content} from './read.mjs';
import {pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
const {preview}=await load('ui/model/combat_view');
const {playerTurn}=await load('engine');
const {validateActionSelection}=await load('action_input');
const {combatResult}=await load('ui/stage/combat-timeline');
const {openingWarning}=await load('ui/model/area_aim');
const {knownHandle}=await load('ui/model/visibility');
const {rigType,rig}=await load('ui/stage/rig');
const {applyEvent}=await load('state');
const {validateState}=await load('validate');
const original=execFileSync('git',['show','1e330921:avereth-engine/src/ui/model/combat_view.js'],{encoding:'utf8'});
const parent=pathToFileURL(resolve('src/ui/model/combat_view.js'));
const url='data:text/javascript;base64,'+Buffer.from(original.replace(/from '(\.[^']+)'/g,(_,p)=>"from '"+new URL(p,parent)+"'")).toString('base64');
const {preview:prior}=await import(url);
const clone=globalThis.structuredClone;
function count(fn){
  let worlds=0,calls=0;
  try {
    globalThis.structuredClone=(o,...args)=>{if(o?.entities?.pc && o?.scene)worlds++;calls++;return clone(o,...args)};
    const value=fn();
    return {worlds,calls,value};
  }finally{globalThis.structuredClone=clone;}
}
const cases=[['WrenRR',55,33,/3 enemies/],['Pike',7,85,/^$/],['Cairn',29,96,/^$/],['IrisR',41,17,/twice/]];
for(const [run,m,hp,pattern] of cases){
 const {s}=read(run,m-1), {chat}=read(run,m), old=clone(s), input=chat.at(-1).extra.avereth_action_input;
 const baseline=count(()=>prior(s,input.base_revision,content,input)), now=count(()=>preview(s,input.base_revision,content,input));
 const {options:oldOptions,bands:oldBands,...x}=baseline.value,{options,bands,responders,...y}=now.value;
 assert.deepEqual(x,y);
 assert.deepEqual(s,old);
 const warning=openingWarning(now.value,id=>knownHandle(s,content,id));
 assert.match(warning,pattern);
 const v=validateActionSelection(input.selection,s,content);
 assert.ok(v.ok);
 const r=playerTurn(s,content,chat.at(-1).mes,{intent:v.mapped.intent,c:true,msg:m});
 const res=chat.at(-1).extra.avereth.events.find(x=>x.t==='outcome.recorded').d.outcome;
 const list=o=>o.records.filter(x=>x.kind==='attack').map(x=>[x.round,x.actor]);
 assert.deepEqual(list(r.outcome),list(res));
 assert.equal(r.state.entities.pc.sheet.hp,hp);
 const loaded=clone(s);
 for(const evt of JSON.parse(JSON.stringify(r.events)))applyEvent(loaded,evt);
 assert.deepEqual(validateState(loaded,content),[]);
 assert.deepEqual(loaded,JSON.parse(JSON.stringify(r.state)));
 const t=combatResult({content,chat,state:r.state,receipt:{before:s,events:r.events}});
 const cast=t.cast.map(f=>[f.label,rigType(f),f.grade||'-',f.weapon||'-']);
 for(const f of t.cast){assert.doesNotMatch(rig(f),/NaN|undefined|<script/);assert.notEqual(rigType(f),'unknown')}
 console.log(JSON.stringify({run,m,warning,clones:[baseline.calls,now.calls],worldCopies:[baseline.worlds,now.worlds],attacks:list(r.outcome),hp:[s.entities.pc.sheet.hp,hp],cast,replay:'ok'}));
}
