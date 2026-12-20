import fs from 'node:fs';
import assert from 'node:assert/strict';
import {randomUUID} from 'node:crypto';
import {desktop} from '/workspace/continuation/avereth-engine/tools/st_live/live/desktop.mjs';
import {Driver} from '/workspace/continuation/avereth-engine/tools/st_live/live/driver.mjs';
import {project,fold,compare} from '/workspace/continuation/avereth-engine/tools/st_live/live/campaign_trace.mjs';
import {hash,Tape,gateway,liveBudget} from '/workspace/continuation/avereth-engine/tools/st_live/live/campaign_calls.mjs';
import {startStub} from '/workspace/continuation/avereth-engine/tools/st_live/live/stub_provider.mjs';
import {toJsonLines} from '/workspace/continuation/avereth-engine/tools/extract_adapter.mjs';
const [cfgFile,log,mode]=process.argv.slice(2);
const paid=mode==='live',cfg=JSON.parse(fs.readFileSync(cfgFile)),key=paid&&process.env.OPENROUTER_API_KEY;
delete process.env.OPENROUTER_API_KEY;
assert.ok(cfg.localPlayer && cfg.maxUsd>.069 && cfg.maxUsd<=.66 && (!paid || key && cfg.approved===true));
const data=f=>fs.readFileSync(f,'utf8').trim().split('\n').slice(1).map(l=>JSON.parse(l));
const chat=data(cfg.rawFile);
assert.equal(hash(project(chat)),cfg.rawHash);
assert.equal(fold(chat),cfg.rawFold);
assert.equal(chat.at(-1).extra.avereth.extraction.status,'pending');
assert.ok(!fs.existsSync(log+'.raw')&&!fs.existsSync(log+'.journal'));
process.env.AVERETH_RAW=log+'.raw';
const stub=paid?null:await startStub({respond:({role,fallback})=>role==='extract'?toJsonLines({scene:'here',expected:{},deltas:[]}):fallback});
const tape=new Tape({localPlayer:true,stub,config:liveBudget({...cfg,maxUsd:.069}),liveKey:key,beforeDispatch:item=>{
 assert.equal(item.role,'extract');
 fs.appendFileSync(log+'.journal',JSON.stringify({item,prior:tape.totals})+'\n',{flush:true});
}});
const api=await gateway(tape),id=randomUUID();
tape.begin(id+'/0');
// Use the normal ST reload. Only the unfinished extraction on the final model reply may change.
Driver.prototype.installFixture=async function(messages){
 this.requireTestChat(await this.identity());
 await this.page.evaluate(rows=>{const c=SillyTavern.getContext();c.chat.splice(0,c.chat.length,...rows)},messages);
 await this.reload();
};
try{
 await desktop(api.url,{id},async d=>{
  await d.page.waitForFunction(()=>SillyTavern.getContext().chat.at(-1).extra?.avereth?.extraction?.status!=='pending',null,{timeout:450000});
  await d.page.waitForTimeout(3000);
  tape.check();
  const after=await d.chat();
  compare('prior chat',project(chat.slice(0,-1)),project(after.slice(0,-1)));
  assert.equal(after.at(-1).mes,chat.at(-1).mes);
  assert.ok(await d.verifySaved(after,{complete:true}));
  console.log('verified',after.length,after.at(-1).extra.avereth.extraction.status,fold(after),tape.totals);
  tape.end();
  await d.reload();
  const reloaded=await d.chat(); compare('second reload',project(after),project(reloaded));
  assert.ok(await d.verifySaved(reloaded,{complete:true}));
 },chat);
 const saved=data(log+'.raw');
 compare('prior chat from disk',project(chat.slice(0,-1)),project(saved.slice(0,-1)));
 assert.ok(tape.calls.length>0&&tape.calls.every(c=>c.role==='extract'));
 fs.writeFileSync(log+'.json',JSON.stringify({id,totals:tape.totals,calls:tape.calls,rawFold:fold(saved),rawHash:hash(project(saved))}),{flag:'wx'});
}finally{await api.close();await stub?.close()}
