// Probe: what potions (minor action via fe.belt) buy in a hard fight, compared to gear for the same gold.
const ROOT='/home/user/Claude-AI-RPG-Game/avereth-engine';
const sim=await import(ROOT+'/tools/sim/combat.mjs');
const items=await import(ROOT+'/src/v4/items.js');
const {scaleCreature}=await import(ROOT+'/src/npcgen.js');
const {Dice}=await import(ROOT+'/src/rng.js');
const {initEncounter,runCombat,terminal,alive}=await import(ROOT+'/src/combat.js');
const {deriveCharacter}=await import(ROOT+'/src/derived.js');
const c=await sim.load();
function fight(build, gear, potions, foe, seed, at=0.4, barrierPct=0){
  const s=sim.character(c,build); const sh=s.entities.pc.sheet;
  for (const [slot,p] of Object.entries(gear)) if(p) sh.equipment[slot]=items.wornPiece(p,{id:'probe_'+slot,name:items.gearOfferName(p)});
  const dv=deriveCharacter(sh,c); Object.assign(sh,{hp:dv.maxHp,mp:dv.maxMp,sta:dv.maxSta});
  const prof=items.itemProfile(c,{name:'Healing Potion'});
  if (potions) s.objects['obj.pot']={id:'obj.pot',name:'Healing Potion',kind:'item',stack:true,qty:potions,holder:{entity:'pc'},use:'consumable',profile:prof,marks:[],for_quests:[]};
  const a=c.anchors.get(foe.anchor); const ids=[];
  for(let i=0;i<foe.count;i++){const id='foe'+i;s.entities[id]={id,kind:'creature',name:a.name,anchor:a.id,profile:scaleCreature(a,foe.level,foe.type||'normal',c),status:'alive',location:s.scene.location};ids.push(id);}
  for(const id of ids){s.scene.positions[id]={band:'SHORT',cover:'none'};s.scene.awareness[id]='aware';}
  const dice=new Dice(seed);
  const enc=initEncounter(s,c,dice,{actor:'pc',target:ids[0],engage:true},ids.map(id=>({id,side:'hostile'})),'probe',{c:true});
  if (barrierPct){ const pc0=enc.combatants.pc; const v=Math.round(pc0.fixed.max_hp*barrierPct); pc0.current.effects.push({kind:'barrier',hp:v,value:v,source:'inn',expires:'encounter',name:'Well rested',round:0}); }
  const ctx={state:s,content:c,dice,enc,c:true}; let steps=0, drunk=0;
  while(!terminal(ctx.enc)&&ctx.enc.round<=60&&steps++<180){
    let act=sim.choose(ctx,'skill'); const pc=ctx.enc.combatants.pc; const pot=s.objects['obj.pot'];
    if (act && act.kind==='attack' && !act.move && pot?.qty>0 && pc.current.hp<=at*pc.fixed.max_hp) act={phase:[{kind:'item',item:'obj.pot'},{...act}]};
    else if (act && act.kind==='attack' && act.move && pot?.qty>0 && pc.current.hp<=at*pc.fixed.max_hp) act={phase:[{kind:'item',item:'obj.pot'},{...act,move:undefined}]};
    const r=runCombat(ctx,act);
    if (r.illegal && act.phase) { const r2=runCombat(ctx,act.phase[1]); for(const x of r2.records) if(x.kind==='item'&&x.actor==='pc'){pot.qty--;drunk++;} continue; }
    for(const x of r.records) if(x.kind==='item'&&x.actor==='pc'){pot.qty--;drunk++;}
    if(r.illegal)break;
  }
  const pc=ctx.enc.combatants.pc;
  return {win: Object.values(ctx.enc.combatants).filter(x=>x.side==='hostile').every(x=>!alive(x)) && !pc.current.defeated, rounds:ctx.enc.round, hpLeft:pc.current.hp/pc.fixed.max_hp, drunk};
}
const N=150;
const runs=(build,gear,pots,foe,bp=0)=>{let w=0,r=0,h=0,d=0;for(let i=0;i<N;i++){const x=fight(build,gear,pots,foe,5000+i,0.4,bp);w+=x.win;r+=x.rounds;h+=x.hpLeft;d+=x.drunk;}return `win ${(w/N*100).toFixed(0)}% · rounds ${(r/N).toFixed(1)} · HP left ${(h/N*100).toFixed(0)}% · potions drunk ${(d/N).toFixed(2)}`;};
const W=(q,base='sword')=>items.gearOfferProfile(c,{base,quality:q,rank:'F'});
const war={class:'warrior',skills:['warrior.quick_slash','warrior.cleave'],level:8};
const mage={class:'mage',skills:['mage.forked_ember','mage.arcane_ward'],level:8};
console.log('F common Healing Potion:', items.priceOf(c,items.itemProfile(c,{name:'Healing Potion'})),'gold, dose', items.restoreText({entities:{pc:{sheet:sim.character(c,war).entities.pc.sheet}}},c,items.itemProfile(c,{name:'Healing Potion'})));
for (const [label,b,foe] of [['Warrior L8 vs 4 wolves L8',war,{anchor:'wolf',level:8,count:4}],['Warrior L8 vs boar L10 elite',war,{anchor:'boar',level:10,count:1,type:'elite'}],['Mage L8 vs 3 wolves L8',mage,{anchor:'wolf',level:8,count:3}]]){
  console.log('\n== '+label);
  for (const p of [0,1,2,3]) console.log(` ${p} potions (${p*24} g):`, runs(b,{},p,foe));
  console.log(' fine chainmail (94 g):', runs(b,{armor:W('fine','chainmail')},0,foe));
  for (const bp of [0.08,0.12,0.16]) console.log(` inn+meal barrier ${bp*100}% maxHP (10 g):`, runs(b,{},0,foe,bp));
  console.log(' inn barrier 12% + 1 potion (34 g):', runs(b,{},1,foe,0.12));
  console.log(' superior sword (260 g):', runs(b,{weapon:W('superior')},0,foe));
}
