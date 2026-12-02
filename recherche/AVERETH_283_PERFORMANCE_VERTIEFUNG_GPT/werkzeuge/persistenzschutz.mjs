import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {spawnSync} from 'node:child_process';
import assert from 'node:assert/strict';
import {variantSource} from './persistenzvariante.mjs';

const [engineArg, output] = process.argv.slice(2);
const engine=path.resolve(engineArg);
const probe=fs.mkdtempSync(path.join(os.tmpdir(),'avereth-schutz-'));
const baseline=fs.readFileSync(path.join(engine,'src/v4/action_persistence.js'),'utf8');
const suite=fs.readFileSync(path.join(engine,'tests/v4/action_persistence.test.js'),'utf8');
const result={};
try {
    for(const [arm,source] of Object.entries({A:baseline,B:variantSource(engine)})) {
        const module=path.join(probe,arm+'.mjs');
        const testfile=path.join(probe,arm+'.test.mjs');
        fs.writeFileSync(module,source);
        fs.writeFileSync(testfile,suite.replace('../../src/v4/action_persistence.js','./'+arm+'.mjs'));
        const r=spawnSync(process.execPath,['--test','--test-reporter=tap',testfile],{encoding:'utf8'});
        assert.equal(r.status,0,r.stdout+r.stderr);
        const tests=Number(r.stdout.match(/^# pass (\d+)/m)[1]);
        const {createChatPersistence}=await import(pathToFileURL(module));
        const extra={};
        for(const mode of ['key_order','nested_foreign','array_order','swipe','metadata','mutation_after_write']) {
            const c={characters:[{avatar:'test.png',name:'A'}],characterId:0,getCurrentChatId:()=>'probe',
                chatMetadata:{integrity:'i',foreign:{x:1}},chat:[{mes:'ab',swipe_info:[{extra:{delta:[1,2],foreign:{a:1,b:2}}}]}]};
            let disk=[],writes=0,status=[];
            const adapter=createChatPersistence({active:()=>c,headers:()=>({}),changed:s=>status.push(s),
                request:async(url,opts)=>{
                    if(url.endsWith('/save')){writes++;disk=JSON.parse(opts.body).chat;return Response.json({ok:true});}
                    if(!disk.length)return Response.json([]);
                    const m=disk[1], e=m.swipe_info[0].extra;
                    if(mode==='key_order')e.foreign={b:2,a:1};
                    if(mode==='nested_foreign')e.foreign.b=3;
                    if(mode==='array_order')e.delta.reverse();
                    if(mode==='swipe')m.swipe_id=1;
                    if(mode==='metadata')disk[0].chat_metadata.foreign.x=2;
                    if(mode==='mutation_after_write')c.chat[0].mes='cd';
                    return Response.json(disk);
                }});
            let failed=false;
            try {await adapter.save(c);}catch{failed=true;}
            assert.equal(writes,1);
            assert.equal(failed,!['key_order','mutation_after_write'].includes(mode));
            assert.equal(status.includes('saved'),mode==='key_order');
            extra[mode]={rejected:failed,saved_status:status.includes('saved'),writes};
        }
        result[arm]={unmodified_test_cases:tests,extra};
    }
    fs.writeFileSync(output,JSON.stringify(result,null,2)+'\n');
} finally {fs.rmSync(probe,{recursive:true,force:true});}
