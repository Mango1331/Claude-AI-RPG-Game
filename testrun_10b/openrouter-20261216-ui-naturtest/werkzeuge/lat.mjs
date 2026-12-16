import {read} from './base/avereth-engine/tools/st_live/live/campaign_trace.mjs'
import fs from 'node:fs';
for(const n of process.argv.slice(2)){
 const {steps}=read(n+'.gz');
 let turn=0;
 const samples=steps.map((s,i)=>{
 const operator=s.calls[0].response.ms, paid=s.calls.slice(1).reduce((a,c)=>a+c.response.ms,0)
 const row={step:i+1,stage:turn,kind:s.inputs.length?paid?'model':'direct':'navigation',ms:s.ms,operator,paid,remaining:s.ms-operator-paid};
 turn+=s.inputs.length;
 return row
 });
 fs.writeFileSync(n+'.latency.json',JSON.stringify(samples))
 for(let i=0;i<turn;i+=20){
  let group=samples.filter(s=>s.stage>=i&&s.stage<i+20&&s.kind==='navigation').map(s=>s.remaining).sort((a,b)=>a-b);
  console.log(n,i,group.length,group[Math.floor(group.length/2)],group.at(-1))
 }
}
