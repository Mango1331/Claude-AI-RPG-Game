// Usage: node tools/nachtfalter/compare.mjs /path/to/archived-307/avereth-engine
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {testBrowser} from '../../tests/helpers/browser.js';
import {lab} from '../living_stage/lab.mjs';
import assert from 'node:assert/strict';

const base=await import(pathToFileURL(resolve(process.argv[2],'tools/living_stage/lab.mjs')));
const old=await base.lab(),candidate=await lab(),b=await testBrowser();
try{
    const p=await b.newPage({viewport:{width:1280,height:800}});
    const errors=[];
    p.on('pageerror',e=>errors.push(e.message));
    p.on('console',m=>{if(['warning','error'].includes(m.type()))errors.push(m.text().slice(0,120))});
    const session=await p.context().newCDPSession(p);
    await session.send('Performance.enable');
    async function metrics(){
        const {metrics}=await session.send('Performance.getMetrics');
        return Object.fromEntries(metrics.map(({name,value})=>[name,value]));
    }
    const logs=[];
    for(const scene of ['duel','contract']){
        for(const server of (scene==='duel'?[old,candidate]:[candidate,old])){
            await p.goto(server.url+'/?scene='+scene);
            await p.waitForFunction(()=>window.probe?.stage.isActive());
            await p.evaluate(()=>document.fonts.ready);
            await p.waitForTimeout(700);
            await p.evaluate(()=>probe.play());
            await p.waitForTimeout(670);
            await p.evaluate(()=>probe.stop());
            await p.waitForTimeout(400);
            const before=await metrics();
            const timing=await p.evaluate(async scene=>{
                const frames=[],raf=()=>new Promise(r=>requestAnimationFrame(()=>r(performance.now())));
                const t=await raf();
                let last=t,first;
                probe.play();
                do{
                    const now=await raf();
                    if(!first&&document.querySelector(scene==='duel'?'.ac-playing .ac-cinema':'#avs-rewards .avr-toast'))first=now-t;
                    frames.push(now-last);last=now;
                }while(last-t<4200);
                frames.sort((a,b)=>a-b);
                const quantile=q=>frames[Math.ceil(q*frames.length)-1];
                return {receiptDomMs:first,frames:frames.length,elapsedMs:last-t,fps:1000*frames.length/(last-t),
                    p50:quantile(.5),p95:quantile(.95),over50:frames.filter(t=>t>50).length,unchanged:probe.unchanged()};
            },scene);
            const after=await metrics();
            for(const metric of ['TaskDuration','LayoutDuration','RecalcStyleDuration','ScriptDuration'])
                timing[metric+'Ms']=1000*(after[metric]-before[metric]);
            assert.ok(timing.unchanged&&timing.receiptDomMs);
            logs.push({scene,build:server===old?'A0 .307':'Nachtfalter',...timing});
        }
    }
    const gpu=await p.evaluate(()=>{
        const gl=document.createElement('canvas').getContext('webgl');
        const ext=gl?.getExtension('WEBGL_debug_renderer_info');
        return ext?gl.getParameter(ext.UNMASKED_RENDERER_WEBGL):'n/a';
    });
    console.log(JSON.stringify({version:b.version(),gpu,logs},(_,v)=>typeof v==='number'?Math.round(v*10)/10:v,2));
    assert.deepEqual(errors.filter(x=>!x.includes('software WebGL')),[]);
}finally{await b.close();old.close();candidate.close()}
