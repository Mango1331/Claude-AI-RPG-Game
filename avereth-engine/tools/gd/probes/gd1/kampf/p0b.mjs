import {load,setup,C,policies,KITS} from './h.mjs';
const c=await load();
const sc={id:'t',pc:{...KITS.shield,level:1},opponent:{anchor:'wolf',level:1,count:1},band:'MEDIUM',tactic:'skill'};
const ctx=setup(c,sc,7);
console.log('order',ctx.enc.order,ctx.enc.round, ctx.enc.current);
for(let i=0;i<5&&!C.terminal(ctx.enc);i++){const a=policies.smart(ctx);const r=C.runCombat(ctx,a);console.log(JSON.stringify(a),'->',r.stopped,r.illegal||'',r.records.map(x=>x.actor+':'+(x.skill||x.kind)+(x.change?'['+x.change+']':'')+(x.strikes?'('+x.strikes.map(s=>s.final).join('/')+')':'')).join(' | '));}
