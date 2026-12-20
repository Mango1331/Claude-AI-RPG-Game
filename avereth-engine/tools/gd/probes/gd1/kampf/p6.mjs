// P6: Prototypes at harness level (no product change). A Wuchtschlag (telegraph), B Rudelbruch, D Wunde.
import {load,setup,C,Dice,policies,smart,KITS,stats,hostiles} from './h.mjs';
const c=await load();let TH=+(process.env.TH||0.3),HOLD=process.env.HOLD==='1';
const clone=ctx=>({...ctx,enc:structuredClone(ctx.enc),state:structuredClone(ctx.state),dice:new Dice(ctx.dice.seed,ctx.dice.n)});
const dmgTo=(recs,id)=>recs.filter(r=>r.actor==='pc').flatMap(r=>r.strikes||[]).filter(s=>s.target===id).reduce((n,s)=>n+Math.max(0,(s.hp_before??0)-(s.hp_after??0)),0);
// ---------------- A: Wuchtschlag
function fightA(sc,seed,mode){ // mode: off | ignore | respond
 const ctx=setup(c,sc,seed);ctx.enc.trigger_done=true;C.runCombat(ctx,null);
 let s=0,announced=0,dodged=0,staggered=0,landed=0;const P=()=>ctx.enc.combatants.pc;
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
      P().current.effects.push({kind:'next_attack_buff',power_pct:25,scope:'attack',expires:'end_of_next_turn',source:'pc',round:ctx.enc.round_marker??ctx.enc.round,name:'Exposed'});
      continue;}
    boosts.push([f.id,f.fixed.atk]);f.fixed.atk=Math.round(f.fixed.atk*2);landed++;}
  }
  const r=C.runCombat(ctx,act);if(r.illegal)C.runCombat(ctx,policies.basic(ctx));
  for(const [id,a] of boosts)ctx.enc.combatants[id].fixed.atk=a;
 }
 const pc=P();return {win:!pc.current.defeated&&!pc.current.escaped,hp:(pc.fixed.max_hp-pc.current.hp)/pc.fixed.max_hp,rounds:ctx.enc.round,announced,dodged,staggered,landed};
}
console.log('=== A Wuchtschlag (elite/boss telegraph every 3rd round, x2 ATK; dodge by not being ENGAGED -> whiff + Exposed; stagger at >=15% max HP in the PC turn)');
for(const [kit,L,a,n,type,extra] of [['shield',5,'bear',1,'elite'],['longsword',5,'bear',1,'elite'],['dagger',5,'boar',1,'elite'],['runebook',10,'ogre',1,'elite'],['bow',10,'bear',1,'elite'],['shield',10,'ogre',1,'boss'],['longsword',10,'boar',1,'boss'],['staff',5,'bear',1,'boss']]){
 const sc={id:'x',pc:{...KITS[kit],level:L},opponent:{anchor:a,level:L,count:n,type},band:'MEDIUM'};
 const out=[];for(const mode of ['off','ignore','respond']){const rs=[];for(let s=0;s<40;s++)rs.push(fightA(sc,300+s,mode));
  out.push(`${mode}: win ${Math.round(100*rs.filter(r=>r.win).length/40)}% hp-${Math.round(100*stats(rs.map(r=>r.hp)).mean)}%±${Math.round(100*stats(rs.map(r=>r.hp)).sd)} r${stats(rs.map(r=>r.rounds)).mean}`+(mode!=='off'?` [ann ${stats(rs.map(r=>r.announced)).mean} dodge ${stats(rs.map(r=>r.dodged)).mean} stag ${stats(rs.map(r=>r.staggered)).mean} land ${stats(rs.map(r=>r.landed)).mean}]`:''));}
 console.log(`${kit} L${L} vs ${a}-${type}: `+out.join(' | '));
}
// ---------------- B: Rudelbruch
function fightB(sc,seed,{rule,order}){
 const ctx=setup(c,sc,seed);ctx.enc.trigger_done=true;C.runCombat(ctx,null);let s=0,broke=false;
 const ids=Object.values(ctx.enc.combatants).filter(x=>x.side==='hostile').map(x=>x.id);const all0=ids.map(id=>ctx.enc.combatants[id]);const leaderId=[...all0].sort((a,b)=>b.fixed.max_hp-a.fixed.max_hp||a.id.localeCompare(b.id))[0].id;const ALL=()=>ids.map(id=>ctx.enc.combatants[id]);const LEAD=()=>ctx.enc.combatants[leaderId];
 while(!C.terminal(ctx.enc)&&s++<120){
  if(rule!=='off'&&!broke){const all=ALL();const down=all.filter(x=>x.current.defeated).length;
   if((rule==='half'&&down*2>=all.length)||(rule==='leader'&&LEAD().current.defeated)){broke=true;for(const x of all)if(C.alive(x)&&!x.current.defeated&&(rule==='leader'||x.current.hp<=0.5*x.fixed.max_hp||true))ctx.enc.intents[x.id]='flee';}}
  let act=smart(ctx);
  {const leader=LEAD();if(order==='leader'&&C.alive(leader)&&!leader.current.defeated){const one=act.phase?act.phase.find(x=>x.kind==='attack'):act;if(one?.kind==='attack'){const alt=act.phase?{phase:act.phase.map(x=>x.kind==='attack'?{...x,target:leader.id}:x)}:{...act,target:leader.id};const t=clone(ctx);const r=C.runCombat(t,alt);if(!r.illegal)act=alt;}}}
  const r=C.runCombat(ctx,act);if(r.illegal)C.runCombat(ctx,policies.basic(ctx));
 }
 const all=ALL(),pc=ctx.enc.combatants.pc;const killed=all.filter(x=>x.current.defeated&&x.current.hp===0).length,fled=all.filter(x=>x.current.escaped).length;
 return {win:!pc.current.defeated,hp:(pc.fixed.max_hp-pc.current.hp)/pc.fixed.max_hp,rounds:ctx.enc.round,killed,fled,n:all.length};
}
console.log('\n=== B Rudelbruch (instinctive group breaks: "half" = when half fell all survivors flee; "leader" = when the strongest falls)');
for(const [kit,L,a,n] of [['dagger',5,'wolf',3],['longsword',5,'wolf',4],['runebook',10,'wolf',4],['shield',5,'goblin',3],['dagger',10,'goblin',3],['bow',10,'boar',3],['staff',5,'skeleton',3]]){
 const sc={id:'x',pc:{...KITS[kit],level:L},opponent:{anchor:a,level:L,count:n},band:'MEDIUM'};
 const out=[];for(const [rule,order] of [['off','low'],['half','low'],['leader','low'],['leader','leader']]){const rs=[];for(let s=0;s<40;s++)rs.push(fightB(sc,700+s,{rule,order}));
  out.push(`${rule}/${order}: win ${Math.round(100*rs.filter(r=>r.win).length/40)}% hp-${Math.round(100*stats(rs.map(r=>r.hp)).mean)}% r${stats(rs.map(r=>r.rounds)).mean} kills ${stats(rs.map(r=>r.killed)).mean}/${n}`);}
 console.log(`${kit} L${L} vs ${a}x${n}: `+out.join(' | '));
}
// ---------------- D: Wunde (bleed) for cutting precision attacks: 30% of the hit again at the end of the window, no stack
function fightD(sc,seed,on,pct=0.3){
 const ctx=setup(c,sc,seed);ctx.enc.trigger_done=true;C.runCombat(ctx,null);let s=0;
 while(!C.terminal(ctx.enc)&&s++<120){const r=C.runCombat(ctx,smart(ctx));if(r.illegal)C.runCombat(ctx,policies.basic(ctx));
  if(on){const wounds={};for(const x of r.records.filter(x=>x.actor==='pc'&&/rogue\./.test(x.skill||'')))for(const k of x.strikes||[]){const d=Math.max(0,(k.hp_before??0)-(k.hp_after??0));if(d>0)wounds[k.target]=Math.max(wounds[k.target]||0,Math.round(d*pct));}
   for(const [id,w] of Object.entries(wounds)){const f=ctx.enc.combatants[id];if(!C.alive(f)||f.current.defeated)continue;f.current.hp=Math.max(0,f.current.hp-w);if(f.current.hp===0){f.current.defeated=true;if(!ctx.enc.defeated.includes(id))ctx.enc.defeated.push(id);}}}
 }
 const pc=ctx.enc.combatants.pc;return {win:!pc.current.defeated,hp:(pc.fixed.max_hp-pc.current.hp)/pc.fixed.max_hp,rounds:ctx.enc.round};
}
console.log('\n=== D Wunde (dagger cuts leave 30% of the hit as a later impulse; harness approximation)');
for(const [L,a,n,type] of [[1,'goblin',3],[5,'boar',2],[5,'bear',1,'elite'],[10,'goblin',2],[10,'skeleton',3],[15,'ogre',1]]){
 const sc={id:'x',pc:{...KITS.dagger,level:L},opponent:{anchor:a,level:L,count:n,type:type||'normal'},band:'ENGAGED'};
 const out=[];for(const on of [false,true]){const rs=[];for(let s=0;s<40;s++)rs.push(fightD(sc,900+s,on));out.push(`${on?'wound':'base'}: win ${Math.round(100*rs.filter(r=>r.win).length/40)}% hp-${Math.round(100*stats(rs.map(r=>r.hp)).mean)}%±${Math.round(100*stats(rs.map(r=>r.hp)).sd)} r${stats(rs.map(r=>r.rounds)).mean}±${stats(rs.map(r=>r.rounds)).sd}`);}
 console.log(`dagger L${L} vs ${a}x${n}${type?'-'+type:''}: `+out.join(' | '));
}
