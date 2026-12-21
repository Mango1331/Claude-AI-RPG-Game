import {load,c,fold,read,applyEvent,resolveCommands,validateState} from './env.mjs';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import assert from 'node:assert/strict';
const {lootEvents}=await load('src/v4/loot.js');
const {creatureType}=await load('src/ui/stage/cast-types.js');
const {speciesAnchor}=await load('src/content.js');
const chat=gunzipSync(readFileSync(process.argv[2]+'/tape.chat.jsonl.gz')).toString().trim().split('\n').slice(1).map(l=>JSON.parse(l));
const r=read(chat,24),id='mon.cr_drake_mallard',bird=r.state.entities[id];
console.log('M24',bird?.species,bird?.profile?.anchor,creatureType(bird?.species));
assert.equal(bird.profile.anchor,'bird');
assert.equal(creatureType(bird.species),'bird');
console.log('M27 recorded loot',chat[27].extra.avereth.events.filter(e=>e.t==='object.created').map(e=>[e.d.object.name,e.d.object.qty]));
const s=fold(chat,26),enc=s.encounter;
s.entities[id].profile=bird.profile;
s.entities[id].anchor=bird.anchor;
s.entities[id].status='dead';
enc.combatants[id].current.defeated=true;
const drops=lootEvents(s,c,enc);
console.log('M27 same encounter, controlled death',drops.lines);
assert.ok(drops.events.some(e=>e.d.object?.material==='feather'));
assert.equal(drops.events.some(e=>['tooth','scale','talon'].includes(e.d.object?.material)),false);
for(const [name,anchor] of [['gulls','bird'],['wolf','wolf'],['hawk','raptor'],['fish','aquatic'],['sheep','deer'],['reef drake','aquatic']]){
 assert.equal(speciesAnchor(c,name,name==='reef drake'?'aquatic':null)?.id,anchor);
}
const item='obj.t34.dressed_drake';
const held=read(chat,34).state.objects[item];console.log('M34',held?.name,held?.use,held?.fresh_until);assert.equal(held.use,'food');
const t=fold(chat,66);
for (const n of [67,69]) {
 const m=chat[n],commands=m.extra.avereth.ir.acts.map(({act,source,...x})=>({...x,type:act}));
 const events=[];const emit=e=>{events.push(e);applyEvent(t,e)};
 emit({t:'turn.begun',d:{turn:t.turn+1,input:m.mes}});
 const out=resolveCommands(t,c,commands,emit,{c:true,msg:n,text:m.mes});
 console.log('M'+n,out.actions,t.objects[item].holder);
 assert.ok(out.resolutions.every(x=>x.status!=='refused'));
 if(n===67){assert.equal(t.objects[item].holder.entity,'pc');assert.ok(!out.auth.gather);}
 if(n===69){assert.equal(t.objects[item].holder.consumed,'pc');}
 assert.deepEqual(validateState(t,c),[]);
}
