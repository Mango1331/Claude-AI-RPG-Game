// Probe 2: sleeping out in the land. How often is a night cut short, by what, and what does shelter/watch change?
const E='/home/user/Claude-AI-RPG-Game/avereth-engine';
const {loadProductContent}=await import(E+'/tests/helpers.js');
const {campaign}=await import(E+'/tests/v4/patch8_lib.js');
const {atlasPlaces}=await import(E+'/src/v4/geography.js');
const {pulseBegin,pulseFinish,pulseClaimPause,pauseSafety}=await import(E+'/src/v4/pulse.js');
const {Dice}=await import(E+'/src/rng.js');
const c=await loadProductContent();
const s=(await campaign(c,{seed:1})).state();
for(const [id,a] of atlasPlaces) if(a.kind==='settlement' || a.type==='wild' || a.type==='scene') {
  s.places[id]={id,name:a.name,atlas:id,parent:a.type==='wild'?a.up:a.realm,realm:a.realm,kind:a.kind,known:'visited',tags:[]};
}
// a wilderness with a booked population, a sheltered site, and an ordinary site
const wild='vale-01c';
s.places['loc.overhang']={id:'loc.overhang',name:'Rock overhang',kind:'site',parent:wild,realm:s.places[wild].realm,known:'visited',tags:[]};
s.places['loc.clearing']={id:'loc.clearing',name:'Fern clearing',kind:'site',parent:wild,realm:s.places[wild].realm,known:'visited',tags:[]};
const N=400;
const res={};
for(const at of ['loc.clearing','loc.overhang']){
  for(const [label,start,minutes] of [['sleep 22:00 8h',1320,480],['rest 14:00 2h',840,120],['rest 19:30 1h',1170,60]]){
    for(const watch of [false,true]){
      const st={n:0,cut:0,atEnd:0,open:0,byKind:{},sheltered:0,meanAfter:[],lostHpPct:[],seen:0,unseen:0};
      for(let seed=1;seed<=N;seed++){
        s.scene.at=at; s.rng.seed=seed; s.meta=s.meta||{}; s.meta.seed=seed; s.clock.minute=start; s.pulse={counts:{},recent:[]}; s.turn=10;
        const kind=label.startsWith('sleep')?'sleep':'rest';
        const cmd={type:'activity',kind:watch?'wait':kind,minutes,seq:1,watch};
        const ctx={pulse:pulseBegin(s,c,[cmd],{c:true}),extra:[],auth:{gos:[]},resolutions:[]};
        let d; const emit=e=>{if(e.t==='pulse.rolled')d=e.d;};
        const cut=pulseClaimPause(s,c,ctx,emit,cmd,minutes,[cmd],Dice.from({...s,rng:{seed,n:0}}));
        st.n++;
        if(d?.open){st.open++; st.byKind[d.kind]=(st.byKind[d.kind]||0)+1;}
        if(d?.sheltered)st.sheltered++;
        if(cut){ if(cut.at_end)st.atEnd++; else {st.cut++; st.meanAfter.push(cut.after_min); st.lostHpPct.push(10*(minutes-cut.after_min)/60);} if(cut.watch?.seen===true)st.seen++; if(cut.watch?.seen===false)st.unseen++; }
      }
      const avg=a=>a.length?+(a.reduce((x,y)=>x+y,0)/a.length).toFixed(1):null;
      res[`${at} ${label} ${watch?'(PC watches, no recovery)':''} safety=${pauseSafety(s,c,at,null)}`]={open:st.open/N,cutShort:st.cut/N,eventAtEnd:st.atEnd/N,byKind:st.byKind,shelterKeptWeather:st.sheltered,meanCutAfterMin:avg(st.meanAfter),meanLostHpPctOfMax:avg(st.lostHpPct),watchSeen:st.seen,watchMissed:st.unseen};
    }
  }
}
console.log(JSON.stringify(res,null,1));
