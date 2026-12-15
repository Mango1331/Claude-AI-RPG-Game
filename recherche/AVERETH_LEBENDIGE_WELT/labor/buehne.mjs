import path from 'node:path';
import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';
const mod=p=>import(pathToFileURL(path.resolve(process.argv[2],p)).href);
const {load,setup}=await mod('tools/sim/combat.mjs');
const {playerTurn,turnContext}=await mod('src/engine.js');
const {combatBlock}=await mod('src/context.js');
const {combatView,preview}=await mod('src/ui/model/combat_view.js');
const {battleScore,combatResult}=await mod('src/ui/stage/combat-timeline.js');
const c=await load();
const block=s=>turnContext(s,c,{contextPlan:true,flexBudget:2400,rulesBudget:800,recentTurns:4,lore:false,input:'I attack.'}).text;
console.log('n,skill,ziele,labels,initiative,optionen,baender,vorschau,trefferziele,gegner_records,zeitleiste,regieschritte,start_kampfzeichen,kontext_vor,kontext_danach,ms_rezepte,hp,xp_pro_gegner');
for(const n of [1,2,3,4,5,6,8])for(const id of ['mage.arcane_wave','mage.arcane_bolt']){
 const {state:s,enc}=setup(c,{id:'labor',band:'SHORT',
  pc:{class:'mage',level:6,skills:['mage.arcane_wave','mage.arcane_bolt'],stats:{INT:2,WIL:1,VIT:2}},
  opponent:{anchor:'goblin',level:3,count:n}},173);
 s.encounter=enc;
 for(const foe of enc.order.filter(k=>k!=='pc')){
  s.entities[foe].at=s.scene.at;
  if(!s.scene.present.includes(foe))s.scene.present.push(foe);
 }
 const v=combatView(s,'r',c);
 const intent={kind:'attack',skill:id,target:'foe0'};
 const plan=preview(s,'r',c,{base_revision:'r',encounter:enc.id,selection:{...intent,id:'r'}});
 assert.equal(plan.status,'legal',plan.reason);
 const before=structuredClone(s);
 const r=playerTurn(s,c,'I attack.',{intent,c:true});
 const res=combatResult({state:r.state,revision:'next',receipt:{before,after:r.state,events:r.events}});
 const records=r.state.last.outcome.records;
 const hits=new Set(records.filter(k=>k.actor==='pc').flatMap(k=>k.strikes||[]).map(h=>h.target));
 const targets=v.figures.filter(f=>f.target);
 if(process.argv[3]===String(n))console.error(records.map(r=>[r.actor,r.kind]),v.order,targets.map(x=>x.label),block(r.state).split("\n").filter(l=>l.length<125).slice(0,6));
 console.log([n,id,targets.length,new Set(targets.map(t=>t.label)).size,v.order.length,plan.options.length,
 plan.bands.length,plan.impact.targets.length,hits.size,records.filter(k=>k.actor?.startsWith('foe')).length,
 res.timeline.length,battleScore(res).length,combatBlock(before,c).length,block(before).length,block(r.state).length,battleScore(res).reduce((a,b)=>a+b.duration,0),r.state.entities.pc.sheet.hp,before.encounter.combatants.foe0.fixed.defeat_xp].join(','));
}
