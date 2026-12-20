const ROOT='/home/user/Claude-AI-RPG-Game/avereth-engine';
const sim=await import(ROOT+'/tools/sim/combat.mjs');
const items=await import(ROOT+'/src/v4/items.js');
const {scaleCreature}=await import(ROOT+'/src/npcgen.js');
const {Dice}=await import(ROOT+'/src/rng.js');
const {initEncounter,runCombat,terminal}=await import(ROOT+'/src/combat.js');
const {deriveCharacter}=await import(ROOT+'/src/derived.js');
const c=await sim.load();
for (const q of [null,'common','superior']){
  const s=sim.character(c,{class:'mage',skills:['mage.forked_ember','mage.arcane_ward'],level:8}); const sh=s.entities.pc.sheet;
  if(q){const p=items.gearOfferProfile(c,{base:'staff',quality:q,rank:'F'}); sh.equipment.weapon=items.wornPiece(p,{id:'probe_weapon',name:'x'});}
  const dv=deriveCharacter(sh,c); Object.assign(sh,{hp:dv.maxHp,mp:dv.maxMp,sta:dv.maxSta});
  const a=c.anchors.get('wolf'); const ids=['foe0','foe1','foe2'];
  for(const id of ids){s.entities[id]={id,kind:'creature',name:a.name,anchor:a.id,profile:scaleCreature(a,8,'normal',c),status:'alive',location:s.scene.location};s.scene.positions[id]={band:'SHORT',cover:'none'};s.scene.awareness[id]='aware';}
  const dice=new Dice(5000); const enc=initEncounter(s,c,dice,{actor:'pc',target:'foe0',engage:true},ids.map(id=>({id,side:'hostile'})),'p',{c:true});
  const ctx={state:s,content:c,dice,enc,c:true}; const acts=[];
  for(let k=0;k<30&&!terminal(enc);k++){const act=sim.choose(ctx,'skill'); acts.push(act?.skill||act?.kind); const r=runCombat(ctx,act); if(r.illegal){acts.push('ILLEGAL:'+r.illegal);break;}}
  console.log(q||'kit', 'MATK', enc.combatants.pc.fixed.matk, 'MP', enc.combatants.pc.fixed.max_mp, acts.slice(0,8).join(','));
}
