import {load,run,policies,KITS} from './h.mjs';
const c=await load();
const sc={id:'t',pc:{...KITS.dagger,level:10},opponent:{anchor:'goblin',level:10,count:3},band:'MEDIUM'};
let t=Date.now();for(let s=0;s<20;s++)run(c,sc,s,policies.smart);console.log('smart ms/fight',(Date.now()-t)/20);
t=Date.now();for(let s=0;s<20;s++)run(c,sc,s,policies.skill);console.log('skill ms/fight',(Date.now()-t)/20);
