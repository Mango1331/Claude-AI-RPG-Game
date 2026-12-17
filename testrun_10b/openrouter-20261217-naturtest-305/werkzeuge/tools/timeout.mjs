// One larger Playwright interaction deadline. No automatic retry.
import {registerHooks} from 'node:module';
import assert from 'node:assert/strict';
registerHooks({load(url,ctx,next){
 const result=next(url,ctx);
 if(!url.endsWith('/tools/st_live/live/stage_player.mjs')) return result;
 const source=result.source.toString(),old='const opts = {timeout:4000}';
 assert.equal(source.split(old).length,2);
 return {...result,source:source.replace(old,'const opts = {timeout:30000}')};
}});
