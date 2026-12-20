// Probe: build decision weight (stats × kit) vs 2 equal boars, A0 .324 tools/sim/combat.mjs simulate(), SHORT, 'skill'.
import {load,simulate} from '/home/user/Claude-AI-RPG-Game/avereth-engine/tools/sim/combat.mjs';
const c=await load();
const KITS={mage:{aoe:['mage.flame_lance','mage.arcane_wave'],single:['mage.arcane_bolt','mage.arcane_ward']},rogue:{aoe:['rogue.fan_of_blades','rogue.evasive_step'],single:['rogue.guarded_cut','rogue.piercing_thrust']},warrior:{aoe:['warrior.cleave','warrior.guard'],single:['warrior.heavy_slash','warrior.guard']}};
const STATS={mage:{favored:{INT:1,WIL:1},balanced:{INT:2,WIL:1,VIT:2},glass:{INT:1}},rogue:{favored:{AGI:1,PER:1},balanced:{AGI:2,PER:1,VIT:2},glass:{AGI:1}},warrior:{favored:{STR:1,VIT:1},balanced:{STR:2,VIT:2,AGI:1},glass:{STR:1}}};
for(const cls of ['mage','rogue','warrior'])for(const L of [5,10,20])for(const [kn,kit] of Object.entries(KITS[cls]))for(const [sn,st] of Object.entries(STATS[cls])){
 let w=0,hp=0,n=0;for(let s=0;s<30;s++){let r;try{r=simulate(c,{id:'x',pc:{class:cls,level:L,skills:kit,stats:st},opponent:{anchor:'boar',level:L,count:2},band:'SHORT',tactic:'skill'},4000+s);}catch(e){console.log(cls,L,kn,sn,'ERR',e.message);break;}if(r.errors.length)continue;n++;if(r.outcome==='pc'){w++;hp+=r.combatants.pc.hp/r.combatants.pc.fixed.max_hp;}}
 console.log(`${cls} L${L} kit=${kn} stats=${sn}: win ${w}/${n} hpLeft ${w?Math.round(100*hp/w):'-'}%`);
}
