import {plans} from './series.mjs';
import {jobsOf,checkCases,runJob} from '../core/runner.mjs';
import {loadTask} from '../core/tasks.mjs';
for(const [name,config] of Object.entries(plans)){
 const {cases,variants,jobs}=jobsOf(config);
 checkCases(config.task,await loadTask(config.task),cases);
 console.log(name,cases.length,variants.length,jobs.length);
 if(process.argv.slice(2).includes(name)){
   for(const [ci] of cases.entries()){
     const row=await runJob({...config,throw:true},cases,variants,{ci,vi:variants.length-1,rep:0});
     if(row.status!=='ok')throw Error(JSON.stringify(row));
   }
 }
}
