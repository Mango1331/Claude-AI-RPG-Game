import fs from 'node:fs';
import assert from 'node:assert/strict';
const {E}=process.env, load=n=>import(E+'/'+n+'.js');
const {foldChat}=await load('src/host');
const {validateState}=await load('src/validate');
const {playerTurnV4,replyTurnV4}=await load('src/v4/turn');
const c=await (await load('tests/helpers')).loadProductContent();
const start=foldChat(JSON.parse(fs.readFileSync('fixture.json')).slice(0,5)).state;
const go={type:'go',to:{new:'Tumbled Grey'},relation:'reach',quote:'I head for Tumbled Grey.'};
const resume={type:'journey.continue',quote:'I continue on my way.'};
const pause=minutes=>({type:'activity',kind:'rest',minutes,quote:'I rest for '+minutes+' minutes.'});
const look=quote=>({type:'other',what:quote,quote});
function play(s,cmd){
 const a=playerTurnV4(s,c,cmd.quote,{msg:s.turn*2+1,c:true,commands:[{seq:1,...cmd}]});
 const h=a.outcome.auth.pulse;
 const b=replyTurnV4(a.state,c,{expected:{},deltas:[]},{msg:s.turn*2+2,prose:h.interrupt?'An odd sound interrupts the rest.':h.halt?'A fallen tree blocks the path.':'The air is quiet.'});
 return {s:JSON.parse(JSON.stringify(b.state)),a,h,b};
}
const s=structuredClone(start);s.meta.seed=s.rng.seed=32;
const t=play(play(s,look('I listen.')).s,look('I watch the road.')).s;
const r=play(t,go);
assert.ok(r.h.halt);
assert.equal(r.h.kind,'obstacle');
assert.equal(r.s.scene.passage.paid,7);
const q=play(r.s,resume);
assert.equal(q.s.scene.at,'loc.thornfell.tumbled_grey');
assert.equal(q.s.clock.minute-t.clock.minute,140);
assert.equal(q.s.pulse.counts.outdoor,3);
console.log(r.h.kind,r.s.scene.passage.paid,q.s.scene.at,q.s.clock.minute-t.clock.minute,q.s.pulse);
let active=q.s;
for(const text of ['I listen.','I look around.','I study the slope.','I watch the clouds.']){
 const a=play(active,look(text));
 assert.equal(a.h.reason,'narrator');
 assert.equal(a.h.rolled,false);
 assert.ok(![...a.a.events,...a.b.events].some(e=>e.t==='pulse.rolled'||e.t==='pulse.outcome'));
 assert.deepEqual(a.s.pulse,q.s.pulse);
 active=a.s;
}
console.log('4 ordinary scenes, no roll or history change');
const p=play(active,pause(180));
assert.equal(p.h.interrupt.after_min,45);
assert.equal(p.s.pulse.counts.outdoor,0);
assert.deepEqual(p.s.pulse.recent.map(x=>x.kind),['obstacle','strange']);
const tail=play(p.s,pause(135));
assert.equal(tail.s.clock.minute-active.clock.minute,180);
for(const st of [r.s,q.s,active,p.s,tail.s])assert.deepEqual(validateState(st,c),[]);
console.log(p.h.kind,p.h.p,p.h.roll,p.h.interrupt.after_min,tail.s.clock.minute-active.clock.minute,p.s.pulse,tail.s.pulse);
