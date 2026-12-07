import fs from 'node:fs';
import { gzipSync,gunzipSync } from 'node:zlib';
import { join,resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { createHash } from 'node:crypto';
const [dirArg,out,reviewFile]=process.argv.slice(2);
const engine=resolve(dirArg);
const review=reviewFile ? JSON.parse(fs.readFileSync(reviewFile)).cases : null;
const {engineAt} = await import(pathToFileURL(join(engine,'tools/replay/replay.mjs')));
const E=await engineAt(engine);
const dir=join(engine,'tests/replay/modern');
const gz=n=>JSON.parse(gunzipSync(fs.readFileSync(join(dir,n+'.json.gz'))));
const pool=gz('messages'), arms=Object.keys(JSON.parse(fs.readFileSync(join(dir,'sources.json'))));
const prompts=[];
for(const arm of arms){
  const run=gz(arm), chat=run.messages.map(k=>pool[k]);
  for(const [index,answers] of Object.entries(run.cases)){
    const i=Number(index), id=arm.split('20261127-')[1]+'#'+i, copy=structuredClone(chat.slice(0,i+1)), msg=copy[i];
    if (review && !review[id]?.fields?.prompts) continue;
    delete msg.extra.avereth;
    let c=0;
    function save(purpose,messages){
      const s=JSON.stringify(messages);
      prompts.push({id,purpose,sha:createHash('sha256').update(s).digest('hex'),js_chars:s.length,messages});
    }
    const llm=async req=>{
      save(req.purpose,req.messages);
      const a=answers[c++];
      if(!a || req.purpose!==a.purpose) throw Object.assign(new Error('No matching physical response'),{code:'LLM_CANCELLED'});
      return a.content;
    };
    if(msg.is_user){
      if(chat[i].extra.avereth.command)msg.is_system=false;
      const result=await E.runtime.prepareGenerationAsync(copy,E.content,{llm});
      if(result.context && run.narrators[index]){
        const messages=run.narrators[index].map(m=>m.content.startsWith('[AVERETH ENGINE —')?{...m,content:result.context.text}:m);
        save('narrator',messages);
      }
    }else if(E.runtime.processReplyAny(copy,i,E.content).extract) await E.runtime.runExtraction(copy,i,E.content,llm);
  }
}
fs.writeFileSync(out,gzipSync(prompts.map(r=>JSON.stringify(r)).join('\n')+'\n'));
console.log(prompts.length);

