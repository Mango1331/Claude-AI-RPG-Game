// Probe "taktische Tiefe" (read-only, scratch): how much does a better decision change a fight on A0 .324?
// Policies: the harness's fixed policies (basic/skill/defensive/resource) vs. a lookahead policy that, at every own
// decision, tries each legal candidate on private copies and rolls the fight out with the 'skill' policy on K fresh dice
// streams (no clairvoyance: the real dice stay untouched). Score = HP% left on a win, -100 on defeat, -50 on escape.
import {load,setup,choose} from '/home/user/Claude-AI-RPG-Game/avereth-engine/tools/sim/combat.mjs';
import {runCombat,terminal,attackAction,skillAction,alive} from '/home/user/Claude-AI-RPG-Game/avereth-engine/src/combat.js';
import {Dice} from '/home/user/Claude-AI-RPG-Game/avereth-engine/src/rng.js';
import {skillOf} from '/home/user/Claude-AI-RPG-Game/avereth-engine/src/content.js';
const c=await load();
const K=Number(process.argv[2]||3), SEEDS=Number(process.argv[3]||40);
const score=ctx=>{const pc=ctx.enc.combatants.pc;if(pc.current.defeated)return -100;if(pc.current.escaped)return -50;const h=Object.values(ctx.enc.combatants).filter(x=>x.side==='hostile');if(h.every(x=>!alive(x)))return 100*pc.current.hp/pc.fixed.max_hp;return -25;};
const fork=(ctx,dice)=>({...ctx,enc:structuredClone(ctx.enc),state:structuredClone(ctx.state),dice:dice||new Dice(ctx.dice.seed,ctx.dice.n)});
function legal(ctx,act){const t=fork(ctx);const r=act.kind==='attack'?attackAction(t,'pc',act.target,act.skill,{move:act.move}):act.kind==='skill'?skillAction(t,'pc',act.skill):{};return !r.illegal;}
function candidates(ctx){
 const me=ctx.enc.combatants.pc;const foes=Object.values(ctx.enc.combatants).filter(x=>x.side==='hostile'&&alive(x));
 const known=Object.keys(me.fixed.actions).map(id=>skillOf(ctx.content,id,ctx.state)).filter(Boolean);
 const out=[];
 for(const k of known){
  if(k.attack||k.basic||k.weapon_attack){for(const f of foes){const a={kind:'attack',skill:k.id,target:f.id,move:'closer'};if(legal(ctx,a))out.push(a);}}
  else{const a={kind:'skill',skill:k.id};if(legal(ctx,a))out.push(a);}
 }
 if(!out.length&&foes[0])out.push({kind:'move',dir:'closer',target:foes[0].id});
 return out;
}
function play(ctx,pick,max=60){let steps=0;while(!terminal(ctx.enc)&&ctx.enc.round<=max&&steps++<max*3){const a=pick(ctx);const r=runCombat(ctx,a);if(r.illegal){const r2=runCombat(ctx,choose(ctx,'skill'));if(r2.illegal)break;}}return ctx;}
function lookahead(ctx){
 const cs=candidates(ctx);if(cs.length===1)return {a:cs[0],spread:0,n:1};
 const vals=cs.map((a,i)=>{let s=0;for(let j=0;j<K;j++){const t=fork(ctx,new Dice((ctx.dice.seed*31+ctx.dice.n*7+j*7919+i*13)>>>0,0));const r=runCombat(t,a);if(r.illegal){s+=-200;continue;}play(t,x=>choose(x,'skill'));s+=score(t);}return s/K;});
 let b=0;for(let i=1;i<cs.length;i++)if(vals[i]>vals[b])b=i;
 return {a:cs[b],spread:Math.max(...vals)-Math.min(...vals),n:cs.length,vals};
}
const KIT={warrior:['warrior.cleave','warrior.guard'],mage:['mage.flame_lance','mage.arcane_wave'],rogue:['rogue.fan_of_blades','rogue.evasive_step']};
const foes=[['wolf',1,0],['boar',2,0],['spirit',1,0],['spirit',2,0],['goblin',3,-1]];
const rows=[];
for(const cls of ['warrior','mage','rogue'])for(const L of [5,10])for(const [anchor,count,gap] of foes){
 const sc={id:`${cls}-${L}-${anchor}x${count}`,pc:{class:cls,level:L,skills:KIT[cls]},opponent:{anchor,level:Math.max(1,L+gap),count},band:'SHORT',tactic:'skill'};
 const res={};
 for(const pol of ['basic','skill','defensive','resource','look']){
  let sum=0,wins=0,deaths=0,decisions=0,spreads=0,choiceN=0,big=0,dif=0;
  for(let s=0;s<SEEDS;s++){
   const ctx=setup(c,sc,9000+s);
   const pick=pol==='look'?(x=>{const r=lookahead(x);decisions++;spreads+=r.spread;choiceN+=r.n;if(r.spread>=20)big++;const d=choose(x,'skill');if(JSON.stringify(d)!==JSON.stringify(r.a))dif++;return r.a;}):(x=>choose(x,pol));
   play(ctx,pick);const v=score(ctx);sum+=v;if(v>0)wins++;if(v===-100)deaths++;
  }
  res[pol]={win:Math.round(100*wins/SEEDS),dead:Math.round(100*deaths/SEEDS),score:+(sum/SEEDS).toFixed(1),...(pol==='look'?{meanOptions:+(choiceN/decisions).toFixed(2),meanSpread:+(spreads/decisions).toFixed(1),bigDecisionPct:Math.round(100*big/decisions),differsFromSkillPolicyPct:Math.round(100*dif/decisions),decisionsPerFight:+(decisions/SEEDS).toFixed(2)}:{})};
 }
 const fixed=['basic','skill','defensive','resource'].map(p=>res[p].score);
 rows.push({id:sc.id,...Object.fromEntries(Object.entries(res).map(([k,v])=>[k,v])),policySpread:+(Math.max(...fixed)-Math.min(...fixed)).toFixed(1),lookGain:+(res.look.score-Math.max(...fixed)).toFixed(1)});
 console.error('done',sc.id);
}
console.log(JSON.stringify(rows));
