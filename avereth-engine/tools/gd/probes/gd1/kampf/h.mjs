// Probe harness (read-only use of the engine). Policies beyond tools/sim/combat.mjs: minor actions, AoE awareness.
const ROOT='/home/user/Claude-AI-RPG-Game/avereth-engine';
const sim=await import(ROOT+'/tools/sim/combat.mjs');
const {skillOf}=await import(ROOT+'/src/content.js');
const {Dice}=await import(ROOT+'/src/rng.js');
const C=await import(ROOT+'/src/combat.js');
export const {load,setup,character}=sim;
export {skillOf,Dice,C};
const legalPhase=(ctx,phase)=>{const trial={...ctx,enc:structuredClone(ctx.enc),state:structuredClone(ctx.state),dice:new Dice(ctx.dice.seed,ctx.dice.n)};
 const r=phase.length===1?(phase[0].kind==='attack'?C.attackAction(trial,'pc',phase[0].target,phase[0].skill,{move:phase[0].move}):phase[0].kind==='skill'?C.skillAction(trial,'pc',phase[0].skill,{dir:phase[0].dir}):{}) : C.orderedPhase(trial,phase);
 return !(r.illegal||r.records?.some(x=>x.illegal));};
export function knownSkills(ctx){const me=ctx.enc.combatants.pc;return Object.keys(me.fixed.actions).map(id=>skillOf(ctx.content,id,ctx.state)).filter(Boolean);}
export function hostiles(ctx){return Object.values(ctx.enc.combatants).filter(x=>x.side==='hostile'&&C.alive(x)&&!x.current.surrendered);}
// policy(ctx) -> action for runCombat
export const policies={
 basic:ctx=>sim.choose(ctx,'basic'),
 skill:ctx=>sim.choose(ctx,'skill'),
 defensive:ctx=>sim.choose(ctx,'defensive'),
 resource:ctx=>sim.choose(ctx,'resource'),
 // attack with strongest legal single attack; if an area skill catches >=2, use it; add Guard/minor defense if legal
 smart:ctx=>smart(ctx,{minorDef:true,aoe:true}),
 smartNoMinor:ctx=>smart(ctx,{minorDef:false,aoe:true}),
};
function rawOf(ctx,k){const me=ctx.enc.combatants.pc;const a=k.attack;let r=a.base;for(const t of a.scaling)r+=me.fixed.stats[t.stat]*t.coef;r+=(a.uses==='MATK'?me.fixed.matk:me.fixed.atk)*(a.share||0);return r*(k.strikes||1);}
export function smart(ctx,{minorDef=true,aoe=true}={}){
 const me=ctx.enc.combatants.pc,foes=hostiles(ctx);if(!foes.length)return null;
 const known=knownSkills(ctx);
 const attacks=known.filter(k=>k.attack);
 const defs=known.filter(k=>!k.attack&&k.effects?.some(e=>['temp_def','temp_mdef','barrier','incoming_damage_reduction'].includes(e.kind)));
 // lowest-hp target first (focus fire)
 const targets=[...foes].sort((a,b)=>a.current.hp-b.current.hp);
 const cands=[];
 for(const t of targets)for(const k of attacks){
   const isArea=k.effects?.some(e=>e.kind==='area');
   let score=rawOf(ctx,k);
   if(isArea){const n=foes.length; score*= aoe? Math.min(n, 3):1;}
   cands.push({k,t,score});
 }
 cands.sort((a,b)=>b.score-a.score);
 for(const c of cands){
   for(const mv of [null,'closer']){
     const atk={kind:'attack',skill:c.k.id,target:c.t.id,...(mv?{move:mv}:{})};
     if(!legalPhase(ctx,[atk]))continue;
     if(minorDef&&!mv){for(const d of defs){const ph=[{kind:'skill',skill:d.id},{kind:'attack',skill:c.k.id,target:c.t.id}];if(legalPhase(ctx,ph))return {phase:ph};}}
     return atk;
   }
 }
 return {kind:'move',dir:'closer',target:targets[0].id};
}
export function run(c,scenario,seed,policy,{maxRounds=60}={}){
 const ctx=setup(c,scenario,seed);const recs=[];let steps=0,illegal=0;
 ctx.enc.trigger_done=true;{const r0=C.runCombat(ctx,null);recs.push(...r0.records);}
 while(!C.terminal(ctx.enc)&&ctx.enc.round<=maxRounds&&steps++<maxRounds*3){const act=policy(ctx);const r=C.runCombat(ctx,act);recs.push(...r.records);if(r.illegal){illegal++;const r2=C.runCombat(ctx,sim.choose(ctx,'basic'));recs.push(...r2.records);if(r2.illegal)break;}}
 const pc=ctx.enc.combatants.pc,hs=Object.values(ctx.enc.combatants).filter(x=>x.side==='hostile');
 const outcome=pc.current.escaped?'escape':pc.current.defeated?'loss':hs.every(x=>!C.alive(x))?'win':'draw';
 const pcRecs=recs.filter(r=>r.actor==='pc');
 return {outcome,rounds:ctx.enc.round,hpLost:pc.fixed.max_hp-pc.current.hp,maxHp:pc.fixed.max_hp,hpPct:(pc.fixed.max_hp-pc.current.hp)/pc.fixed.max_hp,
  sta:pc.current.sta,mp:pc.current.mp,maxSta:pc.fixed.max_sta,maxMp:pc.fixed.max_mp,illegal,
  pcActions:pcRecs.map(r=>r.skill||r.kind),foeDmg:recs.filter(r=>r.actor!=='pc').flatMap(r=>r.strikes||[]).map(s=>(s.hp_before??0)-(s.hp_after??0)),
  pcDmg:pcRecs.flatMap(r=>r.strikes||[]).map(s=>(s.hp_before??0)-(s.hp_after??0)),crits:pcRecs.flatMap(r=>r.strikes||[]).filter(s=>s.crit).length,strikes:pcRecs.flatMap(r=>r.strikes||[]).length,ctx};
}
export function stats(arr){const n=arr.length;if(!n)return {n:0};const m=arr.reduce((a,b)=>a+b,0)/n;const sd=Math.sqrt(arr.reduce((a,b)=>a+(b-m)**2,0)/n);return {n,mean:+m.toFixed(2),sd:+sd.toFixed(2),min:Math.min(...arr),max:Math.max(...arr)};}
export const KITS={
 shield:{class:'warrior',skills:['warrior.bell_catch','warrior.guard']},
 shieldHS:{class:'warrior',skills:['warrior.heavy_slash','warrior.guard']},
 shieldCleave:{class:'warrior',skills:['warrior.cleave','warrior.guard']},
 longsword:{class:'warrior',skills:['warrior.wake_cut','warrior.stormstep']},
 lsCleave:{class:'warrior',skills:['warrior.heavy_slash','warrior.cleave']},
 runebook:{class:'mage',skills:['mage.flame_lance','mage.arcane_wave']},
 runebookWard:{class:'mage',skills:['mage.folded_road','mage.arcane_bolt']},
 staff:{class:'mage',skills:['mage.forked_ember','mage.thunderstone']},
 dagger:{class:'rogue',skills:['rogue.blind_angle','rogue.twin_fang']},
 daggerFan:{class:'rogue',skills:['rogue.twin_fang','rogue.fan_of_blades']},
 bow:{class:'rogue',skills:['rogue.reedline_shot','ranger.power_shot']},
};
