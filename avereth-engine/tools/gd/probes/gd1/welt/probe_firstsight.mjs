// Probe 6 (prototype "Erstsicht"): who sees whom first in the engine's own road danger windows?
// Engine part unchanged (roadPulse decides halt, kind, group). Prototype part: one opposed check
// best party PER vs the group's detection (fixed 5 today; prototype: the creature's scaled init).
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
const routes=[['alderwatch','matwick'],['mast-end','asterhall'],['redhurdle','blackgate'],['thornheart','peltwater'],['tine','high-wool'],['highfair','shellbank']];
const dangers=[];
for(const [a,b] of routes){const from='town.'+a,to='town.'+b;s.scene.at=from;s.scene.passage=null;const plan=travelPlan(s,c,from,to);
  for(const minute of [540,1150,1380])for(let seed=1;seed<=300;seed++){s.rng.seed=seed;s.meta.seed=seed;s.clock.minute=minute;s.pulse={counts:{},recent:[]};s.turn=3;
    const d=roadPulse(s,c,{type:'travel',seq:1,leg:{seq:1,minute,go:{to},from}},plan);
    if(d?.halt&&d.kind==='danger')dangers.push({route:a+'-'+b,phase:d.road.site.phase,g:d.encounter?.group||null,family:d.encounter?.family});}}
console.log('danger halts sampled:',dangers.length,'| with creature group:',dangers.filter(x=>x.g?.anchor).length,'| npc group:',dangers.filter(x=>x.g?.npc).length,'| no cast:',dangers.filter(x=>!x.g).length);
const anchorOf=id=>c.monsters.anchors.find(a=>a.id===id);
const det=(x,mode)=>{ if(mode==='fixed')return 5; const g=x.g; if(!g?.anchor)return 5*(1+0.05*4); // people: human baseline, mid-F
  const lv=g.levels?Math.round((g.levels[0]+g.levels[1])/2):4; return scaleCreature(anchorOf(g.anchor),lv,'normal',c).init;};
const builds=[['Mage L10 (PER 5)',5],['Warrior L14 + scout companion PER 16',16],['Rogue L8 (PER 23)',23],['Rogue L14 (PER 38)',38]];
const table=[];
for(const [name,per] of builds){
  const row={build:name};
  for(const mode of ['fixed','init']){
    for(const mod of [['plain',0],['cautious +20%',20]]){
      let sum=0;for(const x of dangers){const night=x.phase!=='day'?-20:0;sum+=checkChance(per,det(x,mode),[night+mod[1]]).chance;}
      row[`${mode} ${mod[0]}`]=Math.round(sum/dangers.length)+'%';
    }
  }
  table.push(row);
}
console.table(table);
const mean=a=>a.reduce((x,y)=>x+y,0)/a.length;
console.log('mean group detection fixed 5 vs init-based',mean(dangers.map(x=>det(x,'init'))).toFixed(1));
console.log('group sizes',JSON.stringify(dangers.reduce((m,x)=>{const k=x.g?.count??'?';m[k]=(m[k]||0)+1;return m;},{})));
