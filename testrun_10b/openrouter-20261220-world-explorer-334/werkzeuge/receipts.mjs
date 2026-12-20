import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {deepStrictEqual} from 'node:assert';
const {read}=await import(pathToFileURL(resolve(process.env.ENGINE||'/workspace/continuation/avereth-engine','tools/st_live/live/campaign_trace.mjs')));
const raw=file=>gunzipSync(readFileSync(file)).toString().trim();
const rows=file=>raw(file).split('\n').map(l=>JSON.parse(l));
for(const n of ['Mara','Ivo','Linn']){
 const prefix='kampagnen/'+n+'/b';
 const calls=read(prefix+'.jsonl.gz').steps.flatMap(s=>s.calls);
 const opening=JSON.parse(raw(prefix+'.opened.json.gz')).calls;
 deepStrictEqual(rows(prefix+'.jsonl.gz.raw.jsonl.receipts.gz'),calls);
 deepStrictEqual(rows(prefix+'.opened.raw.receipts.gz'),opening);
 console.log(n,'B calls (including local)',calls.length,'opening',opening.length,'OK');
}
