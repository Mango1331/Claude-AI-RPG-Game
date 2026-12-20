// Probe 4: how dense are atlas landmarks (R ruins, F groves, H heights, named sites) around towns? Travel minutes.
const E='/home/user/Claude-AI-RPG-Game/avereth-engine';
const {loadProductContent}=await import(E+'/tests/helpers.js');
const {campaign}=await import(E+'/tests/v4/patch8_lib.js');
const {atlasPlaces,parentOf}=await import(E+'/src/v4/geography.js');
const {travelPlan}=await import(E+'/src/v4/routes.js');
const c=await loadProductContent();
const s=(await campaign(c,{seed:1})).state();
for(const [id,a] of atlasPlaces) if(['city','village','scene','wild','R','F','H','site','D'].includes(a.type)) {
  const parent=a.type==='wild'?a.up:['R','F','H','site','D'].includes(a.type)?a.up:a.realm;
  s.places[id]={id,name:a.name,atlas:id,parent,realm:a.realm,kind:a.kind==='site'?'site':a.kind,known:'reported',tags:[],...(a.type==='D'?{dungeon:{real:true}}:{})};
}
const towns=[...atlasPlaces.values()].filter(r=>['city','village'].includes(r.type));
const marks=[...atlasPlaces.values()].filter(r=>['R','F','H','site'].includes(r.type));
const per={};let all=[];
for(const t of towns.slice(0,107)){
  s.scene.at=t.id; s.scene.passage=null;
  const near=[];
  for(const m of marks.filter(m=>m.realm===t.realm)){
    const p=travelPlan(s,c,t.id,m.id); if(p?.minutes) near.push(p.minutes);
  }
  near.sort((a,b)=>a-b);
  all.push({town:t.name,within180:near.filter(x=>x<=180).length,within480:near.filter(x=>x<=480).length,nearest:near[0]});
}
const avg=k=>(all.reduce((a,r)=>a+(r[k]??0),0)/all.length).toFixed(1);
console.log('towns',all.length,'| landmarks within 3h (mean)',avg('within180'),'| within 8h',avg('within480'),'| nearest landmark minutes (mean)',avg('nearest'));
console.log(all.slice(0,8));
// risk of the wild area each landmark lies in
const risk={};for(const m of marks){const w=atlasPlaces.get(m.up);const k=m.type+':risk'+(w?.risk??'?');risk[k]=(risk[k]||0)+1;}
console.log(risk);
