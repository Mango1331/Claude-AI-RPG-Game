import fs from 'node:fs';
import {load,simulate} from '/home/user/a0/avereth-engine/tools/sim/combat.mjs';
const c=await load();
const cfg=JSON.parse(fs.readFileSync('/home/user/a0/avereth-engine/tools/sim/baseline.json','utf8'));
const res=[];
for(let rep=0;rep<7;rep++){
  const t0=performance.now(); let rounds=0;
  for(const s of cfg.scenarios){const r=simulate(c,s,7+rep);rounds+=r.rounds;}
  const t=performance.now()-t0; res.push([t,rounds]);
}
const med=a=>[...a].sort((x,y)=>x-y)[Math.floor(a.length/2)];
const ts=res.map(r=>r[0]);
console.log('218 fights x7 reps; ms per batch', ts.map(x=>x.toFixed(0)).join(','), 'median', med(ts).toFixed(1), 'ms; per fight', (med(ts)/218).toFixed(2),'ms; rounds per batch', res.map(r=>r[1]).join(','));
