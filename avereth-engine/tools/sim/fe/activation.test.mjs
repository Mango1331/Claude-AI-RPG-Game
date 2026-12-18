// End-to-end parity of an explicit content pack and the runner patch. No Lab variant in the first loading path.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { loadContentPack } from '../../../src/content.js';
import { createAdventurer } from '../core/adventurer.mjs';
import { resolveProfile } from '../core/profiles.mjs';
import { fight } from '../tactics/fight.mjs';
import { jobsOf, runJob } from '../core/runner.mjs';
import { plans } from './series.mjs';

test('Direct rules pack matches Lab: same menu, costs, three sets of actual strikes, loot and outcome',async()=>{
  const fe=JSON.parse(fs.readFileSync(new URL('./candidate.json',import.meta.url)));
  const c=await loadContentPack(async file=>{
    const data=JSON.parse(fs.readFileSync(new URL('../../../content/'+file,import.meta.url)));
    if(file==='rules.json'){assert.equal(data.fe,undefined);data.fe=fe;}
    return data;
  });
  const sets=plans.R4_board.cases.filter(x=>x.label==='specialist').map(({cls,kit})=>({cls,kit}));
  const config={task:'tactics.fight',reps:1,seed_base:4968,variants:[plans.R4_board.variants.at(-1)],cases:sets,
    defaults:{level:9,band:'SHORT',foes:[{anchor:'goblin',level:8,type:'elite'}],opening:'foe',trace:'none',profile_overrides:{tactics:{policy:'tactical'}}}};
  const {jobs,cases,variants}=jobsOf(config);
  for(const job of jobs){
    const row=await runJob(config,cases,variants,job);
    assert.equal(row.status,'ok',row.error);
    const cs=cases[job.ci];
    const adv=createAdventurer(c,cs,{seed:row.seed,profile:resolveProfile(cs.profile,cs.profile_overrides)});
    const play=fight(adv,cs,{path:'play',trace:'none'});
    for(const field of ['strikes','outcome','xp','gold','rounds'])assert.deepEqual(row[field],play[field]);
    assert.ok(play.strikes.pc.n);
    for(const field of ['sta','mp','hp'])assert.equal(row[field+'_used'],Math.max(0,play.before[field]-play.after[field]));
    assert.deepEqual(row.acts,play.executed);
  }
});
