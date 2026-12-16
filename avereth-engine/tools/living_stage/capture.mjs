// Usage: node tools/living_stage/capture.mjs /path/to/empty/output
// Local real-time Chromium screencast with frame timestamps. No remote assets.
import {mkdir,writeFile} from 'node:fs/promises';
import {resolve,join} from 'node:path';
import {spawnSync} from 'node:child_process';
import {testBrowser} from '../../tests/helpers/browser.js';
import {lab} from './lab.mjs';

if(!process.argv[2])throw Error('Zielordner angeben');
const out=resolve(process.argv[2]);
await mkdir(out,{recursive:true});
const server=await lab(),b=await testBrowser();
const p=await b.newPage({viewport:{width:1440,height:900}});
const errors=[];
p.on('pageerror',e=>errors.push(String(e)));
p.on('console',m=>{if(m.text().includes('[Avereth]'))errors.push(m.text());});
const wait=ms=>p.waitForTimeout(ms);
async function open(id,mode='trip',acting='scene'){
    if(p.url()==='about:blank')await p.goto(server.url);
    await p.evaluate(([m,a])=>{
        localStorage.setItem('avereth.stage.2.minimap',JSON.stringify(m));
        localStorage.setItem('avereth.stage.2.acting',JSON.stringify(a));
    },[mode,acting]);
    await p.goto(server.url+'/?scene='+id);
    await p.waitForSelector('body.avs-selection #avs-stage:not([hidden])');
    await p.evaluate(()=>document.fonts.ready);
    await wait(640);
}
async function still(id){
    await p.screenshot({path:join(out,id+'.jpg'),quality:88});
    console.log(id,await p.evaluate(()=>[probe.unchanged(),document.querySelector('.ap-chart')?.innerText]));
}
async function clip(id,ms){
    const c=await p.context().newCDPSession(p);
    const frames=[];
    c.on('Page.screencastFrame',({data,metadata,sessionId})=>{
        frames.push({jpeg:Buffer.from(data,'base64'),time:metadata.timestamp});
        c.send('Page.screencastFrameAck',{sessionId}).catch(()=>{});
    });
    await c.send('Page.startScreencast',{format:'jpeg',quality:86,everyNthFrame:1,maxWidth:1280,maxHeight:800});
    await wait(280);
    await p.evaluate(()=>probe.play());
    await wait(ms);
    await c.send('Page.stopScreencast');
    await c.detach();
    await p.evaluate(()=>probe.stop());
    const dir=join(out,'frames-'+id);
    await mkdir(dir,{recursive:true});
    const manifest=[];
    for(const [i,f] of frames.entries()){
        await writeFile(join(dir,i+'.jpg'),f.jpeg);
        manifest.push('file '+i+'.jpg','duration '+Math.max(.001,(frames[i+1]?.time??f.time+.08)-f.time).toFixed(4));
    }
    await writeFile(join(dir,'frames.txt'),manifest.join('\n')+'\n');
    const cmd=spawnSync('ffmpeg',['-hide_banner','-loglevel','error','-y','-f','concat','-i','frames.txt',
        '-vf','fps=25,scale=1280:800:flags=lanczos','-c:v','libx264','-threads','3','-crf','20','-pix_fmt','yuv420p',
        '-movflags','+faststart',join(out,id+'.mp4')],{cwd:dir});
    if(cmd.status!==0)throw Error(cmd.stderr?.toString() || 'ffmpeg');
    console.log(id,frames.length,'frames');
}
const only=process.argv.slice(3);
const want=id=>!only.length || only.includes(id);
try{
    for(const [id,ms] of Object.entries({watch:7850,gate:9450,duel:5370,trade:5050,lane:4280,steel:4200,road:6430})){
        if(!want(id))continue;
        await open(id);
        await clip(id,ms);
    }
    if(want('still')){
        for(const [id,ms,mode,acting] of [
            ['guild',950,'large'],['gate',3450],['lane',1760],['watch',1110],['road',1540],
            ['trade',2280],['seal',1230],['contract',1030],['duel',1230],['steel',870],['cave',1320,'small']
        ]){
            await open(id,mode,acting);
            await p.evaluate(()=>probe.play());
            await wait(ms);
            await still(id);
        }
        await p.click('.ap-chart');
        await p.click('.avs-world #locate');
        await p.click('.avs-world #nearby summary');
        await wait(850);await still('atlas-iv');
        await p.click('.avs-world #back');await wait(300);
        await p.click('.avs-world #nearby summary');
        await wait(850);await still('atlas-iii');
        await open('company');await p.click('#play');
        await p.click('[data-avs-skill="2"]');await p.click('[data-avs-figure][data-role=hostile]');
        await wait(360);await still('plan');
        await p.click('#free');await wait(340);await still('check');
        await p.click('[data-avs-prepare]');await wait(400);await still('draft');
        for(const acting of ['quiet','gesture','scene']){
            await open('watch','trip',acting);
            await p.evaluate(()=>probe.play());
            await wait(968);await still('compare-'+acting);
        }
        await p.setViewportSize({width:1100,height:710});
        await open('guild','small');await wait(420);await still('compact');
    }
    if(errors.length)throw Error(errors.join('\n'));
}finally{await b.close();server.close();}
