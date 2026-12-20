// Probe "Augenhöhe über die Level" (read-only, scratch): equal-level fights on A0 .324 from L1 to L29 (and a D peek at
// L30/35 where the product formulas continue linearly). Uses tools/sim/combat.mjs simulate(); SHORT start, 'skill' policy.
import {load,simulate} from '/home/user/Claude-AI-RPG-Game/avereth-engine/tools/sim/combat.mjs';
const c=await load();
const KIT={warrior:['warrior.cleave','warrior.guard'],mage:['mage.flame_lance','mage.arcane_wave'],rogue:['rogue.fan_of_blades','rogue.evasive_step']};
const N=Number(process.argv[2]||30);
const levels=[1,3,5,8,10,12,14,15,18,20,22,25,29];
const foes=[['wolf',1],['boar',2],['spirit',1],['goblin',2],['armored_beast',1]];
const out=[];
for(const [anchor,count] of foes)for(const cls of Object.keys(KIT)){
 const row={foe:anchor+'x'+count,cls};
 for(const L of levels){
  let w=0,hp=0,rounds=0,err=0,close=0;
  for(let s=0;s<N;s++){
   let r;try{r=simulate(c,{id:'x',pc:{class:cls,level:L,skills:KIT[cls]},opponent:{anchor,level:L,count},band:'SHORT',tactic:'skill'},5000+s);}catch(e){err++;continue;}
   if(r.errors.length){err++;continue;}
   const pc=r.combatants.pc;if(r.outcome==='pc'){w++;const f=pc.hp/pc.fixed.max_hp;hp+=f;if(f<0.25)close++;}rounds+=r.rounds;
  }
  const n=N-err;row['L'+L]=n?`${Math.round(100*w/n)}%/${w?Math.round(100*hp/w):'-'}/${(rounds/n).toFixed(1)}${close?'/c'+close:''}${err?'/e'+err:''}`:'err';
 }
 out.push(row);console.error(row.foe,row.cls);
}
console.log('foe|cls|'+levels.map(l=>'L'+l).join('|'));
for(const r of out)console.log([r.foe,r.cls,...levels.map(l=>r['L'+l])].join('|'));
