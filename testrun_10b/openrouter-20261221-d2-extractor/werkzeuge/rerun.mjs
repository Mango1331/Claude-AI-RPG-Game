import {read, audit, compare} from './live/avereth-engine/tools/st_live/live/campaign_trace.mjs';
import {engine} from './candidate/avereth-engine/tools/st_live/live/campaign_engine.mjs';
import {execFileSync} from 'node:child_process';
const candidate=execFileSync('git',['-C','candidate','rev-parse','HEAD'],{encoding:'utf8'}).trim();
for(const name of process.argv.slice(2)){
 const tape=read(name+'/tape.jsonl.gz');
 const check=tape.head.commit===candidate ? (await import('./candidate/avereth-engine/tools/st_live/live/campaign_trace.mjs')).audit : audit;
 const before=check(tape,true);
 const replay=await engine(tape);
 compare('candidate',before.state,replay.state);
 console.log(JSON.stringify({name,candidate,replay,expected:before.state}));
}
