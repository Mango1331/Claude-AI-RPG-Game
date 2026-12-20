import path from 'node:path'
import {pathToFileURL} from 'node:url'
const root=path.resolve(process.env.ENGINE||'/workspace/game/avereth-engine')
const get=p=>import(pathToFileURL(path.join(root,'tools/st_live/live',p)))
const {read,audit,compare,project,fold}=await get('campaign_trace.mjs')
const {engine}=await get('campaign_engine.mjs')
const fs=await import('node:fs')
for(const arg of process.argv.slice(2)){
 const file=arg+'.jsonl.gz',r=read(file),report=audit(r,true)
 let chat=[...r.head.opening]
 for(const s of r.steps)chat.splice(s.patch.from,Infinity,...s.patch.tail)
 const disk=fs.readFileSync(file+'.raw.jsonl','utf8').trim().split('\n').slice(1).map(l=>JSON.parse(l))
 compare('saved prefix',chat,project(disk.slice(0,chat.length)))
 const result={report,prefixMatches:true,prefixMessages:chat.length,rawLength:disk.length,rawState:fold(disk)}
 try{result.engine=await engine(r);compare('engine state',report.state,result.engine.state)}
 catch(e){result.engineError=e.message}
 fs.writeFileSync(arg+'.audit.json',JSON.stringify(result,null,1))
 console.log(arg,report.complete,report.steps,report.inputs,result.engine||result.engineError)
}
