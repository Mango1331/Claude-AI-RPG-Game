// Offline diagnosis only: on a replay divergence, write expected and actual field before the strict compare throws.
import {registerHooks} from 'node:module';
import assert from 'node:assert/strict';
registerHooks({load(url,ctx,next){
 const result=next(url,ctx);
 if(!url.endsWith('/tools/st_live/live/campaign.mjs')) return result;
 const source=result.source.toString(), old='if (expected) for (const k of Object.keys(step)) compare(';
 assert.equal(source.split(old).length,2);
 // partial recordings: replay the prefix only (diagnosis)
 const src2=source.replace('const report=recording && audit(recording,resume);','const report=recording && audit(recording,true);');
 return {...result,source:src2.replace(old,`if (expected) for (const k of Object.keys(step)) if (hash(expected[k])!==hash(step[k])) fs.writeFileSync(process.env.DUMP+'-'+stepId.split('/')[1]+'-'+k+'.json',JSON.stringify({expected:expected[k],actual:step[k]},null,1));\n        `+old)};
}});
