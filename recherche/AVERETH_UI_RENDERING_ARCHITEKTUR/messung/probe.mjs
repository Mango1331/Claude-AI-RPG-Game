// Aus dem Forschungsordner starten, siehe README. Keine Schreiber auf den Produktcheckout.
import {spawn,execFileSync} from 'node:child_process';
import {mkdtempSync,readFileSync,rmSync} from 'node:fs';
import {once} from 'node:events';
import {platform,cpus} from 'node:os';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {setTimeout as wait} from 'node:timers/promises';
import assert from 'node:assert/strict';

const cwd=resolve(process.argv[2]||'.');
const git=(...args)=>execFileSync('git',args,{cwd,encoding:'utf8'}).trim();
const root=pathToFileURL(cwd+'/');
const {lab}=await import(new URL('tools/living_stage/lab.mjs',root));
const {pw,executablePath}=await import(new URL('tests/helpers/browser.js',root));
const linuxInfo=name=>{try{return readFileSync('/sys/fs/cgroup/'+name,'utf8').trim();}catch{return null;}};
const firstLab=await lab(),profile=mkdtempSync(resolve('probe-chromium-'));
let server=firstLab,secondLab;
const opts=['--headless=new','--remote-debugging-port=0','--disable-background-networking','--no-first-run','--disable-extensions','--disable-sync','--disable-dev-shm-usage'];
if(process.env.LAB_NO_SANDBOX==='1')opts.push('--no-sandbox');
const child=spawn(executablePath,[...opts,'--user-data-dir='+profile,'about:blank']);
const result={commit:git('rev-parse','HEAD'),status:git('status','--porcelain'),node:process.version,platform:platform(),cpu:cpus()[0]?.model,cpuMax:linuxInfo('cpu.max'),memoryMax:linuxInfo('memory.max'),opts,viewport:{width:1366,height:840},errors:[],scenes:{}};
const round=x=>Math.round(x*100)/100;
const quantile=(a,q)=>a.length?round(a.toSorted((x,y)=>x-y)[Math.ceil(q*a.length)-1]):null;
const stats=a=>({n:a.length,p50:quantile(a,.5),p95:quantile(a,.95),max:quantile(a,1)});
let b;
try{
    let endpoint;
    for await(const line of child.stderr){endpoint=line.toString().match(/ws:\/\/[^\s]+/)?.[0];if(endpoint)break;}
    assert(endpoint,'Chromium konnte nicht starten');
    b=await pw.chromium.connectOverCDP(endpoint,{noDefaults:true});
    const [ctx]=b.contexts(), [p]=ctx.pages();
    await p.setViewportSize(result.viewport);
    p.setDefaultTimeout(7500);
    const system=await b.newBrowserCDPSession();
    const {gpu}=await system.send('SystemInfo.getInfo');
    Object.assign(result,{browser:b.version(),gpu:{devices:gpu.devices,features:gpu.featureStatus}});
    const c=await ctx.newCDPSession(p);
    await c.send('Performance.enable');
    p.on('pageerror',e=>result.errors.push(e.message));
    p.on('console',m=>{if(m.text().includes('[Avereth]'))result.errors.push(m.text());});
    p.on('request',req=>{if(!req.url().replace(/^blob:/,'').startsWith(server.url+'/'))result.errors.push(req.url());});
    const metrics=async()=>Object.fromEntries((await c.send('Performance.getMetrics')).metrics.map(({name,value})=>[name,value]));
    async function snapshot(){
        await c.send('HeapProfiler.collectGarbage');
        const {JSHeapUsedSize,Nodes,JSEventListeners,Documents}=await metrics();
        return {jsMB:round(JSHeapUsedSize/1e6),Nodes,JSEventListeners,Documents,live:await p.evaluate(()=>[document.getElementsByTagName('*').length,document.getAnimations().length])};
    }
    function diff(a,z){
        return Object.fromEntries(['Timestamp','TaskDuration','ScriptDuration','LayoutDuration','RecalcStyleDuration','LayoutCount','RecalcStyleCount'].map(k=>[k,round((z[k]-a[k])*(k.endsWith('Count')?1:1000))]));
    }
    await p.addInitScript(()=>{
        performance.setResourceTimingBufferSize(1500);
        const first=sel=>document.querySelector(sel);
        const frame=()=>new Promise(requestAnimationFrame);
        const now=()=>performance.now();
        const marks={};
        const redraws={};
        const long=[];
        const observe=new PerformanceObserver(events=>long.push(...events.getEntries().map(e=>[e.startTime,e.duration])));
        observe.observe({type:'longtask',buffered:true});
        const mut=new MutationObserver(records=>{
            for(const {target,addedNodes} of records){
                const k=target.id;
                if(!addedNodes.length || !['avs-scene','avs-rewards','avs-transit','avs-motion','avs-pools','avs-place','avereth-action-choices','avereth-action-targets'].includes(k))continue;
                redraws[k]=(redraws[k]||0)+1;
            }
        });
        mut.observe(document,{subtree:true,childList:true});
        async function until(fn){
            const t=now();
            do{await frame();if(now()-t>6000)throw Error('Zeitüberschreitung: '+fn);}while(!fn());
        }
        // Wert unmittelbar nach einem Renderdurchgang. Kein Nachweis der Ausgabe am Monitor.
        const rendered=async fn=>{await until(fn);await new Promise(ok=>setTimeout(ok,0));return now();};
        function view(){return first('body.avs-selection #avs-stage:not([hidden])')&&first('.avs-troupe,.avs-combat');}
        window.track={ready:rendered(view),redraws,marks,long,first,now,frame,until,rendered};
        function vis(){
            const t=now();marks[document.visibilityState]=t;
            if(!document.hidden)rendered(view).then(x=>marks.focused=x-t);
        }
        document.addEventListener('visibilitychange',vis);
    });
    async function scene(id){
        const a=await metrics();
        await p.goto(server.url+'/?scene='+id);
        const ready=await p.evaluate(()=>track.ready);
        await p.waitForLoadState('networkidle');
        await p.evaluate(()=>document.fonts.ready);
        const load=await p.evaluate(()=>({dpr:devicePixelRatio,resources:performance.getEntriesByType('resource').length,bytes:performance.getEntriesByType('resource').reduce((n,r)=>n+r.transferSize,0),writes:track.redraws}));
        return {ready:round(ready),...load,work:diff(a,await metrics())};
    }
    async function segment(name,ms){
        const a=await metrics();
        const sample=await p.evaluate(async({name,ms})=>{
            const {now,frame,redraws,long,first,rendered}=track;
            const prev={...redraws},start=now(),frames=[];
            let last=await frame();
            const t=now();
            const active=async()=>{
                do{
                    const next=await frame();frames.push(next-last);last=next;
                }while(now()-t<ms);
            };
            const running=active();
            if(name==='play')first('#play').click();
            if(name==='stream'){
                const row=document.createElement('div');row.className='mes';
                const text=document.createElement('div');text.className='mes_text';row.append(text);first('#chat').append(row);
                for(let i=0;i<10;i++){
                    text.textContent+=' Das Licht fällt durch die hohen Fenster.';
                    probe.composer.updateStatus();probe.stage.schedule();
                    await frame();
                }
            }
            if(name==='narration')probe.change('Weltabgleich läuft');
            if(name==='release'){
                if(first('#free:not([hidden])'))first('#free').click();
                else probe.change('');
            }
            if(name==='select'){
                first('[data-avs-skill="2"]').click();
                first('[data-role=hostile][data-avs-figure]').click();
            }
            if(name==='adopt')first('[data-avs-prepare]').click();
            if(name==='atlas')first('.avs-head nav [data-avs-open=atlas]').click();
            if(name==='skip')first('[data-ac-skip]').click();
            const selectors={watch:'.avi-interlude',duel:'.ac-cinema',steel:'.ac-cinema',gate:'.avi-interlude',company:'.ac-notes'};
            const id=new URLSearchParams(location.search).get('scene');
            const lag=({play:()=>first(selectors[id]),release:()=>!probe.composer.stageState().busy && !first('#avs-again').disabled
                    && (id!=='company'||first('[data-avs-prepare]:enabled')),
                select:()=>first('.ac-notes')?.textContent.includes('Flame Lance → Ossuary Lord'),
                adopt:()=>probe.composer.stageState().draft?.label.includes('Flame Lance → Ossuary Lord') && !first('#avereth-action-send').disabled,
                atlas:()=>first('.avs-world')?.shadowRoot?.querySelector('[data-ready]'),
                skip:()=>!first('.ac-cinema'),narration:()=>first('#phase').textContent==='Weltabgleich läuft'})[name];
            const response=lag?(await rendered(lag))-t:null;
            await running;
            const writes=Object.fromEntries(Object.entries(redraws).map(([k,n])=>[k,n-(prev[k]||0)]).filter(([,n])=>n));
            return {frames,writes,response,animations:document.getAnimations().length,long:long.filter(([s])=>s>=start).map(([,d])=>d)};
        },{name,ms});
        const {frames,response,...rest}=sample;
        return {name,...rest,response:response===null?null:round(response),frame:{...stats(frames),over25:frames.filter(x=>x>25).length,over50:frames.filter(x=>x>=50).length,fps:round(frames.length*1e3/frames.reduce((x,y)=>x+y,0))},work:diff(a,await metrics())};
    }
    if(process.argv[3]){
        // Zeitliche Lastschwankungen prüfen. Gleicher Browser, abwechselnde
        // Reihenfolge, nur die drei auffälligen Ausschnitte. Pro Szene neu laden.
        const other=resolve(process.argv[3]);
        const second=(...args)=>execFileSync('git',args,{cwd:other,encoding:'utf8'}).trim();
        assert.equal(second('status','--porcelain'),'');
        assert.equal(result.status,'');
        result.second=second('rev-parse','HEAD');
        secondLab=await (await import(pathToFileURL(resolve(other,'tools/living_stage/lab.mjs')))).lab();
        result.pairs=[];
        for(let i=0;i<4;i++){
            for(const candidate of (i%2?[true,false]:[false,true])){
                server=candidate?secondLab:firstLab;
                const rec={pair:i+1,candidate};
                await scene('duel');
                rec.duel=await segment('play',880);
                await p.evaluate(()=>probe.stop());
                await scene('watch');
                rec.atlas=await segment('atlas',500);
                await p.evaluate(()=>track.first('#avs-back').click());
                await scene('gate');
                await segment('play',425);
                await p.waitForSelector('.ap-goal');
                await p.waitForFunction(()=>document.querySelector('#phase').textContent==='Erzählung entsteht');
                await wait(750);
                rec.stream=await segment('stream',500);
                assert.equal(await p.evaluate(()=>probe.unchanged()),true);
                await p.evaluate(()=>probe.stop());
                result.pairs.push(rec);
                console.error(rec.pair,candidate,rec.duel.response,rec.atlas.response,rec.stream.frame.p95);
            }
        }
    }else{
        for(const id of ['watch','gate','duel','company']){
            const record=result.scenes[id]={load:await scene(id),segments:[]};
            async function save(name,ms){const row=await segment(name,ms);record.segments.push(row);console.error(id,name,JSON.stringify(row));}
            await save('play',id==='duel'?880:425);
            if(id==='duel')await save('skip',300);
            if(id==='gate'){
                await p.waitForSelector('.ap-goal');
                await save('travel',1700);
                const q=await ctx.newPage();
                await q.bringToFront();
                assert.equal(await p.evaluate(()=>document.visibilityState),'hidden');
                const a=await metrics();
                await wait(2400);
                record.hidden=diff(a,await metrics());
                await p.bringToFront();
                await save('resume',540);
                record.visibility=await p.evaluate(()=>track.marks);
                await q.close();
            }
            if(id==='watch')await p.waitForFunction(()=>document.querySelector('#phase').textContent==='Erzählung entsteht');
            if(['watch','gate'].includes(id)){
                await save('stream',500);
                await save('narration',320);
            }
            if(id==='company')await save('select',240);
            if(id!=='duel')await save('release',330);
            if(id==='company')await save('adopt',230);
            if(id==='watch'){
                await save('atlas',500);
                await p.evaluate(()=>track.first('#avs-back').click());
            }
            assert.equal(await p.evaluate(()=>probe.unchanged()),true);
            await p.evaluate(()=>probe.stop());
            await wait(200);
        }
        const repeated=result.repeated={load:await scene('duel'),n:0,measurements:[]};
        for(const count of [2,10,20,30]){
            const a=await metrics();
            const batch=await p.evaluate(async n=>{
                const {first,rendered,redraws,now}=track,prev={...redraws};
                const play=[],skip=[];
                for(let i=0;i<n;i++){
                    const t=now();
                    first('#play').click();
                    play.push((await rendered(()=>first('.ac-cinema')))-t);
                    const x=now();
                    first('[data-ac-skip]').click();
                    skip.push((await rendered(()=>!first('.ac-cinema')))-x);
                    first('#stop').click();
                    await rendered(()=>!first('.ac-results'));
                    if(!probe.unchanged())throw Error('Zustand verändert');
                }
                return {play,skip,writes:Object.fromEntries(Object.entries(redraws).map(([k,n])=>[k,n-(prev[k]||0)]))};
            },count-repeated.n);
            const work=diff(a,await metrics());
            await wait(850);
            const afterGC=await snapshot();
            const row={count,play:stats(batch.play),skip:stats(batch.skip),writes:batch.writes,work,afterGC};
            repeated.measurements.push(row);repeated.n=count;
            console.error('duel',JSON.stringify(row));
        }
    }
    assert.deepEqual(result.errors,[]);
    console.log(JSON.stringify(result,null,2));
}finally{
    await b?.close();
    if(child.exitCode===null){child.kill();await once(child,'close');}
    rmSync(profile,{recursive:true,force:true,maxRetries:4,retryDelay:200});firstLab.close();secondLab?.close();
}
