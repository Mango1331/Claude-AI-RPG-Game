// Probe 8 (prototype "Lagerwahl"): the engine's own pause window (pulseClaimPause, frequency unchanged) plus
// three camp choices that change only the consequences (U6-B): Feuer (recovery x1.5, weather no cut, no hiding),
// verdeckt (cold camp: a danger must find the camp: group detection vs his AGI stealth, night +20%),
// Wache (today: watch check vs moderate 6; prototype: vs the group's detection) - watcher recovers nothing.
const E='/home/user/Claude-AI-RPG-Game/avereth-engine';
const {loadProductContent}=await import(E+'/tests/helpers.js');
const {campaign}=await import(E+'/tests/v4/patch8_lib.js');
const {atlasPlaces}=await import(E+'/src/v4/geography.js');
const {pulseBegin,pulseClaimPause}=await import(E+'/src/v4/pulse.js');
const {scaleCreature}=await import(E+'/src/npcgen.js');
const {checkChance}=await import(E+'/src/checks.js');
const c=await loadProductContent();
const s=(await campaign(c,{seed:1})).state();
for(const [id,a] of atlasPlaces) if(a.kind==='settlement' || a.type==='wild' || a.type==='scene') s.places[id]={id,name:a.name,atlas:id,parent:a.type==='wild'?a.up:a.realm,realm:a.realm,kind:a.kind,known:'visited',tags:[]};
const anchorOf=id=>c.monsters.anchors.find(a=>a.id===id);
const det=g=>{if(!g?.anchor)return 6;const lv=g.levels?Math.round((g.levels[0]+g.levels[1])/2):4;return scaleCreature(anchorOf(g.anchor),lv,'normal',c).init;};
const areas=['vale-01c','vale-09c','dusk-11c','cael-04b','fang-12d'];
const N=300;
for(const [label,start,minutes] of [['Schlaf 22:00, 8 h',1320,480],['Rast 14:00, 2 h',840,120]]){
  const rows=[];
  for(const [build,AGI] of [['Mage AGI 5',5],['Rogue AGI 23',23]]){
    const acc={fire:{fight:0,rec:0},cold:{fight:0,rec:0},today:{fight:0,rec:0}};let n=0,dangers=0;
    for(const area of areas)for(let seed=1;seed<=N;seed++){
      s.places['loc.camp']={id:'loc.camp',name:'Fern clearing',kind:'site',parent:area,realm:s.places[area].realm,known:'visited',tags:[]};
      s.scene.at='loc.camp';s.rng.seed=seed;s.meta.seed=seed;s.clock.minute=start;s.pulse={counts:{},recent:[]};s.turn=10;
      const cmd={type:'activity',kind:'rest',minutes,seq:1};
      const ctx={pulse:pulseBegin(s,c,[cmd],{c:true}),extra:[],auth:{gos:[]},resolutions:[]};
      let d;const cut=pulseClaimPause(s,c,ctx,e=>{if(e.t==='pulse.rolled')d=e.d;},cmd,minutes,[cmd],null);
      n++;const night=start>=1320||start<360;
      const booked=cut&&!cut.at_end?cut.after_min:minutes;
      // today: any cut ends the rest; danger = a fight
      acc.today.rec+=10*booked/60; if(d?.kind==='danger'&&d.open)acc.today.fight++;
      // fire: weather obstacle does not cut (like shelter); recovery x1.5; danger always a fight
      const weather=d?.open&&d.kind==='obstacle'&&d.cue==='weather';
      acc.fire.rec+=15*(weather?minutes:booked)/60; if(d?.kind==='danger'&&d.open)acc.fire.fight++;
      // cold hidden camp: a danger finds the camp only on a failed stealth (AGI, night +20%); if it passes, the rest goes on
      if(d?.kind==='danger'&&d.open){dangers++;const pass=checkChance(AGI,det(d.encounter?.group),[night?20:0]).chance/100;
        acc.cold.fight+=1-pass; acc.cold.rec+=10*(pass*minutes+(1-pass)*booked)/60;} else acc.cold.rec+=10*booked/60;
    }
    const f=x=>+(100*x/n).toFixed(1);
    rows.push({build,'Kampf heute %':f(acc.today.fight),'HP% heute':Math.round(acc.today.rec/n),'Feuer: Kampf %':f(acc.fire.fight),'Feuer: HP%':Math.round(acc.fire.rec/n),'verdeckt: Kampf %':f(acc.cold.fight),'verdeckt: HP%':Math.round(acc.cold.rec/n),'Gefahrfenster':dangers});
  }
  console.log(label);console.table(rows);
}
