// An ST save persisted the player input after a 429 than the last confirmed runner interaction.
// Read-only reexecution. Do not write a fictitious tape. Original receipt and disk tail are the only inputs.
import {read,audit,project,compare,fold} from './live/avereth-engine/tools/st_live/live/campaign_trace.mjs';
import {hash} from './live/avereth-engine/tools/st_live/live/campaign_calls.mjs';
import {engine} from './live/avereth-engine/tools/st_live/live/campaign_engine.mjs';
import {engine as second} from './candidate/avereth-engine/tools/st_live/live/campaign_engine.mjs';
import fs from 'node:fs';
import {gunzipSync} from 'node:zlib';
import path from 'node:path';
import assert from 'node:assert/strict';
const name='WrenRRR',base=process.argv[2]||'.',file=path.resolve(base,name,'tape.jsonl.gz'),rawFile=file+'.raw.jsonl';
const rows=f=>(fs.existsSync(f)?fs.readFileSync(f):gunzipSync(fs.readFileSync(f+'.gz'))).toString().trimEnd().split('\n').map(l=>JSON.parse(l));
const tape=read(file),prior=audit(tape,true),{head,steps}=tape;
assert.ok(!prior.complete && prior.steps===39);
const id=head.campaign.id+'/40',raw=rows(rawFile).slice(1),calls=rows(rawFile+'.receipts').filter(c=>c.id.startsWith(id+'/'));
const j=JSON.parse(fs.readFileSync(file+'.pending'));
assert.deepEqual(calls.map(c=>c.role),['player']);
assert.equal(id+'/1',j.pending.id);
assert.equal(j.pending.role,'narrator');
const prefix=[...head.opening];
for(const s of steps)prefix.splice(s.patch.from,Infinity,...s.patch.tail);
const from=prefix.length;
compare('saved prefix',prefix,project(raw.slice(0,from)));
const tail=project(raw).slice(from);
assert.equal(tail.length,1);
assert.ok(tail[0].is_user && tail[0].extra.avereth.events.length);
const step={id,calls,patch:{from,tail},state:fold(raw)};
for(const verify of [engine,second]){
 const out=await verify({head,steps:[...steps,step]});
 assert.equal(out.state,step.state);
 assert.equal(out.inputs,prior.inputs+1);
}
const info={id,from,tailLength:1,inputs:1,previous:prior.state,confirmed:step.state,revision:hash(project(raw)),pending:j.pending.id,held:j.pending.reserved.usdPerCall,engines:['82df5df7','1e330921']};
console.log(JSON.stringify(info));
