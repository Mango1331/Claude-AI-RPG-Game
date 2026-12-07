import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {createHash} from 'node:crypto';
const [chatfile,engine,rawTurn='37',mode='original']=process.argv.slice(2);
const load=p=>import(pathToFileURL(path.resolve(engine,p)));
const {prepareGenerationAsync}=await load('src/v4/runtime.js');
const {foldChat}=await load('src/host.js');
const {bare}=await load('tests/helpers/movement_chain.js');
const {loadProductContent}=await load('tests/helpers.js');
const {localOffers}=await load('src/trade_input.js');
const {carriedObjects,heldUnits}=await load('src/v4/trade.js');
const {assertOwnership}=await load('src/v4/world.js');assertOwnership(false);
const content=await loadProductContent();
const chat=fs.readFileSync(chatfile,'utf8').trim().split('\n').map(JSON.parse).filter(m=>!m.chat_metadata);
const u=chat.map((m,i)=>m.is_user?i:null).filter(n=>n!=null)[Number(rawTurn)-1],msg=chat[u],rec=msg.extra.avereth;
const out=structuredClone(chat.slice(0,u));const input=bare(msg);input.is_system=false;out.push(input);
const prior=foldChat(out).state,original=rec.plan.raw[0],parsed=JSON.parse(original),selected=prior.offers[parsed.commands[0].offer];
const alternatives=localOffers(prior,selected.seller).filter(o=>!o.bid).map(o=>({id:o.id,at:o.at,lines:o.lines.map(l=>({id:l.id,what:l.what,price_cp:l.price_cp}))}));
const queue=rec.plan.raw.map(a=>{
    if(mode==='original')return a;
    const simulated=JSON.parse(a);
    if(mode==='after-paid-travel') {simulated.commands=simulated.commands.filter(c=>c.type==='go').map(({needs,...c},i)=>({...c,seq:i+1}));return JSON.stringify(simulated);}
    simulated.commands[0].offer=alternatives.find(o=>o.lines.some(l=>l.what==='cup of dark ale')).id;
    return JSON.stringify(simulated);
});
const asked=[];let repairPrompt=null;
await prepareGenerationAsync(out,content,{llm:async ({purpose,messages})=>{asked.push(purpose);if(purpose==='plan_repair') repairPrompt=messages.at(-1)?.content;
    const answer=queue.shift();
    if(answer==null)throw new Error('there is no further recorded planner answer');
    return {content:answer,finish_reason:'stop'};
}});
const after=foldChat(out).state,goods=s=>carriedObjects(s,content).map(o=>[o.id,o.name,heldUnits(s,o.id)]);
const priorGoods=new Map(goods(prior).map(([id,name,qty])=>[id,qty]));
const observed=(out[u].extra?.avereth?.events||[]).filter(e=>['cmd.resolved','coin.changed','object.created'].includes(e.t));
console.log(JSON.stringify({turn:Number(rawTurn),mode,input:msg.mes,sha256OriginalP:createHash('sha256').update(JSON.stringify(rec.plan.raw)).digest('hex'),
    repairPrompt,panels:out[u].extra?.avereth?.command?.panels?.slice(0,2),unusedAnswers:queue.length,recordedOffer:selected.id,alternatives,asked,cpBefore:prior.entities.pc.sheet.coin_cp,cpAfter:after.entities.pc.sheet.coin_cp,
    newGoods:goods(after).filter(([id,name,qty])=>priorGoods.get(id)!==qty),observed,planFailed:out[u].extra?.avereth?.plan?.failed||false,diagnostics:out[u].extra?.avereth?.plan?.notes||[], dropped:out[u].extra?.avereth?.plan?.dropped||[], mapped:out[u].extra?.avereth?.plan?.mapped||null, interp:out[u].extra?.avereth?.interp?.errors??null},null,2));
