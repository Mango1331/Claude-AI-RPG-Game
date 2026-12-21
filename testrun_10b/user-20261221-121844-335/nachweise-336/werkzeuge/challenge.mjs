import fs from 'node:fs';
import {gunzipSync} from 'node:zlib';
import assert from 'node:assert/strict';
const {E,O}=process.env, load=n=>import(E+'/'+n+'.js');
const {rec,foldChat}=await load('src/host');
const {validateState}=await load('src/validate');
const {applyWorld}=await load('src/v4/world');
const {parseExtraction}=await load('src/v4/extract');
const {prepareGenerationAsync}=await load('src/v4/runtime');
const {actionPrefix}=await load('src/action_input');
const {loadProductContent}=await load('tests/helpers');
const c=await loadProductContent();
const a=gunzipSync(fs.readFileSync(O+'/originale/chat.original.jsonl.gz')).toString().trim().split('\n').slice(1).map(l=>JSON.parse(l));
const checked=chat=>{let f=foldChat(chat);assert.deepEqual(f.errors,[]);assert.deepEqual(validateState(f.state,c),[]);return f.state};
for(const [i,species,anchor,count,threat,more] of [[61,'quartz ooze','slime',1,false],[61,'quartz ooze','slime',1,true],[65,'crystal beetle soldier','arthropod',4,false],[65,'crystal beetle worker','arthropod',12,false,true],[65,'crystal beetle','arthropod',4,true],[65,'crystal beetle queen','arthropod',5,true],[65,'bat','bird',1,false]]){
 const s=checked(a.slice(0,i));
 const report={type:'creature',life:'alive',ref:'outsider',species,anchor,count,threat,here:true,desc:'creatures in the chamber',more};
 const p=parseExtraction(JSON.stringify(report),c.deltaVocab,{places:Object.keys(s.places),quests:Object.keys(s.quests),objects:Object.keys(s.objects)},s.last.outcome.expected_keys||{},{state:s,content:c});
 const res=applyWorld(s,c,p.value,{msg:i,prose:a[i].mes,invalid:p.rejected});
 assert.equal(p.rejected.length,0);
 const fix=process.argv[2]==='fix';
 if(i===61)assert.equal(res.state.scene.present.length,!fix && !threat?2:1);
 else assert.equal(res.state.scene.present.length, species==='bat'?3:2);
 if(fix&&species.includes('crystal')&&!more)assert.ok(res.events.some(e=>e.t==='delta.rejected'&&e.d.rule==='dungeon_foe'));
 console.log(i,species,count,threat,p.rejected?.length,res.state.scene.present.join(','),res.events.filter(e=>e.t==='delta.rejected').map(e=>e.d.rule));
}
const dir=process.argv[2];const chat=JSON.parse(fs.readFileSync(dir+'/gate42.json'));
for(const i of [43,46]){
 if(i===46)chat.push(structuredClone(a[45]));
 const m=structuredClone(a[i]);delete m.extra.avereth;m.is_system=false;
 m.extra.avereth_action_input.base_revision=actionPrefix(chat);chat.push(m);
 const result=await prepareGenerationAsync(chat,c,{settings:{planner:true,combatNarration:'adaptive',combatStage:true}});
 console.log(i,result.action,rec(m).events.map(e=>e.t).join(' '));
 const s=checked(chat);
 console.log('state',s.entities.pc.sheet.hp,s.scene.present,s.entities['npc.glimmerdeep_watcher'].at,rec(m).action_error);
 for(const e of rec(m).events)if(e.t==='memory.recorded'||JSON.stringify(e).includes('npc.glimmerdeep_watcher'))console.log(e.t,JSON.stringify(e.d).slice(0,350));
 assert.equal(result.action,'panels');
 if(i===46){
   assert.equal(rec(m).events.filter(e=>e.t==='turn.begun').length,1);
   const mem=rec(m).events.find(e=>e.t==='memory.recorded'&&e.d.memory.id.startsWith('m.enc')).d.memory;
   assert.equal(mem.witnesses.includes('npc.glimmerdeep_watcher'),dir==='ref');
   assert.equal(s.entities.pc.sheet.hp,35);
 }
 chat.push({is_system:true,is_user:false,mes:result.panels.join('\n\n'),extra:{},name:a[44].name});
}
fs.writeFileSync(dir+'/fight.json',JSON.stringify(chat));
