// Probe 9 (prototype "Fundorte & Kunde"): each atlas landmark (ruin R, grove F, height H, named site) carries ONE
// seeded find from a closed list: Kunde (a report of another unknown landmark of the realm), Vorrat (a one-time cache
// of the area's rank), Rastplatz (a hidden camp spot), Pruefung (a guarded cache behind an obstacle of the area's rank).
// A player explores from a start town for 3 game days (8 h on the road per day, nearest known target first).
const E='/home/user/Claude-AI-RPG-Game/avereth-engine';
const {loadProductContent}=await import(E+'/tests/helpers.js');
const {campaign}=await import(E+'/tests/v4/patch8_lib.js');
const {atlasPlaces}=await import(E+'/src/v4/geography.js');
const {travelPlan}=await import(E+'/src/v4/routes.js');
const {checkChance}=await import(E+'/src/checks.js');
const {hash32}=await import(E+'/src/util.js');
const c=await loadProductContent();
const s=(await campaign(c,{seed:1})).state();
for(const [id,a] of atlasPlaces) if(['city','village','scene','wild','R','F','H','site'].includes(a.type)) {
  const parent=['wild','R','F','H','site'].includes(a.type)?a.up:a.realm;
  s.places[id]={id,name:a.name,atlas:id,parent,realm:a.realm,kind:a.kind==='site'?'site':a.kind,known:'reported',tags:[]};
}
const marks=[...atlasPlaces.values()].filter(r=>['R','F','H','site'].includes(r.type));
const KIND=['Spur','Spur','Spur','Spur','Vorrat','Vorrat','Vorrat','Rastplatz','Rastplatz','Pruefung'];
const find=(seed,id)=>KIND[parseInt(hash32(`${seed}|find|${id}`),16)%KIND.length];
const riskOf=m=>atlasPlaces.get(m.up)?.risk??2;
const DS=r=>[3,3,6,10,15][r]; // the area's risk as difficulty (easy..very hard); at D+ times (1+0.75R)
const results=[];
for(const start of ['town.alderwatch','town.crownheart','town.blackgate','town.asterhall','town.highfair']){
  for(const PER of [5,16,30]) for(let seed=1;seed<=20;seed++){
    const realm=atlasPlaces.get(start).realm;
    const pool=marks.filter(m=>m.realm===realm);
    // start knowledge: the two nearest landmarks (a tavern tale), nothing else
    let at=start; s.scene.at=at;
    const dist=(a,b)=>{s.scene.at=a;s.scene.passage=null;return travelPlan(s,c,a,b)?.minutes??Infinity;};
    const known=new Set(pool.map(m=>[m.id,dist(start,m.id)]).sort((x,y)=>x[1]-y[1]).slice(0,2).map(x=>x[0]));
    const visited=new Set();let gold=0,caches=0,camps=0,trials=0,reports=0,failed=0,travel=0;
    for(let day=0;day<3;day++){let budget=480;
      while(true){const next=[...known].filter(id=>!visited.has(id)).map(id=>[id,dist(at,id)]).sort((x,y)=>x[1]-y[1])[0];
        if(!next||next[1]>budget)break; budget-=next[1];travel+=next[1];at=next[0];visited.add(at);
        const m=atlasPlaces.get(at),k=find(seed,at),r=riskOf(m);
        const ok=Math.random()<checkChance(PER,DS(r)).chance/100; budget-=30;
        {const unknown=pool.filter(x=>!known.has(x.id));if(unknown.length){const pick=unknown.map(x=>[x,dist(at,x.id)]).sort((p,q)=>p[1]-q[1])[0][0];known.add(pick.id);reports++;}}
        if(!ok){failed++;continue;}
        if(k==='Kunde'){reports++;const unknown=pool.filter(x=>!known.has(x.id));if(unknown.length){const pick=unknown[parseInt(hash32(`${seed}|tip|${at}`),16)%unknown.length];known.add(pick.id);}}
        if(k==='Vorrat'){caches++;gold+=10*r;}
        if(k==='Rastplatz')camps++;
        if(k==='Pruefung'){trials++;gold+=25*r;}
      }
    }
    results.push({start,PER,visited:visited.size,reports,caches,camps,trials,failed,gold,travel});
  }
}
const by={};for(const r of results){const k=r.PER;(by[k]??=[]).push(r);}
for(const [k,v] of Object.entries(by)){const m=f=>+(v.reduce((a,r)=>a+r[f],0)/v.length).toFixed(1);
  console.log(`PER ${k}: Fundorte besucht ${m('visited')} in 3 Tagen, Kunde ${m('reports')}, Vorrat ${m('caches')}, Rastplatz ${m('camps')}, Pruefung ${m('trials')}, Suche erfolglos ${m('failed')}, Gold ${m('gold')}, Reiseminuten ${m('travel')}`);}
