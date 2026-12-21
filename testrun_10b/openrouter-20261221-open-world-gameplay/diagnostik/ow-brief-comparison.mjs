import fs from 'fs';import zlib from 'zlib';import {loadProductContent} from '/workspace/owlore/avereth-engine/tests/helpers.js';
import {foldChat,turnBlock} from '/workspace/owlore/avereth-engine/src/host.js';
import {turnBlock as old} from '/workspace/game/avereth-engine/src/host.js';
let content=await loadProductContent()
for(let campaign of ['Ivo','Mara','Linn']){
let chat=zlib.gunzipSync(fs.readFileSync('/workspace/explorer/testrun_10b/openrouter-20261220-world-explorer-334/kampagnen/'+campaign+'/b.chat.jsonl.gz')).toString().trim().split('\n').slice(1).map(l=>JSON.parse(l))
let counts={count:0,with:0,diff:0,chars:0,max:0};
for(let i=5;i<chat.length;i++){
if(!chat[i].is_user)continue;
const o=chat[i].extra?.avereth?.events?.find(e=>e.t==='outcome.recorded')?.d?.outcome;
if(!o?.auth?.pulse?.rolled || o.auth.pulse.open || !(o.auth.pulse.exposure==='travel'||o.search_checks?.length))continue
let ctxt=turnBlock(chat,i,content,{}).context;
if(!ctxt) continue; counts.count++;
if(!ctxt.text.includes('WILD COUNTRY'))continue;
let before=old(chat,i,content,{}).context;
counts.with++;counts.diff+=ctxt.tokens-before.tokens;counts.chars+=ctxt.text.length-before.text.length;counts.max=Math.max(counts.max,ctxt.tokens-before.tokens);console.log(campaign,i,ctxt.tokens-before.tokens)
}
console.log(campaign,counts)
}
