// Compare the unchanged input and both recorded planner responses with a separately labelled currency clarification.
import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
const [chatfile,engine,mode='original']=process.argv.slice(2);
const load=p=>import(pathToFileURL(path.resolve(engine,p)));
const {prepareGenerationAsync}=await load('src/v4/runtime.js');
const {foldChat}=await load('src/host.js');
const {bare}=await load('tests/helpers/movement_chain.js');
const {loadProductContent}=await load('tests/helpers.js');
const content=await loadProductContent(),chat=fs.readFileSync(chatfile,'utf8').trim().split('\n').map(JSON.parse).filter(m=>!m.chat_metadata);
const u=chat.map((m,i)=>m.is_user?i:null).filter(n=>n!=null)[58], orig=chat[u], input=bare(orig);input.is_system=false;
const raw=orig.extra.avereth.plan.raw;
if(mode==='confirmed-currency') input.mes=input.mes.replace('twopence','two copper');
const queue=raw.map(x=>mode==='confirmed-currency'?x.replaceAll('twopence','two copper'):x);
const c=structuredClone(chat.slice(0,u));c.push(input);const before=foldChat(c).state;
const ready=await prepareGenerationAsync(c,content,{llm:async()=>({content:queue.shift(),finish_reason:'stop'})});
const s=foldChat(c).state;
console.log(JSON.stringify({mode,input:input.mes,route:ready.action,notice:ready.notice,originalRaw:raw,used:raw.length-queue.length,
    before:before.entities.pc.sheet.coin_cp,after:s.entities.pc.sheet.coin_cp,cards:s.decisions.filter(d=>d.kind==='payment'),
    error:c[u].extra?.avereth?.plan?.error||null},null,2));
