// From tools/sim: node f2/run.mjs S_path S_fight S_kit S_price
// Output lives beside the previous studies. No reimplementation of the simulator.
import { plans } from './series.mjs';
import { run } from '../core/runner.mjs';
import { gitCommit, ROOT, sourceFingerprint, toolFingerprint } from '../core/engine.mjs';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { gzipSync } from 'node:zlib';

const sha = data => createHash('sha256').update(data).digest('hex');
const current = () => execFileSync('git',['status','--porcelain','--','src','content','tools/sim',':!tools/sim/results'], {cwd:ROOT,encoding:'utf8'}).trim();
const commit = gitCommit();
const clean = () => {
  if (!commit || current() || execFileSync('git',['rev-parse','HEAD'],{cwd:ROOT,encoding:'utf8'}).trim() !== commit)
    throw Error('Run only on the recorded, clean source revision.');
};
for (const name of process.argv.slice(2)) {
  clean();
  if (!Object.hasOwn(plans,name)) throw Error('Unknown plan ' + name);
  const config = plans[name];
  const base = path.join(ROOT,'tools/sim/results/f2',name);
  if (fs.existsSync(base)) throw Error('Result exists. Use a fresh checkout of its source commit.');
  const out = fs.mkdtempSync(path.join(fs.mkdirSync(path.join(ROOT,'sim-out'),{recursive:true}) || path.join(ROOT,'sim-out'),'f2-'));
  console.log(name, commit, out);
  const meta = {commit, product:sourceFingerprint(), tool:toolFingerprint(), config};
  fs.writeFileSync(path.join(out,'plan.json'), JSON.stringify(meta,null,2));
  const {summary,perf} = await run(config,{out,log:s=>console.log(name,s)});
  console.log(name,perf,summary.runner);
  clean();
  fs.mkdirSync(base,{recursive:true});
  const hashes = [];
  for (const f of fs.readdirSync(out).sort()) {
    const bytes = gzipSync(fs.readFileSync(path.join(out,f)),{level:6});
    fs.writeFileSync(path.join(base,f+'.gz'),bytes);
    hashes.push(sha(bytes)+'  '+f+'.gz');
  }
  fs.writeFileSync(path.join(base,'SHA256SUMS'),hashes.join('\n')+'\n');
  if (!summary.runner.complete) throw Error('Invalid series ' + name);
}
