import fs from 'node:fs';
import {gunzipSync} from 'node:zlib';
import assert from 'node:assert/strict';
const {E,O}=process.env, load=n=>import(E+'/'+n+'.js');
const {rec,foldChat}=await load('src/host');
const {validateState}=await load('src/validate');
const {playerTurnV4,replyTurnV4}=await load('src/v4/turn');
const {validateActionSelection}=await load('src/action_input');
const {applyEvent}=await load('src/state');
const c=await (await load('tests/helpers')).loadProductContent();
const a=gunzipSync(fs.readFileSync(O+'/originale/chat.original.jsonl.gz')).toString().trim().split('\n').slice(1).map(l=>JSON.parse(l));
const fold=chat=>{const f=foldChat(chat);assert.deepEqual(f.errors,[]);assert.deepEqual(validateState(f.state,c),[]);return f.state};
for(let i=0;i<a.length;i++){
 const h=a.slice(0,i+1),s=fold(h);
 assert.deepEqual(s,fold(JSON.parse(JSON.stringify(h))));
 console.log(i,s.scene.at,s.clock.minute,s.entities.pc.sheet.hp,s.entities.pc.sheet.mp,rec(a[i])?.events.map(e=>e.t).join(' '));
}
const start=fold(a.slice(0,9)),r=rec(a[9]);
const run=playerTurnV4(start,c,a[9].mes,{c:true,msg:9,commands:r.interp.commands});
const result=replyTurnV4(run.state,c,structuredClone(rec(a[10]).extraction.raw),{msg:10,prose:a[10].mes});
const s=result.state;assert.deepEqual(validateState(s,c),[]);
console.log('M10',s.clock.minute-start.clock.minute,s.scene.present.map(id=>[id,s.entities[id].group,s.entities[id].threat]),result.events.filter(e=>e.t==='delta.rejected').map(e=>e.d.rule));
const v=validateActionSelection(a[11].extra.avereth_action_input.selection,s,c);
assert.ok(v.ok);console.log('HUD',JSON.stringify(v.preview).slice(0,680));
const fight=(await load('src/engine')).playerTurn(s,c,a[11].mes,{c:true,msg:11,intent:v.mapped.intent});
console.log('M11',fight.state.encounter?.order,fight.outcome.illegal,JSON.stringify(v.mapped).slice(0,300));
console.log(result.events.filter(e=>e.t==='delta.rejected').map(e=>e.d),run.state.last.outcome.auth.timeCap,run.state.last.outcome.auth.booked_min)
const h=structuredClone(a.slice(0,11));rec(h[9]).events=run.events;rec(h[10]).events=result.events;assert.deepEqual(fold(h),s);fs.writeFileSync('fixture.json',JSON.stringify(h));
