// node tools/gd/bench/verify.mjs /path/to/main [A B C D E]
// Each lab runs in a fresh process. Only code is copied into an empty sibling
// folder. Never read old measurement files as if they were fresh output.
import {spawn} from 'node:child_process';
import {readdirSync,statSync,readFileSync,mkdtempSync,writeFileSync,mkdirSync,copyFileSync,rmSync} from 'node:fs';
import {join,resolve} from 'node:path';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
const here=fileURLToPath(new URL('.',import.meta.url));
const root=resolve(here,'../../..');
assert.ok(process.argv[2],'Pass the main checkout as the first argument');
const main=resolve(process.argv[2]);
const u37=join(main,'testrun_10b/user-20261218-221805-315/continuation-01/events.original.json.gz');
assert.ok(statSync(u37).size>0);
const groups={
    A:[['combat/controls'],['combat/experiment'],['combat/summary'],['combat/mirror'],['combat/windows'],
        ['audit_ad/a'],['audit_ad/twin']],
    B:[['hunt/run'],['hunt/revisit',null,'--v2'],['hunt/revisit'],['hunt/chain'],['hunt/session'],['audit_b/run','audit_b/rows.jsonl']],
    C:[['craft/run'],['craft/checks','craft/checks.json'],['craft/stats','craft/summary.csv'],
        ['audit_ce/orders','audit_ce/orders.json'],['audit_ce/bear','audit_ce/bear.csv']],
    D:[['growth/run'],['growth/checks'],['growth/u37',null,u37],['career/run','career/results.json'],
        ['audit_ad/d'],['audit_ad/mage'],['audit_ad/career'],['audit_ad/u37',null,u37]],
    E:[['guild/pool','guild/pool.json'],['guild/run','guild/results.json',main],
        ['guild/repeat','guild/repeat.json'],['audit_ce/guild','audit_ce/guild.json']],
};
const selected=process.argv.length>3 ? [...new Set(process.argv.slice(3))] : Object.keys(groups);
for(const key of selected) assert.ok(Object.hasOwn(groups,key),'Unknown package '+key);
const scratch=mkdtempSync(resolve(here,'../.gd-repeat-'));
const env={...process.env};
for(const key of ['OPENROUTER_API_KEY','AVERETH_LLM_KEY','AVERETH_LIVE_API_KEY']) delete env[key];
async function run([script,output,...args]){
    const chunks=[];
    const child=spawn(process.execPath,[join(scratch,script+'.mjs'),...args],{env,cwd:root,stdio:['ignore','pipe','inherit']});
    child.stdout.on('data',data=>chunks.push(data));
    const status=await new Promise((ok,fail)=>{child.on('close',ok);child.on('error',fail);});
    assert.equal(status,0,script+' failed');
    if(output) writeFileSync(join(scratch,output),Buffer.concat(chunks));
    console.log('ran',script,...args);
}
try {
    const expected=[];
    for(const dir of readdirSync(here).filter(name=>statSync(join(here,name)).isDirectory())) {
        mkdirSync(join(scratch,dir));
        for(const name of readdirSync(join(here,dir))) {
            const file=join(dir,name);
            if(name.endsWith('.mjs')) copyFileSync(join(here,file),join(scratch,file));
            else if(/\.(jsonl?|gz|csv)$/.test(file)) expected.push(file);
        }
    }
    copyFileSync(join(here,'compare.mjs'),join(scratch,'compare.mjs'));
    const queue=[...selected];
    const worker=async()=>{while(queue.length) for(const entry of groups[queue.shift()]) await run(entry);};
    // No two jobs write the same file. Wait for all children before cleanup.
    const jobs=await Promise.allSettled([worker(),worker(),worker()]);
    for(const job of jobs) if(job.status==='rejected') throw job.reason;
    if(selected.includes('C')&&selected.includes('E')) await run(['audit_ce/review','audit_ce/review.json']);
    const actual=readdirSync(scratch,{recursive:true}).filter(file=>/\.(jsonl?|gz|csv)$/.test(file));
    if(selected.length===5) assert.deepEqual(actual.sort(),expected.sort());
    const changed=actual.filter(file=>!readFileSync(join(here,file)).equals(readFileSync(join(scratch,file))));
    assert.deepEqual(changed,[],'Output differs: '+changed.join(', '));
    console.log('Identical files',actual.length,process.version);
    if(selected.length===5) {
        await run(['compare','pairs.tsv']);
        const report=join(main,'recherche/AVERETH_GAME_DESIGN_EXPERIMENT/GD3_PAARE.tsv');
        assert.ok(readFileSync(report).equals(readFileSync(join(scratch,'pairs.tsv'))),'Check GD3_PAARE.tsv on main');
        console.log('Identical GD3_PAARE.tsv');
    }
} finally {
    rmSync(scratch,{recursive:true,force:true});
}
