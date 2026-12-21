import {readFileSync as read, writeFileSync, readdirSync, mkdirSync} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {gunzipSync} from 'node:zlib';
import assert from 'node:assert/strict';
const [mode, engine, effort='low'] = process.argv.slice(2);
const source = process.env.OLD || '/workspace/explorer/testrun_10b/openrouter-20261221-narrator-lore';
const pack = name => import(pathToFileURL(resolve(engine,'src',name+'.js')));
const {loadContentPack} = await pack('content');
const {setRec,rec} = await pack('host');
const {extractionRequest, LLM} = await pack('v4/runtime');
const {EXTRACTOR_VERSION} = await pack('v4/extract');
const content=await loadContentPack(async name=>JSON.parse(read(resolve(engine,'content',name),'utf8')));
const dir=resolve('labor','requests',mode);
mkdirSync(dir,{recursive:true});
for(const f of readdirSync('labor/old').filter(x=>x.endsWith('.json'))){
 const {run,M,original}=JSON.parse(read(resolve('labor','old',f)));
 const chat=gunzipSync(read(resolve(source,'kampagnen',run,'tape.jsonl.gz.raw.jsonl.gz'))).toString('utf8').trim().split('\n').slice(1,M+2).map(x=>JSON.parse(x));
 const msg=chat[M],{v,text_hash,narration}=rec(msg);
 setRec(msg,{v,text_hash,narration,events:[],corrections:[],extraction:{status:'pending',version:EXTRACTOR_VERSION}});
 const {messages}=extractionRequest(chat,M,content);
 const req={messages,max_tokens:LLM.extract.maxTokens,temperature:LLM.extract.temperature,reasoning_effort:effort};
 assert.ok(messages.at(-1).content.includes(msg.mes));
 if(mode==='D') assert.deepEqual(original[0].request,req);
 writeFileSync(resolve(dir,f),JSON.stringify(req,null,1));
 console.log(f,EXTRACTOR_VERSION,messages.map(m=>m.content.length));
}
