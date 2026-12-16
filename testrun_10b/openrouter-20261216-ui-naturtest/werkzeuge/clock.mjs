// Reproduce only the clock readings for the already recorded party decision.
// Only during offline playback, scoped to Ivo, never for a new decision.
import {registerHooks} from 'node:module';
import assert from 'node:assert/strict';
const id='c033f0c6-fd6f-42e9-9f31-d1cd50d5d4e8/225';
function openClock(){
 const actual=Date.now;
 let start;
 globalThis.__clockStop=()=>{Date.now=actual;delete globalThis.__clockStop;throw Error('missing end of party call')};
 Date.now=function(){
  const at=new Error().stack.split('\n')[2] || '';
  if(at.includes('v4/runtime.js:175:')){start=actual();return start}
  if(at.includes('v4/runtime.js:180:') && start!==undefined){
   Date.now=actual;
   globalThis.__clockStop=()=>{delete globalThis.__clockStop};
   return start+2632;
  }
  return actual()
 };
}
registerHooks({load(url,ctx,next){
 const result=next(url,ctx);
 if(!url.match(/\/tools\/st_live\/live\/campaign(_engine)?\.mjs$/))return result;
 let source=result.source.toString();
 function insert(old,pre,post=''){
  assert.equal(source.split(old).length,2);
  source=source.replace(old,()=>pre+'\n'+old+'\n'+post)
 }
 if(url.endsWith('campaign_engine.mjs')){
  insert('return entry.response.text;',`if(step.id===clockId && entry.role==='party_decision'){
   const r=entry.response;
   return {content:r.text,finish_reason:r.finish,usage:{prompt_tokens:r.input,completion_tokens:r.output}};
  }`);
  insert('await prepareGenerationAsync(chat,content,{settings:{runtime:\'v4\',planner:true,historyTurns:4},llm});',
   'if(step.id===clockId)openClock();','if(step.id===clockId)globalThis.__clockStop();')
 }else{
  insert('action=decision.stop ? {kind:\'stop\'} : await perform(d.page,snapshot,decision);',
   'if(expected && stepId===clockId)await d.page.evaluate(openClock);')
  insert('if (decision.thenOpen) {','if(expected && stepId===clockId)await d.page.evaluate(()=>globalThis.__clockStop());')
 }
 return {...result,source:source+'\nconst clockId='+JSON.stringify(id)+';\n'+openClock.toString()+'\n'};
}});
