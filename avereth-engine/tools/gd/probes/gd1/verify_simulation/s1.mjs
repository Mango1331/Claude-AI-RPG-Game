import {load,simulate,setup,choose} from '/home/user/Claude-AI-RPG-Game/avereth-engine/tools/sim/combat.mjs';
import {runCombat} from '/home/user/Claude-AI-RPG-Game/avereth-engine/src/combat.js';
import fs from 'node:fs';
const c=await load();
const cfg=JSON.parse(fs.readFileSync('/home/user/Claude-AI-RPG-Game/avereth-engine/tools/sim/baseline.json','utf8'));
const sc=cfg.scenarios.find(s=>s.id==='warrior-0-5-wolf-0-1-MEDIUM');
const rounds={};let n=0;
for(let seed=100;seed<200;seed++){
 const ctx=setup(c,sc,seed);let steps=0,calls=0;
 while(steps++<300){const act=choose(ctx,sc.tactic);calls++;const before={round:ctx.enc.round,current:ctx.enc.current};const r=runCombat(ctx,act);if(r.illegal){const k=`call${calls} round${before.round} cur=${before.current} act=${act.kind}`;rounds[k]=(rounds[k]||0)+1;n++;break;}if(r.stopped==='terminal'||!r.stopped)break;}
}
console.log(n,rounds);
// fixed variant: re-choose once on illegal
let ok=0,err=0;const out={pc:0,opp:0,other:0};
for(let seed=100;seed<200;seed++){
 const ctx=setup(c,sc,seed);let steps=0,bad=false;
 while(steps++<300){let r=runCombat(ctx,choose(ctx,sc.tactic));if(r.illegal){r=runCombat(ctx,choose(ctx,sc.tactic));if(r.illegal){bad=true;break;}}if(r.stopped==='terminal')break;}
 if(bad)err++;else ok++;
 const pc=ctx.enc.combatants.pc;out[pc.current.defeated?'opp':Object.values(ctx.enc.combatants).filter(x=>x.side==='hostile').every(x=>x.current.defeated||x.current.escaped||x.current.surrendered)?'pc':'other']++;
}
console.log('rechoose',{ok,err,out});
