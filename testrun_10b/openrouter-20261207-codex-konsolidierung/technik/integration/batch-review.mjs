import fs from 'node:fs';
import {gunzipSync} from 'node:zlib';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
const [root,output]=process.argv.slice(2);
const replay=await import(pathToFileURL(path.resolve(root,'tools/replay/replay.mjs')));
const base=JSON.parse(gunzipSync(fs.readFileSync(path.resolve(root,'tests/replay/reference/batch.json.gz'))));
const result=await replay.replayCorpus(root);
const {diffs,compared}=replay.compareToBaseline(base,result);
const E=await replay.engineAt(root);
const runs=Object.fromEntries(replay.loadCorpus().map(r=>[r.source.label,r]));
const records=diffs.map(d=>{
    const name=d.id.split('#')[0], after=result.runs[name]?.cases[d.id],before=base.runs[name]?.cases[d.id];
    return {difference:d,detail:after&&before?replay.classifyDiff(E,runs,base,result,d):null, before,after,fingerprint:replay.recordFingerprint(after)};
});
fs.writeFileSync(output,JSON.stringify({compared,records},null,1));
console.log(compared,records.length);
