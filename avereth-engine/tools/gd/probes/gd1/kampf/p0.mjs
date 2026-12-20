import {load,run,policies,KITS,stats} from './h.mjs';
const c=await load();
const sc={id:'t',pc:{...KITS.shield,level:1},opponent:{anchor:'wolf',level:1,count:1},band:'MEDIUM',tactic:'skill'};
for(const p of ['basic','skill','defensive','smart']){const r=run(c,sc,7,policies[p]);console.log(p,r.outcome,r.rounds,r.hpLost,r.pcActions.join(','),r.illegal);}
