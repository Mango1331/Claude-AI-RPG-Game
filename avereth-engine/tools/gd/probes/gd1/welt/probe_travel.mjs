// Probe 1: what does a trip look like mechanically? Many seeds x times x routes.
// Read-only: uses the engine modules exactly as tools/pulse_catalog.mjs does.
const E='/home/user/Claude-AI-RPG-Game/avereth-engine';
const {loadProductContent}=await import(E+'/tests/helpers.js');
const {campaign}=await import(E+'/tests/v4/patch8_lib.js');
const {atlasPlaces}=await import(E+'/src/v4/geography.js');
const {pulseBegin,pulseFinish,pulseClaimLeg}=await import(E+'/src/v4/pulse.js');
const {travelPlan}=await import(E+'/src/v4/routes.js');
const c=await loadProductContent();
const s=(await campaign(c,{seed:1})).state();
for(const [id,a] of atlasPlaces) if(a.kind==='settlement' || a.type==='wild') {
    s.places[id]={id,name:a.name,atlas:id,parent:a.realm,realm:a.realm,kind:a.kind,known:a.type==='wild'?'visited':'reported',tags:[]};
}
const routes=[['alderwatch','matwick'],['alderwatch','crownheart'],['mast-end','asterhall'],['redhurdle','blackgate'],['thornheart','peltwater'],['tine','high-wool'],['highfair','shellbank']];
const N=200;
const out={};
for(const [a,b] of routes){
  const from='town.'+a,to='town.'+b;
  if(!s.places[from]||!s.places[to]){console.log('missing',from,to);continue;}
  s.scene.at=from; s.scene.passage=null;
  const plan=travelPlan(s,c,from,to);
  for(const [label,minute] of [['day',540],['evening',1150],['night',1380]]){
    const st={trips:0,quiet:0,passing:0,halt:0,danger:0,obstacleHalt:0,windows:0,openWindows:0,kinds:{},firstStopAfter:[],superior:0,groupSizes:[]};
    for(let seed=1;seed<=N;seed++){
      s.rng.seed=seed; s.meta=s.meta||{}; s.meta.seed=seed; s.clock.minute=minute; s.pulse={counts:{},recent:[]};
      const go={to,seq:1,mode:'travel'},command={type:'go',to,seq:1};
      const ctx={pulse:pulseBegin(s,c,[command],{c:true}),extra:[],auth:{gos:[go]},resolutions:[{seq:1,status:'ok'}]};
      let d; const emit=e=>{if(e.t==='pulse.rolled')d=e.d;};
      pulseClaimLeg(s,c,ctx,emit,command,go,[command]); pulseFinish(s,c,ctx,emit,[command]);
      st.trips++;
      const checks=d?.road?.checks||[];
      st.windows+=checks.length; st.openWindows+=checks.filter(x=>x[1]).length;
      for(const [,k] of checks) if(k) st.kinds[k]=(st.kinds[k]||0)+1;
      if(!d?.open) st.quiet++; else if(d.halt){st.halt++; st.firstStopAfter.push(d.road.site.after); if(d.kind==='danger'){st.danger++; if(d.encounter?.superior)st.superior++; if(d.encounter?.group?.count)st.groupSizes.push(d.encounter.group.count);} else st.obstacleHalt++;} else st.passing++;
    }
    const avg=a=>a.length?Math.round(a.reduce((x,y)=>x+y,0)/a.length):null;
    out[`${a}->${b} ${plan?.minutes}min ${label}`]={quiet:st.quiet/N,passingOnly:st.passing/N,halt:st.halt/N,dangerHalt:st.danger/N,obstacleHalt:st.obstacleHalt/N,windowsPerTrip:+(st.windows/N).toFixed(2),openPerTrip:+(st.openWindows/N).toFixed(2),meanHaltAfterMin:avg(st.firstStopAfter),superiorDanger:st.superior,meanGroup:avg(st.groupSizes),kinds:st.kinds};
  }
}
console.log(JSON.stringify(out,null,1));
