// P4: Attrition over a chain of equal-level encounters (a dungeon level / a hunting day). Pools carried over.
import {load,setup,C,policies,KITS,stats} from './h.mjs';
const c=await load();
const pool=[['wolf',2],['boar',1],['goblin',2],['skeleton',2],['slime',1],['goblin_shaman',1],['spirit',1],['wolf',3]];
function chain(kit,L,seed,rest){
 let hp=null,mp=null,sta=null,n=0,log=[];
 for(let i=0;i<30;i++){
  const [a,cnt]=pool[(seed*7+i*3)%pool.length];
  const sc={id:'x',pc:{...KITS[kit],level:L},opponent:{anchor:a,level:L,count:cnt},band:'MEDIUM'};
  const ctx=setup(c,sc,seed*100+i);{const pc0=ctx.enc.combatants.pc;
  if(hp!==null){pc0.current.hp=hp;pc0.current.mp=mp;pc0.current.sta=sta;}}
  ctx.enc.trigger_done=true;C.runCombat(ctx,null);let s=0;
  while(!C.terminal(ctx.enc)&&s++<120){const r=C.runCombat(ctx,policies.smart(ctx));if(r.illegal){C.runCombat(ctx,policies.basic(ctx));}}
  const pc=ctx.enc.combatants.pc;
  if(pc.current.defeated)return {fights:n,died:true,at:a+'x'+cnt,log,mpPct:Math.round(100*mp/pc.fixed.max_mp),staPct:Math.round(100*sta/pc.fixed.max_sta)};
  n++;hp=pc.current.hp;mp=pc.current.mp;sta=pc.current.sta;
  log.push(`${a}x${cnt}:${Math.round(100*hp/pc.fixed.max_hp)}/${Math.round(100*mp/pc.fixed.max_mp)}/${Math.round(100*sta/pc.fixed.max_sta)}`);
  if(rest){const m=rest;hp=Math.min(pc.fixed.max_hp,hp+Math.floor(pc.fixed.max_hp*0.10*m));mp=Math.min(pc.fixed.max_mp,mp+Math.floor(pc.fixed.max_mp*0.15*m));sta=Math.min(pc.fixed.max_sta,sta+Math.floor(pc.fixed.max_sta*0.5*m));}
 }
 return {fights:n,died:false,log};
}
for(const L of [5,10])for(const kit of ['shield','longsword','runebook','dagger','bow'])for(const rest of [0,1]){
 const rs=[];for(let s=1;s<=20;s++)rs.push(chain(kit,L,s,rest));
 const f=stats(rs.map(r=>r.fights));const binding=rs.filter(r=>r.died).map(r=>`mp${r.mpPct}/sta${r.staPct}`);
 console.log(`L${L} ${kit.padEnd(9)} rest/fight=${rest}h  fights survived ${f.mean} (min ${f.min}, max ${f.max})  | example: ${rs[0].log.slice(0,5).join(' ')}  | pools at death: ${binding.slice(0,5).join(' ')}`);
}
