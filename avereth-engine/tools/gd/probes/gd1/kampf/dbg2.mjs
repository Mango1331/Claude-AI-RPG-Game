// P6: Prototypes at harness level (no product change). A Wuchtschlag (telegraph), B Rudelbruch, D Wunde.
import {load,setup,C,Dice,policies,smart,KITS,stats,hostiles} from './h.mjs';
const c=await load();let TH=0.15,HOLD=true;
const clone=ctx=>({...ctx,enc:structuredClone(ctx.enc),state:structuredClone(ctx.state),dice:new Dice(ctx.dice.seed,ctx.dice.n)});
const dmgTo=(recs,id)=>recs.filter(r=>r.actor==='pc').flatMap(r=>r.strikes||[]).filter(s=>s.target===id).reduce((n,s)=>n+Math.max(0,(s.hp_before??0)-(s.hp_after??0)),0);
function fightA(sc,seed,mode){ // mode: off | ignore | respond
 const ctx=setup(c,sc,seed);ctx.enc.trigger_done=true;C.runCombat(ctx,null);
 let s=0,announced=0,dodged=0,staggered=0,landed=0;const pc=ctx.enc.combatants.pc;
 while(!C.terminal(ctx.enc)&&s++<120){
  const big=hostiles(ctx).filter(f=>['elite','boss'].includes(f.fixed.type));
  const wind= mode!=='off' && ctx.enc.round%3===2 ? big : [];
  let act=smart(ctx);
  if(wind.length){announced++;
   if(mode==='respond'){
    // 1) can the best attack stagger (>=15% max HP)? try on a clone
    const t=clone(ctx);const r=C.runCombat(t,act);const dealt=dmgTo(r.records,wind[0].id);
    if(dealt<TH*wind[0].fixed.max_hp){
      // 2) else hit and step away (or just step away if no attack possible)
      const one=act.phase?act.phase.find(x=>x.kind==='attack'):act;
      const cand=one?.kind==='attack'?{phase:[{kind:'attack',skill:one.skill,target:one.target},{kind:'move',dir:'away'}]}:{kind:'move',dir:'away'};
      const t2=clone(ctx);const r2=C.runCombat(t2,cand);if(!r2.illegal)act=cand;
    }
   }
  }
  // dry run the PC part to judge stagger/dodge
  const boosts=[];
  if(wind.length){const t=clone(ctx);const r=C.runCombat(t,act);
   for(const f of wind){const dealt=dmgTo(r.records,f.id);const pcAfter=r.records.filter(x=>x.actor==='pc');
    if(dealt>=TH*f.fixed.max_hp){ctx.enc.intents[f.id]='hold';staggered++;continue;}
    // where is the PC after his own action? read the clone line before the foe acts: approximate by his own records
    const away=pcAfter.some(x=>x.kind==='move'&&x.dir==='away')||pcAfter.some(x=>x.after_move);
    const engaged=C.distance(ctx.enc,'pc',f.id)==='ENGAGED';
    if(away||(!engaged&&!pcAfter.some(x=>x.move))){if(HOLD)ctx.enc.intents[f.id]='hold';dodged++;
      // exposed: next PC attack +25%
      pc.current.effects.push({kind:'next_attack_buff',power_pct:25,scope:'attack',expires:'end_of_next_turn',source:'pc',round:ctx.enc.round_marker??ctx.enc.round,name:'Exposed'});
      continue;}
    boosts.push([f,f.fixed.atk]);f.fixed.atk=Math.round(f.fixed.atk*2);landed++;}
  }
  const r=C.runCombat(ctx,act);if(globalThis.DBG)console.log('R'+ctx.enc.round,JSON.stringify(act).slice(0,110),r.illegal||'',r.records.map(x=>`${x.actor}:${x.skill||x.kind}${x.dir?'/'+x.dir:''}${x.strikes?'('+x.strikes.map(s=>s.target+":"+s.final+":"+s.hp_before+">"+s.hp_after+(s.absorbed?"abs"+s.absorbed:"")).join(',')+')':''}`).join(' | '),'int',JSON.stringify(ctx.enc.intents),'pc',pc.current.hp);if(r.illegal)C.runCombat(ctx,policies.basic(ctx));
  for(const [f,a] of boosts)f.fixed.atk=a;
 }
 return {win:!pc.current.defeated&&!pc.current.escaped,hp:(pc.fixed.max_hp-pc.current.hp)/pc.fixed.max_hp,rounds:ctx.enc.round,announced,dodged,staggered,landed};
}

globalThis.DBG=1;TH=0.3;HOLD=false;
const sc={id:'x',pc:{...KITS.runebook,level:10},opponent:{anchor:'ogre',level:10,count:1,type:'elite'},band:'MEDIUM'};
console.log(fightA(sc,300,'respond'));
