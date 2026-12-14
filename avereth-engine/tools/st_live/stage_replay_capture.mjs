// Real-time Chromium capture. Keep whole viewport frames in memory only. Encode
// the game rectangle after playback so CPU contention doesn't change the timing.
import {spawnSync} from 'node:child_process';
import assert from 'node:assert/strict';
import path from 'node:path';

function encode(input, args) {
    const p=spawnSync('ffmpeg',['-hide_banner','-loglevel','error','-nostdin','-threads','2',
        '-f','image2pipe','-framerate','24','-c:v','mjpeg','-i','pipe:0',...args],{input});
    if(p.error)throw p.error;
    assert.equal(p.status,0,p.stderr.toString());
}

export async function record(page,out,name,play) {
    assert.match(name,/^M\d+-(actor|flash|clear)$/);
    const field=page.locator('#avs-field');
    const box=await field.boundingBox();
    assert.equal(await page.locator('#chat').isVisible(),false,'Collapse narration before recording');
    const x=Math.ceil(box.x),y=Math.ceil(box.y);
    const width=Math.floor((box.width+box.x-x)/2)*2,height=Math.floor((box.height+box.y-y)/2)*2;
    const crop='crop='+[width,height,x,y].join(':');
    const viewport=page.viewportSize();
    const stream=[];
    const cdp=await page.context().newCDPSession(page);
    cdp.on('Page.screencastFrame',({sessionId,data,metadata})=>{
        cdp.send('Page.screencastFrameAck',{sessionId}).catch(()=>{});
        stream.push({at:Math.round(metadata.timestamp*1000),jpg:Buffer.from(data,'base64')});
    });
    let result;
    try {
        await cdp.send('Page.startScreencast',{format:'jpeg',quality:94,everyNthFrame:1});
        // Let the initial capture of the underlying saved position pass. This
        // isn't the first frame of the historical playback.
        await page.waitForTimeout(300);
        result=await play();
    } finally {
        await cdp.send('Page.stopScreencast');
        await cdp.detach();
    }
    assert.deepEqual(await field.boundingBox(),box,'The stage moved during capture');
    assert.deepEqual(page.viewportSize(),viewport);
    const {start,end,...facts}=result;
    const frames=stream.filter(f=>f.at>start && f.at<=end).sort((a,b)=>a.at-b.at);
    assert.ok(frames.length>4,'No moving frames');
    const duration=end-start;
    assert.ok(start<frames.at(-1).at && frames[0].at<end && duration>0 && duration<60000);
    // Chromium omits unchanged frames. Sample the image actually on screen at
    // each timestamp, holding static poses for exactly their elapsed time.
    let index=0;
    const movie=[];
    for(let i=0;i<duration*24/1000;i++){
        while(index+1<frames.length && frames[index+1].at<=start+i*1000/24)index++;
        movie.push(frames[index].jpg);
    }
    const filename=path.join(out,name);
    encode(Buffer.concat(movie),['-vf',crop,'-an','-c:v','libx264','-threads','2','-preset','veryfast',
        '-crf','20','-pix_fmt','yuv420p','-movflags','+faststart','-y',filename+'.mp4']);
    for(const [key,ms] of Object.entries(facts.cues)){
        assert.match(key,/^[a-z]+$/);
        const sample=Math.min(movie.length-1,Math.max(0,Math.round(ms*24/1000)));
        encode(movie[sample],['-vf',crop,'-frames:v','1','-q:v','2','-y',filename+'-'+key+'.jpg']);
    }
    return {duration,...facts,width,height,sourceFrames:frames.length,videoFrames:movie.length};
}
