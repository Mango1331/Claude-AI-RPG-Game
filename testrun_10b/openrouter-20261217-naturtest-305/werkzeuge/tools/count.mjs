// Counts processed player inputs of a (possibly running) recording copy.
import {read} from '/home/user/a0/avereth-engine/tools/st_live/live/campaign_trace.mjs';
const r=read(process.argv[2]);
console.log(r.steps.reduce((a,s)=>a+s.inputs.length,0));
