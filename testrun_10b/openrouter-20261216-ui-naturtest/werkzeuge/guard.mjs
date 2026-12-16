import {Tape,liveBudget} from './base/avereth-engine/tools/st_live/live/campaign_calls.mjs';
import fs from 'node:fs';
import assert from 'node:assert/strict';
const cfg=liveBudget(JSON.parse(fs.readFileSync('Pilot.json')));
global.fetch=()=>{throw Error('unexpected network')};
for(const [n,usd,locked] of [[1,4.76,false],[2,0,true]]){
 const path=process.env.ACCOUNT='test-'+Date.now()+'-'+n;
 fs.writeFileSync(path,JSON.stringify({id:'a',reserve:4.9})+'\n'+JSON.stringify({id:'a',usd})+'\n');
 if(locked)fs.writeFileSync(path+'.lock','unresolved');
 const t=new Tape({config:cfg,liveKey:'dummy-key'});
 t.begin('test');
 await assert.rejects(t.answer({messages:[{role:'user',content:'hi'}],max_tokens:5},'plan'),locked?/EEXIST/:/global budget/);
 console.log('PASS',locked?'unresolved':'4.76 + 0.20 > 4.95');
}
