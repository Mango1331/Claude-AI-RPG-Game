// Real playback and synthetic crowd probes, in isolation from switch timing.
import {lab} from './lab.mjs';
import {testBrowser} from '../../tests/helpers/browser.js';
import {foldChat} from '../../src/host.js';
import {gunzipSync} from 'node:zlib';
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
import assert from 'node:assert/strict';

const product=pathToFileURL(resolve(process.argv[2]||'.')+'/');
const {scenarios}=JSON.parse(gunzipSync(readFileSync(new URL('../../tests/ui/fixtures/scenarios.json.gz',import.meta.url))));
const {chat}=scenarios.s05_pulse_halt;
const at=index=>({state:foldChat(chat,index).state,chat:chat.slice(0,index)});
const browser=await testBrowser(),server=await lab(0,product);
const errors=[],rows=[];
try{
    const p=await browser.newPage({viewport:{width:1280,height:800}});
    p.on('pageerror',e=>errors.push(e.message));
    p.on('console',m=>{if(['warning','error'].includes(m.type()))errors.push(m.text().slice(0,150))});
    const cdp=await p.context().newCDPSession(p);
    await cdp.send('Performance.enable');
    async function task(){
        return (await cdp.send('Performance.getMetrics')).metrics.find(m=>m.name==='TaskDuration').value;
    }
    async function scene(id){
        await p.goto(server.url+'/?scene='+id+'&bench');
        await p.waitForSelector('body.avs-selection .avs-rig');
        await p.evaluate(async()=>{
            await document.fonts.ready;
            window.sample=async(id,ms,stream)=>{
                const raf=()=>new Promise(resolve=>requestAnimationFrame(()=>resolve(performance.now())));
                const root=document.querySelector('#avs-stage');
                const seen=new Set(),gaps=[];
                let nodes=0,animations=0,rigs=0,tokens=0,ready,update=0;
                const atlas=()=>document.querySelector('.avs-world')?.shadowRoot;
                const start=await raf();
                let last=start,zoom=false;
                if(id==='atlas')document.querySelector('#avs-place').click();
                else if(id==='departure'){
                    probe.switchTo(window.departure);
                    probe.change('Erzählung entsteht');
                    probe.stage.start(probe.chat,15);
                    probe.stage.book(probe.chat,15,true);
                }else if(id==='arrival'){
                    probe.switchTo(window.arrival);
                    probe.stage.settle(probe.chat,16);
                    probe.change('');
                }
                else if(id==='sync'){
                    const leave=probe.stage.accept(probe.chat,probe.chat.push(window.arrival.chat[16])-1);
                    probe.change('Weltabgleich läuft');
                    leave?.();
                }
                else if(id==='effects')window.populate(6);
                else if(id.startsWith('crowd'))window.populate(Number(id.slice(5)));
                else probe.play();
                const submit=performance.now()-start;
                do{
                    const now=await raf();
                    if(id==='effects')window.paint(now-start);
                    gaps.push(now-last);
                    last=now;
                    if(stream && (now-start)>=tokens*52){
                        document.querySelector('#chat .mes_text').append(' wind');
                        probe.stage.schedule();
                        tokens++;
                    }
                    if(now-start>=update){
                        update+=90;
                        nodes=Math.max(nodes,root.querySelectorAll('*').length);
                        animations=Math.max(animations,root.getAnimations({subtree:true}).length);
                        rigs=Math.max(rigs,root.querySelectorAll('.avs-rig').length);
                        for(const key of ['.ac-results','.ac-number','.avr-toast','.avv-journey','.ap-map',
                            '[data-activity="trail"]','.ac-board']){
                            if(key==='.ac-number'){
                                if([...root.querySelectorAll(key)].some(n=>n.textContent))seen.add(key);
                            }else if(document.querySelector(key))seen.add(key);
                        }
                    }
                    if(id==='atlas'&&atlas()?.querySelector('#board[data-ready]')){
                        ready??=now-start;
                        if(!zoom && now-start>ready+150){
                            atlas().querySelector('#plus').click();
                            zoom=true;
                        }
                    }
                }while(last-start<ms);
                return {id,submit,ready,zoom,tokens,seen:[...seen],nodes,animations,rigs,
                    art:document.querySelector('#avs-land').dataset.scene,
                    fps:gaps.length*1000/(last-start),max:Math.max(...gaps),over50:gaps.filter(d=>d>50).length,
                    p95:gaps.slice().sort((a,b)=>a-b)[Math.ceil(gaps.length*.95)-1],gaps};
            };
        });
        await p.waitForTimeout(600);
    }
    async function run(id,ms,stream=false){
        const before=await task();
        const row=await p.evaluate(args=>sample(...args),[id,ms,stream]);
        row.taskMs=1000*((await task())-before);
        rows.push(row);
        console.error(id,row.seen,Math.round(row.max),row.rigs,row.art);
    }
    for(const [id,duration] of [['steel',3400],['duel',3800],['contract',1500],['road',2100],['gate',2300]]){
        await scene(id);
        await run(id,duration,['gate','road'].includes(id));
        if(id==='gate'){
            await run('atlas',1500,true);
            assert.ok(rows.at(-1).ready && rows.at(-1).zoom);
            await p.click('#avs-back');
            await p.waitForSelector('.avv-skip');
            await p.click('.avv-skip');
        }
        assert.ok(await p.evaluate(()=>probe.unchanged()));
    }
    await scene('road');
    await p.evaluate(([start,departure,arrival])=>{
        probe.prepare(start);
        arrival.chat.splice(0,16,...departure.chat);
        Object.assign(window,{departure,arrival});
    },[at(15),at(16),at(17)]);
    await p.waitForTimeout(700);
    await run('departure',1800,true);
    await run('sync',750);
    await run('arrival',1400);
    await scene('contract');
    await p.evaluate(async()=>{
        const {paintBattle}=await import('/src/ui/stage/combat-effects.js');
        const {recipeFor}=await import('/src/ui/stage/combat-recipes.js');
        const {actorLayer}=await import('/src/ui/stage/actor-layer.js');
        const {breathe,retireActor}=await import('/src/ui/stage/continuity.js');
        // Replace the sample's tableau with a visible, non-interactive board.
        const host=document.querySelector('#avs-scene');
        host.querySelectorAll('.avs-rig').forEach(retireActor);
        host.replaceChildren();
        window.populate=count=>{
            const cast=actorLayer(host,['load',count]);
            const board=document.createElement('div');
            board.className='ac-board';
            board.style.cssText='position:fixed;inset:30px;display:grid;grid-template-columns:repeat(6,1fr);z-index:90;background:#18222c';
            const types=['mage','wolf','warrior','rogue','ranger','wolf'];
            for(let i=0;i<count;i++){
                const id=i?'actor'+i:'pc';
                cast.add({id,archetype:types[i%types.length]});
                const slot=document.createElement('div');
                slot.dataset.continuity=slot.dataset.avsFigure=id;
                if(i===1)slot.dataset.chosen='';
                slot.style.cssText='width:130px;height:120px';
                board.append(slot);
            }
            cast.mount(board,'[data-continuity]');
            host.replaceChildren(board);
            breathe(host,{motion:'full'});
        };
        // Three simultaneous area effects are synthetic, deliberately
        // outside the normal sequence. No scene records or combat inputs.
        const canvas=document.createElement('canvas');
        Object.assign(canvas,{width:1200,height:670});
        canvas.style.cssText='position:fixed;inset:30px;z-index:99;pointer-events:none';
        const ctx=canvas.getContext('2d');
        const targets=[650,835,1020].map((x,i)=>({id:String(i),x,y:310,feet:370,height:120,facing:-1}));
        const hits=targets.map(t=>({target:t.id,before:54,after:22,damage:32}));
        const e={kind:'attack',actor:'pc',skill:'mage.arcane_wave'};
        const recipe=recipeFor(e,null,hits);
        const beat={e,hits,recipe,duration:recipe.duration,contact:recipe.contact};
        window.paint=ms=>{
            if(!canvas.isConnected)host.append(canvas);
            ctx.clearRect(0,0,canvas.width,canvas.height);
            for(let i=0;i<3;i++){
                const hero={id:'pc',x:90+175*i,y:310,feet:370,height:120,facing:1};
                paintBattle(ctx,beat,ms-i*130,hero,targets,'actor',[hero,...targets]);
            }
        };
    });
    for(const count of [2,6,12,30]){
        await run('crowd'+count,1250);
        assert.equal(rows.at(-1).rigs,count);
    }
    await run('effects',3400);
    for(const [id,key] of Object.entries({steel:'.ac-number',duel:'.ac-number',contract:'.avr-toast',
        road:'[data-activity="trail"]',gate:'.ap-map',sync:'.avv-journey'}))
        assert.ok(rows.find(r=>r.id===id).seen.includes(key),id);
    assert.deepEqual(rows.slice(6,9).map(r=>r.art),['guild','guild','road']);
    assert.deepEqual(errors,[]);
    console.log(JSON.stringify({version:browser.version(),rows},(_,v)=>typeof v==='number'?Math.round(v*100)/100:v));
}finally{await browser.close();server.close()}
