// Offline regression for reader joins. All chats and all service calls below are invented.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
const base=fs.mkdtempSync(path.join(os.tmpdir(),'avereth-measure-test-'));
const engine=path.resolve(process.argv[2]), tool=name=>new URL(name,import.meta.url).pathname;
const put=(name,data)=>fs.writeFileSync(path.join(base,name),Array.isArray(data)?data.map(x=>JSON.stringify(x)+'\n').join(''):JSON.stringify(data));
const get=name=>JSON.parse(fs.readFileSync(path.join(base,name),'utf8'));
const measure=()=>execFileSync(process.execPath,[tool('measure.mjs'),base,engine,base,'mock']);
try {
    const req=(sys,text='')=>({model:'mock',messages:[{role:'system',content:sys},{role:'user',content:text}]});
    const p=req('You are a test player of "Avereth".','initial'), q=req('You are a test player of "Avereth".','give JSON');
    const narrator=req('Roleplaying game','[AVERETH ENGINE]\nWHERE synthetic-place');
    const extraction=req('You read one reply'), retry=req('You read one reply','regenerate');
    const ans=(id,text,finish='stop')=>({id,choices:[{message:{content:text},finish_reason:finish}]});
    const r=[ans('p1','bad'),ans('p2','valid synthetic response'),ans('n3','narration'),ans('e7','','length'),{error:{message:'unavailable'}},ans('e9','{}')];
    const bs=[p,q,narrator,extraction,retry,retry], ms=n=>new Date(1000+n*1000).toISOString();
    put('run.json',{runId:'synthetic',seed:0,end:{},turns:[1,2,3].map(turn=>({turn,uiSample:{usableMs:10*turn,visibleMs:8*turn}}))});
    put('chat.jsonl',[{chat_metadata:{stub:true}},{is_user:true,mes:'one'},{is_system:true,mes:'system-only'},
        {is_user:true,mes:'two'},{mes:'narration',extra:{avereth:{extraction:{llm:[{purpose:'extract'},{purpose:'extract_recovery'}]}}}},
        {is_user:true,mes:'three'}]);
    const game=[{n:3,role:'narrator',turn:2,request:narrator,response:r[2]},
        {n:7,role:'extract',turn:2,request:extraction,response:r[3]},{n:9,role:'extract',turn:2,request:retry,response:r[5]}];
    fs.writeFileSync(path.join(base,'calls.json'),JSON.stringify(game.map(({n,role,turn})=>({n,role,turn}))));
    put('chat-completions.jsonl',game);
    const player=(body,i,strategy)=>({turn:1,attempt:i,strategy,status:200,finish:'stop',ms:200,at:ms(i),
        prompt_chars:body.messages.reduce((n,x)=>n+x.content.length,0),answer:r[i].choices[0].message.content,
        cause:strategy==='full'?'invalid_json':null});
    put('player.jsonl',[player(p,0,'full'),player(q,1,'repair')]);
    put('bodies-mock.jsonl',bs.flatMap((request,i)=>[{attempt:i+1,at:ms(i),request},{attempt:i+1,at:ms(i),response:r[i]}]));
    put('ledger.jsonl',bs.map((_,i)=>({attempt:i+1,at:ms(i),run:'mock',id:r[i].id,status:i===4?503:200,
        cost:(i+1)/100,completion:3,finish:r[i].choices?.[0]?.finish_reason})));
    const md=execFileSync(process.execPath,[tool('digest2.mjs'),base,engine],{encoding:'utf8'});
    const turns=get('digest.json').turns;
    assert.deepEqual(turns.map(t=>t.reply),['system','narrator','none']);
    assert.ok(turns[0].next_narrator_where.some(l=>l.includes('synthetic-place')));
    assert.match(md,/No reply/);
    measure();
    const m=get('metrics.json');
    assert.equal(m.sample.visible.n,1);
    assert.equal(m.roles.player.http200,2);assert.equal(m.roles.player.repair,1);
    assert.equal(m.roles.extract.empty,1);assert.equal(m.roles.extract.truncated,1);
    assert.equal(m.roles.extract.successful,1);assert.equal(m.roles.extract.recovery,1);
    assert.equal(m.roles.extract.non200,1);assert.equal(m.roles.extract.completion,9);
    assert.ok(Math.abs(m.billed-Object.values(m.roles).reduce((n,g)=>n+g.cost,0))<1e-12);
    const attempts=fs.readFileSync(path.join(base,'provider-attempts.jsonl'),'utf8').trim().split('\n').map(JSON.parse);
    assert.equal(attempts[1].turn,1);assert.equal(attempts[1].purpose,'player_repair');
    assert.equal(attempts[4].assignedBy,'unique host request');assert.equal(attempts[4].turn,2);
    // Duplicate indistinguishable direct player receipts must not silently acquire a turn from their order.
    put('player.jsonl',[player(p,0,'full'),{...player(p,0,'full'),turn:9}]);measure();
    assert.equal(JSON.parse(fs.readFileSync(path.join(base,'provider-attempts.jsonl'),'utf8').split('\n')[0]).turn,null);
    put('run.json',{runId:'empty',turns:[]});put('digest.json',{turns:[]});
    for(const f of ['ledger.jsonl','bodies-mock.jsonl','chat-completions.jsonl','player.jsonl'])put(f,[]);
    measure();assert.deepEqual(get('metrics.json').roles,{});assert.equal(get('metrics.json').sample.visible.median,null);
    assert.equal(fs.readFileSync(path.join(base,'provider-attempts.jsonl'),'utf8'),'');
    console.log('Verified system-only, missing and recorded replies, sparse host numbers, player repair, extraction recovery, empty output, non-200 usage, ambiguous joins and empty runs.');
} finally {fs.rmSync(base,{recursive:true,force:true});}
