// Run from the experimental checkout after exporting the active package.
// The scratch copy has the same src and content as the release, plus the test driver ONLY.
// Do not copy the Lab into an installed extension or into the release bundle.
import { mkdtempSync,cpSync,existsSync,readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve,join } from 'node:path';
import { pathToFileURL,fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';
import { jobsOf,runJob } from '../core/runner.mjs';
import { plans } from './series.mjs';
const [productRoot,selected,...ids]=process.argv.slice(2);
assert.ok(ids.length);
const sim=fileURLToPath(new URL('../',import.meta.url));
// The common shopping preference (the Lab's level-equivalent ranking) is based on
// unmodified .314 formulas in ALL series. Pin this preference during both replays.
// Prices, merchant inventory, purchases, combat, events and all state use the tested source.
process.env.AVERETH_ENGINE=resolve(sim,'../..');
const root=mkdtempSync(join(tmpdir(),'f2-parity-'));
for (const k of ['src','content','package.json']) cpSync(resolve(productRoot,k),join(root,k),{recursive:true});
assert.ok(!existsSync(join(root,'src/lab_combat.js')));
const copy=join(root,'tools/sim');
cpSync(sim,copy,{recursive:true,filter:f=>!f.includes('/results/')&&!f.endsWith('.test.mjs')});
const active=await import(pathToFileURL(join(copy,'core/runner.mjs')));
for(const name of ids){
 const config=plans[name];
 const ref=config.variants.find(x=>x?.id===selected);
 assert.ok(ref);
 assert.deepEqual(JSON.parse(readFileSync(join(root,'content/rules.json'))).fe,ref.patches[0].set);
 const {cases,jobs}=jobsOf({...config,variants:[null],reps:1});
 let n=0;
 for(const j of jobs){
   const spec={...config,throw:true};
   const a=await runJob(spec,cases,[ref],j),b=await active.runJob({...spec,variants:[null]},cases,[null],j);
   assert.equal(a.status,'ok');assert.equal(b.status,'ok');
   assert.equal(b.variant,'product');
   b.variant=selected;
   assert.deepEqual(JSON.parse(JSON.stringify(b)),JSON.parse(JSON.stringify(a)),name+' '+a.case);
   n++;
 }
 console.log(name,n,'identical including content hash');
}
