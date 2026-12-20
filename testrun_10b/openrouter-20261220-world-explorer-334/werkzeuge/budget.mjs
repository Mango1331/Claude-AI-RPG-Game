import assert from 'node:assert/strict';
import fs from 'node:fs';
import {liveBudget,reserve,priceCap} from '../game/avereth-engine/tools/st_live/live/campaign_calls.mjs';
let total=0
for(const name of ['Mara','Ivo','Linn']){
 const cfg=JSON.parse(fs.readFileSync(name+'/config.json'))
 assert.equal(cfg.approved,false)
 const b=liveBudget(cfg)
 assert.deepEqual(b,JSON.parse(fs.readFileSync(name+'/preflight.json')).budget)
 assert.equal(b.localPlayer,true)
 total+=b.maxUsd
 const req={messages:[{role:'user',content:'x'}],max_tokens:4096}
 const usage={calls:0,tokens:0,usd:0}
 for(const role of ['player','board','other','evaluator'])assert.throws(()=>reserve(b,usage,role,req))
 for (const [role,m] of Object.entries(b.models)){
  const cap=priceCap(m)
  assert.deepEqual(cap.only,['wafer/us'])
  assert.equal(cap.allow_fallbacks,false)
  assert.equal(cap.max_price.request,0)
  assert.ok(Math.max(cap.max_price.prompt,cap.max_price.completion)*m.tokensPerCall/1e6<=m.usdPerCall)
  assert.equal(reserve(b,usage,role,req),m.id)
  assert.throws(()=>reserve(b,{...usage,usd:b.maxUsd-m.usdPerCall+.00001},role,req))
  assert.throws(()=>reserve(b,{...usage,tokens:b.maxTokens-m.tokensPerCall+1},role,req))
  assert.throws(()=>reserve(b,{...usage,calls:b.maxCalls},role,req))
  assert.throws(()=>reserve(b,usage,role,{...req,max_tokens:m.tokensPerCall}))
 }
 console.log(name,b.maxUsd,"OK")
}
assert.ok(total<=2)
console.log("Aggregate USD ceiling",total)
