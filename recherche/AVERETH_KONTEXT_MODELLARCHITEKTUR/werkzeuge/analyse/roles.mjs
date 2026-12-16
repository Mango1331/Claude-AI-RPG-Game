import {read} from './rec.mjs';
const R='/home/user/Claude-AI-RPG-Game/testrun_10b/openrouter-20261216-ui-naturtest/kampagnen/';
for (const name of ['pilot','mara','linn','ivo']){
 const {steps}=read(R+name+'.gz'); const cnt={};
 steps.forEach((s,i)=>(s.calls||[]).forEach(c=>{cnt[c.role]=cnt[c.role]||[];cnt[c.role].push(i)}));
 console.log(name, steps.length, Object.fromEntries(Object.entries(cnt).map(([k,v])=>[k,v.length+' e.g. '+v.slice(0,3).join(',')+'..'+v.slice(-3).join(',')])));
}
