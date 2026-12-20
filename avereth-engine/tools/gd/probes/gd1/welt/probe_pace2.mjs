// Probe 7 (prototype "Tempo"): pace scales the minutes of the engine's own plan; roadPulse then draws its
// time-based windows as today. Combined with the Erstsicht check (+-20% to the party's spotting).
const E='/home/user/Claude-AI-RPG-Game/avereth-engine';
const {loadProductContent}=await import(E+'/tests/helpers.js');
const {campaign}=await import(E+'/tests/v4/patch8_lib.js');
const {atlasPlaces}=await import(E+'/src/v4/geography.js');
const {roadPulse}=await import(E+'/src/v4/pulse.js');
const {travelPlan}=await import(E+'/src/v4/routes.js');
const {scaleCreature}=await import(E+'/src/npcgen.js');
const {checkChance}=await import(E+'/src/checks.js');
const c=await loadProductContent();
const s=(await campaign(c,{seed:1})).state();
for(const [id,a] of atlasPlaces) if(a.kind==='settlement' || a.type==='wild') s.places[id]={id,name:a.name,atlas:id,parent:a.realm,realm:a.realm,kind:a.kind,known:'visited',tags:[]};
const routes=[['alderwatch','matwick'],['mast-end','asterhall'],['redhurdle','blackgate'],['tine','high-wool'],['highfair','shellbank']];
const anchorOf=id=>c.monsters.anchors.find(a=>a.id===id);
const det=g=>{if(!g?.anchor)return 6;const lv=g.levels?Math.round((g.levels[0]+g.levels[1])/2):4;return scaleCreature(anchorOf(g.anchor),lv,'normal',c).init;};
const scale=(plan,f)=>({...plan,legs:plan.legs.map(l=>({...l,minutes:Math.max(5,5*Math.round(l.minutes*f/5))})),total:Math.round(plan.total*f),minutes:Math.round(plan.minutes*f)});
const PER=16, N=240;
const out=[];
for(const [label,f,spot] of [['zügig ×0.85 −30%',0.85,-30],['normal',1,0],['vorsichtig ×1.15 +40%',1.15,40],['vorsichtig ×1.15 +60%',1.15,60]]){
  let trips=0,minutes=0,halt=0,danger=0,first=0;
  for(const [a,b] of routes){const from='town.'+a,to='town.'+b;s.scene.at=from;s.scene.passage=null;const plan=scale(travelPlan(s,c,from,to),f);
    for(const minute of [540,1380])for(let seed=1;seed<=N;seed++){s.rng.seed=seed;s.meta.seed=seed;s.clock.minute=minute;s.pulse={counts:{},recent:[]};s.turn=3;
      const d=roadPulse(s,c,{type:'travel',seq:1,leg:{seq:1,minute,go:{to},from}},plan);
      trips++;minutes+=plan.minutes;if(d?.halt)halt++;
      if(d?.halt&&d.kind==='danger'){danger++;const night=d.road.site.phase!=='day'?-20:0;first+=checkChance(PER,det(d.encounter?.group),[night+spot]).chance/100;}}}
  out.push({pace:label,meanMinutes:Math.round(minutes/trips),haltPct:+(100*halt/trips).toFixed(1),dangerPct:+(100*danger/trips).toFixed(1),
    'Erstsicht bei Gefahr (PER 16)':Math.round(100*first/Math.max(1,danger))+'%','Gefahr ohne Erstsicht je Reise':+(100*(danger-first)/trips).toFixed(1)+'%'});
}
console.table(out);
