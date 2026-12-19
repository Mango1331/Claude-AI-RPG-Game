// Compare the two real product modules in separate, fresh lab pages.
// Do not collect alongside the release suite, ST campaign or video encoder.
import {testBrowser} from '../../tests/helpers/browser.js';
import {pathToFileURL,fileURLToPath} from 'node:url';
import {resolve,join} from 'node:path';
import {writeFileSync as write} from 'node:fs';
import {loadProductContent} from '../../tests/helpers.js';
import {duel} from '../stage_gallery/duels.mjs';
import assert from 'node:assert/strict';
const dir=resolve(process.argv[2]),base=resolve(process.argv[3]),product=fileURLToPath(new URL('../..',import.meta.url));
const c=await loadProductContent();
const wolf=duel(c,'mage.flame_lance',{scene:'forest'}).result;
const group=duel(c,'mage.arcane_wave',{scene:'forest'}).result;
const brigade=['storm griffin','vault ray','spring bear','crypt ghoul','rime tusker','slate crow','wolf','goblin scout','crystal beetle','eel'];
function mix(n){
    const r=structuredClone(group);
    for(let i=1;i<=n;i++){
        r.cast[i]={...(r.cast[i]||{...r.cast[1],id:'extra'+i,x:2+Math.floor(i/2),pools:{}}),
            label:brigade[i-1],species:brigade[i-1],grade:i===1?'boss':i===2?'elite':'normal'};
    }
    return r;
}
const repeat=process.argv.includes('--duels');
const browser=await testBrowser(),results={browser:browser.version(),data:{}};
const errors=[];
const round=x=>Math.round(x*100)/100;
try{
    const runs=[['baseline',base],['candidate',product]];
    if(repeat)runs.reverse();
    for(const [key,root] of runs){
        const {lab}=await import(pathToFileURL(join(root,'tools/living_stage/lab.mjs')));
        const server=await lab(),p=await browser.newPage({viewport:{width:1280,height:800}});
        p.on('pageerror',e=>errors.push(e.stack||e.message));
        const cd=await p.context().newCDPSession(p);
        await cd.send('Performance.enable');
        const metrics=async()=>Object.fromEntries((await cd.send('Performance.getMetrics')).metrics.map(m=>[m.name,m.value]));
        const heap=async()=>{
            await cd.send('HeapProfiler.collectGarbage');
            const m=await metrics();
            return {heapMiB:round(m.JSHeapUsedSize/1048576),nodes:m.Nodes,listeners:m.JSEventListeners,
                tracks:await p.evaluate(()=>document.getAnimations().length)};
        };
        const data=results.data[key]={};
        try{
            await p.goto(server.url+'/?scene=gate');
            await p.waitForSelector('body.avs-selection #avs-stage:not([hidden])');
            await p.waitForLoadState('networkidle');
            results.renderer=await p.evaluate(()=>{
                const gl=document.createElement('canvas').getContext('webgl'),ext=gl?.getExtension('WEBGL_debug_renderer_info');
                return ext?gl.getParameter(ext.UNMASKED_RENDERER_WEBGL):'unavailable';
            });
            const frameProbe=()=>{
                const sample=async(ms)=>{
                    const stamps=[],start=performance.now();
                    do{stamps.push(await new Promise(r=>requestAnimationFrame(r)));}while(stamps.at(-1)-start<ms);
                    const values=stamps.slice(1).map((t,i)=>t-stamps[i]).sort((a,b)=>a-b);
                    const duration=stamps.at(-1)-stamps[0];
                    return {fps:+(1000*values.length/duration).toFixed(1),medianMs:values[Math.floor(values.length*.5)],
                        p95Ms:values[Math.floor(values.length*.95)],maxMs:values.at(-1),over34:values.filter(t=>t>34).length,
                        frames:values.length,ms:duration};
                };
                window.framesFor=sample;
            };
            await p.evaluate(frameProbe);
            await p.evaluate(()=>{
                window.startAt=performance.now();probe.play(20000);
            });
            await p.waitForSelector('.avv-journey');
            data.journey=await p.evaluate(async()=>({party:document.querySelectorAll('.avv-friend').length,
                observedMs:performance.now()-startAt,...await framesFor(2500),stable:probe.unchanged()}));
            assert.ok(data.journey.stable);
            // Leave all host elements intact until the page is unloaded.
            // Run the arena in a fresh document without the live stage observers.
            await p.evaluate(()=>probe.stop());
            await p.route(server.url+'/bench',r=>r.fulfill({contentType:'text/html',body:
                '<!doctype html><link rel="stylesheet" href="/src/ui/stage/combat.css"><body style="margin:0">'}));
            await p.goto(server.url+'/bench');
            await p.evaluate(frameProbe);
            await p.evaluate(async()=>{
                const {createScene}=await import('/src/ui/stage/combat-scene.js');
                const {battleScore}=await import('/src/ui/stage/combat-timeline.js');
                const host=document.createElement('div');
                host.className='avs-combat ac-results';host.dataset.battle='actor';
                host.style.cssText='position:fixed;inset:0;z-index:2147483647;width:100%;height:100%;background:#10202a;container-type:size';
                document.body.replaceChildren(host);
                window.startScene=result=>{
                    const score=battleScore(result),api={motion:'full'};
                    const scene=createScene(host,api,result,score,'actor');
                    scene.begin(score[0],0);
                    const draw=t=>scene.draw(score[0],t,t);
                    draw(0);return {draw,stop:scene.remove};
                };
            });
            const scenes=repeat?{first:wolf,second:wolf,third:wolf}:{duel:wolf,trio:mix(2),group:mix(5),crowd:mix(10)};
            for(const [id,result] of Object.entries(scenes)){
                await p.evaluate(async result=>{
                    const a=startScene(result);await framesFor(450);a.stop();
                },result);
                const first=await metrics();
                const stats=await p.evaluate(async result=>{
                    const t=performance.now(),a=startScene(result);
                    const mount=performance.now()-t;
                    const start=await new Promise(r=>requestAnimationFrame(r));
                    let task;
                    function tick(t){a.draw(t-start);task=requestAnimationFrame(tick);}
                    tick(start);
                    const sample=await framesFor(3150);
                    cancelAnimationFrame(task);
                    const tracks=document.querySelectorAll('.ac-arena .avs-rig').length;
                    a.stop();
                    return {...sample,mount,rigs:tracks};
                },result);
                const end=await metrics();
                for(const m of ['TaskDuration','LayoutDuration','RecalcStyleDuration','ScriptDuration'])stats[m+'Ms']=round((end[m]-first[m])*1000);
                data[id]=Object.fromEntries(Object.entries(stats).map(([k,v])=>[k,round(v)]));
                console.log(key,id,stats.fps,stats.over34);
            }
            if(repeat)continue;
            data.switches=[];
            for(const n of [0,20,60,120]){
                const last=data.switches.at(-1)?.n||0;
                await p.evaluate(async({scenes,start,end})=>{
                    for(let i=start;i<end;i++){
                        const a=startScene(scenes[i%scenes.length]);a.draw(1100);a.draw(2920);a.stop();
                        if(i%5===4)await new Promise(r=>requestAnimationFrame(r));
                    }
                },{scenes:Object.values(scenes),start:last,end:n});
                await p.waitForTimeout(140);
                data.switches.push({n,...await heap()});
            }
            assert.equal(await p.locator('.ac-arena').count(),0);
        }finally{await p.close();server.close();}
    }
    assert.deepEqual(errors,[]);
    write(join(dir,repeat?'Duelle.json':'Messung.json'),JSON.stringify(results,null,2)+'\n');
}finally{await browser.close();}
