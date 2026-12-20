// P8: Sidestep (PC minor, -25% damage at distance) as a second "tax" for ranged duels.
import {load,run,smart,KITS,stats,C} from './h.mjs';
const c=await load();
const withSide=ctx=>{const a=smart(ctx,{minorDef:false});if(a&&a.kind==='attack'&&!a.move){const ph={phase:[{kind:'sidestep'},{kind:'attack',skill:a.skill,target:a.target}]};return ph;}return a;};
let better=0,worse=0,same=0;
for(const kit of ['bow','runebook','staff'])for(const L of [5,10])for(const [a,n] of [['goblin_shaman',2],['spirit',2],['spirit',1]]){
 const sc={id:'x',pc:{...KITS[kit],level:L},opponent:{anchor:a,level:L,count:n},band:'MEDIUM'};
 const A=[],B=[];for(let s=0;s<30;s++){const x=run(c,sc,s,withSide),y=run(c,sc,s,ctx=>smart(ctx,{minorDef:false}));A.push(x);B.push(y);
  const va=x.outcome==='win'?1-x.hpPct:-1,vb=y.outcome==='win'?1-y.hpPct:-1;if(va>vb+0.01)better++;else if(va<vb-0.01)worse++;else same++;}
 console.log(`${kit} L${L} vs ${a}x${n}: sidestep win ${Math.round(100*A.filter(r=>r.outcome==='win').length/30)}% hp-${Math.round(100*stats(A.map(r=>r.hpPct)).mean)}% illegal ${A.reduce((s,r)=>s+r.illegal,0)} | none win ${Math.round(100*B.filter(r=>r.outcome==='win').length/30)}% hp-${Math.round(100*stats(B.map(r=>r.hpPct)).mean)}%`);
}
console.log({sidestepBetter:better,worse,same});
