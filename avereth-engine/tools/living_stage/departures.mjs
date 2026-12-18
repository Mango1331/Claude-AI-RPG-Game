// Isolate the first and repeated travel handoff on a single page.
import {lab} from './lab.mjs';
import {testBrowser} from '../../tests/helpers/browser.js';
import {instrument,measures} from './profile.mjs';
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {resolve} from 'node:path';

const product=pathToFileURL(resolve(process.argv[2]||'.')+'/');
const browser=await testBrowser(),server=await lab(0,product,instrument);
try{
    const p=await browser.newPage({viewport:{width:1280,height:800}});
    const errors=[];
    p.on('pageerror',e=>errors.push(e.message));
    p.on('console',m=>{if(['warning','error'].includes(m.type()))errors.push(m.text())});
    if(process.env.PROFILE)await p.addInitScript(measures);
    await p.goto(server.url+'/?scene=gate&bench');
    await p.waitForSelector('body.avs-selection .avs-rig');
    await p.waitForTimeout(800);
    const rows=[];
    for(const stream of [true,true,false]){
        const row=await p.evaluate(async stream=>{
            const raf=()=>new Promise(resolve=>requestAnimationFrame(()=>resolve(performance.now())));
            probe.play();
            await new Promise(resolve=>setTimeout(resolve,1130));
            window.stats={};
            const gaps=[],long=[];
            const observer=new PerformanceObserver(list=>long.push(...list.getEntries().map(e=>e.duration)));
            observer.observe({type:'longtask'});
            const start=await raf();
            let last=start,tokens=0,scene,map;
            do{
                const now=await raf();
                if(document.querySelector('.avv-journey'))scene??=now-start;
                if(document.querySelector('.ap-land'))map??=now-start;
                if(stream && now-start>=52*tokens){
                    document.querySelector('#chat .mes_text').append(' wind');
                    probe.stage.schedule();
                    tokens++;
                }
                gaps.push(now-last);last=now;
            }while(last-start<1550);
            observer.disconnect();
            const profile=window.stats;
            window.stats=null;
            probe.stop();
            return {stream,scene,map,long,tokens,max:Math.max(...gaps),profile,gaps};
        },stream);
        assert.ok(row.scene && row.map);
        rows.push(row);
        await p.waitForTimeout(680);
    }
    assert.deepEqual(errors,[]);
    console.log(JSON.stringify(rows,(_,v)=>typeof v==='number'?Math.round(v*100)/100:v));
}finally{await browser.close();server.close()}
