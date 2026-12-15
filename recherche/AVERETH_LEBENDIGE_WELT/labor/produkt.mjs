// Offline on the checked-out product. No model or host.
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';
const mod=p=>import(pathToFileURL(path.resolve(process.argv[2],p)).href);
const {load,character,choose}=await mod('tools/sim/combat.mjs');
const {Dice}=await mod('src/rng.js');
const {materialise}=await mod('src/engine.js');
const {applyEvent}=await mod('src/state.js');
const {designs}=await mod('src/v4/regional_dungeons.js');
const {initEncounter,runCombat,alive,terminal,endEncounterEvents}=await mod('src/combat.js');
const {lootEvents}=await mod('src/v4/loot.js');
const {preview,combatView}=await mod('src/ui/model/combat_view.js');
const c=await load();
const sets={
 Hieb:['warrior',['heavy_slash','guard'],{STR:2,VIT:2,AGI:1}],
 Spalten:['warrior',['cleave','guard'],{STR:2,VIT:2,AGI:1}],
 Bolzen:['mage',['arcane_bolt','arcane_ward'],{INT:2,WIL:1,VIT:2}],
 Welle:['mage',['arcane_wave','arcane_ward'],{INT:2,WIL:1,VIT:2}],
 Schurke:['rogue',['razor_cut','piercing_thrust'],{AGI:2,PER:1,VIT:2}]
};
const fixtures=Object.fromEntries(Object.entries(sets).map(([k,[cls,skills,stats]])=>
 [k,character(c,{class:cls,level:6,skills:skills.map(id=>cls+'.'+id),stats})]));
const lead=designs['dusk.scarp-hold'].floors[1].slots[0].formations;
const cases={
 Spaeher:lead[0].slice(0,1),Vorhut:lead[0],Zweite_Wache:lead[1],
 Rudel:designs['dusk.howling-cleft'].floors[1].slots[0].formations[0],
 Speicher:designs['vale.blind-ledger'].floors[1].slots[0].formations[0],
 Chor:designs['vale.bellwater-crypt'].floors[1].slots[0].formations[0]
};
const n=60;
console.log('gruppe,figur,n,siege,pc_aus,offen,hp_verlust_pct,mp,sta,mehrziel,gegneraktionen,xp_pool,beute_stueck,beute_wert_gold,gold');
for(const [kind,members] of Object.entries(cases))for(const [cls,template] of Object.entries(fixtures)){
 const totals=[];
 for(let i=1;i<=n;i++){
  const s=structuredClone(template),dice=new Dice(Math.imul(i,2654435761)>>>0),emit=e=>applyEvent(s,e);
  const ids=members.map((m,k)=>{
   const id='foe'+k;
   s.entities[id]={id,kind:'creature',name:m.species+' '+k,anchor:m.anchor,species:m.species,level:3,type:'normal',status:'alive',at:s.scene.at,location:s.scene.location,
    slot:{dungeon:'trial',role:'minion',cycle:1,floor:1,id:'watch1'},volley:m.range};
   s.scene.positions[id]={band:m.band,cover:'none'};
   s.scene.awareness[id]='aware';s.scene.present.push(id);
   materialise(s,c,dice,emit,id);
   return id;
  });
  const enc=initEncounter(s,c,dice,{actor:'pc',target:ids[0],engage:true},ids.map(id=>({id,side:'hostile'})),'lab'+i,{c:true});
  if(cls==='Welle'&&i===1){
   const state={...s,encounter:enc};
   const v=combatView(state,'r',c);
   assert(v && enc.order.length===ids.length+1);
   for(const target of ids){
    const sel={kind:'attack',skill:'mage.arcane_wave',target,id:'r'};
    const plan=preview(state,'r',c,{base_revision:'r',encounter:enc.id,selection:sel});
    assert.equal(plan.status,'legal',plan.reason);
   }
  }
  const ctx={state:s,content:c,dice,enc,c:true},records=[];
  let steps=0;
  while(!terminal(enc)&&enc.round<=50&&steps++<150){
   const r=runCombat(ctx,choose(ctx,'skill'));
   assert(!r.illegal&&!r.records.some(rec=>rec.illegal));records.push(...r.records);
  }
  const me=enc.combatants.pc;
  const own=records.filter(r=>r.actor==='pc');
  const spent=k=>own.reduce((sum,r)=>sum+(r.cost?.resource===k?r.cost.amount:0),0);
  const won=!me.current.defeated&&!me.current.escaped&&ids.every(id=>!alive(enc.combatants[id]));
  let qty=0,value=0,gold=0;
  if(won){
   for (const id of ids) if(enc.combatants[id].current.defeated) emit({t:"entity.status",d:{id,status:"dead"}});
   for(const e of endEncounterEvents(s,c,enc).events)emit(e);
   const grant=lootEvents(s,c,enc);
   for(const e of grant.events){
    if(e.t==='object.created'){
     const o=e.d.object;qty+=o.qty;value+=(o.value_gold??o.profile?.value_gold??0)*o.qty;
    }
    if(e.t==='coin.changed')gold+=e.d.delta;
    emit(e);
   }
   assert.equal(lootEvents(s,c,enc).events.length,0);
  }
  const values=[+won,+!!me.current.defeated,+!terminal(enc),100*(1-me.current.hp/me.fixed.max_hp),spent('mp'),spent('sta'),
    own.filter(r=>new Set((r.strikes||[]).map(h=>h.target)).size>=2).length,records.length-own.length,won?enc.pending_xp:0,qty,value,gold];
  values.forEach((v,k)=>{assert(Number.isFinite(v));totals[k]=(totals[k]||0)+v;});
 }
 console.log([kind,cls,n,...totals.map((v,k)=>k<3?v:(v/n).toFixed(2))].join(','));
}
