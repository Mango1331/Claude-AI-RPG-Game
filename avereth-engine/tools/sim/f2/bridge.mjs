// Historic seeds and historical choice policy. New measurement fields are deliberately excluded.
import {plans} from '../fe/series.mjs';
import {jobsOf,runJob} from '../core/runner.mjs';
import {gunzipSync} from 'node:zlib';
import {readFileSync} from 'node:fs';
import {isDeepStrictEqual} from 'node:util';
for (const name of ['V_fight','V_path']){
 const config=plans[name], {cases,variants,jobs}=jobsOf(config);
 const archive=gunzipSync(readFileSync(new URL('../results/fe/'+name+'/results.jsonl.gz', import.meta.url))).toString().trim().split('\n').map(l=>JSON.parse(l));
 const fields=name==='V_fight'?['seed','variant','outcome','rounds','hp_used','mp_used','sta_used','potions','xp_pc','gold','killed','intents']:['seed','variant','ended','level','rank','gold','minutes','inputs','deaths','reloads','idle_minutes','gold_by','xp_by','gear_end','skills_end','quests'];
 let n=0, mismatch=0;
 for(const [ix,j] of jobs.entries()){
   if(j.rep||j.vi===3)continue;
   const now=JSON.parse(JSON.stringify(await runJob({...config,throw:true},cases,variants,j)));
   const old=archive[ix];
   const diff=fields.filter(k=>!isDeepStrictEqual(now[k],old[k]));
   n++;
   if(diff.length){console.log(name,now.case,now.variant,now.seed,diff.join(','));mismatch++}
 }
 console.log(name,{n,mismatch});
}
