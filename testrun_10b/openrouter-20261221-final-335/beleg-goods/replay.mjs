import {archive,fold,c,load,read,tradeDraft,tradeCommands,boundTradeCommand,applyWorld,applyEvent,resolveCommands,bookOf,validateState,counterOffers,choosableOffer} from './env.mjs';
import assert from 'node:assert/strict';
import {resolve,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {readFileSync} from 'node:fs';
const dir=dirname(fileURLToPath(import.meta.url)),{turnBlock}=await load('src/host.js');
const {testBrowser}=await load('tests/helpers/browser.js');
const log=x=>console.log(JSON.stringify(x));
const reload=x=>JSON.parse(JSON.stringify(x)),purse=s=>s.entities.pc.sheet.gold;
const verified=(s,r)=>{
    const after=reload(s);
    for(const ev of reload(r.events))applyEvent(after,ev);
    assert.deepEqual(after,reload(r.state));
    assert.deepEqual(validateState(after,c),[]);
    return after;
};
const w=archive('WrenRRR'),i=archive('IrisR'),k=archive('Kite');
const cite=(chat,n,regex)=>turnBlock(chat,n,c).context.text.split('\n').filter(l=>regex.test(l));
const buyer='npc.exchange_woman',hunter='npc.settle_b';
const w35=cite(w,35,/ON ARRIVAL only/),i25=cite(i,25,/OPEN TRADE DECISIONS/);
assert.match(w35.join(''),/45 gold total/);
assert.match(i25.join(''),/Hunter B.*10 gold total/);
log({Iris25:i25,Wren35:w35});
const i26=read(i,26),i28=read(i,28);
verified(fold(i,25),i26);
const after=verified(fold(i,27),i28);
assert.equal(purse(after),50);
const stock=i[26].extra.avereth.extraction.raw.deltas[0].lines;
assert.ok(stock.every(l=>after.objects[l.object].holder.entity==='pc'));
assert.match(i26.corrections.join(''),/10 gold, fixed/);
assert.match(i28.system.join(''),/Hunter B.*13 gold not booked/);
log({Iris26:i26.system,Iris28:i28.system,purse:purse(after),stock});
const w36=read(w,36),s=verified(fold(w,35),w36);
const appraisal=w36.events.find(e=>e.t==='offer.created').d.offer;
assert.equal(choosableOffer(s,appraisal),false);
assert.ok(!counterOffers(s,c,buyer).some(o=>o.bid));
const prior=w[37].extra.avereth.ir.acts[0];
assert.ok(!tradeDraft(s,c,prior).ok);
log({Wren36:w36.system,priorBlocked:!tradeDraft(s,c,prior).ok,initial:purse(s),historicPurse:purse(fold(w,37)),receipt:cite(w,39,/PAST RECEIPTS|SELLS —/)});
const confirm=(s,o,chosen=null)=>{
    const draft={kind:'trade.accept',party:o.seller,offer:o.id,rows:o.lines.map(l=>({id:l.id,units:l.qty}))};
    const {selection,label}=tradeDraft(s,c,draft);
    if(chosen)assert.deepEqual(chosen,selection);
    assert.equal(o.price_gold,selection.total_gold);
    const commands=tradeCommands(selection).map(command=>boundTradeCommand(selection,command,label));
    const state=reload(s),events=[];
    const emit=e=>{events.push(e);applyEvent(state,e)};
    emit({t:'turn.begun',d:{turn:state.turn+1,input:label}});
    const ctx=resolveCommands(state,c,commands,emit,{c:true,msg:201,text:label});
    const post=verified(s,{events,state});
    assert.equal(events.filter(e=>e.t==='transaction.completed').length,1);
    assert.equal(purse(post),purse(s)+o.price_gold);
    assert.equal(tradeDraft(post,c,draft).ok,false);
    for(const l of o.lines)assert.equal(post.objects[l.object].holder.entity,o.seller);
    return {label,action:ctx.actions,before:purse(s),after:purse(post),oldChoiceInvalid:true,fold:true};
};
const wb=prior.terms.map(l=>({object:l.object,qty:l.units}));
const trial=(s,buyer,lines,said,price_gold)=>{
    const response={expected:{},deltas:[{seq:1,type:'bid',buyer,lines,price_gold,said,phase:'firm',condition:null,pricing:{basis:'total',quote:said}}]};
    const outcome=applyWorld(s,c,response,{msg:200,prose:'"'+said+'."'});
    const t=verified(s,outcome);
    const bid=outcome.events.find(e=>e.t==='offer.created')?.d?.offer;
    assert.ok(bid,JSON.stringify(outcome.rejected));
    return {t,bid};
};
const {t,bid}=trial(s,buyer,wb,'45 gold for all the feathers, talons, hide and tusk',45);
assert.equal(t.offers[appraisal.id].status,'expired');
log({Wren:'Kontrollzweig mit neuer fester Zusage',oldAppraisal:t.offers[appraisal.id].status,...confirm(t,bid)});
const iris=trial(after,hunter,stock,'13 gold for both tusks and the hide',13);
let kite;
for(const n of [18,34,36,50,114]){
 const pre=fold(k,n-1),r=read(k,n),post=verified(pre,r),o=r.events.find(e=>e.t==='offer.created'&&e.d.offer.bid).d.offer;
 assert.equal(o.price_gold,({18:12,34:10,36:14,50:10,114:40})[n]);
 const row=bookOf(post,c).find(x=>x.offer===o.id);
 assert.equal(!!row,n!==36);
 log({Kite:n,price:o.price_gold,condition:o.condition,active:choosableOffer(post,o),...(n===36?{}:confirm(post,o))});
 if(n===36)kite={s:post,o};
}
const browser=await testBrowser();
try {
 const page=await browser.newPage({viewport:{width:1080,height:840}}),errors=[];
 page.setDefaultTimeout(4500);
 page.on('pageerror',e=>errors.push(String(e)));
 const html=`<!doctype html><link rel="stylesheet" href="/style.css"><body class="avs-active"><main id="avs-stage"><section class="avs-guild" id="root"></section></main>
 <script type="module">
 import {loadContentPack} from '/src/content.js';
 import {mountTrade} from '/src/ui/stage/guild-trade.js';
 const content=await loadContentPack(n=>fetch('/content/'+n).then(x=>x.json()));
 window.render=([state,focus,choice])=>{ root.replaceChildren(); window.choice=null;
 mountTrade(root,{state,content,focus,memory:{party:focus,choice},trade:{revision:()=>1,live:()=>state,submit:result=>{window.choice=result.selection;return true}},close(){}}) };
 </script></body>`;
 await page.route('**/*',route=>{
   const url=new URL(route.request().url()),rel=url.pathname;
   if(url.hostname!=='test.invalid')return route.abort();
   if(rel==='/')return route.fulfill({status:200,contentType:'text/html',body:html});
   const file=resolve('.'+decodeURIComponent(rel));
   if(!file.startsWith(process.cwd()+'/'))return route.abort();
   try { return route.fulfill({status:200,contentType:rel.endsWith('.js')?'text/javascript':rel.endsWith('.json')?'application/json':rel.endsWith('.css')?'text/css':'application/octet-stream',body:readFileSync(file)}); } catch{return route.abort()}
 });
 await page.goto('http://test.invalid/');
 await page.waitForFunction(()=>window.render);
 const show=async(name,state,id,choice)=>{
  await page.evaluate(args=>window.render(args),[state,id,choice]);
  await page.evaluate(()=>document.fonts.ready);
  await page.locator('#root').screenshot({path:resolve(dir,name+'.png')});
  const body=await page.locator('.g-page').innerText();
  log({page:name,body});return body;
 };
 const wr=await show('Wren36',s,buyer);
 assert.match(wr,/Mirabel Farrow/);assert.doesNotMatch(wr,/Sell ·/);
 assert.equal(await page.locator('.g-primary').count(),0);
 const kt=await show('Kite36',kite.s,kite.o.seller,kite.o.id);
 assert.ok(kt.includes(kite.o.condition));
 assert.equal(await page.locator('.g-primary').count(),0);
 const it=await show('Iris-fest',iris.t,hunter,iris.bid.id);
 assert.match(it,/10 Gold/);
 await page.locator('.g-primary').click();
 const click=await page.evaluate(()=>window.choice);
 assert.ok(click);
 log({Iris:'Kontrollzweig, feste Antwort 13 auf Tarif 10 korrigiert, echte Bühnenauswahl',...confirm(iris.t,iris.bid,click)});
 assert.deepEqual(errors,[]);
}finally {await browser.close()}
