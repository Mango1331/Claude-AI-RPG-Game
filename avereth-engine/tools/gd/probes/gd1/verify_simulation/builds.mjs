import {load,simulate} from '/home/user/Claude-AI-RPG-Game/avereth-engine/tools/sim/combat.mjs';
const c=await load();
const KITS={mage:{aoe:['mage.flame_lance','mage.arcane_wave'],single:['mage.arcane_bolt','mage.arcane_ward']},rogue:{aoe:['rogue.fan_of_blades','rogue.evasive_step'],single:['rogue.guarded_cut','rogue.piercing_thrust']},warrior:{aoe:['warrior.cleave','warrior.guard'],single:['warrior.heavy_slash','warrior.guard']}};
const STATS={mage:{favored:{INT:1,WIL:1},balanced:{INT:2,WIL:1,VIT:2},focus:{INT:1},intvit:{INT:1,VIT:1}},rogue:{favored:{AGI:1,PER:1},balanced:{AGI:2,PER:1,VIT:2},focus:{AGI:1},agivit:{AGI:1,VIT:1}},warrior:{favored:{STR:1,VIT:1},balanced:{STR:2,VIT:2,AGI:1},focus:{STR:1}}};
const OPP=[['wolf',1],['boar',2],['spirit',1],['spirit',2],['goblin',3],['goblin_shaman',1],['skeleton',2]];
const args=process.argv.slice(2);const classes=args.length?args:['mage','rogue','warrior'];
for(const cls of classes)for(const L of [5,10,20])for(const [an,cnt] of OPP){
 const row=[];
 for(const [kn,kit] of Object.entries(KITS[cls]))for(const [sn,st] of Object.entries(STATS[cls])){
  let w=0,n=0,e=0;for(let s=0;s<20;s++){let r;try{r=simulate(c,{id:'x',pc:{class:cls,level:L,skills:kit,stats:st},opponent:{anchor:an,level:L,count:cnt},band:'SHORT',tactic:'skill'},4000+s);}catch(err){row.push(`${kn}/${sn}:ERR`);n=-1;break;}if(r.errors.length){e++;continue;}n++;if(r.outcome==='pc')w++;}
  if(n>=0)row.push(`${kn}/${sn}:${w}/${n}`);
 }
 console.log(`${cls} L${L} ${an}x${cnt} | ${row.join(' ')}`);
}
