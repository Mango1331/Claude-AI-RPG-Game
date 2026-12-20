// Probe: does gear/proficiency close the equal-level gap? A0 .324 balance adapter (tools/sim/balance/engine.mjs).
import {engine} from '/home/user/Claude-AI-RPG-Game/avereth-engine/tools/sim/balance/engine.mjs';
const E=await engine('/home/user/Claude-AI-RPG-Game/avereth-engine');
const rows=[];
for(const cls of ['mage','rogue','warrior'])for(const L of [5,10,15,22,29])for(const [gname,gear] of [['starter','starter'],['fine','fine'],['superior',{weapon:'superior',armor:'superior',rank:L>=15?'E':'F'}],['exceptional',{weapon:'exceptional',armor:'exceptional',rank:L>=15?'E':'F'}]])for(const prof of [1,5]){
 const sc={id:`${cls}-${L}-${gname}-p${prof}`,cls,level:L,style:'balanced',gear,prof,band:'SHORT',tactic:'skill',foe:{anchor:'boar',level:L,count:2}};
 const rr=[];let err=null;for(let s=7001;s<=7030;s++){try{rr.push(E.fight(sc,s));}catch(e){err=e.message;break;}}
 if(err){rows.push(`${sc.id} ERR ${err.slice(0,80)}`);continue;}
 const S=E.summarize(sc,rr);rows.push(`${sc.id} win ${S.wins}/30 hpLeft ${S.winHp?Math.round(S.winHpPct):'-'}% rounds ${S.meanRounds.toFixed(1)} dmg/turn ${S.damagePerTurn.toFixed(0)}`);
}
console.log(rows.join('\n'));
