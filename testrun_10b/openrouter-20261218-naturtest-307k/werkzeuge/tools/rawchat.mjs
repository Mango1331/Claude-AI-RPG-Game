// Archive only: after each saved checkpoint keep the raw ST chat (with the engine's timing fields,
// e.g. combat_local.ms, which the projection leaves out). Changes no decision, request or comparison.
import {registerHooks} from 'node:module';
import assert from 'node:assert/strict';
registerHooks({load(url,ctx,next){
 const result=next(url,ctx);
 if(!url.endsWith('/tools/st_live/live/campaign.mjs')) return result;
 const source=result.source.toString(), old='const after=await saved(d);';
 assert.equal(source.split(old).length,2);
 return {...result,source:source.replace(old,old+"\n        if (output) fs.writeFileSync(output+'.raw.json',JSON.stringify(await d.chat()),{mode:0o600});")};
}});
