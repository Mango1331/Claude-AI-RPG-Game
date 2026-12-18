// Run from avereth-engine. Optional argv[2] points to another avereth-engine
// directory. Both sides use this harness and exactly the same folded data.
import {instrument,measures,trace} from './profile.mjs';
import {lab} from './lab.mjs';
import {testBrowser} from '../../tests/helpers/browser.js';
import {foldChat} from '../../src/host.js';
import {gunzipSync} from 'node:zlib';
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {resolve,join} from 'node:path';
import assert from 'node:assert/strict';

const {scenarios}=JSON.parse(gunzipSync(readFileSync(new URL('../../tests/ui/fixtures/scenarios.json.gz',import.meta.url))));
const product=pathToFileURL(resolve(process.argv[2]||'.')+'/');
const rate=Number(process.env.CPU||1),rounds=Number(process.env.ROUNDS||3);
const windowMs=Number(process.env.WINDOW_MS||640);
const {chat}=scenarios.s01_stadt;
const samples={};
for(const [id,index] of Object.entries({desk:13,gate:17,room:19,fight:20,clear:26,corridor:33,next:35,inn:73})){
    const {state,errors}=foldChat(chat,index);
    assert.deepEqual(errors,[]);
    samples[id]={state,chat:chat.slice(0,index)};
}
const route=['gate','room','fight','clear','corridor','next','inn','desk'];
const browser=await testBrowser(),server=await lab(0,product,instrument);
const errors=[];
try{
    const p=await browser.newPage({viewport:{width:1280,height:800}});
    p.on('pageerror',e=>errors.push(e.message));
    p.on('console',m=>{if(['warning','error'].includes(m.type()))errors.push(m.text().slice(0,150))});
    const cdp=await p.context().newCDPSession(p);
    await cdp.send('Performance.enable');
    if(rate!==1)await cdp.send('Emulation.setCPUThrottlingRate',{rate});
    async function metrics(){
        const {metrics}=await cdp.send('Performance.getMetrics');
        return Object.fromEntries(metrics.map(({name,value})=>[name,value]));
    }
    const sys=await browser.newBrowserCDPSession();
    const gpu=(await sys.send('SystemInfo.getInfo')).gpu.auxAttributes.glRenderer;
    if(process.env.PROFILE)await p.addInitScript(measures);
    await p.goto(server.url+'/?scene=contract&bench');
    await p.waitForSelector('body.avs-selection .avs-troupe .avs-rig');
    await p.evaluate(async samples=>{
        await document.fonts.ready;
        window.samples=samples;
        probe.switchTo(samples.desk);
        const {stageClock}=await import('/src/ui/stage/animation-clock.js');
        const request=stageClock.request;
        window.draws=[];
        stageClock.request=job=>request(job.name!=='safeRender'?job:now=>{
            const t=performance.now();
            job(now);
            draws.push({t,end:performance.now()});
        });
        window.long=[];
        new PerformanceObserver(list=>long.push(...list.getEntries().map(e=>[e.startTime,e.duration]))).observe({type:'longtask'});
        window.measure=async (id,ms)=>{
            const raf=()=>new Promise(resolve=>requestAnimationFrame(()=>resolve(performance.now())));
            const root=document.querySelector('#avs-stage');
            const land=document.querySelector('#avs-land');
            let changed=0,added=0,removed=0;
            const observer=new MutationObserver(records=>{
                for(const r of records){
                    changed++;added+=r.addedNodes.length;removed+=r.removedNodes.length;
                }
            });
            observer.observe(root,{childList:true,subtree:true});
            const gaps=[];
            await raf();
            const t=await raf();let last=t,frame,plate;
            draws.length=0;long.length=0;
            if(window.account){window.stats={};performance.mark('scene-'+id)}
            probe.switchTo(samples[id]);
            const submit=performance.now()-t;
            do{
                const now=await raf();
                if(draws.length){
                    frame??=now-t;
                    if(land.firstElementChild?.style.getPropertyValue('--plate'))plate??=now-t;
                }
                gaps.push(now-last);
                last=now;
            }while(last-t<ms);
            observer.disconnect();
            const profile=window.stats;
            window.stats=null;
            return {id,profile,at:samples[id].state.scene.at,art:land.dataset.scene,submit,frame,plate,
                render:draws.reduce((a,x)=>a+x.end-x.t,0),renders:draws.length,
                dom:root.querySelectorAll('*').length,svg:root.querySelectorAll('svg *').length,
                rigs:root.querySelectorAll('.avs-rig').length,animations:root.getAnimations({subtree:true}).length,
                changed,added,removed,long:long.filter(([start])=>start>=t).map(([,d])=>d),
                gaps,combat:!!root.querySelector('.avs-combat'),title:document.querySelector('#avs-place').textContent};
        };
    },samples);
    await p.waitForTimeout(800);
    const logs=[],memory=[];
    const heap=async()=>{
        await cdp.send('HeapProfiler.collectGarbage');
        const {JSHeapUsedSize,Nodes,JSEventListeners}=await metrics();
        memory.push({after:logs.length,JSHeapUsedSize,Nodes,JSEventListeners});
    };
    await heap();
    for(let round=0;round<rounds;round++){
        const finish=process.env.PROFILE&&round===1?await trace(cdp,logs):null;
        for(const id of route){
            const before=await metrics();
            const row=await p.evaluate(([id,ms])=>measure(id,ms),[id,windowMs]);
            const after=await metrics();
            for(const metric of ['TaskDuration','LayoutDuration','RecalcStyleDuration','ScriptDuration','LayoutCount'])
                row[metric]=(metric.endsWith('Duration')?1000:1)*(after[metric]-before[metric]);
            assert.ok(row.frame&&row.plate&&row.title,id+' incomplete');
            assert.equal(row.combat,!!samples[id].state.encounter,id);
            logs.push({round,...row});
            if(process.env.SHOTS&&round===1)await p.screenshot({path:join(process.env.SHOTS,id+'.jpg'),quality:90});
        }
        await finish?.();
        await heap();
    }
    assert.deepEqual(errors,[]);
    const stats=rows=>{
        const sorted=xs=>xs.sort((a,b)=>a-b);
        const q=(xs,f=.5)=>sorted(xs)[Math.ceil(xs.length*f)-1];
        const frames=rows.flatMap(r=>r.gaps);
        const med=k=>q(rows.map(r=>r[k]));
        return {switches:rows.length,fps:1000*frames.length/frames.reduce((a,b)=>a+b),p95:q(frames,.95),p99:q(frames,.99),
            max:Math.max(...frames),medianPeak:q(rows.map(r=>Math.max(...r.gaps))),over50:frames.filter(t=>t>50).length,
            long:rows.flatMap(r=>r.long).length,...Object.fromEntries(['submit','frame','plate','render','TaskDuration',
                'LayoutDuration','RecalcStyleDuration','ScriptDuration','LayoutCount','dom','svg','animations'].map(k=>[k,med(k)]))};
    };
    console.log(JSON.stringify({noIdle:!!process.env.NOIDLE,version:browser.version(),gpu,rate,rounds,windowMs,memory,first:stats(logs.slice(0,route.length)),
        warm:rounds>1?stats(logs.slice(route.length)):null,logs},(_,v)=>typeof v==='number'?Math.round(v*100)/100:v));
}finally{await browser.close();server.close()}
