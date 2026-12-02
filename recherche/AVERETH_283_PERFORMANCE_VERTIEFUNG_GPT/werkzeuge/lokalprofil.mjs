import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { performance } from 'node:perf_hooks';
const [engine, campaign, output]=process.argv.slice(2);
const from=p=>import(pathToFileURL(path.resolve(engine,p)));
const {loadContentPack}=await from('src/content.js');
const {foldChat}=await from('src/host.js');
const {actionPrefix}=await from('src/action_input.js');
const {buildContext}=await from('src/context.js');
const {createProjection}=await from('src/ui/projection.js');
const {extractionRequest,processReplyAny}=await from('src/v4/runtime.js');
const {deltaSchema}=await from('src/v4/extract.js');
const content=await loadContentPack(n=>JSON.parse(fs.readFileSync(path.join(engine,'content',n))));
const results=[];
for(const checkpoint of [45,150,500,1000]) {
    const chat=fs.readFileSync(path.join(campaign,'chat_'+checkpoint+'.jsonl'),'utf8').trim().split('\n').slice(1).map(l=>JSON.parse(l));
    const folded=foldChat(chat);
    if(folded.errors.length) throw Error('Foldfehler bei '+checkpoint);
    const id=chat.findLastIndex(m=>!m.is_user && m.extra?.avereth?.extraction?.status==='applied');
    const pending=structuredClone(chat.slice(0,id+1)), final=pending.at(-1);
    delete final.extra.avereth;delete final.extra.display_text;
    if(!processReplyAny(pending,id,content).extract) throw Error('Kein Erzählzug');
    const fullReq=extractionRequest(pending,id,content);
    const projection=createProjection();
    projection.current(chat);
    const tasks={
        fold:()=>foldChat(chat), actionPrefix:()=>actionPrefix(chat),
        ui_warm:()=>projection.current(chat), context:()=>buildContext(folded.state,content,{input:'I listen to the sounds around me.'}),
        x_request_including_fold:()=>extractionRequest(pending,id,content),
        local_schema_only:()=>deltaSchema(fullReq.vocab,fullReq.ids,fullReq.expectedKeys),
    };
    const times={};
    for(const [key, fn] of Object.entries(tasks)){
        fn();times[key]=[];
        for(let i=0;i<7;i++){
            const start=performance.now();fn();times[key].push(+(performance.now()-start).toFixed(3));
        }
    }
    const slim=structuredClone(chat);
    let replies=0;
    for(const m of slim.slice().reverse()) {
        if(m.is_user || ++replies<=20)continue;
        for(const extra of [m.extra,...(m.swipe_info||[]).map(s=>s.extra)])if(extra?.avereth){
            delete extra.display_text;delete extra.avereth.hud;delete extra.avereth.panel;
        }
    }
    results.push({checkpoint,messages:chat.length,extractor_message_index:id,action_prefix_after_display_compaction_matches:actionPrefix(chat)===actionPrefix(slim),times_ms:times});
}
fs.writeFileSync(output,JSON.stringify({node:process.version,results},null,2)+'\n');
