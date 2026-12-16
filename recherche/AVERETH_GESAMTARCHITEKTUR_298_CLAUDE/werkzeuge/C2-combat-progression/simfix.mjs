import fs from 'node:fs';
import {load,setup,choose} from '/home/user/a0/avereth-engine/tools/sim/combat.mjs';
import {runCombat,terminal,alive} from '/home/user/a0/avereth-engine/src/combat.js';
const c=await load();
const cfg=JSON.parse(fs.readFileSync('/home/user/a0/avereth-engine/tools/sim/baseline.json','utf8'));
function sim(s,seed,fixed){
  const ctx=setup(c,s,seed); const errors=[]; let steps=0; let retried=false;
  while(!terminal(ctx.enc)&&ctx.enc.round<=100&&steps++<300){
    const r=runCombat(ctx,choose(ctx,s.tactic));
    if(r.illegal){ if(fixed && r.records.length && !retried){retried=true;continue;} errors.push(r.illegal);break;}
    retried=false;
  }
  const pc=ctx.enc.combatants.pc,h=Object.values(ctx.enc.combatants).filter(x=>x.side==='hostile');
  return pc.current.escaped?'escape':pc.current.defeated?'opponent':h.every(x=>!alive(x))?'pc':'draw';
}
for(const fixed of [false,true]){const n={pc:0,opponent:0,draw:0,escape:0};for(const s of cfg.scenarios)n[sim(s,7,fixed)]++;console.log(fixed?'chooser after NPC turns':'original loop',n);}
