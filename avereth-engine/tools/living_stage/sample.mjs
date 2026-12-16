// Optional wall-clock sample. Includes frame scheduling, not a graphics benchmark.
import {lab} from './lab.mjs';
import {testBrowser} from '../../tests/helpers/browser.js';
import assert from 'node:assert/strict';
const server=await lab(),b=await testBrowser();
try{
    const p=await b.newPage({viewport:{width:1366,height:840}});
    await p.goto(server.url+'/?scene=watch');
    await p.waitForSelector('body.avs-selection .avs-troupe');
    const data=await p.evaluate(async()=>{
        const samples=[],intervals=[];
        const start=performance.now();
        let last=start,running=true,first;
        function frame(){
            const now=performance.now();
            intervals.push(now-last);last=now;
            if(!first && document.querySelector('[data-activity]'))first=now-start;
            if(running)requestAnimationFrame(frame);
        }
        requestAnimationFrame(frame);
        const sample=()=>samples.push({
            elapsed:Math.round(performance.now()-start),
            phase:document.querySelector('#phase').textContent,
            activity:document.querySelector('[data-activity]')?.dataset.activity,
            dom:document.querySelectorAll('#avs-stage *').length,
            animations:document.querySelector('#avs-stage').getAnimations({subtree:true}).length,
            receipt:!!document.querySelector('.avr-toast'),
            unchanged:probe.unchanged() && !probe.composer.stageState().draft
        });
        probe.play(60000);
        for(const at of [700,4200,9800,16400,24600,30000,38000,45570]){
            await new Promise(resolve=>setTimeout(resolve,at-(performance.now()-start)));
            sample();
        }
        probe.stop();running=false;
        await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
        sample();intervals.sort((a,b)=>a-b);
        return {firstMs:first,frames:intervals.length,p50Ms:intervals[Math.floor(intervals.length*.5)],
            p95Ms:intervals[Math.floor(intervals.length*.95)],samples};
    });
    console.log(JSON.stringify({version:b.version(),...data},null,2));
    assert.ok(data.samples.every(s=>s.unchanged && !s.receipt));
    assert.ok(data.samples.slice(0,-1).every(s=>s.activity==='speak'));
    assert.equal(data.samples.at(-1).activity,undefined);
}finally{await b.close();server.close();}
