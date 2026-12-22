import fs from 'node:fs';
import {gunzipSync} from 'node:zlib';
import assert from 'node:assert/strict';
const {E}=process.env, load=n=>import(E+'/'+n+'.js');
const {rec,foldChat}=await load('src/host');
const {validateState}=await load('src/validate');
const {playerTurnV4,replyTurnV4}=await load('src/v4/turn');
const {chartedTrip}=await load('src/v4/atlas_access');
const c=await (await load('tests/helpers')).loadProductContent();
for (const [k,i] of [['a1',5],['b1',5],['b2',7]]) {
 const a=gunzipSync(fs.readFileSync('live/'+k+'/chat.jsonl.gz')).toString().trim().split('\n').map(l=>JSON.parse(l));
 const {state:s,errors}=foldChat(a.slice(0,i));assert.deepEqual(errors,[]);
 const commands=rec(a[i]).interp.commands;
 const turn=cmd=>playerTurnV4(s,c,a[i].mes,{c:true,msg:i,commands:cmd});
 const r=turn(commands);
 assert.deepEqual(validateState(r.state,c),[]);
 if(i===5) {
  const x=turn([{...commands[0],relation:'reach'}]);
  assert.equal(r.outcome.auth.gos[0].to,chartedTrip(s,c,'Wheelgrass').id);
  assert.deepEqual(r.outcome.auth.gos,x.outcome.auth.gos);
  assert.equal(r.outcome.auth.pulse.exposure,'travel');
  console.log(k,r.outcome.auth.gos[0].to,r.outcome.auth.pulse.exposure,r.outcome.auth.pulse.halt);
 } else {
  const b=replyTurnV4(r.state,c,structuredClone(rec(a[i+1]).extraction.raw),{msg:i+1,prose:a[i+1].mes});
  assert.deepEqual(validateState(b.state,c),[]);
  assert.equal(b.state.clock.minute-s.clock.minute,20);
  assert.equal(b.state.scene.at,s.scene.at);
  assert.equal(b.events.filter(e=>e.t==='check.recorded').length,1);
  assert.ok(!b.events.some(e=>e.d.rule==='time_authority'));
  console.log(k,b.state.clock.minute-s.clock.minute,b.state.scene.at,b.events.map(e=>e.t));
 }
}
{
 const a=gunzipSync(fs.readFileSync('live/b3/chat.jsonl.gz')).toString().trim().split('\n').map(l=>JSON.parse(l));
 const {state:s,errors}=foldChat(a.slice(0,14));assert.deepEqual(errors,[]);
 const {parseExtraction}=await load('src/v4/extract');
 const raw=JSON.parse(fs.readFileSync('live/b3/6.json')).response.choices[0].message.content;
 const ids={places:Object.keys(s.places),objects:Object.keys(s.objects),quests:Object.keys(s.quests)};
 const p=parseExtraction(raw,c.deltaVocab,ids,{}, {state:s});
 const b=replyTurnV4(s,c,p.value,{msg:14,prose:a[14].mes});
 console.log(p.rejected.map(x=>x.why),b.events.filter(e=>e.t==='delta.rejected').map(e=>e.d.reason));
 const foes=b.state.scene.present.map(id=>b.state.entities[id]).filter(e=>e.kind==='creature');
 console.log('b3',foes.map(e=>[e.id,e.group,e.anchor]));
 assert.equal(foes.length,2);assert.ok(foes[0].group);assert.equal(foes[0].group,foes[1].group);
 assert.deepEqual(validateState(b.state,c),[]);
}
