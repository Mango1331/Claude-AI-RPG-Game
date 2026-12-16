// Match the desktop flag in index.js:374. No changes to the recorded steps,
// event comparison, hashes, product files, or live and browser execution.
import {registerHooks} from 'node:module';
import assert from 'node:assert/strict';
assert.equal(process.argv[2],'engine');
registerHooks({load(url,ctx,next){
 const result=next(url,ctx);
 if(!url.endsWith('/tools/st_live/live/campaign_engine.mjs')) return result;
 const source=result.source.toString();
 const old='runExtraction(chat,i,content,llm)';
 assert.equal(source.split(old).length,2);
 return {...result,source:source.replace(old,'runExtraction(chat,i,content,llm,{readGuildOnArrival:true})')};
}});
