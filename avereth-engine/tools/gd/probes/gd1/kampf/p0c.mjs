import {load,setup,C,policies,KITS} from './h.mjs';
const c=await load();
const sc={id:'t',pc:{...KITS.shield,level:1},opponent:{anchor:'wolf',level:1,count:1},band:'MEDIUM',tactic:'skill'};
const ctx=setup(c,sc,7);
let r=C.runCombat(ctx,null);console.log('init',r.stopped,r.illegal||'',r.records.map(x=>x.actor+':'+(x.skill||x.kind)).join('|'),ctx.enc.current,ctx.enc.round);
