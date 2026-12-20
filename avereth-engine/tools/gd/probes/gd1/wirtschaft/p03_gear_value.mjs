// Probe: what a gear upgrade (the main thing gold buys) changes in real engine fights.
// Engine combat via tools/sim/combat.mjs helpers; only the PC's weapon/armor are swapped (wornPiece of a market profile).
import path from 'node:path';
const ROOT='/home/user/Claude-AI-RPG-Game/avereth-engine';
const sim=await import(ROOT+'/tools/sim/combat.mjs');
const items=await import(ROOT+'/src/v4/items.js');
const {scaleCreature}=await import(ROOT+'/src/npcgen.js');
const {Dice}=await import(ROOT+'/src/rng.js');
const {initEncounter,runCombat,terminal,alive}=await import(ROOT+'/src/combat.js');
const {deriveCharacter}=await import(ROOT+'/src/derived.js');
const c=await sim.load();
function fight(build, gear, foe, seed){
  const s=sim.character(c,build);
  const sh=s.entities.pc.sheet;
  for (const [slot,p] of Object.entries(gear)) if(p) sh.equipment[slot]=items.wornPiece(p,{id:'probe_'+slot,name:items.gearOfferName(p)});
  const dv=deriveCharacter(sh,c); Object.assign(sh,{hp:dv.maxHp,mp:dv.maxMp,sta:dv.maxSta});
  const a=c.anchors.get(foe.anchor); const ids=[];
  for(let i=0;i<foe.count;i++){const id='foe'+i;s.entities[id]={id,kind:'creature',name:a.name,anchor:a.id,profile:scaleCreature(a,foe.level,foe.type||'normal',c),status:'alive',location:s.scene.location};ids.push(id);}
  for(const id of ids){s.scene.positions[id]={band:'SHORT',cover:'none'};s.scene.awareness[id]='aware';}
  const dice=new Dice(seed);
  const enc=initEncounter(s,c,dice,{actor:'pc',target:ids[0],engage:true},ids.map(id=>({id,side:'hostile'})),'probe',{c:true});
  const ctx={state:s,content:c,dice,enc,c:true}; let steps=0;
  while(!terminal(ctx.enc)&&ctx.enc.round<=60&&steps++<180){const r=runCombat(ctx,sim.choose(ctx,'skill')); if(r.illegal)break;}
  const pc=ctx.enc.combatants.pc;
  return {win: Object.values(ctx.enc.combatants).filter(x=>x.side==='hostile').every(x=>!alive(x)) && !pc.current.defeated, rounds:ctx.enc.round, hpLost:(pc.fixed.max_hp-pc.current.hp)/pc.fixed.max_hp, maxHp:pc.fixed.max_hp};
}
const N=120;
const runs=(build,gear,foe)=>{let w=0,r=0,h=0,m=0;for(let i=0;i<N;i++){const x=fight(build,gear,foe,1000+i);w+=x.win;r+=x.rounds;h+=x.hpLost;m=x.maxHp;}return {win:(w/N*100).toFixed(0)+'%',rounds:(r/N).toFixed(2),hpLost:(h/N*100).toFixed(1)+'%',maxHp:m};};
const W=(q,r='F',base='sword')=>items.gearOfferProfile(c,{base,quality:q,rank:r});
const scen=[
  {name:'Warrior L8 vs 3 wolves L8', build:{class:'warrior',skills:['warrior.quick_slash','warrior.cleave'],level:8}, foe:{anchor:'wolf',level:8,count:3}},
  {name:'Warrior L8 vs boar L9 elite', build:{class:'warrior',skills:['warrior.quick_slash','warrior.cleave'],level:8}, foe:{anchor:'boar',level:9,count:1,type:'elite'}},
  {name:'Warrior L12 vs bear L13', build:{class:'warrior',skills:['warrior.quick_slash','warrior.cleave'],level:12}, foe:{anchor:'bear',level:13,count:1}},
];
for (const sc of scen){
  console.log('\n== '+sc.name);
  for (const q of ['common','fine','superior','exceptional']) console.log(' weapon',q.padEnd(11),'price',String(items.priceOf(c,W(q))).padStart(4),JSON.stringify(runs(sc.build,{weapon:W(q)},sc.foe)));
  for (const q of ['common','fine','superior','exceptional']) {const p=W(q,'F','chainmail'); console.log(' chain ',q.padEnd(11),'price',String(items.priceOf(c,p)).padStart(4),'DEF',p.def,'MDEF',p.mdef,JSON.stringify(runs(sc.build,{armor:p},sc.foe)));}
}
