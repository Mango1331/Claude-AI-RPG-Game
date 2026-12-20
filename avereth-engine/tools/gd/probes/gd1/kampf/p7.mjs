// P7: Is Guard-as-minor a decision or a tax? Paired seeds, shield kits, Guard every possible turn vs never.
import {load,run,policies,KITS,stats} from './h.mjs';
const c=await load();
let better=0,worse=0,same=0;const lines=[];
for(const kit of ['shield','shieldHS','shieldCleave'])for(const L of [1,5,10,15])for(const [a,n,type] of [['wolf',3],['goblin',3],['boar',2],['bear',1,'elite'],['ogre',1],['spirit',1],['goblin_shaman',2],['skeleton',3]]){
 const sc={id:'x',pc:{...KITS[kit],level:L},opponent:{anchor:a,level:L,count:n,type:type||'normal'},band:'MEDIUM'};
 let g=[],ng=[];for(let s=0;s<30;s++){const A=run(c,sc,s,policies.smart),B=run(c,sc,s,policies.smartNoMinor);
  const va=A.outcome==='win'?1-A.hpPct:-1, vb=B.outcome==='win'?1-B.hpPct:-1; if(va>vb+0.01)better++;else if(va<vb-0.01)worse++;else same++; g.push(A);ng.push(B);}
 lines.push(`${kit} L${L} ${a}x${n}${type?'-'+type:''}: guard win ${Math.round(100*g.filter(r=>r.outcome==='win').length/30)}% hp-${Math.round(100*stats(g.map(r=>r.hpPct)).mean)}% sta${Math.round(stats(g.map(r=>r.sta)).mean)} | none win ${Math.round(100*ng.filter(r=>r.outcome==='win').length/30)}% hp-${Math.round(100*stats(ng.map(r=>r.hpPct)).mean)}% sta${Math.round(stats(ng.map(r=>r.sta)).mean)}`);
}
console.log(lines.join('\n'));console.log({guardBetter:better,guardWorse:worse,same});
