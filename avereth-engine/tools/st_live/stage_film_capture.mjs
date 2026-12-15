// The encoder runs only after the stage stops, so rendering and encoding do not
// fight over CPU. No host header, chat text or raw browser frame is exported.
import {spawnSync} from 'node:child_process';
import assert from 'node:assert/strict';
import path from 'node:path';

function watch() {
    const changes=[], start=Date.now();
    const get=s=>document.querySelector(s);
    const sample=()=>{
        const result=get('#avs-motion .ac-results'), data=result?.dataset;
        const mode=get('#avs-motion.ac-playing')?'play':get('.avr-toast')?'reward':
            get('#avs-scene .ac-board')?'aim':get('#avs-scene .avs-troupe')?'tableau':'other';
        const field=get('#avs-field'),scene=get('#avs-scene');
        const travel=get('.avv-journey');
        const activity=travel?['travel',travel.dataset.mode,get('.avv-hero')?.dataset.gait,travel.dataset.result]
            :get('.avi-stall')?['trade']:get('.avi-interlude')?['wait']:[];
        const action=mode==='play'?[data?.phase,data?.gesture || data?.pose,data?.fx]:[];
        const signature=[mode,...action,...activity].join('/');
        if(signature!==changes.at(-1)?.signature || field.clientHeight!==changes.at(-1)?.field[1]) {
            const hero=get(travel?'.avv-hero':activity[0]==='trade'?'.avi-client':
                mode==='play'?'.ac-unit[data-team=pc] .ac-body':mode==='aim'?'[data-avs-figure=pc] .ac-art':'[data-actor="0"] > span');
            const r=(hero?.querySelector('svg')||hero)?.getBoundingClientRect();
            const pc=r && r.width?[r.left+r.width/2,r.bottom,r.height].map(Math.round):null;
            changes.push({ms:Date.now()-start,signature,pc,field:[field.clientWidth,field.clientHeight],
                scene:[scene.clientWidth,scene.clientHeight],overflow:Math.max(0,scene.scrollHeight-scene.clientHeight)});
        }
    };
    let frame;
    function tick(){sample();frame=requestAnimationFrame(tick);}
    tick();
    return ()=>{cancelAnimationFrame(frame);return {start,end:Date.now(),changes};};
}

export async function film(page,out,key,play,sound) {
    assert.match(key,/^M\d+(-read|-wide)?$/);
    const {height}=page.viewportSize();
    const area=await page.locator('#avs-field').boundingBox();
    assert.equal(area.x,0);
    const width=2*Math.floor(area.width/2);
    const chat=page.locator('#chat');
    if(await chat.isVisible())assert.ok((await chat.boundingBox()).x>=width,'Reader overlaps stage');
    const top=2*Math.ceil((await page.locator('#avs-stage').boundingBox()).y/2);
    const crop='crop='+[width,height-top,0,top].join(':');
    const stream=[];
    const cdp=await page.context().newCDPSession(page);
    cdp.on('Page.screencastFrame',({sessionId,data,metadata})=>{
        cdp.send('Page.screencastFrameAck',{sessionId}).catch(()=>{});
        stream.push({at:Math.round(metadata.timestamp*1000),jpg:Buffer.from(data,'base64')});
    });
    let events,marks;
    const stop=await page.evaluateHandle(watch);
    try {
        await sound?.begin();
        await cdp.send('Page.startScreencast',{format:'jpeg',quality:90,everyNthFrame:1});
        await page.waitForTimeout(600);
        marks=await play();
        events=await stop.evaluate(end=>end());
    } finally {
        await cdp.send('Page.stopScreencast');
        await cdp.detach();
        await stop.dispose();
    }
    await sound?.end();
    const {start,end,changes}=events;
    assert.ok(changes.every(c=>c.field[0]>=width),'Reader moved into recording');
    const duration=end-start;
    assert.ok(stream.length>4 && duration>0 && duration<60000);
    const frames=stream.sort((a,b)=>a.at-b.at);
    const movie=[];
    const rate=24;
    let index=0;
    for(let i=0;i<duration*rate/1000;i++) {
        while(index+1<frames.length && frames[index+1].at<=start+i*1000/rate)index++;
        movie.push(frames[index].jpg);
    }
    assert.ok(index>3,'Chromium and JS timestamps disagree');
    const file=path.join(out,key+'.mp4');
    const encoded=spawnSync('ffmpeg',['-hide_banner','-loglevel','error','-nostdin','-threads','2',
        '-f','image2pipe','-framerate',String(rate),'-c:v','mjpeg','-i','pipe:0','-vf',crop,'-an',
        '-c:v','libx264','-threads','2','-preset','veryfast','-crf','20','-pix_fmt','yuv420p',
        '-movflags','+faststart','-y',file],{input:Buffer.concat(movie)});
    if(encoded.error)throw encoded.error;
    assert.equal(encoded.status,0,encoded.stderr.toString());
    const cues=Object.fromEntries(Object.entries(marks).map(([k,v])=>[k,v-start]));
    const sfx=sound?.finish(file,start);
    return {duration,cues,changes,sfx,width,height:height-top,sourceFrames:frames.length,videoFrames:movie.length};
}
