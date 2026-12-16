// Incomplete recordings have no signed-off end. Check only the existing steps,
// plus an independent disk reload. Never create an end row or enable paid I/O.
import {registerHooks} from 'node:module';
import assert from 'node:assert/strict';
assert.ok(['verify','engine','replay'].includes(process.argv[2]));
assert.ok(!process.env.OPENROUTER_API_KEY);
registerHooks({load(url,ctx,next){
 const result=next(url,ctx);
 if(!url.endsWith('/tools/st_live/live/campaign.mjs')) return result;
 const source=result.source.toString();
 assert.ok(source.includes('audit(recording,resume)'));
 assert.ok(source.includes("else compare('desktop end',recording.end,end);"));
 return {...result,source:source.replace('audit(recording,resume)','audit(recording,true)')
 .replace("else compare('desktop end',recording.end,end);",
 "else { assertPartial(recording,end); }")+
 "\nfunction assertPartial(rec,end){if(rec.end||!rec.steps.length) throw Error('partial only'); const audited=audit(rec,true); compare('prefix state',audited.state,end.state);compare('prefix ledger',audited.totals,end.totals); compare('last step',hash(rec.steps.at(-1)),end.last); }"};
}});
