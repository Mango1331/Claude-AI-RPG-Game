// Aufruf von einem beliebigen Verzeichnis aus, .293 als unveränderte Importquelle.
import {readFileSync as file,readdirSync} from 'node:fs';
import {resolve,join} from 'node:path';
import {pathToFileURL,fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
const root=fileURLToPath(new URL('../../../',import.meta.url));
const p=resolve(process.argv[2]),mod=f=>import(pathToFileURL(join(p,f)).href);
const read=f=>JSON.parse(file(f,'utf8'));
const {load}=await mod('tools/sim/combat.mjs'), c=await load();
const {turnBlock}=await mod('src/host.js');
const plates=join(p,'src/ui/stage/world/plates');
const items=read(join(plates,'world.json')),risks=[],families=new Set();
for(const realm of items.filter(x=>x.t==='realm')){
 const inside=read(join(plates,realm.id+'.json')).items;
 items.push(...inside);
 const src=read(join(root,'recherche/AVERETH_WELTERWEITERUNG_PHASE_3C/gebiete',realm.id+'.json'));
 for(const scene of src)for(const part of scene.teile){
  const row=inside.find(x=>x.id===realm.id+'-'+part.zeichen);
  assert(row?.t==='wild'&&row.n===part.name&&row.bio===part.typ&&row.sub===part.habitat);
  assert(part.tiere&&part.familie&&!['risk','life','gefahr','tiere','familie'].some(k=>k in row));
  risks.push(part.gefahr); families.add(part.familie);
 }
}
assert.equal(new Set(items.map(x=>x.id)).size,items.length);
assert.equal(risks.length,items.filter(x=>x.t==='wild').length);
const count=a=>Object.fromEntries(Object.entries(Object.groupBy(a,x=>x)).map(([k,v])=>[k,v.length]));
console.log(count(items.map(x=>x.t)),count(risks),families.size);
console.log(count(items.filter(x=>x.t==='service').map(x=>x.sym)));
const dir=join(root,'testrun_10b/user-20261215-024428-290');
const chat=file(join(dir,readdirSync(dir).find(f=>f.endsWith('.jsonl'))),'utf8').trim().split('\n').slice(1).map(l=>JSON.parse(l));
const {indexSheets,projectAtlas}=await mod("src/ui/stage/world/projection.js");
const world=read(join(plates,"world.json"));
const index=indexSheets(world,world.filter(o=>o.realm).map(o=>read(join(plates,o.id+".json"))));
const {shopKind}=await mod("src/v4/counter.js");
const {loreKeys}=await mod("src/context.js");
const {loadLorebook,activate}=await mod("tools/wi_sim.mjs");
const book=loadLorebook(join(p,"lorebook/Avereth_World_Lore_v0.15.json"));
assert.equal(book.length,75);
console.log("u | Zeichen ohne / mit Engine-Lore | WI Anzahl / Schätzung | Ort | Projektion | Handel | Lore-Schlüssel");
for(const u of [5,11,13,25,27,29,39,55,63,69,71,77,79,81]){
 const runs=[false,true].map(engineLore=>turnBlock(chat,u,c,{engineLore,contextBudget:2400,budget:1400,rulesBudget:800,recentTurns:4,contextPlan:true}));
 const {context,state,errors,failures}=runs[0];
 for(const r of runs)assert(!r.errors.length&&!r.failures.length);
 const atlas=projectAtlas(state,c,index);
 const keys=loreKeys(state,c);
 const wi=activate(book,chat.slice(0,u+1),{inject:[keys.join('\n')],budget:1800,depth:2,recursive:false});
 if(Number(process.argv[3])===u){
  console.log(context.text);
  console.log(wi.kept.map(x=>x.e.comment));
 }
 const service=state.scene.present.map(who=>shopKind(state,who,c)).filter(Boolean);
 console.log(u,context.text.length,runs[1].context.text.length,wi.kept.length,wi.tokens,state.scene.at,atlas.at,service.join()||'-',keys.join('/'));
}
const {syncEvents}=await mod('src/v4/living.js');
const {applyEvent}=await mod('src/state.js');
const s=structuredClone(turnBlock(chat,5,c).state);
const touch=[...c.dungeons.keys()],events=[];
const emit=e=>{events.push(e); applyEvent(s,e);};
const begin=s.clock.minute;
console.log('Zeitprobe ab u5, ohne Betreten. Spalten je Dungeon: Zyklus, Platzbesetzung nach Art × Zahl @ Level, davon fremd übernommen.');
for(let day=0;day<=12;day++){
 s.clock.minute=begin+day*1440;
 syncEvents(s,c,emit,{touch});
 for(const id of touch){
  const x=s.dungeons[id];
  const slots=Object.values(x.run.floors).flatMap(f=>f.slots);
  if(day%3===0)console.log(day,id,x.cycle,slots.map(k=>k.species+'×'+k.count+'@'+k.levels.join('/')).join(', '));
  console.log(day,id,slots.filter(k=>k.taken).length);
 }
}
console.log('Ereignisse',count(events.map(e=>e.t)));
console.log('Räumungen',count(events.filter(e=>e.t==='dungeon.cleared').map(e=>e.d.credit)));
// Separate Prüfung der Proficiency am Kampfende, außerhalb der 14 Ortsmessungen.
const {messageEvents}=await mod('src/host.js');
for(const [u,m] of chat.entries()){
 const gains=messageEvents(m).filter(e=>e.t==='skill.progress'&&e.d.id==='pc');
 if(!gains.length)continue;
 const r=turnBlock(chat,u,c,{engineLore:false,contextBudget:2400,budget:1400,rulesBudget:800,recentTurns:4,contextPlan:true});
 assert(!r.errors.length&&!r.failures.length);
 console.log('PP',u,gains.map(e=>e.d.name+' '+e.d.from.pp+'→'+e.d.to.pp).join(', '),r.context.text.match(/Skill Proficiency[^\n]*/)?.[0]||'–');
}
