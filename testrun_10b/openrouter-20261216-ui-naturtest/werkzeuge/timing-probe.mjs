// Local diagnostic only, never changes an input or its recorded revision.
// m143 = Chat immediately before prepareGenerationAsync for message 143.
import {registerHooks} from 'node:module';
import {pathToFileURL} from 'node:url';
const {actionPrefix}=await import(pathToFileURL(process.cwd()+'/src/action_input.js'));
const {hash32}=await import(pathToFileURL(process.cwd()+'/src/util.js'));
import assert from 'node:assert/strict';
assert.equal(process.argv[2],'engine');
assert.ok(!process.env.OPENROUTER_API_KEY);
registerHooks({load(url,ctx,next){const r=next(url,ctx);
 if(!url.endsWith('campaign_engine.mjs'))return r;
 return {...r,source:r.source.toString().replace('await prepareGenerationAsync','if(i===143)globalThis.auditTiming(structuredClone(chat));await prepareGenerationAsync')}
}});
globalThis.auditTiming=(chat)=>{
const expected=chat[143].extra.avereth_action_input.base_revision;
const meta=chat[137].extra.avereth.party_call;
Object.assign(meta,{finish:'stop',prompt:263,completion:39,ms:1234567890});
const stringify=JSON.stringify;
let txt;
JSON.stringify=(...args)=>{const s=stringify(...args);if(s?.length>500000)txt=s;return s};
const check=actionPrefix(chat,143);
JSON.stringify=stringify;
assert.equal(check,hash32(txt));
let [head,tail,...rest]=txt.split('1234567890');assert.ok(!rest.length&&tail);
const seed=parseInt(hash32(head),16);
let end=parseInt(expected,16);
for(let i=tail.length-1;i>=0;i--)end=(Math.imul(end,0x359c449b)^tail.charCodeAt(i))>>>0;
const found=[];
for(let i=0;i<120000;i++){
 let h=seed;
 for(const c of String(i))h=Math.imul(h^c.charCodeAt(0),0x01000193)>>>0;
 if(h===end){meta.ms=i;assert.equal(actionPrefix(chat,143),expected);found.push(i)}
}
assert.deepEqual(found,[2632]);
const controls=[0,1640,2631,2632,2633].map(ms=>{meta.ms=ms;return {ms,revision:actionPrefix(chat,143)}});
console.log(JSON.stringify({expected,found,controls}));
}
