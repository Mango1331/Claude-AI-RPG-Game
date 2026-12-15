// Nur Offline-Labor. Begegnungen von Hand gesetzt, Kampf und Zugwahl aus dem Produkt.
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';
const mod=p=>import(pathToFileURL(path.resolve(process.argv[2],p)).href);
const {load,character,choose}=await mod('tools/sim/combat.mjs');
const {Dice}=await mod('src/rng.js');
const {deriveCharacter}=await mod('src/derived.js');
const {itemProfile,rankRefusal}=await mod('src/v4/items.js');
const {scaleCreature}=await mod('src/npcgen.js');
const {initEncounter,runCombat,alive,terminal}=await mod('src/combat.js');
const c=await load(), n=Number(process.argv[3]||120);
assert(Number.isInteger(n)&&n>0);
function build(cls,a,b,stats,level=6){
 return character(c,{class:cls,level,skills:[cls+'.'+a,cls+'.'+b],stats});
}
const mage=spell=>build('mage',spell,'arcane_ward',{INT:2,WIL:1,VIT:2});
const fighter=skill=>build('warrior',skill,'guard',{STR:2,VIT:2,AGI:1});
const builds={Hieb:fighter('heavy_slash'),Spalten:fighter('cleave'),Bolzen:mage('arcane_bolt'),
 Welle:mage('arcane_wave'),Schurke:build('rogue','razor_cut','piercing_thrust',{AGI:2,PER:1,VIT:2})};
builds.Ruestung=fighter('heavy_slash');
const sh=builds.Ruestung.entities.pc.sheet;
const gear=itemProfile(c,{name:'fine F-Rank heavy armor',balance:true});
assert(gear?.kind==='gear'&&!rankRefusal(c,sh.level,gear));
sh.equipment.armor={...gear,id:'test',name:'fine F heavy armor'};
const d=deriveCharacter(sh,c);
Object.assign(sh,{hp:d.maxHp,mp:d.maxMp,sta:d.maxSta});
function fight(pc,party,enemies,seed,tactic){
 const s=structuredClone(builds[pc]),ids=[];
 if(party){
  s.entities.ally={id:'ally',kind:'npc',sheet:structuredClone(builds.Hieb.entities.pc.sheet),status:'alive',name:'Front',location:s.scene.location,at:s.scene.at};
  s.party={members:{}}; s.party.members.ally={who:'ally',mode:'follow',combat:true,formation:'front'};
  s.scene.present.push('ally');
 }
 for(const [key,level,type='normal',band='SHORT'] of enemies){
  const a=c.anchors.get(key),id='foe'+ids.length;
  s.entities[id]={id,kind:'creature',name:a.name,anchor:a.id,profile:scaleCreature(a,level,type,c),status:'alive',location:s.scene.location};
  s.scene.positions[id]={band,cover:'none'};
  s.scene.awareness[id]='aware'; ids.push(id);
 }
 const dice=new Dice(seed);
 const enc=initEncounter(s,c,dice,{actor:'pc',target:ids[0],engage:true},ids.map(id=>({id,side:'hostile'})),'lab',{c:true});
 const ctx={state:s,content:c,dice,enc,c:true},records=[];
 assert.equal(!!enc.combatants.ally,party);
 let steps=0;
 while(!terminal(enc)&&enc.round<=50&&steps++<150){
  const r=runCombat(ctx,choose(ctx,tactic));
  assert(!r.illegal&&!r.records.some(rec=>rec.illegal));
  records.push(...r.records);
 }
 const me=enc.combatants.pc;
 const own=records.filter(r=>r.actor==='pc');
 const spent=k=>own.reduce((sum,r)=>sum+(r.cost?.resource===k?r.cost.amount:0),0);
 return [+(!me.current.defeated&&!me.current.escaped&&ids.every(id=>!alive(enc.combatants[id]))),
  +!!me.current.defeated,+!terminal(enc),+!!enc.combatants.ally?.current.defeated,enc.round,own.length,
  100*(1-me.current.hp/me.fixed.max_hp),spent('mp'),spent('sta'),
  own.filter(r=>new Set((r.strikes||[]).map(h=>h.target)).size>=2).length,
  own.filter(r=>r.kind==='skill').length];
}
const g=['goblin',3],m=['goblin_shaman',3,'normal','MEDIUM'];
const cases={Solo:[g],Drei:[g,g,g],Fuenf:[g,g,g,g,g],Trio:[g,g,m],Fokus:[m,g,g],
 Elite:[['goblin',6,'elite']],Schwarm:[g,g,g,g,m],Eng:[g,g,['goblin_shaman',3]],Vier:[g,g,g,g],Fern:[g,g,['goblin',3,'normal','MEDIUM']]};
console.log('gruppe,figur,begleiter,taktik,n,siege,pc_aus,offen,partner_aus,runden,aktionen,hp_verlust_pct,mp,sta,mehrziel,skill');
for(const [key,group] of Object.entries(cases)){
 for(const pc of Object.keys(builds)){
  for(const [party,tactic] of [[false,'skill'],...(['Trio','Schwarm'].includes(key)?[[true,'skill'],[false,'defensive']]:[])]){
   if(tactic==='defensive'&&pc==='Schurke')continue;
   const totals=[];
   for(let i=1;i<=n;i++){
    const values=fight(pc,party,group,Math.imul(i,2654435761)>>>0,tactic);
    values.forEach((v,k)=>{assert(Number.isFinite(v));totals[k]=(totals[k]||0)+v;});
   }
   console.log([key,pc,+party,tactic,n,...totals.map((v,k)=>k<4?v:(v/n).toFixed(2))].join(','));
  }
 }
}
