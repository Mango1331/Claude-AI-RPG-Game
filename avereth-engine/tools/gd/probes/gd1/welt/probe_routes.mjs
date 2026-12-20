// Probe 3: is there a real route choice hidden in the engine? fast vs sheltered (already computed, display-only today).
const E='/home/user/Claude-AI-RPG-Game/avereth-engine';
const {loadProductContent}=await import(E+'/tests/helpers.js');
const {campaign}=await import(E+'/tests/v4/patch8_lib.js');
const {atlasPlaces}=await import(E+'/src/v4/geography.js');
const {roadPulse}=await import(E+'/src/v4/pulse.js');
const {travelPlan}=await import(E+'/src/v4/routes.js');
const c=await loadProductContent();
const s=(await campaign(c,{seed:1})).state();
for(const [id,a] of atlasPlaces) if(a.kind==='settlement' || a.type==='wild') {
  s.places[id]={id,name:a.name,atlas:id,parent:a.realm,realm:a.realm,kind:a.kind,known:a.type==='wild'?'visited':'reported',tags:[]};
}
const towns=Object.values(s.places).filter(p=>p.kind==='settlement' && p.atlas).map(p=>p.id);
const pairs=[];
for(const a of towns) for(const b of towns) if(a<b){
  s.scene.at=a; s.scene.passage=null;
  const f=travelPlan(s,c,a,b), h=travelPlan(s,c,a,b,{prefer:'sheltered'});
  if(!f||!h||!f.legs.some(l=>l.kind==='road'))continue;
  const sig=p=>p.legs.map(l=>l.index??l.kind).join('/');
  if(f.minutes>600)continue; // one day's leg at most
  pairs.push({a,b,fast:f.minutes,shel:h.minutes,diff:sig(f)!==sig(h),f,h});
}
const differ=pairs.filter(p=>p.diff);
console.log('town pairs with a road route <=600 min:',pairs.length,'; sheltered differs:',differ.length);
const extra=differ.map(p=>p.shel-p.fast).sort((x,y)=>x-y);
console.log('extra minutes of the sheltered route: min',extra[0],'median',extra[Math.floor(extra.length/2)],'max',extra.at(-1));
// simulate both plans with the engine's own roadPulse
const N=150;
const sim=(plan,from,minute)=>{let halt=0,danger=0,open=0;
  for(let seed=1;seed<=N;seed++){ s.rng.seed=seed; s.meta.seed=seed; s.clock.minute=minute; s.pulse={counts:{},recent:[]}; s.turn=5; s.scene.at=from;
    const d=roadPulse(s,c,{type:'travel',seq:1,leg:{seq:1,minute,go:{to:plan.to},from}},plan);
    if(d?.open)open++; if(d?.halt)halt++; if(d?.halt&&d.kind==='danger')danger++; }
  return {open:open/N,halt:halt/N,danger:danger/N};};
const rows=[];
for(const p of differ.slice(0,400)){
  for(const minute of [540,1380]){
    const F=sim(p.f,p.a,minute),H=sim(p.h,p.a,minute);
    rows.push({pair:p.a+'->'+p.b,minute,fast:p.fast,shel:p.shel,Fd:F.danger,Hd:H.danger,Fh:F.halt,Hh:H.halt});
  }
}
const day=rows.filter(r=>r.minute===540), night=rows.filter(r=>r.minute===1380);
const mean=(a,k)=>+(a.reduce((x,r)=>x+r[k],0)/a.length).toFixed(3);
console.log('DAY   fast: danger-halt',mean(day,'Fd'),'halt',mean(day,'Fh'),'| sheltered: danger-halt',mean(day,'Hd'),'halt',mean(day,'Hh'),'| minutes',mean(day,'fast'),'vs',mean(day,'shel'));
console.log('NIGHT fast: danger-halt',mean(night,'Fd'),'halt',mean(night,'Fh'),'| sheltered: danger-halt',mean(night,'Hd'),'halt',mean(night,'Hh'));
// show the 8 most interesting trade-offs
rows.filter(r=>r.minute===540).map(r=>({...r,gain:r.Fd-r.Hd})).sort((x,y)=>y.gain-x.gain).slice(0,8).forEach(r=>console.log(r.pair,`fast ${r.fast}min danger ${r.Fd} | sheltered ${r.shel}min danger ${r.Hd}`));
// road type mix of all road legs
const types={};for(const p of pairs)for(const l of p.f.legs)if(l.type)types[l.type]=(types[l.type]||0)+l.minutes;
console.log('minutes by road type on fast routes',types);
