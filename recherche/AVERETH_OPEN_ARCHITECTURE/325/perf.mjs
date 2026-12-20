// Aus dem Ordner avereth-engine auf A0 .325 starten
// node --input-type=module < /pfad/zu/325/perf.mjs
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { execFileSync } from 'node:child_process';
import { loadProductContent } from './tests/helpers.js';
import { route, playHud, hall } from './tests/v4/walk_route.js';
import { rec } from './src/host.js';

const content = await loadProductContent();
const median = xs => [...xs].sort((a,b) => a-b)[Math.floor(xs.length/2)];
const u38 = gunzipSync(readFileSync('tests/v4/fixtures/u38_chat.jsonl.gz')).toString().trim().split('\n').slice(1).map(l => JSON.parse(l));
const records = u38.filter(m => !m.is_user && !m.is_system).map(rec).filter(Boolean);
const historical = {
    narrator: records.map(r => r.narration?.ms).filter(Number.isFinite),
    extract: records.flatMap(r => r.extraction?.llm || []).map(c => c.ms).filter(Number.isFinite)
};
const ms = Object.fromEntries(Object.entries(historical).map(([k,v]) => [k,median(v)]));
async function run(travelNarration) {
    const start = performance.now();
    const {chat,steps} = await route(content,travelNarration);
    const settings = {combatStage:true,combatNarration:'adaptive',travelNarration};
    let world;
    for (const to of ['loc.glassmere',hall]) {
        const {record,state,calls} = await playHud(chat,content,settings,{kind:'go',move:'go',to});
        steps.push({kind:'go',calls,at:state.scene.at,minute:state.clock.minute,local:!!record.travel_local});
        world = state;
    }
    const elapsed = Math.round((performance.now()-start)*10)/10;
    const calls = steps.flatMap(s=>s.calls);
    const wait = calls.reduce((sum,k)=>sum+ms[k],0);
    assert.ok(Number.isFinite(wait));
    const {gold,level} = world.entities.pc.sheet;
    const result = {
        settings,inputs:steps.length,calls:calls.length,narrated:calls.filter(k=>k==='narrator').length,
        modeled_wait_s:wait/1000,level,gold,minute:world.clock.minute,
        turns:steps.map(({panel,...s},i)=>{
            const roll = rec(chat[7+2*i]).events.find(e=>e.t==='pulse.rolled');
            return {...s,...(roll ? {pulse:roll.d.open ? roll.d.kind : 'closed'} : {})};
        })
    };
    return {result,elapsed,world:JSON.parse(JSON.stringify(world))};
}
const times = {always:[],visited:[]};
const results = {};
for (let i=0;i<10;i++) {
    const worlds = {};
    for (const mode of i%2 ? ['visited','always'] : ['always','visited']) {
        const {world,elapsed,result} = await run(mode);
        worlds[mode] = world;
        if (i) {
            assert.deepEqual(result,results[mode]);
            times[mode].push(elapsed);
        } else results[mode]=result;
    }
    const m = worlds.always.memories.find(m=>m.kind==='episode' && m.msg===24);
    m.id=m.id.replace('.m24.ep','.ep');
    m.msg=null;
    assert.deepEqual(worlds.always,worlds.visited);
}
console.log(JSON.stringify({
    commit:execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim(),node:process.version,
    stage:true,network:false,warmup_pairs:1,measured_pairs:9,world_equal_except_episode_anchor:true,
    historical_u38_median_ms:ms,results,local_replay_ms:times,
    local_replay_median_ms:{always:median(times.always),visited:median(times.visited)}
},null,2));
